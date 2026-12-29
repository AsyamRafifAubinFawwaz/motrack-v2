import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import submarkLogo from "../../assets/Submark Logo.png";
import { BRAND_INFO, NAV_ITEMS } from "../../data/navigation";
import { createWhatsAppUrl } from "../../utils/whatsapp";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpenFor, setMenuOpenFor] = useState<string | null>(null);
  const location = useLocation();
  const currentLocationKey = `${location.pathname}${location.hash}`;
  const menuOpen = menuOpenFor === currentLocationKey;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpenFor(null);
  const toggleMenu = () =>
    setMenuOpenFor((prev) =>
      prev === currentLocationKey ? null : currentLocationKey
    );

  const waUrl = createWhatsAppUrl(
    "Halo MoTrack! Saya ingin konsultasi pembuatan website untuk bisnis/sekolah saya."
  );

  return (
    <header
      className={`sticky top-0 z-50 h-[72px] w-full transition-colors duration-200 ${
        scrolled || menuOpen
          ? "border-b border-neutral-200 bg-white/95 backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container-main flex h-full items-center justify-between px-4 sm:px-6">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
          aria-label="Beranda MoTrack"
        >
          <img
            src={submarkLogo}
            alt="Logo MoTrack"
            width={34}
            height={28}
            className="h-7 w-auto object-contain"
          />
          <span className="text-lg font-extrabold tracking-tight text-brand-dark">
            {BRAND_INFO.name}
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) =>
            item.isRoute ? (
              <Link
                key={item.label}
                to={item.href}
                className="inline-flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium text-neutral-700 transition-colors duration-200 hover:bg-brand-surface hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="inline-flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium text-neutral-700 transition-colors duration-200 hover:bg-brand-surface hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        <div className="hidden md:block">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-4 py-2.5 text-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Konsultasi WA</span>
          </a>
        </div>

        <button
          type="button"
          onClick={toggleMenu}
          aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={menuOpen}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-brand transition-colors hover:bg-brand-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent md:hidden"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="border-b border-neutral-200 bg-white px-4 pb-5 pt-2 shadow-[var(--shadow-card-hover)] md:hidden">
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) =>
              item.isRoute ? (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={closeMenu}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-neutral-700 hover:bg-brand-surface hover:text-brand"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-semibold text-neutral-700 hover:bg-brand-surface hover:text-brand"
                >
                  {item.label}
                </a>
              )
            )}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="btn-primary mt-2 w-full text-sm"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Konsultasi Gratis via WA</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
