import { motion } from "framer-motion";
import { ArrowDown, MessageCircle } from "lucide-react";
import moHero from "../../../assets/mo-hero.png";
import { createWhatsAppUrl } from "../../../utils/whatsapp";

export function Hero() {
  const waUrl = createWhatsAppUrl(
    "Halo MoTrack! Saya ingin konsultasi gratis mengenai pembuatan website."
  );

  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-8 md:pb-24 md:pt-14">
      <div className="container-main px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Kolom Teks */}
          <div className="lg:col-span-7">
            <h1 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-neutral-900 sm:text-4xl lg:text-5xl">
              Bantu Bisnis &amp; Sekolah Punya Website Cepat yang Siap Terima
              Order.
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-neutral-700 md:text-base">
              Website rapi, ringan di HP, dan langsung terhubung ke WhatsApp —
              lengkap dengan dukungan copywriting dan kelas koding fundamental.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#pricing" className="btn-primary text-[15px]">
                <span>Lihat Paket Website</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-[15px]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Konsultasi Gratis</span>
              </a>
            </div>
          </div>

          {/* Kolom Maskot Si Mo */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative flex w-full max-w-[290px] items-center justify-center sm:max-w-[340px]"
            >
              <img
                src={moHero}
                alt="Si Mo, maskot robot MoTrack"
                width={340}
                height={340}
                className="relative z-10 h-auto w-full object-contain"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
