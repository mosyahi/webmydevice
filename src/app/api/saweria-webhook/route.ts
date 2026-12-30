import crypto from "crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

const SUPABASE_URL =
  process.env.SUPABASE_URL || "https://rtuncmpfcytaifqlfopp.supabase.co";

interface SaweriaWebhookPayload {
  version?: string;
  created_at?: string;
  id?: string;
  amount_raw?: number | string;
  cut?: number;
  donator_name?: string;
  donator_email?: string;
  donator_is_user?: boolean;
  message?: string;
  type?: string;
}

function getDirectWriteKey(): string | undefined {
  return process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
}

function getIngestConfig(): { url: string; token: string } | null {
  const url = process.env.SAWERIA_INGEST_URL;
  const token = process.env.SAWERIA_INGEST_TOKEN;
  if (url && token) return { url, token };
  return null;
}

function safeEqualHexOrText(expected: string, actual: string): boolean {
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(actual, "utf8");
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function verifyHmacSignature(
  payload: SaweriaWebhookPayload,
  signatureHeader: string | null,
  streamKey: string
): boolean {
  if (!signatureHeader) return false;
  const rawMessage = [
    payload.version ?? "",
    payload.id ?? "",
    payload.amount_raw ?? "",
    payload.donator_name ?? "",
    payload.donator_email ?? "",
  ]
    .map((v) => String(v))
    .join("");

  const expected = crypto
    .createHmac("sha256", streamKey)
    .update(rawMessage)
    .digest("hex");

  return safeEqualHexOrText(expected, signatureHeader.trim().toLowerCase());
}

export async function GET() {
  const directKey = Boolean(getDirectWriteKey());
  const ingest = Boolean(getIngestConfig());
  const authMode = process.env.SAWERIA_STREAM_KEY
    ? "hmac"
    : process.env.SAWERIA_WEBHOOK_TOKEN
      ? "token"
      : "none";

  return NextResponse.json({
    ok: true,
    service: "saweria-webhook",
    configured: directKey || ingest,
    writeBackend: directKey ? "direct" : ingest ? "edge-ingest" : "none",
    authMode,
  });
}

export async function POST(req: Request) {
  let payload: SaweriaWebhookPayload;
  try {
    payload = (await req.json()) as SaweriaWebhookPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  // Ignore cashout or non-donation events safely
  const eventType = String(payload.type ?? "donation").toLowerCase();
  if (eventType.includes("cashout") || eventType.includes("withdraw")) {
    return NextResponse.json({ ok: true, ignored: true, reason: "cashout" });
  }

  const amountRaw = Number(payload.amount_raw ?? 0);
  if (!Number.isFinite(amountRaw) || amountRaw <= 0) {
    return NextResponse.json({ ok: true, ignored: true, reason: "invalid_amount" });
  }

  // Fail closed: require either Saweria HMAC signature OR webhook query/header token
  const streamKey = process.env.SAWERIA_STREAM_KEY;
  const webhookToken = process.env.SAWERIA_WEBHOOK_TOKEN;

  if (streamKey) {
    const signature = req.headers.get("saweria-callback-signature");
    if (!verifyHmacSignature(payload, signature, streamKey)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }
  } else if (webhookToken) {
    const url = new URL(req.url);
    const provided =
      url.searchParams.get("token")?.trim() ||
      req.headers.get("x-webhook-token")?.trim() ||
      "";
    if (!provided || !safeEqualHexOrText(webhookToken, provided)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  } else {
    return NextResponse.json(
      { error: "Webhook auth secret not configured" },
      { status: 503 }
    );
  }

  const donationId = String(payload.id || `saweria-${Date.now()}`).slice(0, 128);
  const donatorName =
    String(payload.donator_name || "Anonim").trim().slice(0, 100) || "Anonim";
  const message = String(payload.message || "").trim().slice(0, 500);

  let donatedAt = new Date().toISOString();
  if (payload.created_at) {
    const parsed = Date.parse(String(payload.created_at));
    if (!Number.isNaN(parsed)) {
      donatedAt = new Date(parsed).toISOString();
    }
  }

  // Intentionally omit donator_email for strict donor privacy
  const row = {
    id: donationId,
    donator_name: donatorName,
    amount_raw: Math.round(amountRaw),
    message,
    donated_at: donatedAt,
    source: "saweria",
  };

  try {
    const directKey = getDirectWriteKey();
    const ingestConfig = getIngestConfig();

    let dbRes: Response;
    if (directKey) {
      dbRes = await fetch(`${SUPABASE_URL}/rest/v1/saweria_donations`, {
        method: "POST",
        headers: {
          apikey: directKey,
          Authorization: `Bearer ${directKey}`,
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates,return=minimal",
        },
        body: JSON.stringify(row),
      });
    } else if (ingestConfig) {
      dbRes = await fetch(ingestConfig.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-ingest-token": ingestConfig.token,
        },
        body: JSON.stringify(row),
      });
    } else {
      return NextResponse.json(
        { error: "Database write backend not configured" },
        { status: 503 }
      );
    }

    if (!dbRes.ok) {
      const errText = await dbRes.text();
      return NextResponse.json(
        { error: "Failed to persist donation", detail: errText.slice(0, 200) },
        { status: 502 }
      );
    }

    revalidateTag("saweria-donations", "max");
    revalidatePath("/");

    return NextResponse.json({
      ok: true,
      saved: {
        id: row.id,
        donator_name: row.donator_name,
        amount_raw: row.amount_raw,
        donated_at: row.donated_at,
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Database request failed" },
      { status: 502 }
    );
  }
}
