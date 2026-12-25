# LeksiaCare Landing

Situs resmi, panduan edukasi, ruang komunitas, pendaftaran Uji Coba Tertutup Android, serta halaman Kebijakan Privasi dan Syarat Penggunaan untuk **LeksiaCare** (`com.saefulrdevs.leksiacare`), game latihan membaca adaptif untuk anak usia 6 sampai 12 tahun dengan kesulitan membaca dan disleksia.

- **Live Website**: https://leksiacare-landing.vercel.app
- **Privacy Policy (Google Play Console)**: https://leksiacare-landing.vercel.app/privacy
- **Terms & Disclaimer**: https://leksiacare-landing.vercel.app/terms

![Tangkapan layar Layar Utama LeksiaCare](public/images/screenshots/01-homescreen.webp)

## Halaman & Fitur Utama

| Rute | Deskripsi |
| --- | --- |
| `/` | Halaman utama full-width dengan galeri 8 tangkapan layar asli aplikasi, simulasi interaktif 4 mode latihan (Tebak Huruf, Spasi Kata, Dengar Bunyi, Susun Suku Kata), simulasi ritme belajar 5 tahap, pratinjau rapor orang tua (CSV & PDF), highlight artikel, formulir uji coba Android, dan FAQ. |
| `/blog` & `/blog/[slug]` | Artikel edukasi pendampingan membaca untuk orang tua, guru SD, dan terapis dengan filter kategori serta pencarian topik. |
| `/community` | Papan diskusi dan formulir masukan fitur/kosakata untuk orang tua, guru, terapis, dan penguji Android. |
| `/beta` | Halaman informasi dan pendaftaran Google Play Closed Testing (Android). |
| `/privacy` | Kebijakan Privasi resmi (100% lokal/offline, tanpa iklan, tanpa pelacakan, mematuhi Google Play Families Policy). |
| `/terms` | Syarat penggunaan dan penafian edukasi non-medis. |

## Tech Stack

- **Framework**: [Astro](https://astro.build) (static output + `@astrojs/sitemap`)
- **UI & Motion**: React 19, Tailwind CSS v4, [Motion](https://motion.dev)
- **Tipografi**: `@fontsource-variable/plus-jakarta-sans` (self-hosted)
- **Deployment**: Vercel (auto-deploy dari branch `main`)

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:4321` di browser.

### Build & Verifikasi Produksi

```bash
npm run build
npm run preview
```

## Struktur Folder

```text
public/
  images/
    leksiacare-icon-512.png
    leksiacare-emblem.png
    screenshots/          # 8 tangkapan layar asli in-game LeksiaCare (WebP 1280x720)
src/
  components/             # Komponen interaktif React (Hero, RealScreensGallery, InteractiveGameStage, dll.)
  data/                   # Konten terstruktur (site.ts, blog.ts, community.ts)
  layouts/                # BaseLayout.astro (SEO, theme toggle, navbar, footer)
  pages/                  # Rute Astro (index, blog, community, beta, privacy, terms)
  styles/                 # global.css (design tokens light/dark, full-width shell, motion curves)
```

## Kontak

Dikembangkan oleh **Saeful Rohman (saefulrdevs)** · `saefulrdevs@gmail.com`
