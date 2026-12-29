import type { ServiceItem, StatItem, WorkflowStep } from "../types";

export const STATS_ITEMS: StatItem[] = [
  { id: "projects", value: "10+", label: "Proyek Selesai" },
  { id: "responsive", value: "100%", label: "Responsif Mobile" },
  { id: "whatsapp", value: "1-Klik", label: "Integrasi Order WA" },
  { id: "support", value: "Fast", label: "Dukungan Teknis" },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: 1,
    title: "Hubungi Kami",
    description:
      "Klik tombol WhatsApp dan ceritakan singkat jenis usaha, sekolah, atau kebutuhan website Anda.",
    icon: "MessageCircle",
  },
  {
    step: 2,
    title: "Konsultasi Kebutuhan",
    description:
      "Kami bantu pilihkan paket paling pas, susunan halaman, dan estimasi waktu pengerjaan yang jelas.",
    icon: "ClipboardList",
  },
  {
    step: 3,
    title: "Proses Pengerjaan",
    description:
      "Desain rapi, ringan dibuka di HP, dan langsung terhubung ke tombol WhatsApp atau form order Anda.",
    icon: "Code2",
  },
  {
    step: 4,
    title: "Peluncuran & Support",
    description:
      "Website tayang di domain pilihan Anda, lengkap dengan panduan pemakaian dan dukungan teknis cepat.",
    icon: "Rocket",
  },
];

export const SERVICES_ITEMS: ServiceItem[] = [
  {
    id: "website",
    title: "Website Bisnis & Sekolah",
    description:
      "Landing page promosi, company profile, e-commerce, hingga sistem informasi yang rapi dan siap terima order.",
    highlight: "Fokus Utama",
    icon: "Globe",
  },
  {
    id: "cafe",
    title: "Solusi Website Kafe & F&B",
    description:
      "Menu digital ringan di HP, foto produk tertata, jam buka jelas, lokasi Google Maps, dan link order langsung.",
    highlight: "Khusus F&B",
    icon: "Coffee",
  },
  {
    id: "copywriting",
    title: "Copywriting & Dokumen",
    description:
      "Bantu rapikan naskah website, laporan PKL, atau dokumen usaha agar enak dibaca dan siap dipakai.",
    highlight: "Pendukung",
    icon: "FileText",
  },
  {
    id: "coding",
    title: "Kelas Koding SMP/SMA",
    description:
      "Bimbingan privat & kelas kecil logika pemrograman dasar (HTML, CSS, Python) yang ramah untuk pemula.",
    highlight: "Edukasi",
    icon: "GraduationCap",
  },
];
