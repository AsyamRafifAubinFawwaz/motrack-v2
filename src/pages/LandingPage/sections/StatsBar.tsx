import { MotionReveal } from "../../../components/ui/MotionReveal";
import { STATS_ITEMS } from "../../../data/services";

export function StatsBar() {
  return (
    <section
      aria-label="Ringkasan keunggulan MoTrack"
      className="relative z-20 -mt-8 px-4 sm:px-6 md:-mt-10"
    >
      <div className="container-main">
        <MotionReveal>
          <div className="grid grid-cols-2 gap-4 rounded-2xl border border-neutral-200 bg-white p-5 shadow-[var(--shadow-card-hover)] md:grid-cols-4 md:gap-6 md:p-7">
            {STATS_ITEMS.map((stat, idx) => (
              <div
                key={stat.id}
                className={`text-center ${
                  idx > 0 ? "md:border-l md:border-neutral-200" : ""
                }`}
              >
                <p className="text-2xl font-extrabold tracking-tight text-brand tabular-nums md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-neutral-500 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
