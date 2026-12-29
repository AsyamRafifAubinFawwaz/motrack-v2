import firmanPoster1 from "../assets/portfolio/firman-poster1.jpg.jpeg";
import rohis1 from "../assets/portfolio/rohis1.jpg";
import rohis2 from "../assets/portfolio/rohis2.jpg";
import rohis3 from "../assets/portfolio/rohis3.jpg";
import sarpras1 from "../assets/portfolio/sarpras1.jpg";
import sarpras2 from "../assets/portfolio/sarpras2.jpg";
import sarpras3 from "../assets/portfolio/sarpras3.jpg";
import sarpras4 from "../assets/portfolio/sarpras4.jpg";
import type { PortfolioCategory, PortfolioItem } from "../types";

export const PORTFOLIO_FILTERS: Array<"Semua" | PortfolioCategory> = [
  "Semua",
  "Website",
  "Sistem Informasi",
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "firman",
    title: "FIRMAN",
    subtitle: "Website Profil & Katalog Produk TEFA Fish Canning Polije",
    category: "Website",
    projectType: "Kolaborasi",
    clientOrPartner: "TEFA Fish Canning Politeknik Negeri Jember",
    year: "2026",
    description:
      "Website resmi untuk memperkenalkan unit produksi olahan ikan kaleng (TEFA Fish Canning) Politeknik Negeri Jember. Pengunjung maupun mitra industri dapat mengenal profil unit, melihat alur produksi, menelusuri katalog produk, hingga melakukan pemesanan langsung lewat WhatsApp.",
    image: firmanPoster1,
    gallery: [firmanPoster1],
    benefits: [
      "Profil unit usaha tampil lebih rapi dan tepercaya saat diakses mitra industri maupun masyarakat umum.",
      "Informasi produk, proses produksi, dan layanan kunjungan terkumpul di satu tautan yang mudah dibagikan.",
      "Mempermudah calon pembeli memesan produk partai maupun satuan langsung ke WhatsApp resmi.",
      "Nyaman dan ringan dibuka dari HP tanpa perlu bolak-balik mengirim brosur atau pesan panjang.",
    ],
    features: [
      "Halaman beranda sebagai pengenalan singkat profil dan keunggulan produk TEFA",
      "Katalog produk olahan ikan kaleng lengkap dengan halaman detail tiap produk",
      "Alur pemesanan (Pre-Order) bertahap yang langsung terhubung ke WhatsApp admin",
      "Informasi lengkap tahapan produksi ikan kaleng dan daftar peralatan yang digunakan",
      "Halaman berita kegiatan dan galeri dokumentasi proses produksi",
      "Halaman kontak berisi alamat, peta Google Maps, tanya jawab (FAQ), dan formulir permohonan edu wisata, magang, atau penelitian",
    ],
    waMessage:
      "Halo MoTrack! Saya tertarik membuat website profil dan katalog produk seperti proyek FIRMAN.",
  },
  {
    id: "sarprasin",
    title: "SARPRASIN",
    subtitle: "Sistem Pelaporan & Pengelolaan Perbaikan Fasilitas Sekolah",
    category: "Sistem Informasi",
    projectType: "Proyek Mandiri",
    clientOrPartner: "Pengelolaan Sarana Prasarana Sekolah",
    year: "2026",
    description:
      "Aplikasi web untuk mempermudah sekolah menerima laporan kerusakan fasilitas (kursi, lampu, lab, ruangan) dan memantau tindak lanjut perbaikannya secara tertata. Setiap laporan tercatat jelas dari awal dikirim hingga selesai diperbaiki.",
    image: sarpras1,
    gallery: [sarpras1, sarpras2, sarpras3, sarpras4],
    benefits: [
      "Laporan kerusakan tidak lagi tercecer di chat grup atau catatan kertas.",
      "Sekolah dapat melihat laporan mana yang mendesak, sedang dikerjakan, dan sudah selesai beserta bukti fotonya.",
      "Mempercepat koordinasi antara siswa, koordinator sarana, dan petugas perbaikan.",
      "Rekap laporan bulanan maupun tahunan bisa langsung diunduh dalam format PDF dan Excel tanpa hitung manual.",
    ],
    features: [
      "Formulir pengaduan kerusakan fasilitas lengkap dengan foto bukti, lokasi, dan kategori",
      "Pemantauan status perbaikan secara langsung: Menunggu → Dalam Proses → Selesai",
      "Halaman publik agar perkembangan penanganan fasilitas bisa dilihat secara transparan",
      "Ringkasan statistik dan grafik jumlah laporan harian, bulanan, hingga tahunan",
      "Cetak dan unduh rekap laporan otomatis ke format PDF maupun Excel",
      "Riwayat lengkap setiap perubahan status sebagai dokumentasi sekolah",
    ],
    workflow: [
      {
        step: 1,
        title: "Kirim Laporan",
        description:
          "Siswa mengisi kendala, memilih lokasi dan jenis fasilitas, lalu melampirkan foto bukti kerusakan.",
      },
      {
        step: 2,
        title: "Pengecekan Admin",
        description:
          "Koordinator sarana memeriksa laporan yang masuk dan menentukan tingkat urgensi perbaikan.",
      },
      {
        step: 3,
        title: "Penugasan Petugas",
        description:
          "Laporan diteruskan ke petugas/teknisi yang sesuai agar segera ditangani.",
      },
      {
        step: 4,
        title: "Perbaikan & Bukti",
        description:
          "Petugas memperbarui status pengerjaan serta mengunggah foto hasil perbaikan dan catatan singkat.",
      },
      {
        step: 5,
        title: "Pantau & Rekap",
        description:
          "Status terbaru langsung terlihat oleh pelapor, dan admin dapat mengunduh rekap laporan kapan saja.",
      },
    ],
    roleFeatures: [
      {
        role: "Untuk Siswa (Pelapor)",
        items: [
          "Kirim laporan kerusakan dengan mudah disertai foto bukti",
          "Pantau status apakah laporan sedang dicek, dikerjakan, atau sudah selesai",
          "Lihat catatan penanganan dan foto fasilitas setelah diperbaiki",
        ],
      },
      {
        role: "Untuk Admin Sekolah",
        items: [
          "Ringkasan total laporan dan grafik tren perbaikan",
          "Cari dan saring laporan berdasarkan status, urgensi, lokasi, atau tanggal",
          "Tugaskan perbaikan ke petugas dan unduh rekap PDF/Excel",
          "Kelola data siswa, petugas, ruangan, dan jenis fasilitas",
        ],
      },
      {
        role: "Untuk Petugas Perbaikan",
        items: [
          "Daftar tugas perbaikan yang sudah ditugaskan admin",
          "Perbarui status pengerjaan beserta foto hasil dan catatan",
          "Lihat riwayat pekerjaan yang telah diselesaikan",
        ],
      },
    ],
    liveUrl: "https://sarprasin.eskalaber.my.id",
    waMessage:
      "Halo MoTrack! Saya tertarik membuat sistem pelaporan atau pendataan seperti proyek SARPRASIN.",
  },
  {
    id: "rohis-smkn8-jember",
    title: "ROHIS SMKN 8 JEMBER",
    subtitle: "Website Informasi, Artikel & Manajemen Kegiatan Organisasi Sekolah",
    category: "Website",
    projectType: "Proyek Klien",
    clientOrPartner: "ROHIS SMKN 8 Jember",
    year: "2026",
    description:
      "Website resmi untuk memperkenalkan profil organisasi Rohis SMKN 8 Jember kepada siswa, guru, dan masyarakat. Selain menjadi pusat informasi kegiatan, pengumuman, dan artikel edukasi, website ini memudahkan pengurus mengelola konten secara rapi dan terkontrol.",
    image: rohis1,
    gallery: [rohis1, rohis2, rohis3],
    benefits: [
      "Seluruh pengumuman, jadwal kegiatan, dan artikel tersimpan rapi di satu tempat resmi (tidak tenggelam di grup chat).",
      "Tulisan yang dibuat pengurus ditinjau terlebih dahulu sebelum tayang, sehingga informasi yang dibaca publik tetap terjaga.",
      "Foto kegiatan dan halaman tetap ringan dibuka di HP siswa maupun orang tua.",
      "Data lama yang tidak dipakai masih aman tersimpan di arsip dan dapat dipulihkan jika dibutuhkan kembali.",
    ],
    features: [
      "Beranda berisi profil organisasi, visi-misi, program unggulan, artikel terbaru, pengumuman aktif, dan galeri",
      "Halaman artikel edukasi dengan pencarian dan filter kategori agar mudah ditemukan",
      "Informasi jadwal kegiatan dan pengumuman yang otomatis menyembunyikan info kedaluwarsa",
      "Halaman galeri dokumentasi kegiatan dan susunan pengurus organisasi",
      "Panel pengurus untuk menulis artikel, mengelola tugas internal, dan mengatur dokumentasi",
      "Alur persetujuan sebelum artikel tayang ke publik serta arsip aman untuk mencegah data hilang tidak sengaja",
    ],
    workflow: [
      {
        step: 1,
        title: "Tulis Informasi",
        description:
          "Pengurus menulis artikel atau menyiapkan dokumentasi kegiatan langsung dari halaman admin.",
      },
      {
        step: 2,
        title: "Pemeriksaan",
        description:
          "Pengurus utama meninjau tulisan yang masuk sebelum disetujui untuk tayang ke pengunjung.",
      },
      {
        step: 3,
        title: "Kelola Agenda",
        description:
          "Jadwal kegiatan, program kerja, pengumuman, dan struktur pengurus diperbarui di satu tempat.",
      },
      {
        step: 4,
        title: "Tayang ke Publik",
        description:
          "Informasi aktif langsung muncul rapi di website dan nyaman dibaca dari HP maupun laptop.",
      },
      {
        step: 5,
        title: "Arsip Aman",
        description:
          "Konten lama dapat diarsipkan sementara dan dipulihkan kembali kapan saja bila diperlukan.",
      },
    ],
    roleFeatures: [
      {
        role: "Untuk Pengunjung & Siswa",
        items: [
          "Baca profil, visi misi, program kerja, dan susunan pengurus dengan jelas",
          "Cari artikel edukasi berdasarkan kategori dan kata kunci",
          "Cek pengumuman aktif, jadwal kegiatan, dan galeri dokumentasi",
        ],
      },
      {
        role: "Untuk Pengurus (Admin)",
        items: [
          "Tulis dan kelola draf artikel dengan mudah",
          "Atur foto galeri dokumentasi kegiatan",
          "Catat daftar tugas internal agar kerja tim lebih terpantau",
        ],
      },
      {
        role: "Untuk Pengurus Utama",
        items: [
          "Setujui atau kembalikan artikel sebelum tampil di halaman publik",
          "Kelola pengumuman, kegiatan, program kerja, dan profil organisasi",
          "Pulihkan kembali data yang sempat diarsipkan jika dibutuhkan",
        ],
      },
    ],
    liveUrl: "https://rohis.motrack.web.id",
    waMessage:
      "Halo MoTrack! Saya tertarik membuat website organisasi atau sekolah seperti ROHIS SMKN 8 Jember.",
  },
];
