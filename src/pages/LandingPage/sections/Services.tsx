import { Coffee, FileText, Globe, GraduationCap } from "lucide-react";
import { MotionReveal } from "../../../components/ui/MotionReveal";
import { SectionHeader } from "../../../components/ui/SectionHeader";
import { SERVICES_ITEMS } from "../../../data/services";

const ICON_MAP = {
  Globe,
  Coffee,
  FileText,
  GraduationCap,
};

export function Services() {
  return (
    <section id="services" className="section bg-brand-surface">
      <div className="container-main">
        <MotionReveal>
          <SectionHeader
            eyebrow="Layanan"
            title="Solusi Digital Terukur untuk Bisnis & Pendidikan"
            subtitle="Fokus utama kami pada pembuatan website cepat dan tepercaya, dengan dukungan copywriting dan kelas koding di tab terpisah."
          />
        </MotionReveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES_ITEMS.map((service, idx) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <MotionReveal key={service.id} delay={idx * 0.05}>
                <article className="card flex h-full flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wide text-neutral-600">
                      {service.highlight}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-neutral-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                    {service.description}
                  </p>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
