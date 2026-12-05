# Panduan Tim (Day 1)

## Setup (sekali, oleh Lead)
    npm install lucide-react
    npm install -D tailwindcss @tailwindcss/vite
    npm run lint && npm run build && npm run dev

Salin isi folder ini ke proyek Vite (timpa file yang sama). `src/App.css` bawaan Vite boleh dihapus.

## Pembagian yang disarankan
| Anggota | File |
|---|---|
| A | HeroSection.jsx |
| B | MenuSection.jsx |
| C | EducationSection.jsx, MitraProfile.jsx |
| D | LocationSection.jsx, PokatBot.jsx |

## Aturan
1. Hanya edit file milik sendiri. App.jsx, index.css, dan menuData.js diubah lewat Lead.
2. Data usaha selalu diimpor dari `src/data/menuData.js`.
3. Pertahankan `id` section (beranda, menu, edukasi, profil, lokasi) dan `export default`.
4. Satu branch per anggota, misalnya `feat/menu-section`.

## Token desain (v2)
Warna: `canvas`, `forest`, `forest-deep`, `sage`, `caramel` (hanya harga dan badge).
Utility: `glass`, `bezel`, `btn-primary`, `eyebrow`, `heading`. Judul memakai `font-display`.
Token lama `pokat-*`, `limau-*`, `krim-*`, `aren-*` sudah dihapus.
