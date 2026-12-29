import { useEffect } from "react";
import { ArrowLeft, Coffee, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { FloatingWA } from "../../components/layout/FloatingWA";
import { Footer } from "../../components/layout/Footer";
import { Navbar } from "../../components/layout/Navbar";
import { MotionReveal } from "../../components/ui/MotionReveal";
import { PricingCard } from "../../components/ui/PricingCard";
import { CAFE_PLANS } from "../../data/pricing";
import { createWhatsAppUrl } from "../../utils/whatsapp";

export function CafePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const waConsultUrl = createWhatsAppUrl(
    "Halo MoTrack! Saya pemilik kafe/F&B dan ingin konsultasi paket website khusus kafe."
  );

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        {/* Header Khusus Kafe & F&B */}
        <section className="border-b border-neutral-200 bg-brand-surface py-12 px-4 sm:px-6 md:py-16">
          <div className="container-main">
            <Link
              to="/#pricing"
              className="mb-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl px-1 text-sm font-semibold text-brand transition-colors hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Kembali ke Daftar Paket</span>
            </Link>

            <div className="max-w-3xl">
              <span className="badge mb-4 border border-neutral-200 bg-white text-brand-dark">
                <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
                Khusus Kafe &amp; F&amp;B
              </span>
              <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-neutral-900 sm:text-4xl">
                Website Menu Digital &amp; Profil Kafe yang Ringan di HP
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-neutral-700 md:text-base">
                Bantu pelanggan dari Google Maps atau QR meja langsung melihat
                menu, harga, jam buka, dan lokasi kafe tanpa harus mengunduh
                file PDF berat.
              </p>
            </div>
          </div>
        </section>

        {/* Grid 3 Paket Kafe */}
        <section className="section bg-white">
          <div className="container-main">
            <div className="grid grid-cols-1 gap-6 pt-4 md:grid-cols-3">
              {CAFE_PLANS.map((plan, idx) => (
                <MotionReveal key={plan.id} delay={idx * 0.05}>
                  <PricingCard plan={plan} />
                </MotionReveal>
              ))}
            </div>

            <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-neutral-200 bg-brand-surface p-6 sm:flex-row sm:items-center md:p-8">
              <div>
                <h2 className="text-lg font-bold text-neutral-900">
                  Butuh paket custom untuk beberapa cabang atau event?
                </h2>
                <p className="mt-1 text-sm text-neutral-600">
                  Ceritakan jumlah menu dan kebutuhan order kafe Anda. Konsultasi
                  awal gratis.
                </p>
              </div>
              <a
                href={waConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary shrink-0 text-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Diskusi via WA</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWA />
    </div>
  );
}
