import { NextResponse } from "next/server";
import { fetchGitHubReleaseInfo } from "@/lib/github";

export const revalidate = 300;

export async function GET() {
  const data = await fetchGitHubReleaseInfo();
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
