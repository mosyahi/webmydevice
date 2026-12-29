export type Lang = "id" | "en";

export const MYDEVICE_COPY = {
  id: {
    nav: {
      tour: "Tur Aplikasi",
      architecture: "Arsitektur",
      compare: "Komparasi",
      faq: "Bantuan",
      download: "Unduh",
      ecosystem: "mosyahi.my.id",
    },
    hero: {
      badge: "Rust + Tauri v2 · Windows 10/11 x64",
      titleLine1: "Utilitas Windows",
      titleAccent: "ringan, cepat & lokal.",
      subtitle:
        "Pantau hardware secara real-time, bersihkan cache aman & developer, pindai file duplikat dengan BLAKE3, dan audit keamanan PC Anda — semuanya dalam installer native ~4 MB tanpa iklan atau telemetri.",
      ctaDownload: "Unduh untuk Windows",
      ctaGithub: "Kode Sumber GitHub",
      ctaNote: "Gratis · Lisensi MIT · Installer NSIS (~4 MB) · Tanpa Akun",
      githubStats: {
        starsLabel: "Bintang GitHub",
        downloadsLabel: "Total Unduhan",
        latestLabel: "Rilis Terbaru",
        licenseLabel: "Open Source",
        telemetryLabel: "Telemetri",
        loading: "…",
      },
      floatingCpu: "CPU 0.2% · RAM 18 MB",
      floatingEngine: "Rust BLAKE3 Engine",
    },
    ticker: [
      "Rust + Tauri v2 Native",
      "Installer ~4 MB (NSIS LTO)",
      "Tray RAM ~18 MB",
      "Idle CPU 0.1–0.3%",
      "BLAKE3 + Rayon Multi-Core",
      "0% Telemetri · 100% Offline",
      "MIT Open Source",
      "Windows 10/11 x64",
    ],
    tour: {
      eyebrow: "TUR ANTARMUKA ASLI",
      title: "Tujuh tampilan antarmuka baru, nol beban berlebih.",
      subtitle:
        "Klik modul di bawah untuk melihat tangkapan layar asli MyDevice v3.4.0 di Windows 11. Mendukung Bahasa Indonesia/Inggris, tema Gelap/Terang, dan Command Palette Ctrl+K.",
      zoomHint: "Perbesar",
      items: [
        {
          id: "dashboard",
          label: "Dashboard Sistem",
          short: "Win32 / PDH Real-Time",
          src: "/screenshots/dashboard.png",
          desc: "Pantau CPU, RAM, GPU gauge, trafik jaringan, proses aktif, penyimpanan SSD, dan skor keamanan 100/100 dalam satu layar bersih.",
        },
        {
          id: "storage",
          label: "Storage & Dev Cleaner",
          short: "Aman & Transparan",
          src: "/screenshots/storage.png",
          desc: "Bersihkan file Temp (>24 jam), cache browser, GPU shader, npm/pnpm/Yarn, Cargo/Pip/uv/Gradle, dan Windows Update dengan pratinjau lengkap.",
        },
        {
          id: "treemap",
          label: "Visual Storage Treemap",
          short: "Mesin Rust Paralel",
          src: "/screenshots/treemap.png",
          desc: "Petakan 500rb+ file dalam hitungan detik untuk menemukan folder terbesar dan daftar 50 file raksasa yang memakan ruang SSD.",
        },
        {
          id: "tools",
          label: "Power & System Tools",
          short: "Performa & Termal OEM",
          src: "/screenshots/tools.png",
          desc: "Atur Mode Daya Windows, sinkron mode termal OEM Lenovo LOQ/Legion (Fn+Q), Auto-Booster, Widget HUD, dan Flush DNS cepat.",
        },
        {
          id: "privacy",
          label: "Privacy Tweaker",
          short: "14 Kontrol Aman HKCU",
          src: "/screenshots/privacy.png",
          desc: "Matikan iklan, telemetri, saran Bing di Start Menu, dan banner OneDrive di Explorer dengan opsi reset default 1-klik.",
        },
        {
          id: "palette",
          label: "Command Palette",
          short: "Pintasan Ctrl+K",
          src: "/screenshots/command-palette.jpg",
          desc: "Akses 27 perintah cepat dari keyboard: lompat ke halaman, cek kesehatan hardware, atau jalankan aksi sistem dalam milidetik.",
        },
        {
          id: "settings",
          label: "Pengaturan & Dark Mode",
          short: "Kustomisasi Penuh",
          src: "/screenshots/settings.png",
          desc: "Pilih 3 material gelap (Obsidian, Carbon OLED, Warm Graphite), 8 warna aksen + Custom Hex, dan Lite Mode hemat RAM.",
        },
      ],
    },
    pillars: {
      eyebrow: "ARSITEKTUR REKAYASA",
      title: "Dibangun dengan prinsip performa native.",
      subtitle:
        "Empat pilar teknis yang membuat MyDevice terasa instan sejak detik pertama dijalankan.",
      items: [
        {
          tag: "WIN32 / PDH",
          metric: "0.1–0.3% CPU",
          title: "Telemetri Hardware Langsung",
          desc: "Membaca metrik CPU, RAM, Disk, Jaringan, S.M.A.R.T., dan daya baterai langsung dari API kernel Windows tanpa layanan latar berat.",
          wide: true,
        },
        {
          tag: "SAFE CLEANER",
          metric: "Temp >24j",
          title: "Pembersih Aman & Dev Cache",
          desc: "Menargetkan sampah sementara berusia >24 jam serta cache npm, Cargo, Pip, dan Windows Update yang aman dibangun ulang.",
          wide: false,
        },
        {
          tag: "BLAKE3 + RAYON",
          metric: "Multi-Core",
          title: "Mesin Disk & Duplikat Paralel",
          desc: "Menggabungkan jwalk, rayon, dan hash kriptografis BLAKE3 di Rust untuk menemukan file raksasa dan duplikat dalam hitungan detik.",
          wide: false,
        },
        {
          tag: "LOCAL-FIRST",
          metric: "0% Tracking",
          title: "Keamanan & Privasi 100% Offline",
          desc: "Audit status keamanan perangkat, startup apps, dan koneksi aktif sepenuhnya di lokal PC Anda. Tanpa akun, tanpa iklan, tanpa cloud.",
          wide: true,
        },
      ],
    },
    compare: {
      eyebrow: "KOMPARASI EFISIENSI",
      title: "Bandingkan langsung jejak sistem & fiturnya.",
      subtitle:
        "Perbandingan teknis menyeluruh antara MyDevice (Rust & Tauri v2), pembersih komersial, dan utilitas berbasis Electron.",
      swipeHint: "← Geser tabel ke samping untuk melihat seluruh kolom →",
      summaryBars: [
        {
          title: "Ukuran Installer (Lebih Kecil Lebih Baik)",
          items: [
            { name: "MyDevice (Rust + Tauri v2)", value: "~4 MB", pct: 4, featured: true },
            { name: "Cleaner Komersial", value: "40 – 90 MB", pct: 55, featured: false },
            { name: "Utilitas Electron", value: "80 – 150 MB", pct: 95, featured: false },
          ],
        },
        {
          title: "RAM di System Tray (Lebih Kecil Lebih Baik)",
          items: [
            { name: "MyDevice (Auto-Trim)", value: "~18 MB", pct: 6, featured: true },
            { name: "Cleaner Komersial", value: "100 – 300 MB", pct: 60, featured: false },
            { name: "Utilitas Electron", value: "180 – 450 MB", pct: 96, featured: false },
          ],
        },
        {
          title: "Penggunaan Idle CPU (Lebih Kecil Lebih Baik)",
          items: [
            { name: "MyDevice (Win32 / PDH)", value: "0.1 – 0.3%", pct: 6, featured: true },
            { name: "Cleaner Komersial", value: "1 – 5% + svc", pct: 74, featured: false },
            { name: "Utilitas Electron", value: "1 – 4%", pct: 62, featured: false },
          ],
        },
      ],
      tableHeaders: [
        "Kriteria Teknis",
        "MyDevice",
        "Cleaner Komersial",
        "Utilitas Electron",
      ],
      rows: [
        ["Ukuran Installer", "~4 MB (NSIS, LTO)", "40 – 90 MB", "80 – 150 MB"],
        ["Ruang Disk Terpasang", "~9 MB", "120 – 280 MB", "250 – 450 MB"],
        ["Penggunaan Idle CPU", "~0.1 – 0.3% (Win32/PDH)", "1 – 5% + services", "1 – 4%"],
        ["RAM di Tray (Background)", "~18 MB (Auto-Trim)", "100 – 300 MB", "180 – 450 MB"],
        ["Waktu Cold Startup", "< 0.4 detik (Native)", "2 – 5 detik", "3 – 6 detik"],
        ["Layanan Latar / Bloat", "Tidak ada (On-Demand)", "Updater & tray service aktif terus", "Banyak helper Chromium"],
        ["Mesin Disk & Duplikat", "Rust (jwalk + BLAKE3 + rayon)", "Tertutup / Terbatas", "Single-threaded JS"],
        ["Safe & Developer Cleaner", "Temp >24j, Browser, npm, Cargo, Pip, WinUpdate", "Temp & Browser saja / Berbayar", "Jarang / Manual"],
        ["Telemetri Hardware & Daya", "Win32/PDH, S.M.A.R.T., Watt Baterai, Wake-Lock", "Dasar / Add-on Pro berbayar", "Polling berat"],
        ["Audit Keamanan & Privasi", "Built-in 100% Offline + Privacy Tweaker", "Bundle upsell antivirus", "Jarang tersedia"],
        ["Telemetri & Tracking", "0% (100% Lokal)", "Sering aktif secara default", "Bervariasi"],
        ["Iklan & Popup Upgrade", "Nol iklan selamanya", "Popup Pro & iklan rutin", "Kadang muncul"],
        ["UI, Tema & Pintasan", "Ctrl+K Palette, ID/EN, Dark/Light, 3 Material & 8 Aksen + Custom Hex", "UI lawas, tema terbatas", "UI modern, RAM boros"],
        ["Kode Sumber & Lisensi", "100% MIT Open Source (CI Terbuka)", "Closed Source / Freemium", "Bervariasi"],
      ],
    },
    faq: {
      eyebrow: "TRANSPARANSI & BANTUAN",
      title: "Pertanyaan yang sering diajukan.",
      trustTitle: "Audit Terbuka & Aman",
      trustDesc:
        "Seluruh kode sumber MyDevice dan proses build GitHub Actions CI tersedia secara publik di bawah lisensi MIT. Tidak ada biner tersembunyi atau koneksi pelacakan.",
      items: [
        {
          q: "Apakah MyDevice benar-benar gratis dan bebas iklan?",
          a: "Ya, 100% gratis di bawah lisensi MIT Open Source. Tidak ada iklan, tidak ada langganan Pro, dan tidak ada pengiriman data ke server luar.",
        },
        {
          q: "Kenapa Windows SmartScreen mungkin muncul saat install?",
          a: "Karena MyDevice adalah proyek independen open-source tanpa sertifikat code-signing komersial berbayar. Anda dapat memverifikasi seluruh source code dan build CI langsung di github.com/mosyahi/mydevice.",
        },
        {
          q: "Apa kebutuhan sistem minimumnya?",
          a: "Windows 10 (1809+) atau Windows 11 64-bit (x64) dengan WebView2 Runtime (sudah terpasang bawaan di Windows 11 dan sebagian besar Windows 10).",
        },
        {
          q: "Apakah fitur pembersih aman untuk file penting saya?",
          a: "Sangat aman. MyDevice hanya menargetkan file sementara (>24 jam) serta cache developer yang bisa dibangun ulang, dengan pratinjau lengkap sebelum Anda menekan tombol bersihkan.",
        },
      ],
    },
    ctaBottom: {
      title: "Ringankan Windows Anda hari ini.",
      subtitle: "Unduh installer native ~4 MB langsung dari GitHub Releases resmi.",
      button: "Unduh MyDevice",
      allReleases: "Changelog & Rilis",
    },
    footer: {
      partOf: "Bagian dari ekosistem",
      rights: "Dibangun oleh Mosyahi · Lisensi MIT.",
    },
  },
  en: {
    nav: {
      tour: "App Tour",
      architecture: "Architecture",
      compare: "Compare",
      faq: "FAQ",
      download: "Download",
      ecosystem: "mosyahi.my.id",
    },
    hero: {
      badge: "Rust + Tauri v2 · Windows 10/11 x64",
      titleLine1: "Windows utility,",
      titleAccent: "lean, fast & local.",
      subtitle:
        "Monitor hardware live, purge aged & developer caches safely, scan duplicates with BLAKE3, and audit local PC security — all inside a ~4 MB native installer with zero ads or telemetry.",
      ctaDownload: "Download for Windows",
      ctaGithub: "GitHub Source",
      ctaNote: "Free · MIT License · NSIS Installer (~4 MB) · No Account",
      githubStats: {
        starsLabel: "GitHub Stars",
        downloadsLabel: "Total Downloads",
        latestLabel: "Latest Release",
        licenseLabel: "Open Source",
        telemetryLabel: "Telemetry",
        loading: "…",
      },
      floatingCpu: "CPU 0.2% · RAM 18 MB",
      floatingEngine: "Rust BLAKE3 Engine",
    },
    ticker: [
      "Rust + Tauri v2 Native",
      "Installer ~4 MB (NSIS LTO)",
      "Tray RAM ~18 MB",
      "Idle CPU 0.1–0.3%",
      "BLAKE3 + Rayon Multi-Core",
      "0% Telemetry · 100% Offline",
      "MIT Open Source",
      "Windows 10/11 x64",
    ],
    tour: {
      eyebrow: "NATIVE APP TOUR",
      title: "Seven redesigned native views, zero bloat.",
      subtitle:
        "Select any module to inspect real MyDevice v3.4.0 captures on Windows 11. Includes English/Indonesian switching, Dark/Light themes, and a Ctrl+K Command Palette.",
      zoomHint: "Expand",
      items: [
        {
          id: "dashboard",
          label: "System Overview",
          short: "Native Win32 / PDH",
          src: "/screenshots/dashboard.png",
          desc: "Track live CPU, RAM, GPU gauge, network traffic, active processes, SSD storage, and 100/100 security posture in one clean view.",
        },
        {
          id: "storage",
          label: "Storage & Dev Cleaner",
          short: "Safe & Transparent",
          src: "/screenshots/storage.png",
          desc: "Safely clear Temp (>24h), browser caches, GPU shaders, npm/pnpm/Yarn, Cargo/Pip/uv/Gradle, and Windows Update with full previews.",
        },
        {
          id: "treemap",
          label: "Visual Storage Treemap",
          short: "Parallel Rust Engine",
          src: "/screenshots/treemap.png",
          desc: "Map 500k+ files in seconds to pinpoint the largest folders and top 50 space-hogging files across your SSD.",
        },
        {
          id: "tools",
          label: "Power & System Tools",
          short: "Performance & OEM Thermal",
          src: "/screenshots/tools.png",
          desc: "Switch Windows Power Plans, sync Lenovo LOQ/Legion OEM thermal modes (Fn+Q), toggle Auto-Booster, HUD widget, and Flush DNS.",
        },
        {
          id: "privacy",
          label: "Privacy Tweaker",
          short: "14 Safe HKCU Controls",
          src: "/screenshots/privacy.png",
          desc: "Disable ads, telemetry, Bing Start Menu search, and Explorer OneDrive banners with 1-click default reset.",
        },
        {
          id: "palette",
          label: "Command Palette",
          short: "Ctrl+K Shortcut",
          src: "/screenshots/command-palette.jpg",
          desc: "Trigger 27 quick commands from your keyboard: navigate views, inspect hardware health, or run system actions in milliseconds.",
        },
        {
          id: "settings",
          label: "Settings & Dark Mode",
          short: "Full Customization",
          src: "/screenshots/settings.png",
          desc: "Choose 3 dark surfaces (Obsidian, Carbon OLED, Warm Graphite), 8 accent presets + Custom Hex, and low-RAM Lite Mode.",
        },
      ],
    },
    pillars: {
      eyebrow: "ENGINEERING ARCHITECTURE",
      title: "Built around native performance.",
      subtitle:
        "Four core technical pillars that make MyDevice feel instantaneous from the very first launch.",
      items: [
        {
          tag: "WIN32 / PDH",
          metric: "0.1–0.3% CPU",
          title: "Direct Hardware Telemetry",
          desc: "Reads CPU, RAM, Disk, Network, S.M.A.R.T., and battery wattage directly from Windows kernel counters without heavy background daemons.",
          wide: true,
        },
        {
          tag: "SAFE CLEANER",
          metric: "Temp >24h",
          title: "Safe & Developer Cleaner",
          desc: "Targets only aged temporary files (>24h) and rebuildable npm, Cargo, Pip, and Windows Update caches.",
          wide: false,
        },
        {
          tag: "BLAKE3 + RAYON",
          metric: "Multi-Core",
          title: "Parallel Disk & Duplicate Engine",
          desc: "Combines jwalk, rayon, and cryptographic BLAKE3 hashing in Rust to pinpoint large files and duplicates in seconds.",
          wide: false,
        },
        {
          tag: "LOCAL-FIRST",
          metric: "0% Tracking",
          title: "100% Offline Security & Privacy",
          desc: "Audit security posture, startup items, and active connections strictly on-device. No accounts, no ads, no cloud.",
          wide: true,
        },
      ],
    },
    compare: {
      eyebrow: "EFFICIENCY COMPARISON",
      title: "Compare every metric side by side.",
      subtitle:
        "Comprehensive technical comparison of MyDevice (Rust & Tauri v2) versus commercial cleaners and Electron utilities.",
      swipeHint: "← Swipe table horizontally to view all columns →",
      summaryBars: [
        {
          title: "Installer Size (Smaller is Better)",
          items: [
            { name: "MyDevice (Rust + Tauri v2)", value: "~4 MB", pct: 4, featured: true },
            { name: "Commercial Cleaners", value: "40 – 90 MB", pct: 55, featured: false },
            { name: "Electron Utilities", value: "80 – 150 MB", pct: 95, featured: false },
          ],
        },
        {
          title: "Tray RAM Usage (Smaller is Better)",
          items: [
            { name: "MyDevice (Auto-Trim)", value: "~18 MB", pct: 6, featured: true },
            { name: "Commercial Cleaners", value: "100 – 300 MB", pct: 60, featured: false },
            { name: "Electron Utilities", value: "180 – 450 MB", pct: 96, featured: false },
          ],
        },
        {
          title: "Idle CPU Usage (Smaller is Better)",
          items: [
            { name: "MyDevice (Win32 / PDH)", value: "0.1 – 0.3%", pct: 6, featured: true },
            { name: "Commercial Cleaners", value: "1 – 5% + svc", pct: 74, featured: false },
            { name: "Electron Utilities", value: "1 – 4%", pct: 62, featured: false },
          ],
        },
      ],
      tableHeaders: [
        "Technical Criteria",
        "MyDevice",
        "Commercial Cleaners",
        "Electron Utilities",
      ],
      rows: [
        ["Installer Size", "~4 MB (NSIS, LTO)", "40 – 90 MB", "80 – 150 MB"],
        ["Installed Disk Footprint", "~9 MB", "120 – 280 MB", "250 – 450 MB"],
        ["Idle CPU Usage", "~0.1 – 0.3% (Win32/PDH)", "1 – 5% + services", "1 – 4%"],
        ["Background RAM (Tray)", "~18 MB (Auto-Trim)", "100 – 300 MB", "180 – 450 MB"],
        ["Cold Startup Speed", "< 0.4s Native", "2 – 5s", "3 – 6s"],
        ["Background Services / Bloat", "None (On-Demand)", "Always-on updater & tray services", "Multiple Chromium helpers"],
        ["Disk & Duplicate Engine", "Rust (jwalk + BLAKE3 + rayon)", "Proprietary / Limited", "Single-threaded JS"],
        ["Safe & Developer Cleaner", "Temp >24h, Browser, npm, Cargo, Pip, WinUpdate", "Temp & Browser only / Paid", "Rare / Manual"],
        ["Hardware & Power Telemetry", "Win32/PDH, S.M.A.R.T., Battery Wattage, Wake-Lock", "Basic / Paid Pro add-on", "Heavy polling"],
        ["Local Security & Privacy Audit", "Built-in 100% Offline + Privacy Tweaker", "Antivirus upsell bundle", "Rare"],
        ["Telemetry & Tracking", "0% (100% Local)", "Often enabled by default", "Varies"],
        ["Ads & Upgrade Popups", "Zero Ads Forever", "Frequent Pro popups", "Occasional"],
        ["UI, Themes & Keyboard", "Ctrl+K Palette, EN/ID, Dark/Light, 3 Surfaces & 8 Accents + Custom Hex", "Legacy UI, limited themes", "Modern UI, heavy RAM"],
        ["Source Code & License", "100% MIT Open Source (Auditable CI)", "Closed Source / Freemium", "Mixed"],
      ],
    },
    faq: {
      eyebrow: "TRANSPARENCY & FAQ",
      title: "Frequently asked questions.",
      trustTitle: "Open & Auditable",
      trustDesc:
        "Every line of MyDevice source code and GitHub Actions CI build is public under the MIT license. Zero hidden binaries or tracking endpoints.",
      items: [
        {
          q: "Is MyDevice really free with zero ads?",
          a: "Yes — 100% free under the MIT Open Source license. No ads, no Pro subscriptions, and zero external telemetry.",
        },
        {
          q: "Why might Windows SmartScreen appear on install?",
          a: "Because MyDevice is an independent open-source project without a paid commercial code-signing certificate. You can audit the full source and CI builds at github.com/mosyahi/mydevice.",
        },
        {
          q: "What are the minimum requirements?",
          a: "Windows 10 (1809+) or Windows 11 64-bit (x64) with WebView2 Runtime (pre-installed on Windows 11 and most Windows 10 systems).",
        },
        {
          q: "Is the cleaner safe for my personal files?",
          a: "Yes. It strictly targets aged temporary folders (>24h) and rebuildable developer caches with clear previews before deleting anything.",
        },
      ],
    },
    ctaBottom: {
      title: "Make Windows feel lighter today.",
      subtitle: "Grab the ~4 MB native installer straight from official GitHub Releases.",
      button: "Download MyDevice",
      allReleases: "Changelog & Releases",
    },
    footer: {
      partOf: "Part of the ecosystem",
      rights: "Built by Mosyahi · MIT License.",
    },
  },
} as const;
