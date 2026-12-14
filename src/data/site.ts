export const SITE = {
  name: 'Outbound Malang',
  tagline: 'Partner Outbound, Team Building & Adventure Terbaik di Malang Raya dan Kota Batu',
  description:
    'Penyedia jasa Outbound Malang, Paket Team Building Batu, LDKS Sekolah, Rafting Kasembon, dan Jeep Offroad Bromo dengan fasilitator tersertifikasi BNSP dan harga transparan.',
  url: 'https://outboundmalang-ten.vercel.app',
  whatsappNumber: '6281234567890',
  whatsappDisplay: '+62 812-3456-7890',
  email: 'halo@outboundmalang-ten.vercel.app',
  address: 'Jl. Panglima Sudirman No. 88, Pesanggrahan, Kec. Batu, Kota Batu, Jawa Timur 65313',
  hours: 'Setiap Hari, 07.00 – 21.00 WIB',
  socials: {
    instagram: 'https://instagram.com/outboundmalang-ten.vercel.app',
    tiktok: 'https://tiktok.com/@outboundmalang-ten.vercel.app',
    youtube: 'https://youtube.com/@outboundmalang-ten.vercel.app',
  },
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export const PAKET_SUBMENU = [
  {
    title: 'Corporate & Team Building',
    href: '/paket/corporate',
    desc: 'Program sinergi tim, leadership, dan capacity building perusahaan.',
  },
  {
    title: 'Edu-Outbound & Sekolah',
    href: '/paket/sekolah',
    desc: 'LDKS, karakter siswa, dan wisata edukasi alam aman & mendidik.',
  },
  {
    title: 'Adventure (Rafting & Offroad)',
    href: '/paket/adventure',
    desc: 'Arung jeram Kasembon, Jeep Bromo-Batu, dan paintball hutan pinus.',
  },
  {
    title: 'Custom Gathering',
    href: '/paket/custom',
    desc: 'Rancang itinerary, akomodasi, dan tema acara sesuai kebutuhan grup.',
  },
];

export const NAV_LINKS = [
  { label: 'Beranda', href: '/' },
  { label: 'Paket Outbound', href: '/paket', children: PAKET_SUBMENU },
  { label: 'Destinasi', href: '/destinasi' },
  { label: 'Galeri', href: '/galeri' },
  { label: 'Blog & Tips', href: '/blog' },
  { label: 'Tentang Kami', href: '/tentang' },
];

export const CLIENT_LOGOS = [
  { name: 'Bank Jatim', sector: 'Perbankan' },
  { name: 'PT Petrokimia Gresik', sector: 'Industri' },
  { name: 'Telkom Regional V', sector: 'Telekomunikasi' },
  { name: 'Universitas Brawijaya', sector: 'Pendidikan' },
  { name: 'PT Paragon Corp', sector: 'FMCG' },
  { name: 'RSUD Dr. Saiful Anwar', sector: 'Kesehatan' },
];

export const TESTIMONIALS = [
  {
    quote:
      'Tim HR kami sangat terbantu dari tahap survei lokasi sampai rundown acara. Fasilitatornya komunikatif, game-nya relevan dengan KPI kolaborasi divisi, dan harganya transparan tanpa biaya tersembunyi.',
    name: 'Rendra Pratama',
    role: 'HRD Manager — PT Sinar Agro Nusantara',
    program: 'Corporate Team Building 2D1N',
  },
  {
    quote:
      'Kegiatan LDKS 180 siswa kami di Coban Rondo berjalan tertib, seru, dan aman. Anak-anak pulang dengan semangat baru dan rasa tanggung jawab yang jauh lebih baik.',
    name: 'Dra. Siti Aminah, M.Pd.',
    role: 'Wakasek Kesiswaan — SMAN 3 Malang',
    program: 'Edu-Outbound & LDKS Sekolah',
  },
  {
    quote:
      'Paket kombinasi Rafting Kasembon plus Jeep Offroad benar-benar memacu adrenalin tapi tetap ramah untuk peserta pemula. Dokumentasi foto dan videonya juga cepat dikirim.',
    name: 'Bagus Wijaya',
    role: 'Koordinator Komunitas — Surabaya Tech Club',
    program: 'Adventure Rafting & Offroad',
  },
];
