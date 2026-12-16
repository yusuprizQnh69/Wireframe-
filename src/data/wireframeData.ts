export interface WireframeSectionMeta {
  id: string;
  number: string;
  title: string;
  htmlRef: string;
  summary: string;
}

export interface HeroSlide {
  index: number;
  headingTag: 'h1' | 'h2';
  title: string;
  subtitle: string;
  toneLabel: string;
}

export type LombaKategori = 'it' | 'seni' | 'olahraga';

export interface WireframeLombaItem {
  id: string;
  nama: string;
  penyelenggara: string;
  kategori: LombaKategori;
  kategoriLabel: string;
  tipe: 'individu' | 'tim';
  tipeLabel: string;
  minAnggota: number;
  maxAnggota: number;
  biaya: string;
  status: 'buka' | 'tutup';
  deadline: string;
}

export interface WireframeAnnouncement {
  id: number;
  title: string;
  excerpt: string;
}

export const WIREFRAME_SECTIONS: WireframeSectionMeta[] = [
  {
    id: 'sec-navbar',
    number: '01',
    title: 'Skip Link & Navbar Sticky',
    htmlRef: 'nav.navbar.sticky-top',
    summary: 'Navigasi utama lengket di atas dengan brand, 3 tautan seksi, dan tombol daftar.',
  },
  {
    id: 'sec-hero',
    number: '02',
    title: 'Hero Carousel 3 Slide',
    htmlRef: '#carouselHero',
    summary: 'Banner utama 3 slide otomatis dengan indikator titik dan kontrol prev/next.',
  },
  {
    id: 'sec-lomba',
    number: '03',
    title: 'Daftar Lomba Dinamis',
    htmlRef: '#lomba · #daftarLomba',
    summary: 'Pencarian teks, 5 filter kategori/status, serta state loading, error, dan kosong.',
  },
  {
    id: 'sec-api',
    number: '04',
    title: 'Perbandingan API Publik',
    htmlRef: '#api-publik',
    summary: 'Muat 5 pengumuman eksternal dari JSONPlaceholder ke dalam list group.',
  },
  {
    id: 'sec-kontak',
    number: '05',
    title: 'Form Kontak & Info Panitia',
    htmlRef: '#kontak · col-lg-7 / col-lg-5',
    summary: 'Layout 2 kolom: formulir bervalidasi di kiri dan kartu kontak panitia di kanan.',
  },
  {
    id: 'sec-footer',
    number: '06',
    title: 'Footer',
    htmlRef: 'footer.bg-dark',
    summary: 'Penutup halaman dengan informasi hak cipta CampusFest 2026.',
  },
  {
    id: 'sec-modal',
    number: '07',
    title: 'Modal Pendaftaran Lomba',
    htmlRef: '#modalDaftar',
    summary: 'Dialog form pendaftaran dengan opsi tim kondisional jika kuota > 1 orang.',
  },
  {
    id: 'sec-toast',
    number: '08',
    title: 'Toast Ringkasan Pendaftaran',
    htmlRef: '#toastPendaftaran',
    summary: 'Notifikasi pojok kanan bawah berisi ringkasan data setelah formulir dikirim.',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    index: 0,
    headingTag: 'h1',
    title: 'Tunjukkan Bakatmu di Event Lomba Kampus',
    subtitle: 'Kompetisi akademik, teknologi, seni, dan olahraga tingkat mahasiswa — 100% Gratis.',
    toneLabel: 'Slide 1 · bg-dark',
  },
  {
    index: 1,
    headingTag: 'h2',
    title: 'Inovasi Digital & Kreativitas Tanpa Batas',
    subtitle: 'Raih total hadiah jutaan rupiah dan sertifikat penghargaan rektorat.',
    toneLabel: 'Slide 2 · bg-secondary',
  },
  {
    index: 2,
    headingTag: 'h2',
    title: 'Pendaftaran Individu maupun Tim dalam Satu Portal',
    subtitle: 'Pilih cabang lomba favoritmu dan lengkapi data peserta sekarang juga.',
    toneLabel: 'Slide 3 · bg-dark',
  },
];

export const WIREFRAME_LOMBA_DATA: WireframeLombaItem[] = [
  {
    id: 'LMB-01',
    nama: 'Web Design & UI/UX Challenge',
    penyelenggara: 'HIMATIKA',
    kategori: 'it',
    kategoriLabel: 'IT & Akademik',
    tipe: 'individu',
    tipeLabel: 'Individu (1 Orang)',
    minAnggota: 1,
    maxAnggota: 1,
    biaya: 'Gratis',
    status: 'buka',
    deadline: '15 Okt 2026',
  },
  {
    id: 'LMB-02',
    nama: 'Turnamen Futsal Antar Fakultas',
    penyelenggara: 'UKM Olahraga',
    kategori: 'olahraga',
    kategoriLabel: 'Olahraga',
    tipe: 'tim',
    tipeLabel: 'Tim (5–10 Orang)',
    minAnggota: 5,
    maxAnggota: 10,
    biaya: 'Gratis',
    status: 'buka',
    deadline: '18 Okt 2026',
  },
  {
    id: 'LMB-03',
    nama: 'Desain Poster & Ilustrasi Digital',
    penyelenggara: 'UKM Seni Rupa',
    kategori: 'seni',
    kategoriLabel: 'Seni & Desain',
    tipe: 'individu',
    tipeLabel: 'Individu (1 Orang)',
    minAnggota: 1,
    maxAnggota: 1,
    biaya: 'Gratis',
    status: 'buka',
    deadline: '20 Okt 2026',
  },
  {
    id: 'LMB-04',
    nama: 'Kompetisi Bola Voli Kampus',
    penyelenggara: 'BEM Universitas',
    kategori: 'olahraga',
    kategoriLabel: 'Olahraga',
    tipe: 'tim',
    tipeLabel: 'Tim (6–12 Orang)',
    minAnggota: 6,
    maxAnggota: 12,
    biaya: 'Gratis',
    status: 'buka',
    deadline: '21 Okt 2026',
  },
  {
    id: 'LMB-05',
    nama: 'Hackathon & Inovasi Aplikasi',
    penyelenggara: 'HIMATIKA',
    kategori: 'it',
    kategoriLabel: 'IT & Akademik',
    tipe: 'tim',
    tipeLabel: 'Tim (2–4 Orang)',
    minAnggota: 2,
    maxAnggota: 4,
    biaya: 'Gratis',
    status: 'buka',
    deadline: '24 Okt 2026',
  },
  {
    id: 'LMB-06',
    nama: 'Fotografi Dokumenter Kampus',
    penyelenggara: 'Komunitas Lensa',
    kategori: 'seni',
    kategoriLabel: 'Seni & Desain',
    tipe: 'individu',
    tipeLabel: 'Individu (1 Orang)',
    minAnggota: 1,
    maxAnggota: 1,
    biaya: 'Gratis',
    status: 'tutup',
    deadline: 'Ditutup',
  },
];

export const API_PUBLIK_ITEMS: WireframeAnnouncement[] = [
  {
    id: 1,
    title: 'Technical Meeting Seluruh Cabang Lomba',
    excerpt: 'Jadwal pengarahan teknis peserta dilaksanakan di Auditorium Lt. 2 pukul 09.00 WIB.',
  },
  {
    id: 2,
    title: 'Perpanjangan Unggah Karya Poster Digital',
    excerpt: 'Batas akhir pengumpulan berkas desain diperpanjang hingga Jumat pukul 23.59 WIB.',
  },
  {
    id: 3,
    title: 'Verifikasi Kartu Tanda Mahasiswa Aktif',
    excerpt: 'Seluruh ketua tim wajib melampirkan KTM aktif saat daftar ulang di meja panitia.',
  },
  {
    id: 4,
    title: 'Pembagian Bagan Pertandingan Futsal & Voli',
    excerpt: 'Undian grup dan jadwal lapangan dapat diakses setelah penutupan registrasi.',
  },
  {
    id: 5,
    title: 'Ketentuan Sertifikat & Penghargaan Rektorat',
    excerpt: 'Peserta terverifikasi memperoleh e-sertifikat resmi panitia CampusFest 2026.',
  },
];
