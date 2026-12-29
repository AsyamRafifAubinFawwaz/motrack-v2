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
  if (Number.isNaN(date.getTime())) return "-";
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
