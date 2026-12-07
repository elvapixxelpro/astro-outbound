import heroOutbound from '../assets/images/hero-outbound.jpg';
import corporateImg from '../assets/images/corporate-teambuilding.jpg';
import eduImg from '../assets/images/edu-outbound-sekolah.jpg';
import raftingImg from '../assets/images/rafting-kasembon.jpg';
import offroadImg from '../assets/images/offroad-bromo-batu.jpg';
import paintballImg from '../assets/images/paintball-coban-rondo.jpg';
import gatheringImg from '../assets/images/camping-gathering.jpg';

export interface GaleriItem {
  id: string;
  title: string;
  category: 'Corporate' | 'Sekolah' | 'Adventure' | 'Gathering';
  location: string;
  participants: string;
  image: ImageMetadata;
  caption: string;
}

export const GALERI_ITEMS: GaleriItem[] = [
  {
    id: 'gal-1',
    title: 'Sinergi Tim & Rope Challenge Hutan Pinus',
    category: 'Corporate',
    location: 'Coban Rondo, Batu Malang',
    participants: '85 Peserta — PT Sinar Agro Nusantara',
    image: heroOutbound,
    caption: 'Simulasi komunikasi efektif dan problem solving kolaboratif di bawah rindangnya hutan pinus pagi hari.',
  },
  {
    id: 'gal-2',
    title: 'Ice Breaking & Energizer Highland Lawn',
    category: 'Corporate',
    location: 'Selecta Resort, Kota Batu',
    participants: '140 Peserta — Bank Jatim Cabang Malang',
    image: corporateImg,
    caption: 'Sesi pemanasan ceria yang mencairkan suasana antar divisi sebelum masuk ke materi inti capacity building.',
  },
  {
    id: 'gal-3',
    title: 'Flying Fox & Edukasi Keberanian LDKS',
    category: 'Sekolah',
    location: 'Wana Wisata Coban Rondo',
    participants: '180 Siswa — SMAN 3 Malang',
    image: eduImg,
    caption: 'Pengecekan harness ganda oleh fasilitator bersertifikat BNSP sebelum siswa meluncur di wahana high rope.',
  },
  {
    id: 'gal-4',
    title: 'Ekspedisi Arung Jeram Sungai Kasembon',
    category: 'Adventure',
    location: 'Kasembon, Kab. Malang',
    participants: '60 Peserta — Surabaya Tech Club',
    image: raftingImg,
    caption: 'Menaklukkan jeram Sungai Kasembon dengan perlengkapan safety lengkap dan pemandu sungai berpengalaman.',
  },
  {
    id: 'gal-5',
    title: 'Konvoi Jeep 4x4 Jalur Tumpang – Bromo',
    category: 'Adventure',
    location: 'Taman Nasional Bromo Tengger Semeru',
    participants: '48 Peserta — Executive Gathering',
    image: offroadImg,
    caption: 'Menikmati panorama savana dan kabut pagi pegunungan Jawa Timur dengan armada Jeep 4x4 terawat.',
  },
  {
    id: 'gal-6',
    title: 'Tactical Paintball War Game Hutan Pinus',
    category: 'Adventure',
    location: 'Arena Paintball Coban Rondo',
    participants: '50 Peserta — Telkom Regional V',
    image: paintballImg,
    caption: 'Pertandingan strategi tim yang melatih koordinasi lapangan, kepemimpinan cepat, dan sportivitas.',
  },
  {
    id: 'gal-7',
    title: 'Malam Keakraban & Api Unggun Glamping',
    category: 'Gathering',
    location: 'Coban Talun, Kota Batu',
    participants: '70 Peserta — Family & Community Gathering',
    image: gatheringImg,
    caption: 'Hangatnya suasana malam kebersamaan di antara tenda glamping dan nyala api unggun pegunungan Batu.',
  },
];
