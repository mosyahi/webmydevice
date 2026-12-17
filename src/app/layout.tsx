import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MyDeviceProvider } from "@/components/MyDeviceProvider";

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

export const metadata: Metadata = {
  title: "MyDevice — Lightweight Windows System Monitor, Cleaner & Security Center",
  description:
    "Download MyDevice for Windows 10/11 x64. Built with Rust & Tauri v2 (~3.7 MB installer, ~18 MB RAM, 0% telemetry, MIT Open Source).",
  metadataBase: new URL("https://mydevice.mosyahi.my.id"),
  openGraph: {
    title: "MyDevice — Rust & Tauri v2 Windows Utility",
    description:
      "All-in-One Windows System Monitor, Safe & Developer Cleaner, BLAKE3 Duplicate Engine, and Local Security Center.",
    url: "https://mydevice.mosyahi.my.id",
    siteName: "mydevice.mosyahi.my.id",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-theme="dark"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
        <MyDeviceProvider>{children}</MyDeviceProvider>
      </body>
    </html>
  );
}
