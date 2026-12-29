import { Check, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import type { PricingPlan } from "../../types";
import { createWhatsAppUrl } from "../../utils/whatsapp";

interface PricingCardProps {
  plan: PricingPlan;
}

export function PricingCard({ plan }: PricingCardProps) {
  const isFeatured = Boolean(plan.featured);
  const badgeClasses =
    plan.badgeVariant === "warning"
      ? "badge-warning shadow-sm"
      : isFeatured
        ? "inline-flex items-center gap-1.5 rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white shadow-sm"
        : "badge border border-neutral-200 bg-brand-surface text-brand-dark";

  return (
    <article
      className={`pricing-card flex h-full flex-col ${
        isFeatured ? "border-2 border-brand" : ""
      }`}
    >
      {plan.badge && (
        <span
          className={`${badgeClasses} absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap`}
        >
          {plan.badge}
        </span>
      )}

      {/* Blok Atas: Nama & Deskripsi */}
      <div className="pb-5 pt-2">
        <h3 className="text-lg font-bold text-neutral-900">{plan.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-700">
          {plan.description}
        </p>
      </div>

      {/* Blok Tengah: Harga */}
      <div className="py-5">
        <p className="text-xs font-medium text-neutral-500">
          {plan.priceLabel}
        </p>
        <p className="mt-1 text-3xl font-extrabold tracking-tight text-brand-dark tabular-nums">
          {plan.price}
        </p>
      </div>

      {/* Blok Bawah: Daftar Fitur & CTA (selalu sejajar di bawah via mt-auto) */}
      <div className="flex flex-1 flex-col pt-5">
        <ul className="space-y-3 text-sm text-neutral-700">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-success"
                strokeWidth={2.5}
                aria-hidden="true"
              />
              <span className="leading-snug">{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto space-y-2.5 pt-7">
          <a
            href={createWhatsAppUrl(plan.waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className={`${isFeatured ? "btn-primary" : "btn-secondary"} w-full whitespace-nowrap px-4 text-sm`}
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{plan.ctaLabel}</span>
          </a>

          {plan.secondaryLink && (
            <Link
              to={plan.secondaryLink.to}
              className="block min-h-[44px] content-center whitespace-nowrap rounded-xl text-center text-sm font-semibold text-brand transition-colors duration-200 hover:bg-brand-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              {plan.secondaryLink.label}
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
