<p align="center">
  <img src="./public/logo.png" alt="MyDevice Logo" width="84" height="84" />
</p>

<h1 align="center">MyDevice Landing — mydevice.mosyahi.my.id</h1>

<p align="center">
  Official bilingual (<strong>ID / EN</strong>) download landing page for <strong>MyDevice</strong> — a lightweight, open-source Windows system monitor, safe/developer cleaner, and local security center built with <strong>Rust &amp; Tauri v2</strong>.
</p>

<p align="center">
  <a href="https://mydevice.mosyahi.my.id"><strong>Live Site (mydevice.mosyahi.my.id)</strong></a> &bull;
  <a href="https://github.com/mosyahi/mydevice/releases/latest"><strong>Latest Release</strong></a> &bull;
  <a href="https://mosyahi.my.id"><strong>Mosyahi Ecosystem</strong></a>
</p>

---

## Highlights

- **Live GitHub Releases Integration**: Automatically fetches the latest release tag, `.exe` installer link, and file size from `mosyahi/mydevice`.
- **Bilingual (ID / EN) & Dark/Light Mode**: Instant language and theme switchers persisted locally.
- **Native Screenshot Gallery**: Interactive tabs + lightbox zoom showcasing real Windows captures (`dashboard`, `storage`, `tools`, `command-palette`, `help`).
- **Performance Benchmark**: Animated comparison bars and full breakdown comparing MyDevice (`~3.7 MB` installer, `~18 MB` tray RAM, `0%` telemetry) against commercial cleaners and Electron utilities.
- **Safety & FAQ**: Transparent SmartScreen explanation, system requirements, and MIT Open Source links.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router + Turbopack) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4
- **Motion & Scroll**: Framer Motion + Lenis Smooth Scroll
- **Icons**: Lucide React

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run start
```
