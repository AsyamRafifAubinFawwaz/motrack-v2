import { ClipboardList, Code2, MessageCircle, Rocket } from "lucide-react";
import { MotionReveal } from "../../../components/ui/MotionReveal";
import { SectionHeader } from "../../../components/ui/SectionHeader";
import { WORKFLOW_STEPS } from "../../../data/services";

const ICON_MAP = {
  MessageCircle,
  ClipboardList,
  Code2,
  Rocket,
};

export function Workflow() {
  return (
    <section id="about" className="section bg-white">
      <div className="container-main">
        <MotionReveal>
          <SectionHeader
            eyebrow="Cara Kerja"
            title="Proses Jelas dari Chat Pertama sampai Tayang"
            subtitle="Tanpa istilah teknis yang membingungkan. Semua tahap kami komunikasikan langsung lewat WhatsApp."
          />
        </MotionReveal>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <MotionReveal key={item.step} delay={idx * 0.05}>
                <article className="card flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-surface text-brand">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold tracking-wider text-neutral-500 tabular-nums">
                      0{item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-neutral-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">
                    {item.description}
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
