---
trigger: always_on
---

# DESIGN.md — MoTrack Web

## Prinsip Utama
- **Dominan:** Putih bersih (`#FFFFFF`) + Biru Gelap / Deep Navy (`#222569`).
- **Gaya:** Clean, minimal, tegas, kredibel, **anti-AI-slop**.
- **Aksen:** Turquoise (`#4EDFD2`) dipakai tipis & terkontrol (bukan background utama).
- **Maskot:** Si Mo muncul di titik strategis saja (*Hero*, *Closing CTA*), jangan di setiap card.

## Palet Warna (Tailwind CSS v4 `@theme`)
| Token | Hex | Kegunaan |
|---|---|---|
| `brand-darkest` | `#111235` | Footer bg, Closing CTA block |
| `brand-dark` | `#1A1C4F` | Hover tombol utama, teks harga besar |
| `brand` | `#222569` | Tombol utama, border paket unggulan, header tabel & total Invoice |
| `brand-accent` | `#4EDFD2` | Aksen tipis khas Si Mo, judul kolom Footer, border/box instruksi Invoice |
| `brand-accent-dark` | `#2EBFAF` | Hover tombol aksen & border box Invoice |
| `brand-surface` | `#F3F4F6` | Section alternatif tipis & badge netral |
| `white` | `#FFFFFF` | Background utama halaman & card |
| `neutral-900` | `#111827` | Heading & teks utama |
| `neutral-700` | `#374151` | Paragraf |
| `neutral-500` | `#6B7280` | Subjudul & teks muted |
| `neutral-200` | `#E5E7EB` | Border card & divider |
| `success` | `#10B981` | Centang fitur pricing |
| `warning` | `#F59E0B` | Badge `Best Value!`, `Kilat!`, `Best Seller` |
| `danger` | `#EF4444` | Tombol hapus item & nominal diskon di Invoice |

## `src/index.css`
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
@import "tailwindcss";

@theme {
  --color-brand-darkest: #111235;
  --color-brand-dark: #1A1C4F;
  --color-brand: #222569;
  --color-brand-accent: #4EDFD2;
  --color-brand-accent-dark: #2EBFAF;
  --color-brand-surface: #F3F4F6;

  --color-success: #10B981;
  --color-warning: #F59E0B;
  --color-danger: #EF4444;

  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;

  --shadow-card: 0 1px 3px 0 rgba(34, 37, 105, 0.06), 0 1px 2px -1px rgba(34, 37, 105, 0.05);
  --shadow-card-hover: 0 6px 20px 0 rgba(34, 37, 105, 0.12);
}

@layer base {
  html { scroll-behavior: smooth; }
  body { @apply font-sans text-neutral-900 bg-white antialiased; }
  h1, h2, h3, h4 { @apply font-bold tracking-tight; }
}

@layer components {
  .btn-primary {
    @apply inline-flex items-center justify-center gap-2
           bg-brand text-white font-semibold px-6 py-3 rounded-xl
           hover:bg-brand-dark transition-colors duration-200 cursor-pointer;
  }
  .btn-secondary {
    @apply inline-flex items-center justify-center gap-2
           border border-brand text-brand font-semibold px-6 py-3 rounded-xl
           hover:bg-brand-surface transition-colors duration-200 cursor-pointer;
  }
  .btn-accent {
    @apply inline-flex items-center justify-center gap-2
           bg-brand-accent text-brand-darkest font-semibold px-6 py-3 rounded-xl
           hover:bg-brand-accent-dark transition-colors duration-200 cursor-pointer;
  }
  .card {
    @apply bg-white rounded-2xl p-6 border border-neutral-200
           shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)]
           transition-shadow duration-200;
  }
  .pricing-card {
    @apply bg-white rounded-[2.2rem] p-7 border border-neutral-200
           shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-card-hover)]
           transition-shadow duration-200 divide-y divide-neutral-100 relative;
  }
  .badge {
    @apply inline-flex items-center gap-1.5 text-xs font-semibold
           px-3 py-1 rounded-full bg-brand-surface text-brand-dark;
  }
  .section { @apply py-16 md:py-24 px-4; }
  .container-main { @apply max-w-6xl mx-auto; }
  .section-heading { @apply text-3xl md:text-4xl font-bold text-neutral-900 text-center mb-3; }
  .section-subheading { @apply text-base text-neutral-500 text-center max-w-2xl mx-auto mb-12; }
}
```

## Aturan Konsistensi
1. Tidak ada hardcode hex di file `.tsx` (kecuali di `InvoicePreview.tsx` bila perlu untuk akurasi render `html-to-image`).
2. Tidak ada efek `scale` besar atau gradient ramai.
3. Pricing card wajib mempertahankan sudut `rounded-[2.2rem]`, badge melayang `absolute -top-3`, garis pemisah `divide-y divide-neutral-100`, harga besar `text-brand-dark`, dan centang `text-success`.
4. Mobile-first: uji di `375px`, `768px`, dan `1280px`.