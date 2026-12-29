import { forwardRef } from "react";
import primaryLogo from "../../../assets/Primary Logo.png";
import wordmarkLogo from "../../../assets/Wordmark Logo.png";
import type { InvoiceData } from "../../../types";
import {
  calculateInvoiceTotals,
  formatRupiah,
  formatTanggalID,
  generateInvoiceNumber,
} from "../../../utils/formatters";

interface InvoicePreviewProps {
  data: InvoiceData;
}

const MIN_TABLE_ROWS = 6;

export const InvoicePreview = forwardRef<HTMLDivElement, InvoicePreviewProps>(
  function InvoicePreview({ data }, ref) {
    const invoiceNumber = generateInvoiceNumber(
      data.invoiceCategory,
      data.invoiceDate,
      data.invoiceCounter
    );
    const { subtotal, discountAmount, grandTotal } = calculateInvoiceTotals(
      data.items,
      data.discount
    );
    const fillerRowCount = Math.max(0, MIN_TABLE_ROWS - data.items.length);
    const discountLabelText =
      data.discount.label && data.discount.label.trim().length > 0
        ? `Diskon (${data.discount.label.trim()})`
        : data.discount.type === "percent"
          ? `Diskon (${data.discount.value}%)`
          : "Diskon";

    return (
      <div
        ref={ref}
        style={{
          width: "210mm",
          minHeight: "297mm",
          padding: "20mm 15mm",
          backgroundColor: "#FFFFFF",
          color: "#111827",
          boxSizing: "border-box",
          fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        }}
        className="mx-auto shadow-[var(--shadow-card-hover)]"
      >
        {/* Header: INVOICE kiri + Primary Logo kanan */}
        <div
          className="flex items-center justify-between pb-5"
          style={{ borderBottom: "2px solid #111827" }}
        >
          <h1
            className="text-[42px] font-extrabold leading-none tracking-tight"
            style={{ color: "#111827" }}
          >
            INVOICE
          </h1>
          <img
            src={primaryLogo}
            alt="MoTrack Logo"
            width={72}
            height={72}
            className="h-[68px] w-auto object-contain"
          />
        </div>

        {/* Info Pengirim & Penerima */}
        <div className="mt-7 grid grid-cols-2 gap-8 text-[13px] leading-relaxed">
          <div>
            <p
              className="mb-2 text-xs font-bold uppercase tracking-wide"
              style={{ color: "#111827" }}
            >
              DITERBITKAN OLEH :
            </p>
            <p className="font-bold" style={{ color: "#111827" }}>
              {data.sender.name || "-"}
            </p>
            <p style={{ color: "#374151" }}>{data.sender.address || "-"}</p>
            <p style={{ color: "#374151" }}>WA: {data.sender.phone || "-"}</p>
            <p style={{ color: "#374151" }}>Email: {data.sender.email || "-"}</p>
          </div>

          <div className="text-right">
            <p
              className="mb-2 text-xs font-bold uppercase tracking-wide"
              style={{ color: "#111827" }}
            >
              DITAGIHKAN KEPADA:
            </p>
            <p className="font-bold" style={{ color: "#111827" }}>
              {data.customer || "Customer"}
            </p>
            <p className="tabular-nums" style={{ color: "#374151" }}>
              No. Invoice: {invoiceNumber}
            </p>
            <p style={{ color: "#374151" }}>
              Tanggal: {formatTanggalID(data.invoiceDate)}
            </p>
          </div>
        </div>

        {/* Tabel Item (minimal 6 baris, grid border penuh) */}
        <div className="mt-8">
          <table
            className="w-full border-collapse text-[13px]"
            style={{ border: "1px solid #9CA3AF" }}
          >
            <thead>
              <tr style={{ backgroundColor: "#222569", color: "#FFFFFF" }}>
                <th
                  className="w-14 px-3 py-3 text-center font-bold"
                  style={{ borderRight: "1px solid #222569" }}
                >
                  No
                </th>
                <th
                  className="px-4 py-3 text-left font-bold"
                  style={{ borderRight: "1px solid #222569" }}
                >
                  Item Description
                </th>
                <th
                  className="w-32 px-4 py-3 text-center font-bold"
                  style={{ borderRight: "1px solid #222569" }}
                >
                  Price
                </th>
                <th
                  className="w-20 px-3 py-3 text-center font-bold"
                  style={{ borderRight: "1px solid #222569" }}
                >
                  Qty
                </th>
                <th className="w-36 px-4 py-3 text-center font-bold">Total</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((item, idx) => (
                <tr key={item.id} style={{ backgroundColor: "#FFFFFF" }}>
                  <td
                    className="px-3 py-3.5 text-center font-bold tabular-nums"
                    style={{
                      color: "#111827",
                      borderTop: "1px solid #9CA3AF",
                      borderRight: "1px solid #9CA3AF",
                    }}
                  >
                    {idx + 1}
                  </td>
                  <td
                    className="px-4 py-3.5 font-bold"
                    style={{
                      color: "#111827",
                      borderTop: "1px solid #9CA3AF",
                      borderRight: "1px solid #9CA3AF",
                    }}
                  >
                    {item.description || "-"}
                  </td>
                  <td
                    className="px-4 py-3.5 text-center font-bold tabular-nums"
                    style={{
                      color: "#111827",
                      borderTop: "1px solid #9CA3AF",
                      borderRight: "1px solid #9CA3AF",
                    }}
                  >
                    {formatRupiah(item.price)}
                  </td>
                  <td
                    className="px-3 py-3.5 text-center font-bold tabular-nums"
                    style={{
                      color: "#111827",
                      borderTop: "1px solid #9CA3AF",
                      borderRight: "1px solid #9CA3AF",
                    }}
                  >
                    {item.qty}
                  </td>
                  <td
                    className="px-4 py-3.5 text-center font-bold tabular-nums"
                    style={{
                      color: "#111827",
                      borderTop: "1px solid #9CA3AF",
                    }}
                  >
                    {formatRupiah(item.price * item.qty)}
                  </td>
                </tr>
              ))}

              {Array.from({ length: fillerRowCount }).map((_, idx) => (
                <tr
                  key={`filler-${idx}`}
                  style={{ backgroundColor: "#FFFFFF", height: "42px" }}
                >
                  <td
                    style={{
                      borderTop: "1px solid #9CA3AF",
                      borderRight: "1px solid #9CA3AF",
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      borderTop: "1px solid #9CA3AF",
                      borderRight: "1px solid #9CA3AF",
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      borderTop: "1px solid #9CA3AF",
                      borderRight: "1px solid #9CA3AF",
                    }}
                  >
                    &nbsp;
                  </td>
                  <td
                    style={{
                      borderTop: "1px solid #9CA3AF",
                      borderRight: "1px solid #9CA3AF",
                    }}
                  >
                    &nbsp;
                  </td>
                  <td style={{ borderTop: "1px solid #9CA3AF" }}>&nbsp;</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Baris Bawah Tabel: Wordmark kiri + Total Tagihan kanan */}
        <div className="mt-4 flex items-start justify-between gap-6">
          <div className="pt-1">
            <img
              src={wordmarkLogo}
              alt="MoTrack Wordmark"
              width={175}
              height={50}
              className="h-12 w-auto object-contain"
            />
          </div>

          <div className="w-[265px] shrink-0">
            {discountAmount > 0 && (
              <div className="mb-2 space-y-1 px-2 text-xs">
                <div className="flex items-center justify-between">
                  <span style={{ color: "#374151" }}>Subtotal</span>
                  <span
                    className="font-semibold tabular-nums"
                    style={{ color: "#111827" }}
                  >
                    {formatRupiah(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span style={{ color: "#DC2626" }}>{discountLabelText}</span>
                  <span
                    className="shrink-0 font-semibold tabular-nums"
                    style={{ color: "#DC2626" }}
                  >
                    - {formatRupiah(discountAmount)}
                  </span>
                </div>
              </div>
            )}

            <div
              className="flex items-center justify-between px-5 py-3 text-sm font-bold"
              style={{ backgroundColor: "#222569", color: "#FFFFFF" }}
            >
              <span>Total Tagihan :</span>
              <span className="tabular-nums">{formatRupiah(grandTotal)}</span>
            </div>
          </div>
        </div>

        {/* Kotak Metode Pembayaran Solid Turquoise */}
        <div
          className="mt-14 w-[310px] px-5 py-4 text-[13px] leading-relaxed"
          style={{
            backgroundColor: "#4EDFD2",
            border: "1px solid #2EBFAF",
            color: "#111235",
          }}
        >
          <p className="font-bold uppercase tracking-wide">
            METODE PEMBAYARAN:
          </p>
          <p className="mt-1 tabular-nums">
            {data.payment.method || "-"}: {data.payment.details || "-"}
          </p>
          <p>A.n: {data.payment.accountName || "-"}</p>
          {data.payment.instruction && (
            <p className="mt-2.5 italic">{data.payment.instruction}</p>
          )}
        </div>
      </div>
    );
  }
);
