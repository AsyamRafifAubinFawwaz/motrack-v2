import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import {
  CAFE_PLANS,
  CODING_PLANS,
  COPYWRITING_PLANS,
  WEBSITE_ADDONS,
  WEBSITE_PLANS,
} from "../../../data/pricing";
import type {
  DiscountType,
  InvoiceCategory,
  InvoiceData,
} from "../../../types";
import { INVOICE_CATEGORY_LABELS, formatRupiah } from "../../../utils/formatters";

interface InvoiceFormProps {
  data: InvoiceData;
  subtotal: number;
  onChange: (next: InvoiceData) => void;
}

interface PricelistPreset {
  id: string;
  group: string;
  label: string;
  description: string;
  price: number;
  category: InvoiceCategory;
}

function parseRupiahString(raw: string): number {
  const digits = raw.replace(/[^0-9]/g, "");
  return digits ? Number(digits) : 0;
}

const PRICELIST_PRESETS: PricelistPreset[] = [
  ...WEBSITE_PLANS.map((plan) => ({
    id: `web-${plan.id}`,
    group: "Website",
    label: `${plan.name} — ${plan.price}`,
    description: `Paket Website ${plan.name}`,
    price: parseRupiahString(plan.price),
    category: "WEB" as InvoiceCategory,
  })),
  ...CAFE_PLANS.map((plan) => ({
    id: `cafe-${plan.id}`,
    group: "Kafe & F&B",
    label: `${plan.name} — ${plan.price}`,
    description: `Website Kafe & F&B — ${plan.name}`,
    price: parseRupiahString(plan.price),
    category: "WEB" as InvoiceCategory,
  })),
  ...COPYWRITING_PLANS.map((plan) => ({
    id: `cpy-${plan.id}`,
    group: "Copywriting & Dokumen",
    label: `${plan.name} — ${plan.price}`,
    description: `Copywriting — ${plan.name}`,
    price: parseRupiahString(plan.price),
    category: "CPY" as InvoiceCategory,
  })),
  ...CODING_PLANS.map((plan) => ({
    id: `kls-${plan.id}`,
    group: "Kelas Koding",
    label: `${plan.name} — ${plan.price}`,
    description: `Kelas Koding — ${plan.name}`,
    price: parseRupiahString(plan.price),
    category: "KLS" as InvoiceCategory,
  })),
  ...WEBSITE_ADDONS.map((addon) => ({
    id: `addon-${addon.id}`,
    group: "Addons",
    label: `${addon.name} — ${addon.price}`,
    description: `Addon — ${addon.name}`,
    price: parseRupiahString(addon.price),
    category: "WEB" as InvoiceCategory,
  })),
];

const PRESET_GROUPS = [
  "Website",
  "Kafe & F&B",
  "Copywriting & Dokumen",
  "Kelas Koding",
  "Addons",
];

const INPUT_CLASS =
  "w-full min-h-[44px] rounded-xl border border-neutral-200 bg-white px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 transition-colors hover:border-neutral-300 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-accent/60";

const LABEL_CLASS = "mb-1.5 block text-xs font-semibold text-neutral-700";

const CATEGORIES: InvoiceCategory[] = ["WEB", "DSN", "CPY", "KLS"];

export function InvoiceForm({ data, subtotal, onChange }: InvoiceFormProps) {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(
    PRICELIST_PRESETS[0]?.id ?? ""
  );

  const updateSender = (field: keyof InvoiceData["sender"], value: string) => {
    onChange({
      ...data,
      sender: { ...data.sender, [field]: value },
    });
  };

  const updatePayment = (field: keyof InvoiceData["payment"], value: string) => {
    onChange({
      ...data,
      payment: { ...data.payment, [field]: value },
    });
  };

  const updateItem = (
    id: number,
    field: "description" | "price" | "qty",
    value: string | number
  ) => {
    onChange({
      ...data,
      items: data.items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    });
  };

  const addItem = () => {
    const nextId =
      data.items.length > 0
        ? Math.max(...data.items.map((item) => item.id)) + 1
        : 1;
    onChange({
      ...data,
      items: [...data.items, { id: nextId, description: "", price: 0, qty: 1 }],
    });
  };

  const addFromPreset = () => {
    const preset = PRICELIST_PRESETS.find((p) => p.id === selectedPresetId);
    if (!preset) return;

    const nextId =
      data.items.length > 0
        ? Math.max(...data.items.map((item) => item.id)) + 1
        : 1;

    onChange({
      ...data,
      invoiceCategory: preset.category,
      items: [
        ...data.items,
        {
          id: nextId,
          description: preset.description,
          price: preset.price,
          qty: 1,
        },
      ],
    });
  };

  const removeItem = (id: number) => {
    if (data.items.length <= 1) return;
    onChange({
      ...data,
      items: data.items.filter((item) => item.id !== id),
    });
  };

  const handleDiscountTypeChange = (type: DiscountType) => {
    let value = data.discount.value;
    if (type === "none") value = 0;
    if (type === "percent") value = Math.min(100, Math.max(0, value));
    if (type === "nominal") value = Math.min(subtotal, Math.max(0, value));

    onChange({
      ...data,
      discount: { ...data.discount, type, value },
    });
  };

  const handleDiscountValueChange = (raw: string) => {
    const parsed = Number(raw);
    const safe = Number.isNaN(parsed) ? 0 : parsed;
    let clamped = Math.max(0, safe);

    if (data.discount.type === "percent") {
      clamped = Math.min(100, clamped);
    } else if (data.discount.type === "nominal") {
      clamped = Math.min(subtotal, clamped);
    }

    onChange({
      ...data,
      discount: { ...data.discount, value: clamped },
    });
  };

  return (
    <div className="space-y-6">
      {/* Info Invoice */}
      <fieldset className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-4">
        <legend className="px-1 text-xs font-bold uppercase tracking-wider text-brand">
          Detail Invoice
        </legend>

        <div>
          <label htmlFor="invoice-category" className={LABEL_CLASS}>
            Kategori Layanan
          </label>
          <select
            id="invoice-category"
            value={data.invoiceCategory}
            onChange={(e) =>
              onChange({
                ...data,
                invoiceCategory: e.target.value as InvoiceCategory,
              })
            }
            className={INPUT_CLASS}
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat} — {INVOICE_CATEGORY_LABELS[cat]}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="invoice-date" className={LABEL_CLASS}>
              Tanggal
            </label>
            <input
              id="invoice-date"
              type="date"
              value={data.invoiceDate}
              onChange={(e) =>
                onChange({ ...data, invoiceDate: e.target.value })
              }
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="invoice-counter" className={LABEL_CLASS}>
              Nomor Urut
            </label>
            <input
              id="invoice-counter"
              type="number"
              min={1}
              value={data.invoiceCounter}
              onChange={(e) =>
                onChange({
                  ...data,
                  invoiceCounter: Math.max(1, Number(e.target.value) || 1),
                })
              }
              className={`${INPUT_CLASS} tabular-nums`}
            />
          </div>
        </div>

        <div>
          <label htmlFor="invoice-customer" className={LABEL_CLASS}>
            Ditagihkan Kepada (Klien)
          </label>
          <input
            id="invoice-customer"
            type="text"
            placeholder="Contoh: Kopi Senja Jember"
            value={data.customer}
            onChange={(e) => onChange({ ...data, customer: e.target.value })}
            className={INPUT_CLASS}
          />
        </div>
      </fieldset>

      {/* Item Tagihan */}
      <fieldset className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-4">
        <legend className="px-1 text-xs font-bold uppercase tracking-wider text-brand">
          Item Tagihan
        </legend>

        {/* Quick-add dari Pricelist */}
        <div className="space-y-2 rounded-xl border border-neutral-200 bg-brand-surface p-3">
          <label
            htmlFor="pricelist-preset"
            className="block text-xs font-semibold text-neutral-700"
          >
            Pilih dari Paket Pricelist
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <select
              id="pricelist-preset"
              value={selectedPresetId}
              onChange={(e) => setSelectedPresetId(e.target.value)}
              className={`${INPUT_CLASS} flex-1`}
            >
              {PRESET_GROUPS.map((group) => (
                <optgroup key={group} label={group}>
                  {PRICELIST_PRESETS.filter((p) => p.group === group).map(
                    (preset) => (
                      <option key={preset.id} value={preset.id}>
                        {preset.label}
                      </option>
                    )
                  )}
                </optgroup>
              ))}
            </select>
            <button
              type="button"
              onClick={addFromPreset}
              className="btn-primary shrink-0 whitespace-nowrap px-4 py-2 text-xs"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Tambah</span>
            </button>
          </div>
          <p className="text-[11px] leading-snug text-neutral-600">
            Menambahkan paket otomatis menyesuaikan kategori invoice (WEB / CPY
            / KLS) dan tetap bisa diedit manual.
          </p>
        </div>

        <div className="space-y-3">
          {data.items.map((item, idx) => (
            <div
              key={item.id}
              className="space-y-2.5 rounded-xl border border-neutral-200 bg-brand-surface/50 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-neutral-600">
                  Item #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  disabled={data.items.length <= 1}
                  aria-label={`Hapus item ${idx + 1}`}
                  className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg text-danger transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <input
                id={`item-desc-${item.id}`}
                type="text"
                aria-label={`Deskripsi item ${idx + 1}`}
                placeholder="Deskripsi layanan atau produk"
                value={item.description}
                onChange={(e) =>
                  updateItem(item.id, "description", e.target.value)
                }
                className={INPUT_CLASS}
              />

              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label
                    htmlFor={`item-price-${item.id}`}
                    className="mb-1 block text-[11px] font-medium text-neutral-600"
                  >
                    Harga Satuan (Rp)
                  </label>
                  <input
                    id={`item-price-${item.id}`}
                    type="number"
                    min={0}
                    value={item.price}
                    onChange={(e) =>
                      updateItem(
                        item.id,
                        "price",
                        Math.max(0, Number(e.target.value) || 0)
                      )
                    }
                    className={`${INPUT_CLASS} tabular-nums`}
                  />
                </div>
                <div>
                  <label
                    htmlFor={`item-qty-${item.id}`}
                    className="mb-1 block text-[11px] font-medium text-neutral-600"
                  >
                    Qty
                  </label>
                  <input
                    id={`item-qty-${item.id}`}
                    type="number"
                    min={1}
                    value={item.qty}
                    onChange={(e) =>
                      updateItem(
                        item.id,
                        "qty",
                        Math.max(1, Number(e.target.value) || 1)
                      )
                    }
                    className={`${INPUT_CLASS} tabular-nums`}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={addItem}
          className="btn-secondary w-full whitespace-nowrap text-sm"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Tambah Item Custom</span>
        </button>
      </fieldset>

      {/* Diskon Otomatis */}
      <fieldset className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-4">
        <legend className="px-1 text-xs font-bold uppercase tracking-wider text-brand">
          Diskon / Potongan Harga
        </legend>

        <div>
          <label htmlFor="discount-type" className={LABEL_CLASS}>
            Tipe Diskon
          </label>
          <select
            id="discount-type"
            value={data.discount.type}
            onChange={(e) =>
              handleDiscountTypeChange(e.target.value as DiscountType)
            }
            className={INPUT_CLASS}
          >
            <option value="none">Tanpa Diskon</option>
            <option value="percent">Persen (%)</option>
            <option value="nominal">Nominal (Rp)</option>
          </select>
        </div>

        {data.discount.type !== "none" && (
          <>
            <div>
              <label htmlFor="discount-value" className={LABEL_CLASS}>
                {data.discount.type === "percent"
                  ? "Nilai Diskon (% · Maks 100%)"
                  : `Nominal Diskon (Rp · Maks ${formatRupiah(subtotal)})`}
              </label>
              <input
                id="discount-value"
                type="number"
                min={0}
                max={data.discount.type === "percent" ? 100 : subtotal}
                value={data.discount.value}
                onChange={(e) => handleDiscountValueChange(e.target.value)}
                className={`${INPUT_CLASS} tabular-nums`}
              />
            </div>

            <div>
              <label htmlFor="discount-label" className={LABEL_CLASS}>
                Label Diskon (Opsional)
              </label>
              <input
                id="discount-label"
                type="text"
                placeholder="Contoh: Promo Launching / Diskon Pelajar"
                value={data.discount.label ?? ""}
                onChange={(e) =>
                  onChange({
                    ...data,
                    discount: { ...data.discount, label: e.target.value },
                  })
                }
                className={INPUT_CLASS}
              />
            </div>
          </>
        )}
      </fieldset>

      {/* Diterbitkan Oleh */}
      <fieldset className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-4">
        <legend className="px-1 text-xs font-bold uppercase tracking-wider text-brand">
          Diterbitkan Oleh
        </legend>

        <div>
          <label htmlFor="sender-name" className={LABEL_CLASS}>
            Nama Usaha
          </label>
          <input
            id="sender-name"
            type="text"
            value={data.sender.name}
            onChange={(e) => updateSender("name", e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="sender-address" className={LABEL_CLASS}>
            Alamat
          </label>
          <input
            id="sender-address"
            type="text"
            value={data.sender.address}
            onChange={(e) => updateSender("address", e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="sender-phone" className={LABEL_CLASS}>
              Telepon / WA
            </label>
            <input
              id="sender-phone"
              type="text"
              value={data.sender.phone}
              onChange={(e) => updateSender("phone", e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
          <div>
            <label htmlFor="sender-email" className={LABEL_CLASS}>
              Email
            </label>
            <input
              id="sender-email"
              type="email"
              value={data.sender.email}
              onChange={(e) => updateSender("email", e.target.value)}
              className={INPUT_CLASS}
            />
          </div>
        </div>
      </fieldset>

      {/* Info Pembayaran */}
      <fieldset className="space-y-3 rounded-2xl border border-neutral-200 bg-white p-4">
        <legend className="px-1 text-xs font-bold uppercase tracking-wider text-brand">
          Informasi Pembayaran
        </legend>

        <div>
          <label htmlFor="payment-method" className={LABEL_CLASS}>
            Metode / Bank
          </label>
          <input
            id="payment-method"
            type="text"
            value={data.payment.method}
            onChange={(e) => updatePayment("method", e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="payment-details" className={LABEL_CLASS}>
            No. Rekening / E-Wallet
          </label>
          <input
            id="payment-details"
            type="text"
            value={data.payment.details}
            onChange={(e) => updatePayment("details", e.target.value)}
            className={`${INPUT_CLASS} tabular-nums`}
          />
        </div>
        <div>
          <label htmlFor="payment-name" className={LABEL_CLASS}>
            Atas Nama
          </label>
          <input
            id="payment-name"
            type="text"
            value={data.payment.accountName}
            onChange={(e) => updatePayment("accountName", e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
        <div>
          <label htmlFor="payment-instruction" className={LABEL_CLASS}>
            Instruksi Tambahan
          </label>
          <textarea
            id="payment-instruction"
            rows={2}
            value={data.payment.instruction}
            onChange={(e) => updatePayment("instruction", e.target.value)}
            className={`${INPUT_CLASS} min-h-[76px] resize-y`}
          />
        </div>
      </fieldset>
    </div>
  );
}
