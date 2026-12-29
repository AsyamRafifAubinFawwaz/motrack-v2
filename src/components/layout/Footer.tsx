import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import submarkLogo from "../../assets/Submark Logo.png";
import { BRAND_INFO, FOOTER_COLUMNS } from "../../data/navigation";
import { createWhatsAppUrl } from "../../utils/whatsapp";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-darkest text-white">
      <div className="container-main px-4 py-14 sm:px-6 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
            >
              <img
                src={submarkLogo}
                alt="Logo MoTrack"
                width={34}
                height={28}
                className="h-7 w-auto object-contain"
              />
              <span className="text-xl font-extrabold tracking-tight text-white">
                {BRAND_INFO.name}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-300">
              Agensi pembuatan website cepat, rapi, dan ringan di HP untuk UMKM,
              kafe, dan sekolah di Jember — lengkap dengan dukungan copywriting
              dan kelas koding SMP/SMA.
            </p>
          </div>

          {/* Layanan Column */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-bold text-brand-accent">Layanan</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
              {FOOTER_COLUMNS.layanan.map((item) => (
                <li key={item.label}>
                  {item.isRoute ? (
                    <Link
                      to={item.href}
                      className="inline-block py-1 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      className="inline-block py-1 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Tautan Column */}
          <div className="md:col-span-2">
            <h3 className="text-sm font-bold text-brand-accent">Tautan</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-300">
              {FOOTER_COLUMNS.tautan.map((item) => (
                <li key={item.label}>
                  {item.isRoute ? (
                    <Link
                      to={item.href}
                      className="inline-block py-1 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      className="inline-block py-1 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak Column */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-bold text-brand-accent">Kontak</h3>
            <ul className="mt-4 space-y-3 text-sm text-neutral-300">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-accent"
                  aria-hidden="true"
                />
                <span>{BRAND_INFO.location}</span>
              </li>
              <li>
                <a
                  href={createWhatsAppUrl("Halo MoTrack! Saya ingin bertanya tentang layanan website.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 py-0.5 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-brand-accent"
                    aria-hidden="true"
                  />
                  <span>{BRAND_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="flex items-center gap-2.5 py-0.5 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-brand-accent"
                    aria-hidden="true"
                  />
                  <span>{BRAND_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-neutral-400 sm:flex-row">
          <p>
            &copy; {year} {BRAND_INFO.name} ({BRAND_INFO.domain}). Hak cipta
            dilindungi.
          </p>
          <p>{BRAND_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
