import { useState } from "react";
import { ArrowUpRight, Layers } from "lucide-react";
import { Link } from "react-router-dom";
import { MotionReveal } from "../../../components/ui/MotionReveal";
import { SectionHeader } from "../../../components/ui/SectionHeader";
import { PORTFOLIO_FILTERS, PORTFOLIO_ITEMS } from "../../../data/portfolio";
import type { PortfolioCategory } from "../../../types";

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<"Semua" | PortfolioCategory>(
    "Semua"
  );

  const filteredItems =
    activeFilter === "Semua"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);

  return (
    <section id="portfolio" className="section bg-white">
      <div className="container-main">
        <MotionReveal>
          <SectionHeader
            eyebrow="Portofolio"
            title="Karya yang Sudah Kami Bangun"
            subtitle="Klik proyek untuk membuka halaman detail lengkap berisi galeri poster, fitur utama, manfaat, dan info kerja sama."
          />
        </MotionReveal>

        {/* Filter Pills */}
        <div
          className="mb-10 flex flex-wrap justify-center gap-2"
          role="group"
          aria-label="Filter kategori portofolio"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`min-h-[44px] cursor-pointer rounded-full border px-5 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                  isActive
                    ? "border-brand bg-brand text-white"
                    : "border-neutral-200 bg-white text-neutral-700 hover:border-brand hover:text-brand"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {filteredItems.map((item, idx) => (
            <MotionReveal key={item.id} delay={idx * 0.04} className="h-full">
              <article className="card flex h-full flex-col overflow-hidden p-0">
                <Link
                  to={`/portfolio/${item.id}`}
                  aria-label={`Lihat detail proyek ${item.title}`}
                  className="block w-full overflow-hidden border-b border-neutral-200 bg-brand-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      width={480}
                      height={360}
                      className="aspect-[4/3] w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center p-6 text-center">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-200 bg-white text-brand shadow-[var(--shadow-card)]">
                        <Layers className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="mt-3 text-xs font-semibold uppercase tracking-wider text-neutral-600">
                        {item.category}
                      </span>
                    </div>
                  )}
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <div className="mb-4">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-base font-bold text-neutral-900 sm:text-lg">
                        {item.title}
                      </h3>
                      <span className="badge shrink-0 border border-neutral-200">
                        {item.category}
                      </span>
                    </div>

                    <p className="mt-1 text-xs font-semibold text-neutral-500">
                      {item.clientOrPartner
                        ? `${item.projectType} · ${item.clientOrPartner}`
                        : item.projectType}
                    </p>

                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-700">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-neutral-100 pt-3">
                    <span className="text-xs font-semibold text-neutral-500 tabular-nums">
                      {item.gallery && item.gallery.length > 1
                        ? `${item.gallery.length} foto`
                        : "1 poster"}
                    </span>

                    <Link
                      to={`/portfolio/${item.id}`}
                      className="inline-flex min-h-[44px] items-center gap-1 whitespace-nowrap rounded-xl px-2 text-sm font-semibold text-brand transition-colors hover:bg-brand-surface hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                    >
                      <span>Lihat Detail</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
