import heroOutbound from '../assets/images/hero-outbound.jpg';
import corporateImg from '../assets/images/corporate-teambuilding.jpg';
import eduImg from '../assets/images/edu-outbound-sekolah.jpg';
import raftingImg from '../assets/images/rafting-kasembon.jpg';
import offroadImg from '../assets/images/offroad-bromo-batu.jpg';
import paintballImg from '../assets/images/paintball-coban-rondo.jpg';
import gatheringImg from '../assets/images/camping-gathering.jpg';

export interface Destinasi {
  slug: string;
  name: string;
  area: string;
  elevation: string;
  capacity: string;
  bestFor: string[];
  image: ImageMetadata;
  summary: string;
  description: string;
  facilities: string[];
  recommendedPackages: string[];
  highlights: string[];
}

export const DESTINASI_LIST: Destinasi[] = [
  {
    slug: 'coban-rondo-batu',
    name: 'Taman Wisata Coban Rondo',
    area: 'Pujon, Kab. Malang (Dekat Kota Batu)',
    elevation: '1.135 mdpl',
    capacity: '30 – 500 Peserta',
    bestFor: ['Corporate Team Building', 'LDKS Sekolah', 'Paintball'],
    image: eduImg,
    summary:
      'Kawasan hutan pinus sejuk seluas puluhan hektar dengan lapangan rumput datar, wahana labirin, flying fox, dan arena paintball resmi.',
    description:
      'Coban Rondo merupakan destinasi paling populer untuk outbound di Malang Raya karena akses jalan besar yang mudah dilalui bus pariwisata, udara pegunungan yang sejuk, serta area kegiatan yang terpisah antar rombongan sehingga lebih privat dan fokus.',
    facilities: [
      'Lapangan utama berumput rata & teduh di bawah pinus',
      'Toilet bersih dan mushola berkapasitas besar',
      'Area parkir bus pariwisata & pendopo pertemuan',
      'Arena Paintball, Panahan, dan High Rope bersertifikat',
    ],
    recommendedPackages: ['paket-corporate-team-building', 'paket-ldks-sekolah', 'paket-paintball-coban-rondo'],
    highlights: ['25 menit dari pusat Kota Batu', 'Udara sejuk 18–22°C', 'Akses bus besar lancar'],
  },
  {
    slug: 'selecta-batu',
    name: 'Taman Rekreasi & Resort Selecta',
    area: 'Bumiaji, Kota Batu',
    elevation: '1.150 mdpl',
    capacity: '40 – 600 Peserta',
    bestFor: ['Family Gathering', 'Corporate Outing', 'Edu-Outbound'],
    image: corporateImg,
    summary:
      'Destinasi legendaris dengan taman bunga tertata rapi, aula pertemuan indoor-outdoor, serta penginapan hotel dalam satu kompleks.',
    description:
      'Cocok bagi perusahaan atau keluarga besar yang menginginkan perpaduan agenda meeting room, team building di area hijau, serta rekreasi santai tanpa harus berpindah lokasi jauh.',
    facilities: [
      'Ballroom & meeting room berkapasitas hingga 400 orang',
      'Lapangan outbound eksklusif & taman bunga',
      'Hotel & cottage terintegrasi di kawasan wisata',
      'Kantin prasmanan & area parkir luas',
    ],
    recommendedPackages: ['paket-corporate-team-building', 'paket-custom-gathering'],
    highlights: ['One-stop venue & hotel', 'Ramah anak & lansia', 'Pemandangan Gunung Arjuno'],
  },
  {
    slug: 'kasembon-rafting',
    name: 'Sungai Kasembon & Basecamp Rafting',
    area: 'Kasembon, Kab. Malang',
    elevation: '500 mdpl',
    capacity: '15 – 250 Peserta',
    bestFor: ['Rafting Pemula & Pro', 'Adventure Outing', 'Komunitas'],
    image: raftingImg,
    summary:
      'Rute arung jeram grade II–III sepanjang 7,5 km dengan 5 titik boom jeram menantang namun tetap aman bagi peserta pemula.',
    description:
      'Sungai Kasembon terkenal dengan debit air yang stabil sepanjang tahun berkat aliran irigasi bendungan, panorama tebing hijau asri, serta fasilitas bilas dan saung makan tradisional yang nyaman.',
    facilities: [
      'Basecamp bersih dengan kamar bilas air hangat & loker',
      'Perahu karet standar internasional, helm, pelampung & dayung',
      'Tim Rescue & River Guide berlisensi FAJI',
      'Pendopo makan siang prasmanan khas pedesaan',
    ],
    recommendedPackages: ['paket-rafting-kasembon', 'paket-custom-gathering'],
    highlights: ['Debit air stabil sepanjang tahun', 'Durasi pengarungan ± 2 jam', 'Aman untuk pemula'],
  },
  {
    slug: 'coban-talun-batu',
    name: 'Wana Wisata Coban Talun & Apache Camp',
    area: 'Tulungrejo, Bumiaji, Kota Batu',
    elevation: '1.200 mdpl',
    capacity: '20 – 300 Peserta',
    bestFor: ['Glamping & Bonfire', 'Jeep Offroad', 'Capacity Building'],
    image: gatheringImg,
    summary:
      'Kombinasi hutan pinus asri, area camping tematik, dan jalur awal offroad Batu menuju perbukitan perkebunan apel serta Brakseng.',
    description:
      'Coban Talun menawarkan suasana alam yang lebih tenang dan fotogenik untuk kegiatan 2 hari 1 malam (2D1N), lengkap dengan sesi api unggun, malam keakraban akustik, hingga fun offroad pagi hari.',
    facilities: [
      'Area camping & glamping tematik siap huni',
      'Titik start jalur Jeep Offroad Coban Talun – Brakseng',
      'Kafe hutan, spot foto, dan area api unggun aman',
      'MCK terawat & listrik memadai untuk sound system',
    ],
    recommendedPackages: ['paket-custom-gathering', 'paket-jeep-offroad-bromo-batu'],
    highlights: ['Spot glamping & api unggun', 'Start poin Jeep Offroad', 'Suasana hutan tenang'],
  },
  {
    slug: 'pujon-kidul',
    name: 'Desa Wisata Pujon Kidul & Kafe Sawah',
    area: 'Pujon, Kab. Malang',
    elevation: '1.100 mdpl',
    capacity: '25 – 350 Peserta',
    bestFor: ['Edu-Wisata Sekolah', 'Fun Outbound', 'Kuliner & Agrowisata'],
    image: heroOutbound,
    summary:
      'Desa wisata peraih penghargaan nasional dengan hamparan sawah terasering, aktivitas memerah susu sapi, dan arena fun games.',
    description:
      'Pujon Kidul ideal untuk program edu-outbound dan corporate outing bernuansa pedesaan. Peserta dapat menggabungkan permainan kekompakan tim dengan wisata edukasi peternakan, berkebun sayur, dan makan siang di Kafe Sawah.',
    facilities: [
      'Lapangan outbound berlatar perbukitan Dorowati',
      'Area Kafe Sawah dengan sajian kuliner tradisional',
      'Wahana edukasi perah susu & hidroponik',
      'Shuttle area dan pemandu lokal ramah',
    ],
    recommendedPackages: ['paket-ldks-sekolah', 'paket-corporate-team-building'],
    highlights: ['Konsep agrowisata terpadu', 'Kuliner Kafe Sawah otentik', 'View pegunungan 360°'],
  },
  {
    slug: 'bromo-tengger-semeru',
    name: 'Kawasan Bromo – Jalur Tumpang & Savana',
    area: 'Tumpang, Malang – Bromo Tengger Semeru',
    elevation: '2.100 – 2.700 mdpl',
    capacity: '12 – 180 Peserta (Konvoi Jeep)',
    bestFor: ['Jeep Offroad', 'Sunrise Adventure', 'Executive Outing'],
    image: offroadImg,
    summary:
      'Ekspedisi Jeep 4x4 melintasi jalur eksotis Jemplang, Bukit Teletubbies, Pasir Berbisik, hingga golden sunrise Penanjakan/Kingkong Hill.',
    description:
      'Dari basecamp Malang/Tumpang, rombongan diajak menembus hutan tropis Taman Nasional Bromo Tengger Semeru menggunakan armada Toyota Land Cruiser FJ40/Hardtop terawat bersama driver berpengalaman.',
    facilities: [
      'Armada Jeep 4x4 (kapasitas 5–6 orang/unit) laik jalan',
      'Driver lokal berpengalaman & dokumentasi perjalanan',
      'Tiket masuk kawasan TNBTS resmi terkoordinasi',
      'Opsi sarapan hangat & kopi gunung di rest area',
    ],
    recommendedPackages: ['paket-jeep-offroad-bromo-batu', 'paket-custom-gathering'],
    highlights: ['Jalur hijau Tumpang – Jemplang', 'Sunrise ikonik Bromo', 'Konvoi aman & terorganisir'],
  },
];
