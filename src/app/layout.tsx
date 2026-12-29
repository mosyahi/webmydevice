import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { MyDeviceProvider } from "@/components/MyDeviceProvider";
import { fetchGitHubReleaseInfo } from "@/lib/github";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["500", "700"],
  display: "swap",
});

const SITE_URL = "https://mydevice.mosyahi.my.id";
const SITE_TITLE =
  "MyDevice — Utilitas Windows Ringan, Pembersih & Monitor Sistem (Rust)";
const SITE_DESCRIPTION =
  "Unduh MyDevice untuk Windows 10/11 x64. Utilitas native Rust & Tauri v2 (~4 MB installer, ~18 MB RAM, 0.1–0.3% CPU, 0% telemetri, MIT Open Source) untuk monitor hardware, safe & dev cleaner, visual treemap, dan privacy tweaker.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfaf4" },
    { media: "(prefers-color-scheme: dark)", color: "#16151c" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | MyDevice",
  },
  description: SITE_DESCRIPTION,
  applicationName: "MyDevice",
  category: "Utilities",
  keywords: [
    "MyDevice",
    "Windows system monitor",
    "Windows cleaner",
    "Rust Tauri",
    "BLAKE3 duplicate finder",
    "visual storage treemap Windows",
    "pembersih Windows ringan",
    "monitor sistem Windows",
    "open source Windows utility",
    "developer cache cleaner",
    "privacy tweaker Windows 11",
    "local security audit Windows",
    "Lenovo LOQ Legion thermal tool",
    "Mosyahi",
  ],
  authors: [{ name: "Moch Syarif Hidayat (Mosyahi)", url: "https://mosyahi.my.id" }],
  creator: "Moch Syarif Hidayat (Mosyahi)",
  publisher: "Mosyahi",
  alternates: {
    canonical: SITE_URL,
    languages: {
      "id-ID": SITE_URL,
      "en-US": SITE_URL,
      "x-default": SITE_URL,
    },
  },
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  verification: {
    google: "UiJFN5tpAGz_GE6zcoSrVNe8LEs-uap1kf7j2IwzQfY",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: SITE_URL,
    siteName: "MyDevice",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    creator: "@mosyahi",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialRelease = await fetchGitHubReleaseInfo();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "MyDevice",
        description: SITE_DESCRIPTION,
        inLanguage: ["id-ID", "en-US"],
        publisher: {
          "@type": "Person",
          name: "Moch Syarif Hidayat (Mosyahi)",
          url: "https://mosyahi.my.id",
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: "MyDevice",
        operatingSystem: "Windows 10, Windows 11 (x64)",
        applicationCategory: "UtilitiesApplication",
        isAccessibleForFree: true,
        softwareVersion: initialRelease.version.replace(/^v/i, ""),
        fileSize: initialRelease.sizeLabel.replace(/^~/, "").replace(/\s+/g, ""),
        license: "https://github.com/mosyahi/mydevice/blob/main/LICENSE",
        downloadUrl: initialRelease.downloadUrl,
        url: SITE_URL,
        screenshot: `${SITE_URL}/screenshots/dashboard.png`,
        featureList: [
          "Native Win32/PDH System Monitor (CPU, RAM, GPU, Network, S.M.A.R.T.)",
          "Safe & Developer Cache Cleaner (Temp >24h, Browser, GPU Shader, npm/pnpm/Yarn, Cargo/Pip/uv/Gradle, Windows Update)",
          "Visual Storage Treemap & BLAKE3 Multi-Core Duplicate Finder",
          "OEM Thermal & Power Tools (Windows Power Plans, Lenovo LOQ/Legion Fn+Q, Auto-Booster, HUD Widget)",
          "Privacy Tweaker (14 safe reversible HKCU controls)",
          "Keyboard-first Command Palette (Ctrl+K) with 27 quick commands",
        ],
        description:
          "All-in-One Windows System Monitor, Safe & Developer Cleaner, Visual Storage Treemap, BLAKE3 Duplicate Engine, and Local Security Center powered by Rust & Tauri v2.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        author: {
          "@type": "Person",
          name: "Moch Syarif Hidayat (Mosyahi)",
          url: "https://mosyahi.my.id",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Is MyDevice really free with zero ads?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — 100% free under the MIT Open Source license. No ads, no Pro subscriptions, and zero external telemetry.",
            },
          },
          {
            "@type": "Question",
            name: "Why might Windows SmartScreen appear on install?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Because MyDevice is an independent open-source project without a paid commercial code-signing certificate. You can audit the full source and CI builds at github.com/mosyahi/mydevice.",
            },
          },
          {
            "@type": "Question",
            name: "What are the minimum requirements?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Windows 10 (1809+) or Windows 11 64-bit (x64) with WebView2 Runtime (pre-installed on Windows 11 and most Windows 10 systems).",
            },
          },
          {
            "@type": "Question",
            name: "Is the cleaner safe for my personal files?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. It strictly targets aged temporary folders (>24h) and rebuildable developer caches with clear previews before deleting anything.",
            },
          },
        ],
      },
    ],
  };

  return (
    <html
      lang="id"
      data-theme="light"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-[#faae2b] selection:text-[#18181b]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MyDeviceProvider initialRelease={initialRelease}>{children}</MyDeviceProvider>
        <Analytics />
      </body>
    </html>
  );
}
