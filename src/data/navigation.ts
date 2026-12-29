import type { NavItem } from "../types";

export const BRAND_INFO = {
  name: "MoTrack",
  tagline: "Web Agency & Tech Education",
  domain: "motrack.web.id",
  location: "Jember, Jawa Timur",
  email: "halo@motrack.web.id",
  phone: "0812-4917-5576",
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Cara Kerja", href: "/#about" },
  { label: "Layanan", href: "/#services" },
  { label: "Portofolio", href: "/#portfolio" },
  { label: "Paket & Harga", href: "/#pricing" },
  { label: "Paket Kafe", href: "/cafe", isRoute: true },
];

export const FOOTER_COLUMNS = {
  layanan: [
    { label: "Website UMKM & Bisnis", href: "/#pricing" },
    { label: "Paket Website Kafe", href: "/cafe", isRoute: true },
    { label: "Copywriting & Dokumen", href: "/#pricing" },
    { label: "Kelas Koding SMP/SMA", href: "/#pricing" },
  ],
  tautan: [
    { label: "Cara Kerja", href: "/#about" },
    { label: "Portofolio", href: "/#portfolio" },
    { label: "Generator Invoice", href: "/invoice", isRoute: true },
  ],
};
