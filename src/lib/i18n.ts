export type Lang = "id" | "en";

export const MYDEVICE_COPY = {
  id: {
    nav: {
      features: "Fitur",
      screenshots: "Tampilan",
      benchmark: "Performa",
      faq: "FAQ",
      download: "Unduh Gratis",
      ecosystem: "mosyahi.my.id",
    },
    hero: {
      badge: "Windows 10 / 11 x64 · Rust & Tauri v2 · MIT Open Source",
      titleLine1: "Monitor Sistem, Pembersih &",
      titleAccent: "Keamanan Windows",
      titleLine2: "dalam 3.7 MB.",
      subtitle:
        "Utilitas desktop Windows open-source yang ultra-ringan, 100% lokal tanpa iklan atau telemetri. Menggabungkan live hardware monitoring, pembersih aman & developer cache, mesin duplikat BLAKE3, hingga audit keamanan lokal.",
      ctaDownload: "Unduh untuk Windows",
      ctaGithub: "Lihat di GitHub",
      ctaNote: "Gratis selamanya · Installer NSIS (~3.7 MB) · Tanpa akun",
      stats: [
        { value: "~3.7 MB", label: "Ukuran Installer" },
        { value: "~18 MB", label: "RAM di Tray" },
        { value: "0.1–0.3%", label: "Idle CPU (PDH)" },
        { value: "0%", label: "Telemetri & Iklan" },
      ],
    },
    screenshots: {
      eyebrow: "ANTARMUKA ASLI",
      title: "Bersih, Cepat & Dirancang untuk Power User",
      subtitle:
        "Jelajahi tampilan asli MyDevice di Windows — mendukung Bahasa Indonesia & Inggris, Dark/Light mode, 4 warna aksen, dan Command Palette Ctrl+K.",
      items: [
        {
          id: "dashboard",
          label: "Dashboard Sistem",
          src: "/screenshots/dashboard.png",
          desc: "Pantau CPU, RAM, GPU, disk, suhu, dan jaringan secara real-time lewat Win32/PDH native dengan beban CPU hampir nol.",
        },
        {
          id: "storage",
          label: "Storage & Dev Cleaner",
          src: "/screenshots/storage.png",
          desc: "Bersihkan Temp (>24 jam), cache browser, Windows Update, serta cache developer (npm, Cargo, Pip) secara aman.",
        },
        {
          id: "tools",
          label: "System Tools",
          src: "/screenshots/tools.png",
          desc: "Atur Power Plans, Auto-Booster, cek kesehatan S.M.A.R.T., watt baterai real-time, Wake-Lock Detective & Privacy Tweaker.",
        },
        {
          id: "palette",
          label: "Command Palette",
          src: "/screenshots/command-palette.png",
          desc: "Tekan Ctrl+K kapan saja untuk melompat ke modul mana pun atau menjalankan aksi cepat langsung dari keyboard.",
        },
        {
          id: "help",
          label: "Panduan & Update",
          src: "/screenshots/help.png",
          desc: "Panduan bawaan lengkap dalam Bahasa Indonesia & Inggris plus pengecek rilis GitHub otomatis.",
        },
      ],
    },
    features: {
      eyebrow: "FITUR UNGGULAN",
      title: "Satu Aplikasi Native Menggantikan Lima Utilitas Berat",
      subtitle:
        "Dibangun dari nol menggunakan backend Rust untuk kecepatan disk tingkat sistem dan antarmuka modern yang responsif.",
      items: [
        {
          tag: "WIN32 / PDH",
          title: "Live Hardware Monitor",
          desc: "Telemetri real-time CPU, RAM, Disk, Jaringan, S.M.A.R.T., dan daya baterai dengan konsumsi idle CPU hanya 0.1–0.3%.",
        },
        {
          tag: "SAFE CLEANER",
          title: "Pembersih Aman & Dev Cache",
          desc: "Hanya menghapus file aman (Temp >24 jam, browser cache, npm, Cargo, Pip, Windows Update) tanpa merusak sistem.",
        },
        {
          tag: "BLAKE3 + RAYON",
          title: "Mesin Disk & Duplikat Rust",
          desc: "Pemindaian paralel multi-core menggunakan jwalk, BLAKE3, dan rayon untuk menemukan file besar & duplikat dalam hitungan detik.",
        },
        {
          tag: "SYSTEM TOOLS",
          title: "Power Plan, Booster & Privacy",
          desc: "Ganti Power Plan instan, Wake-Lock Detective, Auto-Booster, serta kontrol privasi Windows dalam satu tempat.",
        },
        {
          tag: "SECURITY CENTER",
          title: "Audit Keamanan Lokal",
          desc: "Periksa status keamanan perangkat, aplikasi startup, koneksi mencurigakan, dan kesehatan sistem 100% secara offline.",
        },
        {
          tag: "CTRL + K",
          title: "Command Palette & Bilingual",
          desc: "Navigasi super cepat via keyboard (Ctrl+K), dukungan penuh ID/EN, Dark/Light mode, serta 4 pilihan warna aksen.",
        },
      ],
    },
    benchmark: {
      eyebrow: "PERBANDINGAN PERFORMA",
      title: "Kenapa Rust & Tauri v2 Jauh Lebih Ringan?",
      subtitle:
        "Aplikasi cleaner komersial sering menanam iklan & layanan latar belakang berat, sedangkan aplikasi Electron memakan ratusan MB RAM.",
      columns: ["Metrik", "MyDevice v3.0.1", "Cleaner Komersial", "Utilitas Electron"],
      rows: [
        ["Ukuran Installer", "~3.7 MB (NSIS, LTO)", "40 – 90 MB", "80 – 150 MB"],
        ["Idle CPU", "~0.1 – 0.3% (Win32/PDH)", "1 – 5% + services", "1 – 4%"],
        ["Background RAM (Tray)", "~18 MB (Auto-Trim)", "100 – 300 MB", "180 – 450 MB"],
        ["Telemetri / Tracking", "Tidak Ada (100% Lokal)", "Sering disertakan", "Bervariasi"],
        ["Iklan & Popup Upsell", "Nol / Bebas Iklan", "Sering muncul", "Jarang"],
        ["Mesin Disk & Duplikat", "Rust (jwalk + BLAKE3 + rayon)", "Tertutup", "Single-threaded JS"],
        ["Lisensi", "MIT Open Source", "Berbayar / Freemium", "Bervariasi"],
      ],
    },
    faq: {
      eyebrow: "KEAMANAN & PERTANYAAN UMUM",
      title: "Transparan, Aman & 100% Open Source",
      items: [
        {
          q: "Apakah MyDevice benar-benar gratis dan tanpa iklan?",
          a: "Ya, 100% gratis di bawah lisensi MIT Open Source. Tidak ada iklan, tidak ada popup upgrade Pro, dan tidak ada pengumpulan data telemetri.",
        },
        {
          q: "Kenapa Windows SmartScreen mungkin muncul saat instalasi?",
          a: "Karena MyDevice adalah proyek indie open-source tanpa sertifikat code-signing komersial berbayar. Seluruh kode sumber dan build GitHub Actions CI dapat diaudit secara terbuka di github.com/mosyahi/mydevice.",
        },
        {
          q: "Apa spesifikasi minimum untuk menjalankan MyDevice?",
          a: "Windows 10 (1809+) atau Windows 11 64-bit (x64) dengan WebView2 Runtime (sudah terpasang bawaan di Windows 11 dan mayoritas Windows 10).",
        },
        {
          q: "Apakah aman menggunakan fitur Safe & Developer Cleaner?",
          a: "Sangat aman. MyDevice hanya menargetkan folder sementara berusia >24 jam serta cache paket developer yang dapat dibangun ulang, dengan pratinjau ukuran sebelum dihapus.",
        },
      ],
    },
    ctaBottom: {
      title: "Siap Membuat Windows Anda Lebih Ringan & Terpantau?",
      subtitle: "Unduh installer ~3.7 MB langsung dari rilis resmi GitHub dan rasakan kecepatan native Rust.",
      button: "Unduh MyDevice Sekarang",
      allReleases: "Semua Rilis & Changelog",
    },
    footer: {
      partOf: "Bagian dari ekosistem produk digital",
      rights: "Dirancang & dibangun oleh Mosyahi · Lisensi MIT.",
    },
  },
  en: {
    nav: {
      features: "Features",
      screenshots: "Interface",
      benchmark: "Benchmark",
      faq: "FAQ",
      download: "Download Free",
      ecosystem: "mosyahi.my.id",
    },
    hero: {
      badge: "Windows 10 / 11 x64 · Rust & Tauri v2 · MIT Open Source",
      titleLine1: "Windows System Monitor,",
      titleAccent: "Cleaner & Security",
      titleLine2: "in 3.7 MB.",
      subtitle:
        "Ultra-lightweight open-source Windows desktop utility — 100% local with zero ads and zero telemetry. Combines live hardware monitoring, safe & developer cache cleaning, a BLAKE3 duplicate engine, and local security auditing.",
      ctaDownload: "Download for Windows",
      ctaGithub: "View on GitHub",
      ctaNote: "Free forever · NSIS Installer (~3.7 MB) · No account required",
      stats: [
        { value: "~3.7 MB", label: "Installer Size" },
        { value: "~18 MB", label: "Tray RAM" },
        { value: "0.1–0.3%", label: "Idle CPU (PDH)" },
        { value: "0%", label: "Telemetry & Ads" },
      ],
    },
    screenshots: {
      eyebrow: "NATIVE INTERFACE",
      title: "Crisp, Fast & Crafted for Power Users",
      subtitle:
        "Explore real MyDevice screenshots on Windows — featuring full English & Indonesian support, Dark/Light themes, 4 accent colors, and Ctrl+K Command Palette.",
      items: [
        {
          id: "dashboard",
          label: "System Overview",
          src: "/screenshots/dashboard.png",
          desc: "Monitor CPU, RAM, GPU, disks, thermals, and network live via native Win32/PDH with near-zero CPU overhead.",
        },
        {
          id: "storage",
          label: "Storage & Dev Cleaner",
          src: "/screenshots/storage.png",
          desc: "Safely reclaim space from Temp (>24h), browser caches, Windows Update, and developer caches (npm, Cargo, Pip).",
        },
        {
          id: "tools",
          label: "System Tools",
          src: "/screenshots/tools.png",
          desc: "Switch Power Plans, run Auto-Booster, inspect S.M.A.R.T. health, live battery wattage, Wake-Lock Detective & Privacy Tweaker.",
        },
        {
          id: "palette",
          label: "Command Palette",
          src: "/screenshots/command-palette.png",
          desc: "Hit Ctrl+K anywhere to jump to any module or trigger quick system actions without leaving your keyboard.",
        },
        {
          id: "help",
          label: "Guide & Updater",
          src: "/screenshots/help.png",
          desc: "Built-in bilingual documentation (EN/ID) paired with an automatic GitHub release update checker.",
        },
      ],
    },
    features: {
      eyebrow: "CORE CAPABILITIES",
      title: "One Native App Replaces Five Bloated Utilities",
      subtitle:
        "Engineered from the ground up with a Rust backend for bare-metal disk performance and a fluid modern desktop UI.",
      items: [
        {
          tag: "WIN32 / PDH",
          title: "Live Hardware Monitor",
          desc: "Real-time CPU, RAM, Disk, Network, S.M.A.R.T., and battery wattage telemetry using only 0.1–0.3% idle CPU.",
        },
        {
          tag: "SAFE CLEANER",
          title: "Safe & Developer Cleaner",
          desc: "Safely purges Temp (>24h), browser caches, npm, Cargo, Pip, and Windows Update leftovers with zero system risk.",
        },
        {
          tag: "BLAKE3 + RAYON",
          title: "Rust Disk & Duplicate Engine",
          desc: "Multi-core parallel scanning powered by jwalk, BLAKE3, and rayon to locate large files & duplicates in seconds.",
        },
        {
          tag: "SYSTEM TOOLS",
          title: "Power Plans, Booster & Privacy",
          desc: "Instant Power Plan switching, Wake-Lock Detective, Auto-Booster, and Windows privacy controls in one dashboard.",
        },
        {
          tag: "SECURITY CENTER",
          title: "Local Security Auditing",
          desc: "Audit device security posture, startup items, suspicious connections, and system integrity 100% locally.",
        },
        {
          tag: "CTRL + K",
          title: "Command Palette & Bilingual",
          desc: "Keyboard-first navigation (Ctrl+K), native EN/ID localization, Dark/Light themes, and 4 customizable accents.",
        },
      ],
    },
    benchmark: {
      eyebrow: "PERFORMANCE BENCHMARK",
      title: "Why Rust & Tauri v2 Outperforms Legacy Utilities",
      subtitle:
        "Commercial cleaners bundle ads and heavy background services, while Electron apps consume hundreds of megabytes of RAM.",
      columns: ["Metric", "MyDevice v3.0.1", "Commercial Cleaners", "Electron Utilities"],
      rows: [
        ["Installer Size", "~3.7 MB (NSIS, LTO)", "40 – 90 MB", "80 – 150 MB"],
        ["Idle CPU", "~0.1 – 0.3% (Win32/PDH)", "1 – 5% + services", "1 – 4%"],
        ["Background RAM (Tray)", "~18 MB (Auto-Trim)", "100 – 300 MB", "180 – 450 MB"],
        ["Telemetry / Tracking", "None (100% Local)", "Often included", "Varies"],
        ["Ads / Upsell Popups", "Zero Ads", "Frequent", "Rare"],
        ["Disk & Duplicate Engine", "Rust (jwalk + BLAKE3 + rayon)", "Proprietary", "Single-threaded JS"],
        ["License", "MIT Open Source", "Closed / Freemium", "Varies"],
      ],
    },
    faq: {
      eyebrow: "SAFETY & FAQ",
      title: "Transparent, Local & 100% Open Source",
      items: [
        {
          q: "Is MyDevice really free with zero ads?",
          a: "Yes — 100% free under the MIT Open Source license. No ads, no Pro upsells, and zero telemetry or cloud tracking.",
        },
        {
          q: "Why might Windows SmartScreen appear on first install?",
          a: "MyDevice is an independent open-source project without a paid commercial code-signing certificate. Every line of source code and GitHub Actions CI build is publicly auditable at github.com/mosyahi/mydevice.",
        },
        {
          q: "What are the system requirements?",
          a: "Windows 10 (1809+) or Windows 11 64-bit (x64) with Microsoft WebView2 Runtime (pre-installed on Windows 11 and most Windows 10 systems).",
        },
        {
          q: "Is the Safe & Developer Cleaner safe to use?",
          a: "Yes. It strictly targets aged temporary files (>24h) and rebuildable developer caches (npm, Cargo, Pip) with full size previews before cleaning.",
        },
      ],
    },
    ctaBottom: {
      title: "Ready to Make Your Windows Leaner & Faster?",
      subtitle: "Download the ~3.7 MB installer straight from official GitHub Releases and experience native Rust speed.",
      button: "Download MyDevice Now",
      allReleases: "All Releases & Changelog",
    },
    footer: {
      partOf: "Part of the digital product ecosystem",
      rights: "Designed & engineered by Mosyahi · MIT License.",
    },
  },
} as const;
