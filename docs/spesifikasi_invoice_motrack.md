# INVOICE_SPEC.md — Fitur Invoice (`/invoice`)

## Fitur Baru yang Ditambahkan
1. **Kategori Layanan baru: `KLS` (Kelas Koding)**
   - `WEB`: Web Development
   - `DSN`: Web / UI Design
   - `CPY`: Copywriting & Dokumen
   - `KLS`: Kelas Koding
   - Format nomor otomatis: `INV-{KATEGORI}-{YYYYMMDD}-{COUNTER_3_DIGIT}`
     Contoh: `INV-KLS-20261227-001`
2. **Diskon / Potongan Harga Otomatis**
   - Pilihan tipe: `Tanpa Diskon` (`none`), `Persen (%)` (`percent`), `Nominal (Rp)` (`nominal`).
   - Input `value` + input opsional `label` (contoh: *Promo Launching*, *Diskon Pelajar*).
   - Tampil otomatis di Preview A4:
     - `Subtotal`
     - `Diskon` (hanya muncul jika `> 0`, teks merah `text-danger`, contoh: `- Rp 150.000`)
     - `Grand Total` (box solid `bg-brand text-white`)

## Layout & Export
- Tanpa Navbar & Footer.
- Split screen: Kolom kiri (`lg:w-1/3`, sticky) berisi tombol Home, form input, & tombol Unduh PDF. Kolom kanan (`lg:w-2/3`) berisi Preview A4 (`210mm x 297mm`, padding `20mm 15mm`).
- Tabel minimal **6 baris** (otomatis tambah baris kosong jika item `< 6`).
- Export PDF memakai `html-to-image` (`toJpeg`, `quality: 0.85`, `cacheBust: true`, `pixelRatio: 2`) → `jsPDF("p", "mm", "a4")`.

## Logika Kalkulasi (`src/utils/formatters.ts`)
```ts
import type { InvoiceCategory, InvoiceDiscount, InvoiceItem } from "../types";

export const INVOICE_CATEGORY_LABELS: Record<InvoiceCategory, string> = {
  WEB: "Web Development",
  DSN: "Web / UI Design",
  CPY: "Copywriting & Dokumen",
  KLS: "Kelas Koding",
};

export function generateInvoiceNumber(
  category: InvoiceCategory,
  date: string,
  counter: number
): string {
  const datePart = date.replace(/-/g, "");
  const counterPart = Math.max(1, counter).toString().padStart(3, "0");
  return `INV-${category}-${datePart}-${counterPart}`;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace("Rp", "Rp ");
}

export function formatTanggalID(dateStr: string): string {
  if (!dateStr) return "-";
  const date = new Date(`${dateStr}T00:00:00`);
  return date.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

export function calculateInvoiceTotals(
  items: InvoiceItem[],
  discount: InvoiceDiscount
) {
  const subtotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);
  let discountAmount = 0;

  if (discount.type === "percent") {
    const pct = Math.min(100, Math.max(0, discount.value));
    discountAmount = Math.round((subtotal * pct) / 100);
  } else if (discount.type === "nominal") {
    discountAmount = Math.min(subtotal, Math.max(0, discount.value));
  }

  return {
    subtotal,
    discountAmount,
    grandTotal: Math.max(0, subtotal - discountAmount),
  };
}
```