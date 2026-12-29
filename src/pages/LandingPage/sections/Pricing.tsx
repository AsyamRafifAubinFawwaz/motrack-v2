import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Coffee } from "lucide-react";
import { Link } from "react-router-dom";
import { MotionReveal } from "../../../components/ui/MotionReveal";
import { PricingCard } from "../../../components/ui/PricingCard";
import { SectionHeader } from "../../../components/ui/SectionHeader";
import { PRICING_TABS } from "../../../data/pricing";
import type { PricingTabId } from "../../../types";
import { Addons } from "./Addons";

export function Pricing() {
  const [activeTabId, setActiveTabId] = useState<PricingTabId>("website");
  const activeTab =
    PRICING_TABS.find((tab) => tab.id === activeTabId) ?? PRICING_TABS[0];

  const isTwoCol = activeTab.plans.length === 2;

  return (
    <section id="pricing" className="section bg-brand-surface">
      <div className="container-main">
        <MotionReveal>
          <SectionHeader
            eyebrow="Paket & Harga"
            title="Pilih Layanan Sesuai Kebutuhan"
            subtitle="Layanan dipisah agar pemilik bisnis, pelajar, dan orang tua siswa langsung melihat paket yang relevan."
          />
        </MotionReveal>

        {/* Tab Switcher */}
        <div className="mb-6 flex justify-center">
          <div
            role="tablist"
            aria-label="Kategori paket layanan MoTrack"
            className="inline-flex max-w-full flex-wrap justify-center gap-1 rounded-full border border-neutral-200 bg-white p-1.5 shadow-[var(--shadow-card)]"
          >
            {PRICING_TABS.map((tab) => {
              const isSelected = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`min-h-[44px] cursor-pointer whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent sm:px-5 ${
                    isSelected
                      ? "bg-brand text-white"
                      : "text-neutral-600 hover:bg-brand-surface hover:text-neutral-900"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mx-auto mb-10 max-w-2xl text-center text-sm text-neutral-600">
          {activeTab.subtitle}
        </p>

        {/* Tab Panel */}
        <div
          id={`panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab.id}`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
            >
              <div
                className={
                  isTwoCol
                    ? "mx-auto grid max-w-4xl grid-cols-1 gap-6 pt-4 md:grid-cols-2"
                    : "grid grid-cols-1 gap-6 pt-4 md:grid-cols-2 xl:grid-cols-4"
                }
              >
                {activeTab.plans.map((plan) => (
                  <PricingCard key={plan.id} plan={plan} />
                ))}
              </div>

              {activeTab.id === "website" && (
                <>
                  <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-neutral-200 bg-white px-6 py-5 shadow-[var(--shadow-card)] sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3.5 sm:items-center">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-surface text-brand">
                        <Coffee className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[15px] font-bold text-neutral-900">
                          Punya usaha Kafe atau F&amp;B?
                        </p>
                        <p className="text-sm text-neutral-600">
                          Lihat paket khusus menu digital, QR meja, dan info
                          lokasi Maps.
                        </p>
                      </div>
                    </div>
                    <Link
                      to="/cafe"
                      className="btn-secondary shrink-0 whitespace-nowrap px-4 text-sm"
                    >
                      <span>Paket Kafe &amp; F&amp;B</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <Addons />
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
