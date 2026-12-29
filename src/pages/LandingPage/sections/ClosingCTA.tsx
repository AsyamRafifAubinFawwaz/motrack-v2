import { ArrowUp, MessageCircle } from "lucide-react";
import moHero from "../../../assets/mo-hero.png";
import { MotionReveal } from "../../../components/ui/MotionReveal";
import { createWhatsAppUrl } from "../../../utils/whatsapp";

export function ClosingCTA() {
  const waUrl = createWhatsAppUrl(
    "Halo Si Mo & tim MoTrack! Saya punya ide website dan ingin konsultasi awal."
  );

  return (
    <section className="section bg-white">
      <div className="container-main">
        <MotionReveal>
          <div className="overflow-hidden rounded-3xl border border-neutral-200 bg-brand-surface px-6 pt-10 pb-0 sm:px-10 md:px-14 md:pt-12">
            <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-12">
              <div className="pb-6 md:col-span-8 md:pb-12">
                <h2 className="text-2xl font-bold leading-tight text-neutral-900 sm:text-3xl md:text-4xl">
                  Punya Ide Website atau Ingin Upgrade Tampilan Lama?
                </h2>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-neutral-600 md:text-base">
                  Ceritakan kebutuhan usaha, kafe, atau sekolah Anda ke tim
                  MoTrack. Konsultasi awal gratis lewat WhatsApp, tanpa ribet.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary whitespace-nowrap text-[15px]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Chat WhatsApp Sekarang</span>
                  </a>
                  <a
                    href="#pricing"
                    className="btn-secondary whitespace-nowrap text-[15px]"
                  >
                    <ArrowUp className="h-4 w-4" aria-hidden="true" />
                    <span>Lihat Paket</span>
                  </a>
                </div>
              </div>

              <div className="flex justify-center md:col-span-4 md:justify-end">
                <img
                  src={moHero}
                  alt="Si Mo siap membantu konsultasi website Anda"
                  loading="lazy"
                  decoding="async"
                  width={230}
                  height={230}
                  className="h-44 w-auto object-contain object-bottom sm:h-52 md:h-56"
                />
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
