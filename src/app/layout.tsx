import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { MyDeviceProvider } from "@/components/MyDeviceProvider";
import { fetchGitHubReleaseInfo } from "@/lib/github";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
});

const SITE_URL = "https://mydevice.mosyahi.my.id";

export const metadata: Metadata = {
  title: "MyDevice — Lightweight Windows System Monitor, Cleaner & Security Center",
  description:
    "Download MyDevice for Windows 10/11 x64. Built with Rust & Tauri v2 (~3.7 MB installer, ~18 MB RAM, 0% telemetry, MIT Open Source). Monitor hardware, clean dev caches safely, and audit security locally.",
  keywords: [
    "MyDevice",
    "Windows system monitor",
    "Windows cleaner",
    "Rust Tauri",
    "BLAKE3 duplicate finder",
    "pembersih Windows ringan",
    "monitor sistem Windows",
    "open source Windows utility",
    "developer cache cleaner",
    "local security audit Windows",
  ],
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  applicationName: "MyDevice",
  authors: [{ name: "Mosyahi", url: "https://mosyahi.my.id" }],
  creator: "Mosyahi",
  category: "Utilities",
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
    title: "MyDevice — Rust & Tauri v2 Windows Utility",
    description:
      "All-in-One Windows System Monitor, Safe & Developer Cleaner, BLAKE3 Duplicate Engine, and Local Security Center.",
    url: SITE_URL,
    siteName: "MyDevice",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    type: "website",
    images: [
      {
        url: "/screenshots/dashboard.png",
        width: 1280,
        height: 800,
        alt: "MyDevice Windows System Monitor & Cleaner Dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MyDevice — Lightweight Windows System Monitor, Cleaner & Security Center",
    description:
      "Built with Rust & Tauri v2 (~3.7 MB installer, ~18 MB RAM, 0% telemetry, MIT Open Source).",
    images: ["/screenshots/dashboard.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "MyDevice",
      operatingSystem: "Windows 10, Windows 11 (x64)",
      applicationCategory: "UtilitiesApplication",
      softwareVersion: "3.2.0",
      fileSize: "4.13MB",
      license: "https://github.com/mosyahi/mydevice/blob/main/LICENSE",
      downloadUrl: "https://github.com/mosyahi/mydevice/releases/latest",
      url: SITE_URL,
      screenshot: `${SITE_URL}/screenshots/dashboard.png`,
      description:
        "All-in-One Windows System Monitor, Safe & Developer Cleaner, BLAKE3 Duplicate Engine, and Local Security Center powered by Rust & Tauri v2.",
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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialRelease = await fetchGitHubReleaseInfo();

  return (
    <html
      lang="id"
      data-theme="dark"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-orange-500/30 selection:text-orange-100">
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
