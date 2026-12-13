export const WHATSAPP_NUMBER = '6282125422984';
export const WHATSAPP_DISPLAY = '+6282125422984';
export const STUDIO_EMAIL = 'nizarmuhammad.work@gmail.com';
export const STUDIO_ADDRESS = 'Jl. Sudirman Kav. 45, Jakarta Selatan';

export const SERVICE_PILLARS = [
  {
    id: 'responsive',
    title: 'Responsif Ponsel & Laptop',
    description:
      'Setiap halaman dirakit dengan pendekatan mobile-first sehingga tampil tajam di smartphone, tablet, hingga layar desktop lebar.',
    metric: '100% Adaptif',
  },
  {
    id: 'transparent',
    title: 'Harga Transparan Tanpa Biaya Tersembunyi',
    description:
      'Rincian biaya domain, hosting, SSL, hingga revisi tercantum di awal. Tidak ada tagihan mendadak di tengah pengerjaan.',
    metric: '0% Biaya Siluman',
  },
  {
    id: 'performance',
    title: 'Performa Cepat & Ramah SEO',
    description:
      'Struktur HTML semantik, kompresi aset otomatis, dan Core Web Vitals optimal agar website mudah ditemukan di Google.',
    metric: 'Skor 95+ Lighthouse',
  },
  {
    id: 'support',
    title: 'Garansi Revisi & Panduan Lengkap',
    description:
      'Kami dampingi sampai website online, lengkap dengan video tutorial pengelolaan konten dan garansi bug selama 6 bulan.',
    metric: 'Garansi 6 Bulan',
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Konsultasi & Pemilihan Paket',
    detail: 'Diskusi singkat via WhatsApp atau isi formulir kebutuhan untuk menentukan struktur halaman dan fitur.',
  },
  {
    step: '02',
    title: 'Desain UI/UX & Prototype',
    detail: 'Kami buatkan tampilan awal (preview laptop & ponsel) agar Anda dapat mengecek estetika sebelum coding.',
  },
  {
    step: '03',
    title: 'Pengembangan & Uji Responsif',
    detail: 'Implementasi React / teknologi modern, integrasi formulir WhatsApp, payment gateway, dan optimasi SEO.',
  },
  {
    step: '04',
    title: 'Peluncuran & Serah Terima',
    detail: 'Website tayang di domain Anda beserta akses penuh, QR Code promosi, dan panduan penggunaan.',
  },
];

export const PACKAGES = [
  {
    id: 'landing-umkm',
    name: 'Landing Page UMKM',
    tagline: 'Cocok untuk promosi produk, jasa lokal, atau iklan Meta/Google Ads.',
    price: 1500000,
    originalPrice: 2000000,
    duration: '3–5 Hari Kerja',
    revisions: '3x Revisi Desain',
    badge: 'Hemat',
    popular: false,
    deliverables: [
      '1 Halaman Panjang (hingga 6 seksi interaktif)',
      'Desain responsif penuh di ponsel & laptop',
      'Gratis Domain .com / .id (Tahun Pertama)',
      'Hosting Cloud SSD + Sertifikat SSL HTTPS',
      'Tombol Order & Konsultasi Langsung ke WhatsApp',
      'QR Code Siap Cetak untuk Promosi Offline',
    ],
    transparencyNote: 'Sudah termasuk domain (.com), hosting 1 tahun, SSL, dan setup awal. Perpanjangan tahun ke-2 hanya Rp 450.000/tahun.',
  },
  {
    id: 'company-profile',
    name: 'Company Profile Bisnis',
    tagline: 'Tingkatkan kredibilitas perusahaan, klinik, konsultan, atau agensi Anda.',
    price: 3200000,
    originalPrice: 4200000,
    duration: '7–10 Hari Kerja',
    revisions: '5x Revisi Desain',
    badge: 'Paling Laris',
    popular: true,
    deliverables: [
      'Hingga 6 Halaman (Beranda, Profil, Layanan, Galeri, Blog, Kontak)',
      'Desain UI/UX Custom sesuai Brand Identity',
      'Gratis Domain .com/.co.id + Cloud Hosting 1 Tahun',
      'Email Bisnis Profesional (nama@domainanda.com)',
      'Integrasi Google Maps, Analytics & SEO On-Page',
      'Dashboard Admin Mudah untuk Update Artikel/Portofolio',
    ],
    transparencyNote: 'Tanpa biaya maintenance wajib. Akses cPanel/CMS diserahkan 100% kepada pemilik bisnis.',
  },
  {
    id: 'ecommerce-store',
    name: 'Toko Online E-Commerce',
    tagline: 'Jual produk otomatis 24 jam dengan keranjang belanja & pembayaran digital.',
    price: 5500000,
    originalPrice: 7000000,
    duration: '12–16 Hari Kerja',
    revisions: 'Revisi Sepuasnya (Tahap Desain)',
    badge: 'Lengkap',
    popular: false,
    deliverables: [
      'Katalog Produk Unlimited + Filter Kategori & Pencarian',
      'Keranjang Belanja, Hitung Ongkir Otomatis & Checkout',
      'Integrasi Pembayaran QRIS, Virtual Account & E-Wallet',
      'Order Otomatis ke Dashboard & Notifikasi WhatsApp',
      'Gratis Input 25 Produk Pertama + Domain & VPS Hosting 1 Tahun',
      'Garansi Perbaikan & Dukungan Teknis 6 Bulan',
    ],
    transparencyNote: 'Biaya transaksi payment gateway mengikuti tarif resmi penyedia (Midtrans/Xendit) tanpa markup dari kami.',
  },
  {
    id: 'custom-webapp',
    name: 'Web App & Sistem Custom',
    tagline: 'Aplikasi web berbasis React.js untuk booking, portal member, atau SaaS.',
    price: 9500000,
    originalPrice: 12000000,
    duration: '20–30 Hari Kerja',
    revisions: 'Sprint Review Mingguan',
    badge: 'Enterprise',
    popular: false,
    deliverables: [
      'Arsitektur React.js / Next.js Modern & API Terintegrasi',
      'Sistem Login Role-Based (Admin, Staff, Pelanggan)',
      'Database Terkelola + Backup Otomatis Harian',
      'Laporan Keuangan / Ekspor Excel & PDF Otomatis',
      'Dokumentasi Teknis & Source Code Milik Klien 100%',
      'Dedicated Support & SLA Keamanan 12 Bulan',
    ],
    transparencyNote: 'Pembayaran bertahap (DP 40%, Preview Beta 30%, Serah Terima 30%) sesuai milestone yang disepakati.',
  },
];

export const ADDONS = [
  {
    id: 'addon-copywriting',
    name: 'Copywriting SEO (5 Halaman)',
    description: 'Penulisan teks persuasif & riset kata kunci Google oleh copywriter.',
    price: 450000,
  },
  {
    id: 'addon-multilang',
    name: 'Fitur Dwi-Bahasa (ID / EN)',
    description: 'Pengalih bahasa Indonesia & Inggris untuk menjangkau klien global.',
    price: 650000,
  },
  {
    id: 'addon-payment',
    name: 'Integrasi Payment Gateway QRIS/VA',
    description: 'Verifikasi pembayaran otomatis via Midtrans atau Xendit.',
    price: 750000,
  },
  {
    id: 'addon-booking',
    name: 'Sistem Booking / Jadwal Online',
    description: 'Kalender reservasi slot waktu otomatis dengan pengingat WhatsApp.',
    price: 850000,
  },
  {
    id: 'addon-maintenance',
    name: 'Paket Maintenance 6 Bulan',
    description: 'Update berkala, pemantauan uptime 24/7, dan backup mingguan.',
    price: 600000,
  },
];

export const PORTFOLIO_ITEMS = [
  {
    id: 'kopi-nusantara',
    title: 'Kopi Nusantara Roastery',
    category: 'Toko Online',
    client: 'PT Kopi Nusantara Sejahtera',
    packageUsed: 'Toko Online E-Commerce',
    completionTime: '14 Hari',
    image: '/images/portfolio-kopi.png',
    fallbackGradient: 'from-amber-900 via-stone-800 to-amber-700',
    summary:
      'Platform e-commerce specialty coffee dengan filter tingkat sangrai, fitur langganan kopi bulanan, dan checkout QRIS instan.',
    metrics: ['+145% Konversi Mobile', 'Load Time 1.1 Detik', 'Integrasi Ongkir Otomatis'],
    features: ['Keranjang Slide-Over Responsif', 'Checkout QRIS & VA', 'Kalkulator Seduh Interaktif'],
    demoUrl: 'https://kopi-nusantara.flawlesssolution.id',
  },
  {
    id: 'arsiteka-studio',
    title: 'Arsiteka Studio & Interior',
    category: 'Company Profile',
    client: 'Arsiteka Konsultan Indonesia',
    packageUsed: 'Company Profile Bisnis',
    completionTime: '8 Hari',
    image: '/images/portfolio-arsiteka.png',
    fallbackGradient: 'from-slate-900 via-slate-800 to-blue-900',
    summary:
      'Website portofolio arsitektur minimalis dengan galeri proyek interaktif before-after, estimasi RAB awal, dan jadwal konsultasi.',
    metrics: ['38 Leads/Bulan', 'Skor SEO 98/100', 'Tampilan Retina Ready'],
    features: ['Galeri Lightbox Resolusi Tinggi', 'Formulir Estimasi Proyek', 'Peta Proyek Interaktif'],
    demoUrl: 'https://arsiteka.flawlesssolution.id',
  },
  {
    id: 'klinik-sehat',
    title: 'Klinik Sehat Prima Dental',
    category: 'Sistem Web',
    client: 'Klinik Gigi & Estetika Prima',
    packageUsed: 'Web App & Sistem Custom',
    completionTime: '21 Hari',
    image: '/images/portfolio-klinik.png',
    fallbackGradient: 'from-emerald-800 via-teal-800 to-cyan-900',
    summary:
      'Website profil klinik sekaligus sistem reservasi jadwal dokter gigi secara real-time dengan pengingat otomatis ke WhatsApp pasien.',
    metrics: ['Antrean Offline Turun 60%', '92% Booking via Ponsel', 'Notifikasi WA Otomatis'],
    features: ['Pilih Dokter & Slot Jam', 'Riwayat Kunjungan Pasien', 'QR Check-in di Resepsionis'],
    demoUrl: 'https://klinikprima.flawlesssolution.id',
  },
  {
    id: 'kelas-bisnis',
    title: 'KelasBisnis.id — Platform Edukasi',
    category: 'Landing Page',
    client: 'PT Edukasi Digital Indonesia',
    packageUsed: 'Landing Page UMKM',
    completionTime: '4 Hari',
    image: '/images/portfolio-kelasbisnis.png',
    fallbackGradient: 'from-blue-700 via-indigo-700 to-violet-800',
    summary:
      'Landing page konversi tinggi untuk penjualan bootcamp & webinar bisnis, lengkap dengan countdown promo dan pendaftaran satu klik.',
    metrics: ['CR 6.8% dari Meta Ads', '2.400+ Pendaftar', 'Mobile Speed 99/100'],
    features: ['Sticky CTA Bar di Ponsel', 'Testimoni Video Ringan', 'Integrasi Pixel & Conversion API'],
    demoUrl: 'https://kelasbisnis.flawlesssolution.id',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Rendra Pratama',
    role: 'Founder Kopi Nusantara',
    quote:
      'Website toko online kami tampil rapi banget di HP maupun laptop. Pembeli makin gampang checkout pakai QRIS dan rincian biayanya benar-benar jujur dari awal.',
  },
  {
    name: 'drg. Nadia Kusuma',
    role: 'Direktur Klinik Sehat Prima',
    quote:
      'Pasien sekarang tinggal scan QR Code di meja resepsionis atau klik dari Instagram untuk booking jadwal dokter. Tim Flawless Solution responsif dan sangat membantu.',
  },
  {
    name: 'Hendra Wijaya',
    role: 'Principal Arsiteka Studio',
    quote:
      'Prosesnya terstruktur dari wireframe sampai live. Kami bisa cek progres lewat link preview di HP setiap hari. Sangat direkomendasikan!',
  },
];
