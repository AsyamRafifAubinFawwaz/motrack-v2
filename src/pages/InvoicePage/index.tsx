import { useState } from "react";
import { ArrowLeft, Download, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { BRAND_INFO } from "../../data/navigation";
import type { InvoiceData } from "../../types";
import {
  calculateInvoiceTotals,
  generateInvoiceNumber,
} from "../../utils/formatters";
import { InvoiceForm } from "./components/InvoiceForm";
import { InvoicePreview } from "./components/InvoicePreview";
import { useInvoiceExport } from "./hooks/useInvoiceExport";

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const INITIAL_INVOICE_DATA: InvoiceData = {
  sender: {
    name: "Asyam Rafif Aubin Fawwaz",
    address: BRAND_INFO.location,
    phone: BRAND_INFO.phone,
    email: "motrackofficial@gmail.com",
  },
  customer: "Customer",
  invoiceCategory: "WEB",
  invoiceDate: getTodayDateString(),
  invoiceCounter: 1,
  items: [
    {
      id: 1,
      description: "Pembuatan Website Landing Page",
      price: 850000,
      qty: 1,
    },
  ],
  discount: {
    type: "none",
    value: 0,
    label: "",
  },
  payment: {
    method: "DANA/GOPAY",
    details: "0812-4917-5576",
    accountName: "ASYAM RAFIF AUBIN FAWWAZ",
    instruction: "*Mohon lampirkan bukti transfer setelah pembayaran",
  },
};

export function InvoicePage() {
  const [data, setData] = useState<InvoiceData>(INITIAL_INVOICE_DATA);
  const { previewRef, isExporting, exportError, exportToPdf } =
    useInvoiceExport();

  const { subtotal } = calculateInvoiceTotals(data.items, data.discount);
  const invoiceNumber = generateInvoiceNumber(
    data.invoiceCategory,
    data.invoiceDate,
    data.invoiceCounter
  );

  return (
    <div className="flex min-h-screen flex-col bg-brand-surface lg:flex-row">
      {/* Panel Kiri: Sticky Form */}
      <aside className="flex w-full flex-col border-b border-neutral-200 bg-brand-surface lg:sticky lg:top-0 lg:h-screen lg:w-1/3 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between border-b border-neutral-200 bg-white px-4 py-3.5 sm:px-5">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl px-2 text-sm font-semibold text-brand transition-colors hover:bg-brand-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Home</span>
          </Link>
          <span className="text-xs font-bold tracking-tight text-neutral-600 tabular-nums">
            {invoiceNumber}
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          <InvoiceForm data={data} subtotal={subtotal} onChange={setData} />
        </div>

        <div className="sticky bottom-0 border-t border-neutral-200 bg-white p-4 sm:px-5">
          {exportError && (
            <p className="mb-2 text-xs font-medium text-danger-text">
              {exportError}
            </p>
          )}
          <button
            type="button"
            onClick={() => void exportToPdf(invoiceNumber)}
            disabled={isExporting}
            className="btn-primary w-full text-sm"
          >
            {isExporting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Menyiapkan PDF...</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Unduh PDF ({invoiceNumber}.pdf)</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Panel Kanan: Preview A4 */}
      <main className="w-full flex-1 overflow-x-auto p-4 sm:p-6 lg:w-2/3 lg:p-10">
        <div className="min-w-[210mm]">
          <InvoicePreview ref={previewRef} data={data} />
        </div>
      </main>
    </div>
  );
}
