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
        "Pantau hardware secara real-time, bersihkan cache aman & developer, pindai file duplikat dengan BLAKE3, dan audit keamanan PC Anda — semuanya dalam installer native ~3.7 MB tanpa iklan atau telemetri.",
      ctaDownload: "Unduh untuk Windows",
      ctaGithub: "Kode Sumber GitHub",
      ctaNote: "Gratis · Lisensi MIT · Installer NSIS (~3.7 MB) · Tanpa Akun",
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
    tour: {
      eyebrow: "TUR ANTARMUKA ASLI",
      title: "Lima modul terintegrasi, nol beban berlebih.",
      subtitle:
        "Klik modul di bawah untuk melihat tangkapan layar asli MyDevice di Windows 11. Mendukung Bahasa Indonesia/Inggris, tema Gelap/Terang, dan Command Palette Ctrl+K.",
      zoomHint: "Perbesar",
      items: [
        {
          id: "dashboard",
          label: "Dashboard Sistem",
          short: "Win32 / PDH Real-Time",
          src: "/screenshots/dashboard.png",
          desc: "Pantau beban CPU, RAM, GPU, disk, suhu, dan trafik jaringan secara live melalui Win32/PDH native dengan overhead hampir nol.",
        },
        {
          id: "storage",
          label: "Storage & Dev Cleaner",
          short: "Aman & Transparan",
          src: "/screenshots/storage.png",
          desc: "Bersihkan file Temp (>24 jam), cache browser, Windows Update, serta cache developer (npm, Cargo, Pip) lengkap dengan pratinjau ukuran.",
        },
        {
          id: "tools",
          label: "System Tools",
          short: "Power & Privacy",
          src: "/screenshots/tools.png",
          desc: "Ubah Power Plans instan, aktifkan Auto-Booster, cek kesehatan S.M.A.R.T., watt baterai, Wake-Lock Detective, dan Privacy Tweaker.",
        },
        {
          id: "palette",
          label: "Command Palette",
          short: "Pintasan Ctrl+K",
          src: "/screenshots/command-palette.png",
          desc: "Akses cepat dari keyboard: tekan Ctrl+K kapan saja untuk berpindah halaman atau menjalankan aksi sistem dalam hitungan milidetik.",
        },
        {
          id: "help",
          label: "Panduan & Updater",
          short: "Bilingual & Otomatis",
          src: "/screenshots/help.png",
          desc: "Panduan bawaan berbahasa Indonesia & Inggris disertai pengecek rilis GitHub otomatis tanpa perlu membuka browser.",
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
      title: "Bandingkan langsung jejak sistemnya.",
      subtitle:
        "Mengapa kombinasi Rust & Tauri v2 jauh lebih hemat dibanding pembersih komersial maupun aplikasi berbasis Electron.",
      cards: [
        {
          id: "mydevice",
          name: "MyDevice",
          subtitle: "Rust & Tauri v2 · MIT",
          featured: true,
          badge: "Terbaik",
          metrics: [
            { label: "Ukuran Installer", value: "~3.7 MB", pct: 6 },
            { label: "RAM di Tray", value: "~18 MB", pct: 8 },
            { label: "Idle CPU", value: "0.1–0.3%", pct: 7 },
          ],
          notes: [
            "100% Lokal, nol telemetri",
            "Tanpa iklan & popup upsell",
            "Mesin paralel Rust (BLAKE3)",
          ],
        },
        {
          id: "commercial",
          name: "Cleaner Komersial",
          subtitle: "Freemium / Berbayar",
          featured: false,
          badge: null,
          metrics: [
            { label: "Ukuran Installer", value: "40 – 90 MB", pct: 58 },
            { label: "RAM di Tray", value: "100 – 300 MB", pct: 62 },
            { label: "Idle CPU", value: "1 – 5% + svc", pct: 68 },
          ],
          notes: [
            "Sering membawa telemetri",
            "Popup upgrade & iklan rutin",
            "Kode sumber tertutup",
          ],
        },
        {
          id: "electron",
          name: "Utilitas Electron",
          subtitle: "Bundled Chromium JS",
          featured: false,
          badge: null,
          metrics: [
            { label: "Ukuran Installer", value: "80 – 150 MB", pct: 95 },
            { label: "RAM di Tray", value: "180 – 450 MB", pct: 96 },
            { label: "Idle CPU", value: "1 – 4%", pct: 58 },
          ],
          notes: [
            "Bervariasi antar vendor",
            "Konsumsi RAM sangat besar",
            "Pemindaian JS single-thread",
          ],
        },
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
      subtitle: "Unduh installer native ~3.7 MB langsung dari GitHub Releases resmi.",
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
        "Monitor hardware live, purge aged & developer caches safely, scan duplicates with BLAKE3, and audit local PC security — all inside a ~3.7 MB native installer with zero ads or telemetry.",
      ctaDownload: "Download for Windows",
      ctaGithub: "GitHub Source",
      ctaNote: "Free · MIT License · NSIS Installer (~3.7 MB) · No Account",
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
    tour: {
      eyebrow: "NATIVE APP TOUR",
      title: "Five focused modules, zero bloat.",
      subtitle:
        "Select any module to inspect real Windows 11 captures. Includes English/Indonesian switching, Dark/Light themes, and a Ctrl+K Command Palette.",
      zoomHint: "Expand",
      items: [
        {
          id: "dashboard",
          label: "System Overview",
          short: "Native Win32 / PDH",
          src: "/screenshots/dashboard.png",
          desc: "Track live CPU, RAM, GPU, disk, thermals, and network activity via native Win32/PDH APIs with near-zero overhead.",
        },
        {
          id: "storage",
          label: "Storage & Dev Cleaner",
          short: "Safe & Transparent",
          src: "/screenshots/storage.png",
          desc: "Safely clear Temp (>24h), browser caches, Windows Update, and developer caches (npm, Cargo, Pip) with full size previews.",
        },
        {
          id: "tools",
          label: "System Tools",
          short: "Power & Privacy",
          src: "/screenshots/tools.png",
          desc: "Switch Power Plans instantly, toggle Auto-Booster, inspect S.M.A.R.T. health, live battery wattage, Wake-Lock Detective & Privacy Tweaker.",
        },
        {
          id: "palette",
          label: "Command Palette",
          short: "Ctrl+K Shortcut",
          src: "/screenshots/command-palette.png",
          desc: "Stay keyboard-first: press Ctrl+K anywhere to jump to modules or trigger quick system actions in milliseconds.",
        },
        {
          id: "help",
          label: "Guide & Updater",
          short: "Bilingual & Auto",
          src: "/screenshots/help.png",
          desc: "Built-in English & Indonesian guide paired with an automatic GitHub release update checker.",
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
      title: "See the real system footprint.",
      subtitle:
        "How native Rust & Tauri v2 stacks up against commercial cleaners and Electron utilities.",
      cards: [
        {
          id: "mydevice",
          name: "MyDevice",
          subtitle: "Rust & Tauri v2 · MIT",
          featured: true,
          badge: "Best",
          metrics: [
            { label: "Installer Size", value: "~3.7 MB", pct: 6 },
            { label: "Tray RAM", value: "~18 MB", pct: 8 },
            { label: "Idle CPU", value: "0.1–0.3%", pct: 7 },
          ],
          notes: [
            "100% Local, zero telemetry",
            "No ads or upsell popups",
            "Parallel Rust BLAKE3 engine",
          ],
        },
        {
          id: "commercial",
          name: "Commercial Cleaners",
          subtitle: "Freemium / Paid",
          featured: false,
          badge: null,
          metrics: [
            { label: "Installer Size", value: "40 – 90 MB", pct: 58 },
            { label: "Tray RAM", value: "100 – 300 MB", pct: 62 },
            { label: "Idle CPU", value: "1 – 5% + svc", pct: 68 },
          ],
          notes: [
            "Telemetry often bundled",
            "Frequent upsells & ads",
            "Closed proprietary source",
          ],
        },
        {
          id: "electron",
          name: "Electron Utilities",
          subtitle: "Bundled Chromium JS",
          featured: false,
          badge: null,
          metrics: [
            { label: "Installer Size", value: "80 – 150 MB", pct: 95 },
            { label: "Tray RAM", value: "180 – 450 MB", pct: 96 },
            { label: "Idle CPU", value: "1 – 4%", pct: 58 },
          ],
          notes: [
            "Varies across vendors",
            "Heavy background RAM",
            "Single-threaded JS scanning",
          ],
        },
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
      subtitle: "Grab the ~3.7 MB native installer straight from official GitHub Releases.",
      button: "Download MyDevice",
      allReleases: "Changelog & Releases",
    },
    footer: {
      partOf: "Part of the ecosystem",
      rights: "Built by Mosyahi · MIT License.",
    },
  },
} as const;
