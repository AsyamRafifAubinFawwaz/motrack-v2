import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageCircle,
  Users,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { FloatingWA } from "../../components/layout/FloatingWA";
import { Footer } from "../../components/layout/Footer";
import { Navbar } from "../../components/layout/Navbar";
import { MotionReveal } from "../../components/ui/MotionReveal";
import { PORTFOLIO_ITEMS } from "../../data/portfolio";
import { createWhatsAppUrl } from "../../utils/whatsapp";

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const project = PORTFOLIO_ITEMS.find((item) => item.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col bg-white">
        <Navbar />
        <main className="section flex flex-1 items-center">
          <div className="container-main text-center">
            <h1 className="text-3xl font-bold text-neutral-900">
              Proyek tidak ditemukan
            </h1>
            <p className="mx-auto mt-3 max-w-md text-sm text-neutral-600">
              Proyek yang Anda cari mungkin sudah dipindahkan atau tautannya
              tidak valid.
            </p>
            <div className="mt-7">
              <Link to="/#portfolio" className="btn-primary text-sm">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Kembali ke Portofolio</span>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return <ProjectDetailContent key={project.id} projectId={project.id} />;
}

function ProjectDetailContent({ projectId }: { projectId: string }) {
  const project = PORTFOLIO_ITEMS.find((item) => item.id === projectId)!;
  const otherProjects = PORTFOLIO_ITEMS.filter((item) => item.id !== projectId);

  const images =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.image
        ? [project.image]
        : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const currentImage = images[activeIndex] ?? images[0];

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % images.length);

  const waUrl = createWhatsAppUrl(
    project.waMessage ??
      `Halo MoTrack! Saya tertarik membuat website/sistem serupa "${project.title}".`
  );

  const projectTypeBadgeClass =
    project.projectType === "Proyek Klien"
      ? "inline-flex items-center rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white"
      : project.projectType === "Kolaborasi"
        ? "inline-flex items-center rounded-full border border-brand-accent-dark bg-brand-accent/20 px-3 py-1 text-xs font-semibold text-brand-darkest"
        : "inline-flex items-center rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-semibold text-neutral-700";

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        {/* Header Proyek */}
        <section className="border-b border-neutral-200 bg-brand-surface py-10 px-4 sm:px-6 md:py-14">
          <div className="container-main">
            <Link
              to="/#portfolio"
              className="mb-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl px-1 text-sm font-semibold text-brand transition-colors hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Kembali ke Portofolio</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <span className="badge border border-neutral-200 bg-white">
                {project.category}
              </span>
              <span className={projectTypeBadgeClass}>
                {project.projectType}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-neutral-900 sm:text-4xl">
              {project.title}
            </h1>
            {project.subtitle && (
              <p className="mt-2 max-w-3xl text-base font-medium text-neutral-700">
                {project.subtitle}
              </p>
            )}

            {/* Info Singkat */}
            <div className="mt-7 grid grid-cols-1 gap-4 rounded-2xl border border-neutral-200 bg-white p-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-surface text-brand">
                  <Users className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                    {project.projectType === "Kolaborasi"
                      ? "Kerja Sama Dengan"
                      : "Dibuat Untuk"}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-neutral-900">
                    {project.clientOrPartner ?? project.projectType}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-surface text-brand">
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                    Tahun
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-neutral-900 tabular-nums">
                    {project.year ?? "2026"}
                  </p>
                </div>
              </div>
            </div>

            {/* Tombol Aksi */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary whitespace-nowrap text-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Tanya Proyek Serupa</span>
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary whitespace-nowrap text-sm"
                >
                  <span>Kunjungi Website</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Galeri Poster, Manfaat & Fitur Utama */}
        <section className="section bg-white">
          <div className="container-main">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Kolom Galeri */}
              <div className="lg:col-span-6">
                {currentImage && (
                  <MotionReveal>
                    <div className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-brand-surface p-3 sm:p-4">
                      <img
                        src={currentImage}
                        alt={`${project.title} - dokumentasi ${activeIndex + 1}`}
                        className="mx-auto max-h-[460px] w-full rounded-xl object-contain sm:max-h-[520px]"
                      />

                      {images.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={handlePrev}
                            aria-label="Foto sebelumnya"
                            className="absolute left-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white/95 text-brand shadow-[var(--shadow-card)] transition-colors hover:bg-brand-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                          >
                            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={handleNext}
                            aria-label="Foto berikutnya"
                            className="absolute right-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white/95 text-brand shadow-[var(--shadow-card)] transition-colors hover:bg-brand-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                          >
                            <ChevronRight
                              className="h-5 w-5"
                              aria-hidden="true"
                            />
                          </button>
                          <span className="absolute bottom-5 right-5 rounded-full bg-brand-darkest/85 px-3 py-1 text-xs font-semibold text-white tabular-nums">
                            {activeIndex + 1} / {images.length}
                          </span>
                        </>
                      )}
                    </div>

                    {images.length > 1 && (
                      <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
                        {images.map((img, idx) => (
                          <button
                            key={`${project.id}-thumb-${idx}`}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            aria-label={`Lihat dokumentasi ${idx + 1}`}
                            aria-pressed={idx === activeIndex}
                            className={`h-20 w-20 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 bg-brand-surface p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent ${
                              idx === activeIndex
                                ? "border-brand"
                                : "border-neutral-200 opacity-75 hover:opacity-100"
                            }`}
                          >
                            <img
                              src={img}
                              alt=""
                              className="h-full w-full rounded-lg object-contain"
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </MotionReveal>
                )}
              </div>

              {/* Kolom Ringkasan, Manfaat & Fitur Utama */}
              <div className="space-y-8 lg:col-span-6">
                <MotionReveal>
                  <h2 className="text-xl font-bold text-neutral-900">
                    Tentang Proyek
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-neutral-700">
                    {project.description}
                  </p>
                </MotionReveal>

                <MotionReveal delay={0.04}>
                  <div className="rounded-2xl border border-neutral-200 bg-brand-surface p-5 sm:p-6">
                    <h2 className="text-lg font-bold text-neutral-900">
                      Manfaat yang Didapat
                    </h2>
                    <ul className="mt-3 space-y-2.5 text-sm text-neutral-700">
                      {project.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2.5">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-success"
                            strokeWidth={2.5}
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed">{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </MotionReveal>

                <MotionReveal delay={0.08}>
                  <h2 className="text-xl font-bold text-neutral-900">
                    Fitur Utama
                  </h2>
                  <ul className="mt-3 space-y-2.5 text-sm text-neutral-700">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-success"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </MotionReveal>
              </div>
            </div>

            {/* Alur Penggunaan Singkat (jika ada) */}
            {project.workflow && project.workflow.length > 0 && (
              <div className="mt-16 border-t border-neutral-200 pt-14">
                <h2 className="text-2xl font-bold text-neutral-900">
                  Cara Kerja Sistem
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {project.workflow.map((wf) => (
                    <div
                      key={wf.step}
                      className="card flex h-full flex-col p-5"
                    >
                      <span className="text-xs font-bold tracking-wider text-brand tabular-nums">
                        0{wf.step}
                      </span>
                      <h3 className="mt-2 text-[15px] font-bold text-neutral-900">
                        {wf.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-neutral-700">
                        {wf.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Kemudahan Berdasarkan Pengguna (jika ada) */}
            {project.roleFeatures && project.roleFeatures.length > 0 && (
              <div className="mt-16 border-t border-neutral-200 pt-14">
                <h2 className="text-2xl font-bold text-neutral-900">
                  Apa yang Bisa Dilakukan Setiap Pengguna
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                  {project.roleFeatures.map((rf) => (
                    <div key={rf.role} className="card flex h-full flex-col">
                      <h3 className="border-b border-neutral-100 pb-3 text-base font-bold text-brand-dark">
                        {rf.role}
                      </h3>
                      <ul className="mt-4 space-y-2.5 text-sm text-neutral-700">
                        {rf.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-success"
                              strokeWidth={2.5}
                              aria-hidden="true"
                            />
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CTA Bawah */}
            <div className="mt-16 flex flex-col items-start justify-between gap-4 rounded-2xl border border-neutral-200 bg-brand-surface p-6 sm:flex-row sm:items-center md:p-8">
              <div>
                <h2 className="text-lg font-bold text-neutral-900">
                  Ingin punya website atau sistem seperti {project.title}?
                </h2>
                <p className="mt-1 text-sm text-neutral-600">
                  Ceritakan kebutuhan usaha, sekolah, atau organisasi Anda.
                  Konsultasi awal gratis lewat WhatsApp.
                </p>
              </div>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary shrink-0 whitespace-nowrap text-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Konsultasi Gratis</span>
              </a>
            </div>

            {/* Proyek Lainnya */}
            {otherProjects.length > 0 && (
              <div className="mt-14 border-t border-neutral-200 pt-12">
                <h2 className="text-xl font-bold text-neutral-900">
                  Lihat Proyek Lainnya
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                  {otherProjects.map((other) => (
                    <Link
                      key={other.id}
                      to={`/portfolio/${other.id}`}
                      className="card flex items-center justify-between gap-4 p-5 transition-colors hover:border-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                    >
                      <div className="min-w-0">
                        <span className="text-xs font-semibold text-neutral-500">
                          {other.category} · {other.projectType}
                        </span>
                        <h3 className="mt-1 truncate text-base font-bold text-neutral-900">
                          {other.title}
                        </h3>
                      </div>
                      <ArrowUpRight
                        className="h-5 w-5 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
      <FloatingWA />
    </div>
  );
}
