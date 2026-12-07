# Product Requirements Document (PRD)
**Proyek:** Website Resmi Outbound Malang  
**Tech Stack Utama:** Astro.js + Tailwind CSS  
**Versi:** 1.0  
**Tanggal:** 7 Desember 2026  

---

## 1. Ringkasan Eksekutif (Executive Summary)
Website **Outbound Malang** dirancang sebagai platform digital utama untuk mempromosikan dan mempermudah pemesanan layanan kegiatan luar ruang (*outbound*, *team building*, *rafting*, *offroad*, dan *gathering*) di wilayah Malang Raya dan Kota Batu. 

Dengan mengadopsi **Astro Style** (menggunakan framework Astro.js), website ini mengutamakan performa super cepat (*Zero-JS by default*), SEO lokal yang sangat kuat, serta tampilan antarmuka yang bersih, modern, dan fokus pada visual petualangan alam.

## 2. Tujuan & Metrik Keberhasilan (Goals & KPIs)
* **Tujuan Bisnis:** Meningkatkan jumlah *leads* (permintaan penawaran/booking) melalui WhatsApp dan formulir kontak sebesar 40% dalam 6 bulan pertama.
* **Tujuan Teknis (Astro Standard):** Mencapai skor Google Lighthouse **95–100** pada kategori *Performance*, *Accessibility*, *Best Practices*, dan *SEO*.
* **SEO Lokal:** Menduduki halaman pertama Google untuk kata kunci utama seperti *"Outbound Malang"*, *"Paket Outbound Batu"*, *"Team Building Malang"*, dan *"Rafting Kasembon/Batu"*.

## 3. Target Audiens (User Personas)
1. **HRD / Event Organizer Perusahaan:** Mencari paket *corporate gathering* atau *capacity building* yang profesional, transparan soal harga, dan mudah untuk meminta proposal penawaran (PDF/WhatsApp).
2. **Panitia Sekolah / Kampus:** Mencari paket *LDKS* atau *edu-outbound* yang aman, edukatif, dan sesuai anggaran pelajar.
3. **Keluarga / Komunitas:** Mencari aktivitas seru akhir pekan seperti *rafting*, *paintball*, atau *jeep offroad* di kawasan Bromo/Batu.

---

## 4. Arsitektur Navigasi (Navigation Structure)
Navigasi dirancang minimalis, intuitif, dan responsif mengikuti gaya modern Astro (*sticky header* dengan efek *glassmorphism* saat di-scroll).

### A. Navigasi Utama (Desktop Header)
* **Kiri:** Logo Outbound Malang (SVG tajam, klik untuk kembali ke Beranda).
* **Tengah (Menu Utama):**
  1. **Beranda** (`/`)
  2. **Paket Outbound** (`/paket`) — *Memiliki Dropdown Menu:*
     * *Corporate & Team Building* (`/paket/corporate`)
     * *Edu-Outbound & Sekolah* (`/paket/sekolah`)
     * *Adventure (Rafting, Offroad, Paintball)* (`/paket/adventure`)
     * *Custom Gathering* (`/paket/custom`)
  3. **Destinasi** (`/destinasi`) — *Daftar lokasi populer: Coban Rondo, Selecta, Pujon Kidul, Kasembon, dll.*
  4. **Galeri** (`/galeri`) — *Dokumentasi foto & video kegiatan.*
  5. **Blog & Tips** (`/blog`) — *Artikel SEO seputar wisata dan outbound Malang.*
  6. **Tentang Kami** (`/tentang`) — *Profil tim, sertifikasi BNSP/fasilitator, dan klien.*
* **Kanan (Call to Action / CTA):**
  * Tombol **Konsultasi Gratis / Booking** (Warna aksen mencolok, langsung mengarah ke WhatsApp atau halaman `/kontak`).

### B. Navigasi Mobile (Responsive Drawer)
* Header menampilkan **Logo** di kiri dan **Hamburger Menu** + **Ikon WhatsApp** di kanan.
* Saat Hamburger diklik, muncul *slide-over drawer* layar penuh dengan daftar menu bertingkat (*accordion* untuk sub-menu Paket Outbound) dan tombol CTA besar di bagian bawah.

### C. Navigasi Footer
Dibagi menjadi 4 kolom utama:
1. **Kolom 1 (Brand):** Logo, deskripsi singkat, alamat basecamp di Malang/Batu, dan tautan media sosial (Instagram, TikTok, YouTube).
2. **Kolom 2 (Layanan Populer):** Tautan cepat ke paket-paket terlaris.
3. **Kolom 3 (Informasi):** Tentang Kami, FAQ, Syarat & Ketentuan, Kebijakan Privasi.
4. **Kolom 4 (Kontak Cepat):** Nomor telepon/WhatsApp, Email resmi, dan jam operasional.

### D. Navigasi Tambahan
* **Breadcrumbs:** Diterapkan di halaman detail paket, destinasi, dan artikel blog (Contoh: `Beranda > Paket > Corporate Outbound`).
* **Floating WhatsApp Button:** Tombol mengambang di pojok kanan bawah untuk akses chat instan dari halaman mana pun.

---

## 5. Spesifikasi Halaman & Fitur Utama

### 1. Beranda (`/`)
* **Hero Section:** Gambar/video latar beresolusi tinggi (dioptimasi dengan `astro:assets`), *headline* kuat, sub-headline, dan 2 tombol CTA (*"Lihat Paket"* & *"Tanya via WhatsApp"*).
* **Social Proof / Klien:** Deretan logo perusahaan/instansi yang pernah menggunakan jasa Outbound Malang.
* **Kategori Layanan Unggulan:** Grid kartu (*Bento Grid* khas desain modern) untuk menampilkan paket utama.
* **Kenapa Memilih Kami:** 4 poin keunggulan (Fasilitator Tersertifikasi, Keamanan Terjamin, Lokasi Strategis, Harga Transparan).
* **Testimoni Klien:** Slider/grid ulasan nyata dari peserta sebelumnya.
* **CTA Penutup:** Banner ajakan konsultasi rencana acara.

### 2. Halaman Daftar & Detail Paket (`/paket` & `/paket/[slug]`)
* **Filter Interaktif (Astro Island):** Filter berdasarkan kategori (Corporate, Sekolah, Adventure) dan rentang harga tanpa perlu *reload* halaman.
* **Halaman Detail Paket:**
  * Galeri foto kegiatan.
  * Ringkasan info (Durasi, Minimal Peserta, Lokasi, Harga mulai dari).
  * Daftar Fasilitas (*Include* & *Exclude*).
  * Contoh *Itinerary* (Susunan acara).
  * Tombol *"Pesan Paket Ini via WhatsApp"* (dengan pesan otomatis yang sudah terisi nama paket).

### 3. Halaman Blog & Artikel (`/blog`)
* Dikelola menggunakan **Astro Content Collections** (berbasis file `.md` atau `.mdx`).
* Fitur pencarian artikel sederhana, kategori/tag, estimasi waktu baca, dan artikel terkait (*Related Posts*).

### 4. Halaman Kontak (`/kontak`)
* Formulir permintaan penawaran (*Nama, Instansi, Jumlah Peserta, Tanggal Rencana, Pilihan Paket, Pesan*).
* Peta lokasi interaktif (Google Maps Embed) basecamp Malang.

---

## 6. Gaya Desain & UI/UX (Astro Style)
* **Estetika:** Bersih (*clean*), ruang putih (*whitespace*) yang lega, tata letak berbasis grid (*Bento Grid* & *Card-based*), dan tipografi modern yang mudah dibaca.
* **Palet Warna:**
  * **Primary (Hijau Hutan Malang):** `#1B4332` atau `#15803D` (Mewakili alam dan kesegaran).
  * **Accent (Oranye Petualangan):** `#EA580C` atau `#F97316` (Untuk tombol CTA agar konversi tinggi).
  * **Background:** `#FFFFFF` (Putih bersih) dan `#F8FAFC` (Slate sangat terang untuk pemisah seksi).
  * **Text:** `#0F172A` (Gelap/Slate 900 untuk kontras tinggi).
* **Tipografi:** Kombinasi font sans-serif modern seperti *Plus Jakarta Sans* (untuk Heading) dan *Inter* (untuk Body text).
* **Animasi:** Transisi halaman halus menggunakan **Astro View Transitions** (`<ViewTransitions />`) untuk memberikan pengalaman seperti aplikasi *Single Page Application* (SPA) namun tetap ringan.

---

## 7. Persyaratan Teknis (Technical Requirements)
* **Framework:** Astro (Versi terbaru) dengan mode output `static` (SSG) untuk kecepatan maksimal.
* **Styling:** Tailwind CSS + `@tailwindcss/typography` (untuk halaman blog).
* **Interaktivitas (Islands):** Gunakan React, Vue, atau Alpine.js/Vanilla JS *hanya* pada komponen interaktif (seperti filter paket, galeri lightbox, dan mobile drawer).
* **Manajemen Konten:** Astro Content Collections (`src/content/paket/` dan `src/content/blog/`) agar penambahan paket dan artikel sangat mudah melalui file Markdown.
* **Optimasi Media:** Wajib menggunakan komponen `<Image />` bawaan Astro untuk konversi otomatis ke format WebP/AVIF dan *lazy loading*.
* **SEO:** Integrasi `@astrojs/sitemap`, meta tag OpenGraph dinamis untuk setiap halaman, dan Schema Markup (`LocalBusiness` & `TourPackage`).
* **Hosting/Deployment:** Cloudflare Pages, Vercel, atau Netlify.

---

## 8. Roadmap Pengembangan (Estimasi 4 Minggu)
* **Minggu 1 (Setup & Desain):** Inisialisasi proyek Astro + Tailwind, pembuatan *design system*, dan implementasi layout dasar (Header, Navigasi, Footer).
* **Minggu 2 (Halaman Utama & Konten):** Pengembangan halaman Beranda, setup Content Collections untuk Paket & Blog, serta pembuatan halaman detail paket.
* **Minggu 3 (Fitur & Interaktivitas):** Implementasi filter paket, galeri, integrasi WhatsApp dinamis, formulir kontak, dan View Transitions.
* **Minggu 4 (Optimasi & Launch):** Audit SEO & Lighthouse, pengujian responsivitas di berbagai perangkat, dan *deployment* ke domain produksi.