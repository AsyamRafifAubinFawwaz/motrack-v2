import type { AddonItem, PricingPlan, PricingTab } from "../types";

export const WEBSITE_PLANS: PricingPlan[] = [
  {
    id: "landing-page",
    name: "Landing Page",
    badge: "Best Value!",
    badgeVariant: "warning",
    description:
      "Cocok untuk UMKM, jasa lokal, atau promo produk yang butuh halaman cepat & langsung closing ke WA.",
    priceLabel: "Mulai dari",
    price: "Rp 850.000",
    features: [
      "1 halaman panjang responsif HP & desktop",
      "Integrasi tombol order 1-klik ke WhatsApp",
      "Optimasi tampilan ringan & rapi",
      "Peta Google Maps & info jam buka",
      "Gratis revisi minor",
    ],
    ctaLabel: "Pilih Paket",
    waMessage:
      "Halo MoTrack! Saya tertarik dengan paket Website Landing Page (Rp 850.000). Boleh konsultasi dulu?",
  },
  {
    id: "company-profile",
    name: "Company Profile",
    badge: "Paling Populer",
    badgeVariant: "default",
    description:
      "Pilihan tepat untuk bisnis berkembang, sekolah, lembaga, atau kafe yang ingin tampil lebih tepercaya.",
    priceLabel: "Mulai dari",
    price: "Rp 1.500.000",
    featured: true,
    features: [
      "Multi-halaman (Beranda, Tentang, Layanan, Kontak)",
      "Galeri foto / katalog layanan tertata",
      "Integrasi WhatsApp & Google Maps",
      "Struktur ramah pencarian Google (SEO dasar)",
      "Panduan update konten & support awal",
    ],
    ctaLabel: "Pilih Paket",
    waMessage:
      "Halo MoTrack! Saya tertarik dengan paket Website Company Profile (Rp 1.500.000). Boleh diskusi kebutuhannya?",
  },
  {
    id: "ecommerce",
    name: "E-Commerce",
    description:
      "Toko online lengkap dengan katalog produk, keranjang belanja, dan alur pemesanan terstruktur.",
    priceLabel: "Mulai dari",
    price: "Rp 4.500.000",
    features: [
      "Katalog produk + kategori & filter",
      "Keranjang belanja & checkout terintegrasi",
      "Dashboard admin kelola stok & pesanan",
      "Notifikasi pesanan rapi ke WhatsApp/email",
      "Pelatihan singkat pengelolaan toko",
    ],
    ctaLabel: "Konsultasi",
    waMessage:
      "Halo MoTrack! Saya ingin konsultasi paket E-Commerce (mulai Rp 4.500.000).",
  },
  {
    id: "sistem-informasi",
    name: "Sistem Informasi",
    description:
      "Aplikasi web custom untuk sekolah, organisasi, atau bisnis dengan alur data dan laporan khusus.",
    priceLabel: "Mulai dari",
    price: "Rp 6.500.000",
    features: [
      "Analisis alur kerja & struktur database",
      "Manajemen multi-role (admin, staf, pengguna)",
      "Pencatatan data & ekspor laporan otomatis",
      "Keamanan akses & backup berkala",
      "Dukungan teknis & serah terima dokumen",
    ],
    ctaLabel: "Diskusi Sistem",
    waMessage:
      "Halo MoTrack! Saya butuh pembuatan Sistem Informasi custom (mulai Rp 6.500.000).",
  },
];

export const COPYWRITING_PLANS: PricingPlan[] = [
  {
    id: "pkl-santai",
    name: "Laporan PKL Santai",
    description:
      "Rapikan format, tata bahasa, dan struktur laporan PKL dengan jadwal pengerjaan fleksibel.",
    priceLabel: "Mulai dari",
    price: "Rp 150.000",
    features: [
      "Perapian format & daftar isi standar",
      "Koreksi ejaan & alur kalimat",
      "Revisi ringan sesuai arahan pembimbing",
      "Estimasi pengerjaan santai & terjadwal",
    ],
    ctaLabel: "Pesan Paket",
    waMessage:
      "Halo MoTrack! Saya mau tanya layanan Laporan PKL Santai (Rp 150.000).",
  },
  {
    id: "pkl-kebut",
    name: "Laporan PKL Kebut",
    badge: "Kilat!",
    badgeVariant: "warning",
    featured: true,
    description:
      "Untuk kebutuhan laporan PKL mendekati deadline tanpa mengorbankan kerapian dokumen.",
    priceLabel: "Mulai dari",
    price: "Rp 250.000",
    features: [
      "Prioritas pengerjaan lebih cepat",
      "Perapian format, tabel, & lampiran",
      "Koreksi bahasa agar siap dikumpulkan",
      "Update progres berkala via WhatsApp",
    ],
    ctaLabel: "Pesan Cepat",
    waMessage:
      "Halo MoTrack! Saya butuh layanan Laporan PKL Kebut (Rp 250.000). Bisa dicek jadwalnya?",
  },
  {
    id: "naskah-poles",
    name: "Naskah Tinggal Poles",
    description:
      "Sudah punya draf kasar? Kami rapikan copy agar lebih jelas, tegas, dan enak dibaca.",
    priceLabel: "Mulai dari",
    price: "Rp 200.000",
    features: [
      "Penyuntingan alur & kejelasan pesan",
      "Penyesuaian nada bahasa ke audiens",
      "Cocok untuk landing page atau brosur",
      "Siap tempel ke desain atau website",
    ],
    ctaLabel: "Poles Naskah",
    waMessage:
      "Halo MoTrack! Saya tertarik paket Naskah Tinggal Poles (Rp 200.000).",
  },
  {
    id: "naskah-beres",
    name: "Naskah Terima Beres",
    description:
      "Pembuatan naskah dari nol berdasarkan wawancara singkat kebutuhan bisnis atau dokumen Anda.",
    priceLabel: "Mulai dari",
    price: "Rp 350.000",
    features: [
      "Briefing singkat via chat/telepon WA",
      "Struktur headline hingga CTA lengkap",
      "Bahasa langsung & fokus konversi",
      "Termasuk 1x revisi terarah",
    ],
    ctaLabel: "Pesan Naskah",
    waMessage:
      "Halo MoTrack! Saya tertarik paket Naskah Terima Beres (Rp 350.000).",
  },
];

export const CODING_PLANS: PricingPlan[] = [
  {
    id: "les-privat",
    name: "Les Privat Web & Logika",
    badge: "Favorit!",
    badgeVariant: "warning",
    featured: true,
    description:
      "Bimbingan 1-on-1 untuk siswa SMP/SMA belajar HTML, CSS, dan logika Python dasar secara sabar & terarah.",
    priceLabel: "Biaya & Jadwal",
    price: "Tanya Jadwal",
    features: [
      "Materi dasar: HTML, CSS, & Python pemula",
      "Pendekatan praktik langsung bikin proyek mini",
      "Tempo belajar disesuaikan kemampuan siswa",
      "Laporan perkembangan singkat untuk orang tua",
    ],
    ctaLabel: "Tanya Jadwal",
    waMessage:
      "Halo MoTrack! Saya orang tua/siswa ingin tanya jadwal Les Privat Web & Logika (HTML, CSS, Python dasar).",
  },
  {
    id: "kelas-kecil",
    name: "Kelas Kecil / Komunitas",
    description:
      "Belajar bareng teman sekolah atau ekstrakurikuler dengan materi fundamental yang terstruktur.",
    priceLabel: "Skema Biaya",
    price: "Custom",
    features: [
      "Kelompok kecil agar tetap fokus dibimbing",
      "Silabus disesuaikan jenjang SMP/SMA",
      "Sesi praktik & studi kasus sederhana",
      "Jadwal fleksibel (online / tatap muka Jember)",
    ],
    ctaLabel: "Diskusi Kelas",
    waMessage:
      "Halo MoTrack! Saya tertarik mengadakan Kelas Kecil / Komunitas koding untuk SMP/SMA.",
  },
];

export const PRICING_TABS: PricingTab[] = [
  {
    id: "website",
    label: "Paket Website",
    subtitle:
      "Harga transparan dalam Rupiah. Semua paket sudah responsif di HP dan siap terhubung ke WhatsApp.",
    plans: WEBSITE_PLANS,
  },
  {
    id: "copywriting",
    label: "Copywriting & Dokumen",
    subtitle:
      "Layanan pendukung untuk merapikan laporan PKL maupun menyiapkan naskah website agar siap tayang.",
    plans: COPYWRITING_PLANS,
  },
  {
    id: "coding",
    label: "Kelas Koding",
    subtitle:
      "Kelas fundamental HTML, CSS, dan Python dasar khusus siswa SMP/SMA dengan bimbingan terstruktur.",
    plans: CODING_PLANS,
  },
];

export const WEBSITE_ADDONS: AddonItem[] = [
  {
    id: "addon-feature",
    name: "Fitur Custom",
    description: "Tambahan section, formulir khusus, atau integrasi sesuai kebutuhan usaha.",
    price: "Mulai Rp 100.000",
    waMessage: "Halo MoTrack! Saya ingin menanyakan tambahan Fitur Custom untuk website.",
  },
  {
    id: "addon-domain",
    name: "Perpanjangan Domain",
    description: "Registrasi atau perpanjangan tahunan domain (.com / .id / .web.id).",
    price: "Mulai Rp 200.000/thn",
    waMessage: "Halo MoTrack! Saya ingin tanya perpanjangan Domain website.",
  },
  {
    id: "addon-hosting",
    name: "Hosting / Server",
    description: "Pemeliharaan server agar website tetap cepat, aman, dan aktif 24 jam.",
    price: "Mulai Rp 400.000/thn",
    waMessage: "Halo MoTrack! Saya ingin tanya layanan Hosting / Server tahunan.",
  },
];

export const CAFE_PLANS: PricingPlan[] = [
  {
    id: "cafe-smart",
    name: "Paket Smart",
    description:
      "Menu digital ringan & info lokasi kafe yang mudah dibuka pelanggan langsung dari Google Maps atau QR meja.",
    priceLabel: "Mulai dari",
    price: "Rp 850.000",
    features: [
      "Halaman menu digital responsif HP",
      "Info jam buka, alamat, & link Google Maps",
      "Tombol reservasi / order via WhatsApp",
      "Tampilan rapi dengan identitas warna kafe",
    ],
    ctaLabel: "Pilih Paket",
    waMessage:
      "Halo MoTrack! Saya tertarik Paket Smart untuk website kafe/F&B.",
  },
  {
    id: "cafe-pro",
    name: "Paket Pro",
    badge: "Best Seller",
    badgeVariant: "warning",
    featured: true,
    description:
      "Paling pas untuk kafe aktif yang ingin menonjolkan foto menu unggulan, promo, dan alur order rapi.",
    priceLabel: "Mulai dari",
    price: "Rp 1.500.000",
    features: [
      "Semua fitur Paket Smart",
      "Kategori menu (Kopi, Non-Kopi, Makanan, Promo)",
      "Galeri suasana kafe & highlight menu favorit",
      "Integrasi link GoFood / GrabFood / ShopeeFood",
      "Optimasi SEO lokal agar mudah dicari",
    ],
    ctaLabel: "Pilih Paket",
    waMessage:
      "Halo MoTrack! Saya tertarik Paket Pro (Best Seller) untuk website kafe/F&B.",
  },
  {
    id: "cafe-premium",
    name: "Paket Premium",
    description:
      "Solusi lengkap untuk kafe/brand F&B multi-menu atau cabang yang butuh sistem pemesanan lebih lanjut.",
    priceLabel: "Mulai dari",
    price: "Rp 3.500.000",
    features: [
      "Semua fitur Paket Pro",
      "Keranjang order langsung / pre-order acara",
      "Halaman cabang & info kemitraan / event",
      "Dashboard update harga & ketersediaan menu",
      "Dukungan teknis prioritas pasca rilis",
    ],
    ctaLabel: "Konsultasi",
    waMessage:
      "Halo MoTrack! Saya ingin konsultasi Paket Premium untuk website kafe/F&B.",
  },
];
