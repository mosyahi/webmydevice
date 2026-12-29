import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MyDevice",
    short_name: "MyDevice",
    description:
      "Lightweight, open-source Windows system monitor, safe cleaner, and local security center powered by Rust & Tauri v2.",
    start_url: "/",
    display: "standalone",
    background_color: "#fdfaf4",
    theme_color: "#faae2b",
    icons: [
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
