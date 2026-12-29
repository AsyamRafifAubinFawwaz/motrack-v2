import { MessageCircle } from "lucide-react";
import { WEBSITE_ADDONS } from "../../../data/pricing";
import { createWhatsAppUrl } from "../../../utils/whatsapp";

export function Addons() {
  return (
    <div className="mt-12">
      <h3 className="mb-4 text-center text-lg font-bold text-neutral-900 md:text-left">
        Layanan Tambahan (Addons)
      </h3>
      <div className="divide-y divide-neutral-200 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-[var(--shadow-card)]">
        {WEBSITE_ADDONS.map((addon) => (
          <div
            key={addon.id}
            className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <h4 className="text-[15px] font-bold text-neutral-900">
                {addon.name}
              </h4>
              <p className="mt-0.5 text-sm text-neutral-700">
                {addon.description}
              </p>
            </div>
            <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
              <span className="text-sm font-bold text-brand-dark tabular-nums">
                {addon.price}
              </span>
              <a
                href={createWhatsAppUrl(addon.waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary min-h-[44px] px-4 py-2 text-xs"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tanya</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
