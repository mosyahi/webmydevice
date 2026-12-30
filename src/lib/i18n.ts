export type Lang = "id" | "en";

export interface ThreadsComment {
  id: string;
  handle: string;
  tier: 1 | 2;
  featured?: boolean;
  highlightMetric?: { id: string; en: string };
  tag?: { id: string; en: string };
  quote: string;
  avatarBg: string;
}

export const THREADS_TESTIMONIALS: ThreadsComment[] = [
  // Tier 1 — Featured Spotlights (2)
  {
    id: "t1-1",
    handle: "@thatsana****",
    tier: 1,
    featured: true,
    highlightMetric: {
      id: "Free 25 GB → 50 GB",
      en: "Free 25 GB → 50 GB",
    },
    tag: { id: "Storage, RAM & Gaming", en: "Storage, RAM & Gaming" },
    quote:
      "Gokill bang, storage gua dari sisa 25 GB, sekarang free 50 GB, kangen bgt sama warna biru entuh di C: 😭👍 Ram juga langsung lega, main Sims jadi agak cepet loading screennya 😭...",
    avatarBg: "#bbf7d0",
  },
  {
    id: "t1-2",
    handle: "@hushpar****",
    tier: 1,
    featured: true,
    highlightMetric: {
      id: "CPU 90°C → 70°C Stabil",
      en: "CPU 90°C → 70°C Stable",
    },
    tag: { id: "Benchmark & Termal", en: "Benchmark & Thermals" },
    quote:
      "gila sih ini, abis test benchmark abis cleaning everything needed pake apps ini, suhu gue main game yg sebelumnya the witcher III remastered CPU kena di 90° terus, ini cuma 70° jir stabil. gila sih ngaruh ampe kesitu...",
    avatarBg: "#fed7aa",
  },
  // Tier 1 — Main Cards (8)
  {
    id: "t1-3",
    handle: "@dhanny.m****",
    tier: 1,
    tag: { id: "Dashboard & Ringan", en: "Dashboard & Lightweight" },
    quote:
      "wah beneran enteng, keren juga dashboardnya. makasih gan.. recomended 👍👍",
    avatarBg: "#a5f3fc",
  },
  {
    id: "t1-4",
    handle: "@mjulianto****",
    tier: 1,
    tag: { id: "Pujian", en: "Praise" },
    quote:
      "luar biasa, very powerfull, thanks atas karyanya, semoga sehat dan semoga selalu sukses",
    avatarBg: "#fef08a",
  },
  {
    id: "t1-5",
    handle: "@randy****",
    tier: 1,
    tag: { id: "Worth It", en: "Worth It" },
    quote:
      "Wah klo mslah driver nah dah beda cerita wkwkwk, tp ni bner² worth sh bang. Big thanks 👏🏻",
    avatarBg: "#ddd6fe",
  },
  {
    id: "t1-6",
    handle: "@boundlev****",
    tier: 1,
    tag: { id: "Terbantu", en: "Helpful" },
    quote: "terimakasih banget bang sudah sangat membantu",
    avatarBg: "#fecdd3",
  },
  {
    id: "t1-7",
    handle: "@fizz****",
    tier: 1,
    tag: { id: "Donasi", en: "Supporter" },
    quote: "bangg aku dah donett, makasi banyakkk",
    avatarBg: "#faae2b",
  },
  {
    id: "t1-8",
    handle: "@lapoyotakp****",
    tier: 1,
    tag: { id: "Fitur Favorit", en: "Favorite Feature" },
    quote: "ini dia fitur paling dahsyat 😂",
    avatarBg: "#bae6fd",
  },
  {
    id: "t1-9",
    handle: "@ekoic****",
    tier: 1,
    tag: { id: "Apresiasi", en: "Appreciation" },
    quote: "Mantapp mas, makasih yaa... Sukses selalu 🙏",
    avatarBg: "#bbf7d0",
  },
  {
    id: "t1-10",
    handle: "@this_****",
    tier: 1,
    tag: { id: "Rust Ringan", en: "Lightweight Rust" },
    quote: "aku suka app based rust yang super ringan 🤩",
    avatarBg: "#fed7aa",
  },
  // Tier 2 — Community Support & Enthusiasm (16)
  {
    id: "t2-1",
    handle: "@ulw****",
    tier: 2,
    tag: { id: "Dukungan", en: "Support" },
    quote:
      "Semangat bang..semoga terus berkembang. Maaf blm bisa instal dan kasih feedback",
    avatarBg: "#ddd6fe",
  },
  {
    id: "t2-2",
    handle: "@andyvand****",
    tier: 2,
    tag: { id: "Sesama Dev", en: "Fellow Dev" },
    quote:
      "Aku lagi garap ginian juga tak integrasikan di muse. Kok tiba-tiba aja nemu post ini, bisa jadi inspirasi nih. Tp stack ku di GO. Makasi bang...",
    avatarBg: "#bae6fd",
  },
  {
    id: "t2-3",
    handle: "@aburizalf****",
    tier: 2,
    tag: { id: "Rust Ecosystem", en: "Rust Ecosystem" },
    quote:
      "Rust yang gue pake di pc sekarang Maddify,Arkane,RustyRar k task manager enteng bener",
    avatarBg: "#fed7aa",
  },
  {
    id: "t2-4",
    handle: "@rudys****",
    tier: 2,
    quote: "Wajib dicoba nih 🤩",
    avatarBg: "#fef08a",
  },
  {
    id: "t2-5",
    handle: "@fajar.fam****",
    tier: 2,
    quote: "Sepertinya wajib coba nih",
    avatarBg: "#bbf7d0",
  },
  {
    id: "t2-6",
    handle: "@adityafak****",
    tier: 2,
    quote: "bagus nih, nitip jejak, thanks bang",
    avatarBg: "#a5f3fc",
  },
  {
    id: "t2-7",
    handle: "@akb****",
    tier: 2,
    quote: "wah menarik bang, nanti saya coba. terimakasih bang",
    avatarBg: "#fecdd3",
  },
  {
    id: "t2-8",
    handle: "@ngk.s****",
    tier: 2,
    quote: "Wah pulang kerja boleh nih dicoba",
    avatarBg: "#ddd6fe",
  },
  {
    id: "t2-9",
    handle: "@likalikula****",
    tier: 2,
    quote: "Noted bang. Ijin download yaa",
    avatarBg: "#fef08a",
  },
  {
    id: "t2-10",
    handle: "@lupaj****",
    tier: 2,
    quote: "Izin save dulu. Ntr dites pas buka laptop",
    avatarBg: "#bae6fd",
  },
  {
    id: "t2-11",
    handle: "@arya****",
    tier: 2,
    quote: "Ty bg ijin coba 🙏",
    avatarBg: "#bbf7d0",
  },
  {
    id: "t2-12",
    handle: "@sudutna****",
    tier: 2,
    quote: "menarik nih",
    avatarBg: "#fed7aa",
  },
  {
    id: "t2-13",
    handle: "@halloabd****",
    tier: 2,
    quote: "Izin make bang",
    avatarBg: "#a5f3fc",
  },
  {
    id: "t2-14",
    handle: "@joki_dead_rails_dan_blox_****",
    tier: 2,
    quote: "Jejak bang, terimakasih",
    avatarBg: "#fecdd3",
  },
  {
    id: "t2-15",
    handle: "@naimmave****",
    tier: 2,
    tag: { id: "Tanya file hibernate", en: "Asked about hibernate file" },
    quote: "Josjis",
    avatarBg: "#fef08a",
  },
  {
    id: "t2-16",
    handle: "@egi_cahya****",
    tier: 2,
    quote: 'Aamiin mas. Siap" terima kasih ya mas.',
    avatarBg: "#ddd6fe",
  },
];

export const MYDEVICE_COPY = {
  id: {
    nav: {
      tour: "Tur Aplikasi",
      architecture: "Arsitektur",
      compare: "Komparasi",
      reviews: "Ulasan",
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
    releaseStats: {
      badge: "DATA & TRANSPARANSI",
      title: "Statistik Unduhan Rilis & Komposisi",
      subtitle:
        "Angka unduhan nyata dari 6 rilis terbaru GitHub Releases beserta komposisi teknologi inti MyDevice.",
      downloadsTitle: "Unduhan Rilis MyDevice (GitHub)",
      downloadsSub: "Total unduhan lintas rilis terbaru",
      liveApi: "LIVE API",
      stackTitle: "Komposisi Teknologi MyDevice",
      stackBars: [
        { label: "Rust Native & Win32/PDH", pct: 95, color: "#fed7aa" },
        { label: "Tauri v2 & TypeScript UI", pct: 88, color: "#bae6fd" },
        { label: "Keamanan & Audit Offline", pct: 100, color: "#bbf7d0" },
        { label: "Gratis & MIT Open Source", pct: 100, color: "#ddd6fe" },
      ],
      releasesLabel: "Total Rilis",
      starsLabel: "Total Stars",
      viewReleases: "Lihat Semua Rilis di GitHub",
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
        ["RAM di System Tray", "~18 MB (Auto-Trim & Lite Mode)", "100 – 300 MB", "180 – 450 MB"],
        ["Waktu Cold Startup", "< 0.4 detik (Native Rust)", "2 – 5 detik", "3 – 6 detik"],
        ["Layanan Latar / Bloat", "Tidak ada (100% On-Demand)", "Updater & tray service aktif terus", "Banyak helper Chromium"],
        ["Visual Storage Treemap", "Built-in Rust Paralel (500rb+ file dalam detik)", "Berbayar / Aplikasi terpisah", "Lambat pada folder besar"],
        ["Mesin Pencari Duplikat", "Rust (jwalk + BLAKE3 + rayon Multi-Core)", "Tertutup / Terbatas", "Single-threaded JS"],
        ["Safe & Developer Cleaner", "Temp >24j, Browser, GPU Shader, npm/pnpm/Yarn, Cargo/Pip/uv/Gradle, WinUpdate", "Temp & Browser saja / Berbayar", "Jarang / Manual"],
        ["Pengunci File & Winget Updater", "Built-in File Lock Hunter + Winget App Updater", "Add-on Pro / Tidak ada", "Tidak tersedia"],
        ["Process Manager & Dev Port Killer", "Monitor Proses RAM/CPU + Dev Port Killer", "Monitor dasar saja", "Jarang tersedia"],
        ["Kontrol Daya & Mode Termal OEM", "Overlay Daya Windows + Lenovo LOQ/Legion Fn+Q WMI", "Tidak ada", "Tidak ada"],
        ["Auto-Booster Game & Mini HUD Widget", "Otomatis Performa Maks + Widget HUD Desktop", "Mode game berbayar / iklan", "Jarang tersedia"],
        ["Telemetri Hardware & Daya", "Win32/PDH, S.M.A.R.T., Suhu, Watt Baterai, Wake-Lock", "Dasar / Add-on Pro berbayar", "Polling berat"],
        ["Privacy Tweaker Windows", "14 Kontrol Aman HKCU + Skor Privasi + Reset 1-Klik", "Risiko tinggi / Berbayar", "Jarang tersedia"],
        ["Audit Keamanan & Export Laporan", "Skor Keamanan 100/100 Offline + Export HTML Report", "Bundle upsell antivirus", "Tidak tersedia"],
        ["Telemetri & Tracking", "0% (100% Lokal Tanpa Cloud)", "Sering aktif secara default", "Bervariasi"],
        ["Iklan & Popup Upgrade", "Nol iklan & nol paywall selamanya", "Popup Pro & iklan rutin", "Kadang muncul"],
        ["UI, Kustomisasi & Pintasan", "Ctrl+K (27 perintah), ID/EN, Light/Dark, 3 Material & 8 Aksen + Custom Hex", "UI lawas, tema terbatas", "UI modern, RAM boros"],
        ["Kode Sumber & Lisensi", "100% MIT Open Source (CI GitHub Actions Terbuka)", "Closed Source / Freemium", "Bervariasi"],
      ],
    },
    reviews: {
      eyebrow: "KOMENTAR THREADS",
      title: "Kata pengguna nyata di Threads.",
      subtitle:
        "Kumpulan testimoni asli, hasil uji coba storage & suhu CPU, serta dukungan komunitas untuk MyDevice.",
      privacyNote:
        "Demi privasi, 4 karakter terakhir setiap username disensor (****).",
      sourceBadge: "Threads",
      countBadge: "26 Komentar",
      pauseHint: "Arahkan kursor ke kartu untuk menjeda",
    },
    saweria: {
      eyebrow: "DUKUNGAN SAWERIA",
      liveBadge: "LIVE",
      title: "Terima kasih para pendukung!",
      subtitle:
        "Setiap dukungan membantu biaya domain, fitur baru, dan menjaga aplikasi tetap gratis tanpa iklan. Donasi baru masuk otomatis via webhook resmi Saweria.",
      privacyNote: "Nama donatur disensor sebagian demi privasi.",
      totalLabel: "Total Dukungan",
      countLabel: "Pendukung",
      rankingTitle: "Papan Ranking",
      rankingBadge: "TOP 5",
      recentTitle: "Pesan Dukungan Terbaru",
      swipeHint: "← Geser ke samping →",
      timesUnit: "x sawer",
      ctaBtn: "Traktir di Saweria",
      showAll: "Lihat Semua Dukungan",
      showLess: "Tampilkan Ringkas",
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
          a: "Ya, 100% gratis selamanya di bawah lisensi MIT Open Source. Tidak ada iklan, tidak ada langganan Pro, tidak ada akun wajib, dan nol pengiriman data ke server luar.",
        },
        {
          q: "Kenapa Windows SmartScreen mungkin muncul saat install?",
          a: "Karena MyDevice adalah proyek independen open-source tanpa sertifikat code-signing komersial berbayar. Anda bisa memverifikasi kode sumber dan seluruh build GitHub Actions CI di github.com/mosyahi/mydevice.",
        },
        {
          q: "Apa kebutuhan sistem minimumnya?",
          a: "Windows 10 (1809+) atau Windows 11 64-bit (x64) dengan Microsoft Edge WebView2 Runtime (sudah terpasang bawaan di Windows 11 dan sebagian besar sistem Windows 10).",
        },
        {
          q: "Apakah Safe & Developer Cleaner aman untuk file pribadi dan login browser?",
          a: "Sangat aman. Pembersih hanya menargetkan file sementara berusia >24 jam, cache gambar/skrip browser (login, cookies & bookmark tetap aman), serta cache developer (npm, pnpm, Yarn, Cargo, Pip, uv, Gradle) yang dapat diunduh ulang.",
        },
        {
          q: "Bagaimana cara kerja Visual Storage Treemap & pencari duplikat BLAKE3?",
          a: "Keduanya dijalankan di backend Rust multi-core (jwalk + rayon + hash kriptografis BLAKE3), sehingga mampu memetakan 500rb+ file dalam hitungan detik dan mendeteksi duplikat secara akurat byte-demi-byte.",
        },
        {
          q: "Apakah 14 kontrol di Privacy Tweaker aman dan bisa dikembalikan?",
          a: "Ya. Seluruh kontrol berjalan di level pengguna saat ini (HKCU) tanpa menyentuh registry sistem kritis. Tersedia skor privasi real-time dan tombol Reset Default 1-klik kapan saja.",
        },
        {
          q: "Apa bedanya Mode Termal OEM (Fn+Q) dan Mode Daya Windows?",
          a: "Mode Daya Windows (Hemat Daya / Seimbang / Performa Maks) memakai Overlay Scheme universal yang bekerja di semua PC & laptop. Mode Termal OEM (Quiet / Balance / Performance) khusus tersinkron ke firmware Lenovo LOQ/Legion via WMI.",
        },
        {
          q: "Apa itu Lite Mode & seberapa ringan MyDevice di System Tray?",
          a: "Dalam mode tray normal MyDevice memakai ~18 MB RAM dan 0.1–0.3% idle CPU. Mengaktifkan Lite Mode akan menurunkan frekuensi polling (≥3.5 dtk), mematikan blur/animasi, dan memangkas memori WebView2 lebih jauh.",
        },
        {
          q: "Kapan MyDevice membutuhkan hak Administrator (Admin)?",
          a: "Sebagian besar fitur bekerja penuh sebagai user biasa. Hak Admin hanya diperlukan untuk aksi sistem tertentu seperti membersihkan Windows Update Download Cache, Windows System Temp, atau mengganti Mode Termal OEM WMI.",
        },
        {
          q: "Bagaimana cara update ke versi terbaru & apakah pengaturan tetap tersimpan?",
          a: "Cek tombol update di dalam menu Bantuan/Help atau unduh installer terbaru langsung dari tombol Unduh di halaman ini. Menimpa instalasi akan mempertahankan seluruh tema, aksen, dan preferensi lokal Anda.",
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
      rights: "© 2026 Mosyahi · Lisensi MIT.",
    },
  },
  en: {
    nav: {
      tour: "App Tour",
      architecture: "Architecture",
      compare: "Compare",
      reviews: "Reviews",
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
    releaseStats: {
      badge: "DATA & TRANSPARENCY",
      title: "Release Download Stats & Composition",
      subtitle:
        "Real download counts across the latest 6 GitHub Releases alongside MyDevice's core engineering composition.",
      downloadsTitle: "MyDevice Release Downloads (GitHub)",
      downloadsSub: "Combined downloads across recent releases",
      liveApi: "LIVE API",
      stackTitle: "MyDevice Tech Composition",
      stackBars: [
        { label: "Rust Native & Win32/PDH", pct: 95, color: "#fed7aa" },
        { label: "Tauri v2 & TypeScript UI", pct: 88, color: "#bae6fd" },
        { label: "Offline Security & Audit", pct: 100, color: "#bbf7d0" },
        { label: "Free & MIT Open Source", pct: 100, color: "#ddd6fe" },
      ],
      releasesLabel: "Total Releases",
      starsLabel: "Total Stars",
      viewReleases: "View All Releases on GitHub",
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
        ["System Tray RAM", "~18 MB (Auto-Trim & Lite Mode)", "100 – 300 MB", "180 – 450 MB"],
        ["Cold Startup Speed", "< 0.4s Native Rust", "2 – 5s", "3 – 6s"],
        ["Background Services / Bloat", "None (100% On-Demand)", "Always-on updater & tray services", "Multiple Chromium helpers"],
        ["Visual Storage Treemap", "Built-in Parallel Rust (500k+ files in seconds)", "Paid / Separate app", "Slow on large directories"],
        ["Duplicate File Engine", "Rust (jwalk + BLAKE3 + rayon Multi-Core)", "Proprietary / Limited", "Single-threaded JS"],
        ["Safe & Developer Cleaner", "Temp >24h, Browser, GPU Shader, npm/pnpm/Yarn, Cargo/Pip/uv/Gradle, WinUpdate", "Temp & Browser only / Paid", "Rare / Manual"],
        ["File Lock Hunter & Winget Updater", "Built-in File Lock Hunter + Winget App Updater", "Pro add-on / Missing", "Not available"],
        ["Process Manager & Dev Port Killer", "RAM/CPU Process Monitor + Dev Port Killer", "Basic monitor only", "Rare"],
        ["Power & OEM Thermal Control", "Windows Power Overlays + Lenovo LOQ/Legion Fn+Q WMI", "None", "None"],
        ["Game Auto-Booster & Mini HUD Widget", "Auto Max Performance + Desktop HUD Widget", "Paid game mode / ads", "Rare"],
        ["Hardware & Power Telemetry", "Win32/PDH, S.M.A.R.T., Temps, Battery Wattage, Wake-Lock", "Basic / Paid Pro add-on", "Heavy polling"],
        ["Windows Privacy Tweaker", "14 Safe HKCU Controls + Privacy Score + 1-Click Reset", "Risky / Paid", "Rare"],
        ["Security Audit & Report Export", "Offline 100/100 Security Score + HTML Report Export", "Antivirus upsell bundle", "Not available"],
        ["Telemetry & Tracking", "0% (100% Local, No Cloud)", "Often enabled by default", "Varies"],
        ["Ads & Upgrade Popups", "Zero Ads & Zero Paywalls Forever", "Frequent Pro popups", "Occasional"],
        ["UI, Themes & Keyboard", "Ctrl+K (27 commands), EN/ID, Light/Dark, 3 Surfaces & 8 Accents + Custom Hex", "Legacy UI, limited themes", "Modern UI, heavy RAM"],
        ["Source Code & License", "100% MIT Open Source (Auditable GitHub CI)", "Closed Source / Freemium", "Mixed"],
      ],
    },
    reviews: {
      eyebrow: "THREADS REVIEWS",
      title: "Real feedback from Threads users.",
      subtitle:
        "Authentic community comments, storage & CPU temperature results, and early supporter notes for MyDevice.",
      privacyNote:
        "For privacy, the last 4 characters of every username are masked (****).",
      sourceBadge: "Threads",
      countBadge: "26 Comments",
      pauseHint: "Hover any card to pause",
    },
    saweria: {
      eyebrow: "SAWERIA SUPPORTERS",
      liveBadge: "LIVE",
      title: "Huge thanks to our supporters!",
      subtitle:
        "Every tip helps cover domains, new features, and keeps every app free with zero ads. New donations appear automatically via Saweria's official webhook.",
      privacyNote: "Supporter names are partially masked for privacy.",
      totalLabel: "Total Support",
      countLabel: "Supporters",
      rankingTitle: "Top Supporters",
      rankingBadge: "TOP 5",
      recentTitle: "Latest Support Notes",
      swipeHint: "← Swipe sideways →",
      timesUnit: "tips",
      ctaBtn: "Support on Saweria",
      showAll: "Show All Supporters",
      showLess: "Show Less",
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
          a: "Yes — 100% free forever under the MIT Open Source license. Zero ads, no Pro subscriptions, no mandatory account, and zero external telemetry.",
        },
        {
          q: "Why might Windows SmartScreen appear on install?",
          a: "Because MyDevice is an independent open-source project without a paid commercial code-signing certificate. You can audit the full source and GitHub Actions CI builds at github.com/mosyahi/mydevice.",
        },
        {
          q: "What are the minimum requirements?",
          a: "Windows 10 (1809+) or Windows 11 64-bit (x64) with Microsoft Edge WebView2 Runtime (pre-installed on Windows 11 and most Windows 10 systems).",
        },
        {
          q: "Is Safe & Developer Cleaner safe for personal files and browser logins?",
          a: "Yes. It strictly targets aged temporary files (>24h), browser image/script caches (logins, cookies & bookmarks remain untouched), and rebuildable developer caches (npm, pnpm, Yarn, Cargo, Pip, uv, Gradle).",
        },
        {
          q: "How do the Visual Storage Treemap and BLAKE3 duplicate finder work?",
          a: "Both run on a multi-core Rust backend (jwalk + rayon + cryptographic BLAKE3 hashing), mapping 500k+ files in seconds and identifying exact byte-for-byte duplicates.",
        },
        {
          q: "Are the 14 Privacy Tweaker controls safe and reversible?",
          a: "Yes. All controls operate strictly at current-user scope (HKCU) without modifying critical system keys. Includes a live privacy score and 1-click Reset Default button.",
        },
        {
          q: "What is the difference between OEM Thermal Mode (Fn+Q) and Windows Power Mode?",
          a: "Windows Power Modes (Power Saver / Balanced / Max Performance) use universal Overlay Schemes on every PC. OEM Thermal Modes (Quiet / Balance / Performance) sync directly to Lenovo LOQ/Legion firmware via WMI.",
        },
        {
          q: "What is Lite Mode & how light is MyDevice in the System Tray?",
          a: "In standard tray mode MyDevice uses ~18 MB RAM and 0.1–0.3% idle CPU. Enabling Lite Mode lowers polling (≥3.5s), disables blur/animations, and trims WebView2 memory even further.",
        },
        {
          q: "When does MyDevice require Administrator privileges?",
          a: "Most features run cleanly as a standard user. Admin rights are only needed for protected actions like cleaning Windows Update Download Cache, Windows System Temp, or toggling OEM WMI thermal modes.",
        },
        {
          q: "How do I update to the latest version and are my settings preserved?",
          a: "Use the built-in update checker inside Help or download the latest installer from this page. Installing over the existing version preserves your themes, accent color, and local preferences.",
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
      rights: "© 2026 Mosyahi · MIT License.",
    },
  },
} as const;
