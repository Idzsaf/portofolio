# Portofolio — Maruf Idhar Safawi

Situs portofolio UI/UX Designer. Dibangun ulang dari blueprint HTML di
`../Portfolio website development/` menjadi aplikasi React + TypeScript.

**Stack:** Vite 8 · React 19 · TypeScript 6 · Tailwind CSS v4 · React Router 7

## Menjalankan

```bash
npm install
npm run dev        # http://localhost:5173
```

| Perintah            | Kegunaan                                         |
| ------------------- | ------------------------------------------------ |
| `npm run dev`       | Dev server dengan HMR                            |
| `npm run build`     | Typecheck + build produksi ke `dist/`            |
| `npm run preview`   | Melihat hasil build secara lokal                 |
| `npm run typecheck` | Typecheck saja                                   |
| `npm run lint`      | oxlint                                           |
| `npm run smoke`     | Render tiap rute ke string untuk menangkap error |

## Struktur

```
src/
├── main.tsx              # Entry — BrowserRouter + StrictMode
├── App.tsx               # Rute + scroll-to-hash + lazy loading
├── styles/globals.css    # Design token (@theme), keyframes, base style
├── i18n/                 # Dwibahasa ID/EN
│   ├── lang.ts           # Tipe Loc/Text, context, useLang()
│   └── LangProvider.tsx  # Provider + persistensi localStorage
├── data/                 # Seluruh konten situs — tidak ada teks di komponen
│   ├── strings.ts        # Teks statis (nav, judul seksi, label)
│   ├── site.ts           # Identitas, sosial, statistik, keahlian
│   ├── projects.ts       # 6 proyek + studi kasus + varian daerah
│   ├── services.ts       # Layanan & 6 langkah proses desain
│   ├── experience.ts     # Pengalaman kerja, pendidikan, testimoni
│   ├── industries.ts     # Rekap industri + konten resume
│   └── tools.ts          # Tools beserta logo dan warnanya
├── hooks/
│   ├── useReveal.ts      # Fade-in saat masuk viewport
│   ├── useMagnetic.ts    # Tombol yang menarik ke arah kursor
│   ├── useAutoRotate.ts  # Indeks berjalan otomatis + jeda saat hover
│   └── useDocumentMeta.ts
├── components/           # Icon, SectionHeading, Visual
├── sections/             # Nav, Hero, Stats, Tools, Services, Process,
│                         # Projects, Timeline, Testimonials, Contact, Footer
└── routes/               # Home, CaseStudy, Resume
```

### Rute

| Path        | Isi                                                                  |
| ----------- | -------------------------------------------------------------------- |
| `/`         | Halaman utama, 10 seksi                                              |
| `/case/:id` | Studi kasus — `gov`, `mes`, `rumahwow`, `prestige`, `voltgo`, `tixia` |
| `/resume`   | Resume siap cetak (`@media print` → A4)                              |

## Cara mengubah konten

Semua teks ada di `src/data/`. Komponen tidak memuat string apa pun, jadi
mengubah konten tidak perlu menyentuh JSX.

Setiap teks dwibahasa memakai helper `L(indonesia, english)`:

```ts
import { L } from '@/i18n/lang'

export const strings = {
  heroConnect: L('Mari Terhubung', "Let's Connect"),
}
```

Teks satu bahasa (nama produk, angka) cukup ditulis sebagai string biasa —
tipe `Text` menerima keduanya.

**Menambah proyek:** tambahkan id ke `PROJECT_IDS` di `src/data/projects.ts`,
lalu tambahkan objeknya ke array `projects`. Kartu di halaman utama, rute studi
kasus, dan navigasi "proyek berikutnya" mengikuti otomatis.

## Design token

Warna, font, dan bayangan didefinisikan sekali di `src/styles/globals.css`
dalam blok `@theme`, lalu tersedia sebagai utility Tailwind:

```css
--color-ink: #22190f;    /* → text-ink, bg-ink, border-ink */
--color-brand-400: #8a5a2e;
--shadow-card: …;        /* → shadow-card */
```

Gradien aksen yang berulang dibungkus jadi utility: `bg-brand-gradient`
(latar) dan `text-brand-gradient` (teks). Padding horizontal seksi memakai
`px-gutter`.

## Catatan perubahan dari blueprint

- **Studi kasus jadi rute sendiri** (`/case/:id`), bukan overlay. Blueprint
  punya markup overlay tapi tombolnya justru menavigasi ke `CaseStudy.dc.html`
  — overlay-nya tidak pernah terpakai.
- **Menu mobile ditambahkan.** Blueprint menyembunyikan tautan navigasi di
  bawah 1040px tanpa penggantinya.
- **Breakpoint pakai CSS**, bukan listener `resize` di JavaScript.
- **`image-slot` diganti komponen `Visual`.** Komponen aslinya mendukung
  drag-and-drop upload ke localStorage — tidak relevan untuk situs produksi.
  `Visual` menampilkan gambar bila ada, placeholder berlabel bila belum.
- **`prefers-reduced-motion` dihormati** di reveal, marquee, magnetic, dan
  auto-rotate.
- **Kunci `expTitle` ganda diperbaiki.** Di blueprint kunci ini didefinisikan
  dua kali sehingga judul seksi Expertise tertimpa Experience; sekarang
  dipisah jadi `expertiseTitle` dan `experienceTitle`.

## Deploy

Build menghasilkan situs statis di `dist/`.

```bash
npm run build
```

Karena memakai `BrowserRouter`, host harus mengarahkan semua path ke
`index.html`:

- **Vercel / Netlify** — terdeteksi otomatis untuk proyek Vite.
- **Nginx** — `try_files $uri $uri/ /index.html;`
- **GitHub Pages** — perlu `base` di `vite.config.ts` dan salinan
  `index.html` sebagai `404.html`.

## Aset gambar

Sudah terisi:

| Proyek           | Aset                                                          |
| ---------------- | ------------------------------------------------------------- |
| `gov` — Takalar  | `takalar-hero.png`, `takalar-doc-mobile.png`, `takalar-doc-admin.png` |
| `mes`            | `harmonics-mes.jpg` — dipakai sebagai thumbnail kartu dan hero studi kasus |

Sisanya masih placeholder berlabel. Untuk mengisi:

1. Optimalkan gambarnya dulu — mockup dari Figma biasanya jauh lebih besar dari
   yang dibutuhkan:
   ```bash
   sips -s format jpeg -s formatOptions 92 -Z 2200 sumber.png --out public/assets/nama.jpg
   ```
2. Tambahkan di `src/data/projects.ts` pada proyek terkait:
   - `thumbImage` — kartu di halaman utama
   - `detail.hero` + `detail.heroFit` — hero studi kasus
   - `detail.docs[].img` — grid dokumentasi

Mockup yang punya latar sendiri (seperti `harmonics-mes.jpg`) sebaiknya memakai
`heroFit: 'contain'`, lalu set `thumb` ke warna rata yang sama dengan tepi
gambar agar area kosong di sisinya tidak terlihat sebagai letterbox.

> **Catatan:** `takalar-doc-admin.png` berukuran 16,7 MB dan belum
> dioptimalkan — perlu dikompres dengan perintah di atas sebelum situs
> dipublikasikan.
# portofolio
