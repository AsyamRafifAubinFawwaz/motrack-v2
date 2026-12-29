---
trigger: always_on
---

# DESIGN.md — MoTrack Web (`motrack.web.id`)

> Dokumen arah desain & kontrak visual proyek **MoTrack v2**. Dibuat berdasarkan aset brand (`src/assets/`), `src/DESIGN.md`, serta seluruh spesifikasi di `docs/` tanpa mengubah kode UI.

---

## 1. Arah Desain Produk (Design Direction)

| Dimensi | Keputusan Konkret |
|---|---|
| **Produk & Domain** | **MoTrack** (`motrack.web.id`) — agensi pembuatan website untuk UMKM, kafe/F&B, dan sekolah di Jember, dengan tab terpisah untuk Copywriting & Dokumen serta Kelas Koding dasar (SMP/SMA). |
| **Audiens Utama** | (1) Pemilik bisnis lokal Jember yang datang dari Google Maps dan mengakses lewat HP — mencari harga jelas, bukti karya nyata, dan tombol WhatsApp langsung. (2) Orang tua siswa SMP/SMA & pelajar/mahasiswa — mencari kesan aman, tepercaya, rapi, dan jadwal/biaya transparan. |
| **Kesan & Suara Visual** | **Tegas, tepercaya, ringan di HP, anti-AI-slop.** Bahasa langsung, tanpa jargon teknis berlebihan, menonjolkan kejelasan harga Rupiah dan alur kerja 4 langkah. |
| **Ciri Khas Brand** | Maskot robot **Si Mo** (`mo-hero.png`, `mo-peek.png` — garis outline navy tebal, hoodie navy `#222569`, mata & aksen turquoise `#4EDFD2`) + geometri siku 45° dari simbol `Submark Logo.png` (interlocking bracket). |
| **Dominasi Warna** | Rasio permukaan visual **~80% Putih (`#FFFFFF`) & abu-abu sangat tipis (`#F3F4F6`)**, **~16% Deep Navy (`#222569` / `#1A1C4F` / `#111235`)**, **~4% Turquoise (`#4EDFD2` / `#2EBFAF`)** sebagai aksen terkontrol. |
| **Tipografi** | **Inter** (`400, 500, 600, 700, 800`) untuk seluruh UI; wajib `font-variant-numeric: tabular-nums` pada semua harga Rupiah, angka `StatsBar`, dan kolom tabel/total di `/invoice`. |
| **Permukaan & Kedalaman** | Flat-plus-hairline: kartu putih di atas `#FFFFFF` atau `#F3F4F6` dengan border `1px` (`#E5E7EB`) dan bayangan navy sangat lembut (`rgba(34, 37, 105, 0.06)`). Tanpa gradient ramai, tanpa glassmorphism blur berat, tanpa neon glow. |
| **Struktur Pricing Card** | Wajib mempertahankan kontrak visual `src/DESIGN.md`: sudut **`rounded-[2.2rem]`**, badge melayang **`absolute -top-3`**, pemisah **`divide-y divide-neutral-100`**, harga besar **`text-brand-dark`**, dan centang fitur **`text-success`**. |
| **Kepadatan & Fokus** | Satu tujuan utama per section. Layanan sekunder (Copywriting & Kelas Koding) dipisahkan via **Tab Switcher** di `#pricing` agar tampilan awal tidak campur aduk bagi klien bisnis. |
| **Peta Halaman** | `/` (`LandingPage`: Hero → StatsBar → Workflow → Services → Portfolio → Pricing [3 tab] → Addons → ClosingCTA), `/cafe` (`CafePage`: 3 paket kafe/F&B), `/invoice` (`InvoicePage`: split-screen form + preview A4 PDF tanpa Navbar/Footer, termasuk kategori `KLS` & diskon otomatis). |
| **Motion** | Cepat, fungsional, ringan di HP menengah/bawah: transisi `150–250ms`, reveal scroll tipis (`translateY 12px`), idle floating Si Mo sangat pelan (`4–6s`, `±6px`). Wajib mematuhi `prefers-reduced-motion`. |
| **Pantangan Keras** | Tidak ada hardcode hex di `.tsx` (kecuali `InvoicePreview.tsx` jika dibutuhkan untuk akurasi render `html-to-image`). Tidak ada blob/orb gradient ungu-biru, tidak ada maskot di setiap card, tidak ada `scale` besar saat hover, tidak ada `html2canvas`. |

---

## 2. Peran Warna & Audit Kontras (WCAG 2.1)

Semua rasio kontras di bawah dihitung secara matematis terhadap latar belakang penggunaannya.

### 2.1 Token Warna Brand & Netral

| Token | Hex | Peran Spesifik |
|---|---|---|
| `brand-darkest` | `#111235` | Latar **Footer**, blok **Closing CTA**, teks di atas tombol aksen `#4EDFD2` |
| `brand-dark` | `#1A1C4F` | Hover tombol utama, warna **harga besar** pada pricing card |
| `brand` | `#222569` | Tombol utama (`btn-primary`), border `2px` paket unggulan (`featured`), header tabel & box `Grand Total` Invoice |
| `brand-accent` | `#4EDFD2` | Aksen tipis khas Si Mo, judul kolom Footer, indikator aktif/border tipis, box instruksi Invoice, tombol aksen di latar gelap |
| `brand-accent-dark` | `#2EBFAF` | Hover tombol aksen & border penekanan box instruksi Invoice |
| `brand-surface` | `#F3F4F6` | Section alternatif tipis, latar tab switcher container, badge netral, hover `btn-secondary` |
| `white` | `#FFFFFF` | Latar utama halaman, permukaan kartu, teks di atas navy |
| `neutral-900` | `#111827` | Heading (`h1`–`h4`) & teks primer |
| `neutral-700` | `#374151` | Paragraf & deskripsi kartu |
| `neutral-600` | `#4B5563` | Teks muted **di atas `#F3F4F6`** (pengganti `neutral-500` agar lolos AA) |
| `neutral-500` | `#6B7280` | Subjudul & teks muted **hanya di atas `#FFFFFF`** |
| `neutral-200` | `#E5E7EB` | Border kartu, border input, divider struktural |
| `neutral-100` | `#F3F4F6` | Divider internal `pricing-card` (`divide-y divide-neutral-100`) |

### 2.2 Token Semantik

| Token | Hex | Peran Spesifik |
|---|---|---|
| `success` | `#10B981` | **Ikon centang** fitur pada `PricingCard` (dipasangkan dengan teks `neutral-700`) |
| `success-text` | `#047857` | Gunakan warna ini jika teks kecil bernada sukses muncul di atas putih |
| `warning` | `#F59E0B` | Latar badge melayang `Best Value!`, `Kilat!`, `Best Seller`, `Favorit!` (**wajib** teks `neutral-900`, bukan putih) |
| `danger` | `#EF4444` | Tombol/ikon hapus item di `InvoiceForm` & border error input |
| `danger-text` | `#DC2626` | Teks kecil nominal diskon (`- Rp 150.000`) & pesan validasi error di atas putih |

### 2.3 Verifikasi Kontras Pasangan Utama

| Teks / Elemen | Latar | Rasio Kontras | Status WCAG | Catatan Penggunaan |
|---|---|---|---|---|
| `#111827` (`neutral-900`) | `#FFFFFF` | **17.74:1** | AAA | Heading & teks utama |
| `#374151` (`neutral-700`) | `#FFFFFF` | **10.31:1** | AAA | Body copy & list fitur |
| `#6B7280` (`neutral-500`) | `#FFFFFF` | **4.83:1** | AA | Teks muted di atas putih saja |
| `#4B5563` (`neutral-600`) | `#F3F4F6` | **6.87:1** | AA/AAA | Teks muted di atas `brand-surface` |
| `#6B7280` (`neutral-500`) | `#F3F4F6` | **4.39:1** | **Gagal AA** | Hindari untuk teks kecil di atas `#F3F4F6`; gunakan `neutral-600` |
| `#222569` (`brand`) | `#FFFFFF` | **13.67:1** | AAA | Teks link, label, tombol sekunder |
| `#FFFFFF` | `#222569` | **13.67:1** | AAA | Teks `btn-primary` & `Grand Total` Invoice |
| `#1A1C4F` (`brand-dark`) | `#FFFFFF` | **15.87:1** | AAA | Teks harga besar `PricingCard` |
| `#FFFFFF` | `#111235` | **18.08:1** | AAA | Teks utama Footer & Closing CTA |
| `#4EDFD2` (`brand-accent`) | `#111235` | **11.03:1** | AAA | Judul kolom Footer & teks aksen di latar gelap |
| `#111235` (`brand-darkest`) | `#4EDFD2` | **11.03:1** | AAA | Teks di atas `btn-accent` |
| `#4EDFD2` (`brand-accent`) | `#FFFFFF` | **1.64:1** | **Gagal Total** | **Dilarang** untuk teks/ikon tipis di atas putih; hanya untuk aksen dekoratif/border/underline |
| `#2EBFAF` (`brand-accent-dark`) | `#FFFFFF` | **2.29:1** | **Gagal Total** | **Dilarang** untuk teks kecil di atas putih |
| `#111827` (`neutral-900`) | `#F59E0B` | **8.26:1** | AAA | Teks badge `Best Value!`, `Kilat!`, `Best Seller`, `Favorit!` |
| `#10B981` (`success`) | `#FFFFFF` | **2.54:1** | Non-text only | Cukup sebagai ikon centang; teks di sampingnya wajib `neutral-700` |
| `#DC2626` (`danger-text`) | `#FFFFFF` | **4.83:1** | AA | Teks nominal diskon di Preview Invoice A4 |
| `#EF4444` (`danger`) | `#FFFFFF` | **3.76:1** | Large/UI only | Gunakan untuk ikon hapus/button state; gunakan `#DC2626` untuk teks kecil |

---

## 3. Skala Tipografi

**Font Stack:** `'Inter', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`  
**Prinsip keterbacaan HP:** Tidak ada teks informasi penting di bawah `12px`; panjang baris paragraf maksimal `65ch` (`max-w-2xl` untuk subjudul section).

| Peran | Ukuran Mobile (`375px`) | Ukuran Desktop (`≥768px`) | Weight | Line Height | Tracking | Kelas / Aturan |
|---|---|---|---|---|---|---|
| **Hero H1** | `30px` (`text-3xl`) | `48px` (`lg:text-5xl`) | `800` | `1.12` | `-0.025em` | `text-neutral-900` |
| **Section H2** | `24px` (`text-2xl`) | `36px` (`md:text-4xl`) | `700` | `1.2` | `-0.02em` | `section-heading` |
| **Card / Sub H3** | `18px` (`text-lg`) | `20px` (`md:text-xl`) | `700` | `1.3` | `-0.01em` | Judul layanan, paket, portfolio |
| **Harga Besar** | `30px` (`text-3xl`) | `36px` (`text-4xl`) | `800` | `1.1` | `-0.02em` | `text-brand-dark tabular-nums` |
| **Stat Angka** | `24px` (`text-2xl`) | `30px` (`md:text-3xl`) | `800` | `1.1` | `-0.02em` | `text-brand tabular-nums` |
| **Body Utama** | `15px`–`16px` | `16px` (`text-base`) | `400` | `1.6` | `0` | `text-neutral-700` |
| **Subjudul Section** | `15px` | `16px` (`text-base`) | `400` | `1.6` | `0` | `text-neutral-500` (di putih) |
| **List Fitur / Label** | `14px` (`text-sm`) | `14px` (`text-sm`) | `400–500` | `1.5` | `0` | `text-neutral-700` |
| **Tombol / Tab** | `14px`–`15px` | `15px` | `600` | `1.2` | `0` | `whitespace-nowrap` di tab |
| **Badge / Caption** | `12px` (`text-xs`) | `12px` (`text-xs`) | `600` | `1.2` | `0.01em` | `rounded-full` |

**Aturan Khusus Invoice (`/invoice`):**
- Preview A4 menggunakan ukuran kertas tetap `210mm × 297mm` dengan padding `20mm 15mm` agar proporsional saat diekspor ke PDF.
- Semua angka harga, kuantitas, subtotal, diskon, dan grand total wajib memakai `tabular-nums`.

---

## 4. Spasi, Grid & Ritme Layout

| Elemen | Nilai Konkret | Catatan |
|---|---|---|
| **Breakpoint Uji Wajib** | `375px` (HP), `768px` (Tablet), `1280px` (Desktop) | Mobile-first; tidak boleh ada horizontal scroll di `375px`. |
| **Container Utama** | `max-w-6xl mx-auto` (`1152px`) + padding horizontal `px-4 sm:px-6` | Cukup rapat agar mudah dipindai pemilik bisnis & tidak melebar berlebihan. |
| **Padding Vertikal Section** | `py-16 md:py-24` (`64px` mobile, `96px` desktop) | Ritme lega namun tetap cepat digulir di HP. |
| **Navbar Sticky** | Tinggi `72px` (`offset scroll 85px`), transparan di `top`, solid `bg-white/95` + border bawah `#E5E7EB` saat `scrollY > 40px` | Satu baris ringkas, menu hamburger rapi di mobile. |
| **Hero Layout** | Mobile: stack 1 kolom (teks + CTA dulu, Si Mo di bawah atau kompak di atas fold). Desktop: 2 kolom `grid-cols-12` (`7` teks / `5` Si Mo). | Tombol CTA utama wajib terlihat di layar awal tanpa scroll jauh. |
| **StatsBar** | Mengambang di bawah Hero (`-mt-8` hingga `-mt-10` desktop), `grid-cols-2 md:grid-cols-4 gap-4 md:gap-6` | `10+ Proyek`, `100% Responsif`, `1-Klik WA`, `Fast Support`. |
| **Grid Pricing** | **Paket Website (4):** `grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6` <br> **Copywriting (4):** sama <br> **Kelas Koding (2):** `grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6` <br> **`/cafe` (3):** `grid-cols-1 md:grid-cols-3 gap-6` | Jarak atas ekstra (`pt-4`) agar badge melayang `absolute -top-3` tidak terpotong `overflow-hidden`. |
| **Baris Addons** | 3 baris horizontal (`flex flex-col sm:flex-row sm:items-center justify-between gap-2`) di bawah grid paket Website | Tampil ringkas seperti daftar harga transparan, bukan card besar tambahan. |
| **Layout `/invoice`** | Split screen: kiri `lg:w-1/3` (form sticky + tombol Home & Unduh PDF), kanan `lg:w-2/3` (preview A4 dengan scroll horizontal halus di layar sempit) | Tanpa Navbar & Footer. |
| **Touch Target HP** | Minimal tinggi `44px` (`min-h-[44px]`) untuk semua tombol CTA, tab switcher, filter portofolio, dan `FloatingWA`. | Ramah jempol di Google Maps mobile browser. |

---

## 5. Radius, Border & Bayangan

| Komponen | Radius | Border | Bayangan |
|---|---|---|---|
| **Pricing Card** (Wajib) | `rounded-[2.2rem]` (`35.2px`) | `1px solid #E5E7EB` (`featured`: `2px solid #222569`) | Default: `--shadow-card` / Hover: `--shadow-card-hover` |
| **Card Umum** (Services, Workflow, Portfolio) | `rounded-2xl` (`16px`) | `1px solid #E5E7EB` | `--shadow-card` / Hover: `--shadow-card-hover` |
| **StatsBar / Closing CTA Block** | `rounded-2xl` (`16px`) atau `rounded-3xl` (`24px`) | `1px solid #E5E7EB` (StatsBar) / tanpa border (Closing CTA gelap) | `--shadow-card-hover` hanya pada StatsBar melayang |
| **Tombol (`btn-*`) & Input Form** | `rounded-xl` (`12px`) | `btn-secondary`: `1px solid #222569`; input: `1px solid #E5E7EB` | Tanpa bayangan |
| **Badge Melayang & Tab Switcher** | `rounded-full` (`9999px`) | Tanpa border (warning/brand) atau `1px solid #E5E7EB` (tab container) | Sangat ringan pada badge melayang bila perlu |
| **Floating WA Button** | `rounded-full` | Tanpa border | `0 8px 24px rgba(17, 18, 53, 0.22)` |

**Definisi Shadow (tinted Deep Navy `#222569`, bukan hitam pekat):**
- `--shadow-card: 0 1px 3px 0 rgba(34, 37, 105, 0.06), 0 1px 2px -1px rgba(34, 37, 105, 0.05);`
- `--shadow-card-hover: 0 6px 20px 0 rgba(34, 37, 105, 0.12);`

**Struktur Internal Wajib `PricingCard`:**
1. Badge melayang: `absolute -top-3 left-1/2 -translate-x-1/2` (atau konsisten di kiri-atas/tengah) — `warning` (`#F59E0B` + teks `#111827`) untuk `Best Value!`, `Kilat!`, `Best Seller`, `Favorit!`; `default` (`bg-brand-surface text-brand-dark`).
2. Wrapper card dengan `divide-y divide-neutral-100`:
   - **Blok Atas:** Nama paket, deskripsi singkat 1–2 baris.
   - **Blok Tengah:** `priceLabel` (mis. `Mulai dari`) + harga besar `text-brand-dark font-extrabold tabular-nums`.
   - **Blok Bawah:** Daftar fitur dengan ikon `Check` (`lucide-react`, `text-success`, `shrink-0`) + tombol CTA WhatsApp (+ `secondaryLink` opsional ke `/cafe` pada paket Company Profile).

---

## 6. Ikonografi, Maskot Si Mo & Catatan Aset

| Aset / Elemen | Aturan Penggunaan |
|---|---|
| **Library Ikon** | **`lucide-react`** seragam, `strokeWidth={2}` untuk UI umum dan `strokeWidth={2.5}` untuk centang kecil. Ukuran standar: `16px` (`w-4 h-4`) di tombol/badge, `18px–20px` di card/list, `24px` di ikon layanan/workflow. |
| **Maskot Si Mo** | **Hanya di 2 titik strategis:** <br> 1. **Hero (`mo-hero.png`)** — penuh, proporsional, tanpa crop memotong antena/headphone. <br> 2. **Closing CTA (`mo-peek.png`)** — mengintip halus di tepi blok gelap `#111235`. <br> **Jangan** menempatkan Si Mo di setiap pricing card atau section agar tetap terasa spesial dan ringan. |
| **Logo Brand** | Navbar/Footer memakai `Wordmark Logo.png` atau kombinasi `Submark Logo.png` + teks HTML. |
| **Geometri Tanda Tangan** | Motif sudut 45° dari `Submark Logo.png` boleh dipakai secara sangat tipis (misalnya sebagai penanda garis aktif `brand-accent` atau elemen SVG geometris kecil di Hero/Closing CTA) — tidak sebagai pattern latar ramai. |
| **Performa Gambar** | Gunakan ukuran `width`/`height` eksplisit (hindari CLS), `loading="lazy"` pada gambar Portofolio, dan `decoding="async"`. |

> [!WARNING]
> **Temuan Aset Brand (`src/assets/`):** Pada `Primary Logo.png` dan `Wordmark Logo.png`, teks tagline saat ini terbaca **"Tecnology rack"** (kurang huruf `h` dan huruf `r` kecil). Disarankan memperbaiki file logo sumber menjadi **"Technology Rack"** (atau menggunakan `Submark Logo.png` + teks wordmark tajam) sebelum deploy produksi ke `motrack.web.id`.

---

## 7. State Interaktif & Aksesibilitas

| Komponen | Default | Hover | Active / Selected | Focus-Visible | Disabled |
|---|---|---|---|---|---|
| **`btn-primary`** | `bg-brand text-white` | `bg-brand-dark` | Sedikit lebih gelap (`opacity-95`) | `ring-2 ring-brand-accent ring-offset-2` | `opacity-50 cursor-not-allowed` |
| **`btn-secondary`** | `bg-white border border-brand text-brand` | `bg-brand-surface` | `bg-neutral-200/70` | `ring-2 ring-brand-accent ring-offset-2` | `opacity-50 cursor-not-allowed` |
| **`btn-accent`** *(di latar gelap)* | `bg-brand-accent text-brand-darkest` | `bg-brand-accent-dark` | `opacity-95` | `ring-2 ring-white ring-offset-2 ring-offset-brand-darkest` | `opacity-50 cursor-not-allowed` |
| **Pricing Card** | Border `neutral-200` (`featured`: `border-2 border-brand`), `--shadow-card` | `--shadow-card-hover` (tanpa `scale`) | — | — | — |
| **Tab Switcher (`#pricing`)** | Teks `neutral-600` di dalam lintasan `bg-brand-surface` | Teks `neutral-900` | Pill aktif `bg-brand text-white` (transisi warna cepat) | `ring-2 ring-brand-accent` | — |
| **Filter Portfolio** | Pill `bg-white border-neutral-200 text-neutral-700` | `border-brand text-brand` | `bg-brand text-white border-brand` | `ring-2 ring-brand-accent` | — |
| **Input Form (`/invoice`)** | `border-neutral-200 bg-white` | `border-neutral-300` | `border-brand` | `ring-2 ring-brand-accent/60 border-brand outline-none` | `bg-neutral-100 text-neutral-500` |
| **Floating WA** | Pojok kanan bawah (`bottom-5 right-5 z-40`), ikon WA jelas | Sedikit terangkat (`shadow` menguat) | `scale-[0.97]` | `ring-2 ring-brand-accent ring-offset-2` | — |

**Aturan Aksesibilitas Wajib:**
- Semua tombol ikon saja (mis. tombol menu mobile, hapus item Invoice, `FloatingWA`) wajib memiliki `aria-label` berbahasa Indonesia yang jelas.
- Tab Switcher `#pricing` menggunakan `role="tablist"`, `role="tab"`, `aria-selected`, dan bisa dinavigasi dengan keyboard (`Enter`/`Space`).
- Seluruh tautan WhatsApp dibentuk lewat helper `createWhatsAppUrl(message)` menuju `https://wa.me/6281249175576?text=...` dengan `target="_blank" rel="noopener noreferrer"`.

---

## 8. Aturan Motion & `prefers-reduced-motion`

| Gerakan | Properti yang Dianimasikan | Durasi & Easing | Aturan Performa |
|---|---|---|---|
| **Hover Tombol & Card** | `background-color`, `border-color`, `box-shadow` | `200ms ease-out` | Tidak ada `transform: scale()` besar yang menggeser layout sekitar. |
| **Scroll Reveal (`MotionReveal`)** | `opacity: 0 → 1`, `y: 14px → 0` | `400ms cubic-bezier(0.22, 1, 0.36, 1)` | Wajib `viewport={{ once: true, amount: "some" }}` agar elemen tidak hilang di layar HP pendek. |
| **Idle Floating Si Mo (Hero)** | `y: [0, -6, 0]` | `5s ease-in-out infinite` | Hanya pada `mo-hero.png`. Jangan dipasang di banyak elemen sekaligus. |
| **Pergantian Tab `#pricing` & Filter** | `opacity` + geser tipis `y: 6px → 0` | `180ms ease-out` | Tidak memblokir klik cepat; gunakan `AnimatePresence mode="wait"` hanya bila ringan. |
| **Reduced Motion** | Seluruh animasi gerak & infinite float **dimatikan** | `0ms` / statis | Bungkus root aplikasi dengan `<MotionConfig reducedMotion="user">` dari `framer-motion`. |

---

## 9. Referensi Token Tailwind CSS v4 (`src/index.css`)

Salinan referensi siap pakai saat memasuki tahap implementasi (tidak diterapkan sekarang):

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
  --color-success-text: #047857;
  --color-warning: #F59E0B;
  --color-danger: #EF4444;
  --color-danger-text: #DC2626;

  --font-sans: 'Inter', system-ui, -apple-system, sans-serif;

  --shadow-card: 0 1px 3px 0 rgba(34, 37, 105, 0.06), 0 1px 2px -1px rgba(34, 37, 105, 0.05);
  --shadow-card-hover: 0 6px 20px 0 rgba(34, 37, 105, 0.12);
}
```

---

## 10. Checklist Anti-AI-Slop Khusus MoTrack

- [ ] Tidak ada gradient latar belakang ungu/biru/cyan neon yang ramai.
- [ ] Tidak ada kartu kaca buram (`backdrop-blur`) di atas pola warna-warni.
- [ ] Turquoise `#4EDFD2` **tidak** dipakai sebagai teks di atas putih (rasio 1.64:1).
- [ ] Teks muted di atas `#F3F4F6` memakai `neutral-600` (`#4B5563`), bukan `neutral-500`.
- [ ] Badge kuning `warning` (`#F59E0B`) selalu memakai teks gelap `neutral-900` (`#111827`).
- [ ] Maskot Si Mo hanya muncul di Hero dan Closing CTA — tidak diulang di setiap card.
- [ ] Tab `#pricing` memisahkan **Paket Website** (default), **Copywriting & Dokumen**, dan **Kelas Koding**.
- [ ] Semua pricing card mempertahankan `rounded-[2.2rem]`, badge `absolute -top-3`, `divide-y divide-neutral-100`, harga `text-brand-dark`, dan centang `text-success`.
- [ ] Semua angka Rupiah & nomor invoice memakai `tabular-nums`.
- [ ] Sudah diuji visual & interaksi pada lebar `375px`, `768px`, dan `1280px` tanpa horizontal overflow.

---

## 11. Uji Akhir — *"Apakah desain ini masih khas MoTrack jika logo diganti?"*

**Jawaban jujur: Ya sebagian besar — terutama pada warna, Si Mo, dan alur produknya — tetapi *belum sepenuhnya* dari sisi tipografi.**

1. **Yang SUDAH sangat khas MoTrack (bahkan tanpa logo):**
   - **Karakter Si Mo (`mo-hero.png` & `mo-peek.png`)** dengan garis outline navy tebal dan hoodie `#222569` bermata `#4EDFD2` langsung mengenalkan identitas lokal-ramah sekaligus teknis (cocok bagi pemilik UMKM Jember dan orang tua siswa SMP/SMA).
   - **Disiplin palet Putih + Deep Navy `#222569` + Turquoise tipis `#4EDFD2`** berbeda jelas dari template agensi AI-slop yang biasanya gelap penuh dengan gradient ungu/biru neon.
   - **Arsitektur bisnis yang spesifik:** pemisahan tab `Paket Website | Copywriting & Dokumen | Kelas Koding`, halaman khusus `/cafe`, dan alat internal `/invoice` dengan kategori `KLS` + diskon otomatis adalah ciri khas operasional nyata MoTrack, bukan landing page generik.
   - **Pricing card `rounded-[2.2rem]`** dengan `divide-y divide-neutral-100`, badge amber melayang ber-teks gelap, dan centang hijau tegas membangun karakter kartu yang mudah dikenali.

2. **Kelemahan jujur yang perlu disadari:**
   - **Tipografi `Inter`** adalah font default web modern sehingga jika hanya melihat teks headline di luar konteks Si Mo dan palet navy-turquoise, struktur tipografinya masih terasa dekat dengan banyak SaaS/agensi lain. Ini masih dipertahankan untuk menjaga **bobot file ringan di HP**, konsistensi dengan `src/DESIGN.md`, dan keterbacaan tabel Invoice.
   - **Saran opsional di iterasi mendatang** (jika suatu saat ingin menaikkan ciri khas tipografi tanpa mengorbankan performa): pasangkan satu *display font* tegas untuk `h1`/`h2`/harga saja (mis. `Plus Jakarta Sans` atau `Space Grotesk`), sementara `Inter` tetap menangani body, form, dan Preview Invoice A4.

---
*Status: Dokumen arah desain selesai. Tidak ada kode UI (`.tsx`, `.css`, `.html`) yang diubah pada tahap ini.*
