import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  Search,
  Loader2,
  AlertCircle,
  CheckCircle2,
  MapPin,
  Clock,
  Phone,
  Image as ImageIcon,
} from 'lucide-react';
import {
  HERO_SLIDES,
  WIREFRAME_LOMBA_DATA,
  API_PUBLIK_ITEMS,
} from '../data/wireframeData';
import { SectionTag } from './SectionTag';
import { ModalWireframeCard, ToastWireframeCard } from './ModalToastWireframe';
import type {
  ViewportMode,
  LombaStateMode,
  ModalMode,
  ContactStateMode,
} from './InspectorSidebar';

interface WireframeArtboardProps {
  viewport: ViewportMode;
  showAnnotations: boolean;
  lombaState: LombaStateMode;
  onChangeLombaState: (s: LombaStateMode) => void;
  modalMode: ModalMode;
  onChangeModalMode: (m: ModalMode) => void;
  contactState: ContactStateMode;
  onChangeContactState: (c: ContactStateMode) => void;
  selectedLombaId: string;
  onSelectLombaId: (id: string) => void;
  onOpenPopupModal: (lombaId?: string) => void;
  onJumpToSection: (id: string) => void;
  toastSummary: string;
  onShowToast: (summary: string) => void;
}

type KategoriFilter = 'semua' | 'it' | 'seni' | 'olahraga' | 'buka';

export const WireframeArtboard: React.FC<WireframeArtboardProps> = ({
  viewport,
  showAnnotations,
  lombaState,
  onChangeLombaState,
  modalMode,
  onChangeModalMode,
  contactState,
  onChangeContactState,
  selectedLombaId,
  onSelectLombaId,
  onOpenPopupModal,
  onJumpToSection,
  toastSummary,
  onShowToast,
}) => {
  const isMobile = viewport === 'mobile';

  // Interactive Navbar mobile drawer
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  // Interactive Hero Carousel state
  const [activeSlide, setActiveSlide] = React.useState(0);

  // Interactive Lomba Search & Filter state
  const [searchQuery, setSearchQuery] = React.useState('');
  const [activeFilter, setActiveFilter] = React.useState<KategoriFilter>('semua');

  // Interactive API Publik state
  const [apiLoaded, setApiLoaded] = React.useState(true);

  // Interactive Contact Form fields
  const [kontakNama, setKontakNama] = React.useState('');
  const [kontakEmail, setKontakEmail] = React.useState('');
  const [kontakPesan, setKontakPesan] = React.useState('');
  const [kontakSetuju, setKontakSetuju] = React.useState(false);

  const filteredLomba = React.useMemo(() => {
    return WIREFRAME_LOMBA_DATA.filter((item) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.nama.toLowerCase().includes(q) ||
        item.penyelenggara.toLowerCase().includes(q);

      if (!matchesSearch) return false;

      if (activeFilter === 'semua') return true;
      if (activeFilter === 'buka') return item.status === 'buka';
      return item.kategori === activeFilter;
    });
  }, [searchQuery, activeFilter]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kontakEmail);
    const isValid =
      kontakNama.trim().length > 0 &&
      isValidEmail &&
      kontakPesan.trim().length >= 10 &&
      kontakSetuju;

    if (!isValid) {
      onChangeContactState('invalid');
    } else {
      onChangeContactState('success');
    }
  };

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <div className="space-y-8 pb-16">
      {/* Main Browser Frame Wireframe */}
      <div
        className={`mx-auto transition-all duration-200 bg-white border border-slate-300 shadow-sm rounded-lg overflow-hidden print-full ${
          isMobile ? 'max-w-[390px]' : 'max-w-[1040px]'
        }`}
      >
        {/* Minimal Schematic Browser Chrome */}
        <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-slate-100 border-b border-slate-300">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full border border-slate-400 bg-white" />
            <span className="w-2.5 h-2.5 rounded-full border border-slate-400 bg-white" />
            <span className="w-2.5 h-2.5 rounded-full border border-slate-400 bg-white" />
          </div>
          <div className="flex-1 max-w-md mx-auto px-3 py-1 bg-white border border-slate-300 rounded text-[11px] text-slate-500 text-center truncate font-mono">
            index.html — CampusFest — Pendaftaran Event Lomba Kampus
          </div>
          <span className="text-[11px] font-mono text-slate-500 shrink-0 tabular-nums">
            {isMobile ? '390px' : '1440px'}
          </span>
        </div>

        {/* 01. Skip Link & Navbar Sticky */}
        <div id="sec-navbar" className="scroll-mt-20 border-b border-slate-300">
          <SectionTag
            number="01"
            title="Skip Link & Navbar Sticky"
            htmlRef="nav.navbar.sticky-top"
            visible={showAnnotations}
          />

          {/* Skip Link Schematic Row */}
          {showAnnotations && (
            <div className="px-4 py-1 bg-slate-50 border-b border-dashed border-slate-300 flex items-center justify-between text-[11px] text-slate-500">
              <span>Skip Link (visually-hidden-focusable): &ldquo;Lewati ke konten utama&rdquo;</span>
              <span className="font-mono">#konten-utama</span>
            </div>
          )}

          {/* Navbar */}
          <header className="bg-slate-800 text-white px-5 py-3.5">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-bold tracking-tight whitespace-nowrap shrink-0">
                CampusFest Kampus
              </span>

              {isMobile ? (
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((prev) => !prev)}
                  aria-expanded={mobileMenuOpen}
                  aria-label="Buka menu navigasi"
                  className="p-1.5 rounded border border-slate-500 text-slate-200 hover:bg-slate-700"
                >
                  <Menu className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <div className="flex items-center gap-6">
                  <nav aria-label="Navigasi wireframe" className="flex items-center gap-5 text-xs text-slate-200">
                    <button
                      type="button"
                      onClick={() => onJumpToSection('sec-lomba')}
                      className="hover:text-white hover:underline whitespace-nowrap shrink-0"
                    >
                      Daftar Lomba
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpToSection('sec-api')}
                      className="hover:text-white hover:underline whitespace-nowrap shrink-0"
                    >
                      API Publik
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpToSection('sec-kontak')}
                      className="hover:text-white hover:underline whitespace-nowrap shrink-0"
                    >
                      Kontak
                    </button>
                  </nav>
                  <button
                    type="button"
                    onClick={() => onOpenPopupModal('LMB-01')}
                    className="px-3.5 py-1.5 text-xs font-semibold bg-white text-slate-900 rounded hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
                  >
                    Daftar Sekarang
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Expanded Drawer */}
            {isMobile && mobileMenuOpen && (
              <div className="mt-3 pt-3 border-t border-slate-700 space-y-2.5 text-xs">
                <button
                  type="button"
                  onClick={() => onJumpToSection('sec-lomba')}
                  className="block w-full text-left py-1 text-slate-200 hover:text-white"
                >
                  Daftar Lomba
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToSection('sec-api')}
                  className="block w-full text-left py-1 text-slate-200 hover:text-white"
                >
                  API Publik
                </button>
                <button
                  type="button"
                  onClick={() => onJumpToSection('sec-kontak')}
                  className="block w-full text-left py-1 text-slate-200 hover:text-white"
                >
                  Kontak
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPopupModal('LMB-01')}
                  className="w-full py-2 px-3 text-xs font-semibold bg-white text-slate-900 rounded text-center"
                >
                  Daftar Sekarang
                </button>
              </div>
            )}
          </header>
        </div>

        {/* 02. Hero Carousel 3 Slide */}
        <section id="sec-hero" className="scroll-mt-20 border-b border-slate-300">
          <SectionTag
            number="02"
            title="Hero Carousel (3 Slide)"
            htmlRef="#carouselHero · data-bs-interval='5000'"
            visible={showAnnotations}
          />
          <div className="relative bg-slate-700 text-white overflow-hidden">
            {/* Subtle schematic crosshatch */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-15 pointer-events-none wireframe-placeholder-box"
            />
            <div className={`relative z-10 flex items-center justify-between ${isMobile ? 'px-3 py-10' : 'px-8 py-16'}`}>
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                aria-label="Slide sebelumnya"
                className="p-2 rounded border border-slate-500/70 bg-slate-800/70 text-white hover:bg-slate-900 transition-colors shrink-0"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <div className="max-w-2xl mx-auto text-center px-4">
                {showAnnotations && (
                  <p className="font-mono text-[11px] text-slate-300 mb-2">
                    {currentSlide.toneLabel} · &lt;{currentSlide.headingTag}&gt;
                  </p>
                )}
                <h1
                  className={`font-bold tracking-tight text-balance ${
                    isMobile ? 'text-xl leading-snug' : 'text-3xl leading-tight'
                  }`}
                >
                  {currentSlide.title}
                </h1>
                <p className={`mt-3 text-slate-200 ${isMobile ? 'text-xs' : 'text-sm'}`}>
                  {currentSlide.subtitle}
                </p>

                {/* Carousel Indicators */}
                <div className="mt-6 flex items-center justify-center gap-2">
                  {HERO_SLIDES.map((s) => (
                    <button
                      key={s.index}
                      type="button"
                      onClick={() => setActiveSlide(s.index)}
                      aria-label={`Slide ${s.index + 1}`}
                      className={`h-1.5 rounded-sm transition-all ${
                        activeSlide === s.index
                          ? 'w-7 bg-white'
                          : 'w-4 bg-slate-400/60 hover:bg-slate-300'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                aria-label="Slide berikutnya"
                className="p-2 rounded border border-slate-500/70 bg-slate-800/70 text-white hover:bg-slate-900 transition-colors shrink-0"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* 03. Section Daftar Lomba Dinamis */}
        <section id="sec-lomba" className="scroll-mt-20 border-b border-slate-300">
          <SectionTag
            number="03"
            title="Daftar Lomba Dinamis (JSON)"
            htmlRef="#lomba · #inputCari · #daftarLomba"
            visible={showAnnotations}
          />
          <div className={isMobile ? 'p-5' : 'p-8 md:p-10'}>
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-900">Daftar Lomba Kami</h2>
              <p className="mt-1 text-xs text-slate-500">
                Pilih lomba favoritmu atau cari berdasarkan nama lomba dan penyelenggara.
              </p>
            </div>

            {/* Pencarian & Filter Kategori */}
            <div
              className={`grid gap-3 mb-6 items-center ${
                isMobile ? 'grid-cols-1' : 'grid-cols-12'
              }`}
            >
              <div className={isMobile ? '' : 'col-span-5'}>
                <div className="relative">
                  <Search
                    className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (lombaState !== 'normal') onChangeLombaState('normal');
                    }}
                    aria-label="Cari lomba"
                    placeholder="Cari lomba atau penyelenggara (mis. futsal, himatika)..."
                    className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-slate-300 rounded text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className={isMobile ? '' : 'col-span-7'}>
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter kategori lomba">
                  {(
                    [
                      { key: 'semua', label: 'Semua' },
                      { key: 'it', label: 'IT & Akademik' },
                      { key: 'seni', label: 'Seni & Desain' },
                      { key: 'olahraga', label: 'Olahraga' },
                      { key: 'buka', label: 'Buka' },
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => {
                        setActiveFilter(cat.key);
                        if (lombaState !== 'normal') onChangeLombaState('normal');
                      }}
                      className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 ${
                        activeFilter === cat.key
                          ? 'bg-slate-900 border-slate-900 text-white'
                          : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* State Loading (#statusMuat) */}
            {lombaState === 'loading' && (
              <div className="py-12 border border-dashed border-slate-300 rounded-md text-center bg-slate-50">
                <Loader2 className="w-6 h-6 text-slate-500 animate-spin mx-auto" aria-hidden="true" />
                <p className="mt-2.5 text-xs text-slate-600">Memuat daftar lomba…</p>
                {showAnnotations && (
                  <p className="mt-1 font-mono text-[11px] text-slate-400">#statusMuat</p>
                )}
              </div>
            )}

            {/* State Error (#alertLomba) */}
            {lombaState === 'error' && (
              <div
                role="alert"
                className="p-4 border border-red-300 bg-red-50 rounded-md flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-medium text-red-900">
                      Daftar lomba gagal dimuat.
                    </p>
                    {showAnnotations && (
                      <p className="font-mono text-[11px] text-red-700">#alertLomba</p>
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onChangeLombaState('normal')}
                  className="px-3 py-1.5 text-xs font-medium bg-slate-900 text-white rounded hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  Muat Ulang
                </button>
              </div>
            )}

            {/* State Empty (#pesanKosong) */}
            {(lombaState === 'empty' ||
              (lombaState === 'normal' && filteredLomba.length === 0)) && (
              <div className="py-10 border border-dashed border-slate-300 rounded-md text-center bg-slate-50">
                <p className="text-xs font-medium text-slate-600">
                  Tidak ada lomba yang cocok.
                </p>
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveFilter('semua');
                    }}
                    className="mt-2 text-xs text-blue-600 hover:underline"
                  >
                    Reset pencarian
                  </button>
                )}
                {showAnnotations && (
                  <p className="mt-1 font-mono text-[11px] text-slate-400">#pesanKosong</p>
                )}
              </div>
            )}

            {/* State Normal: Card Grid (#daftarLomba) */}
            {lombaState === 'normal' && filteredLomba.length > 0 && (
              <div
                className={`grid gap-4 ${
                  isMobile ? 'grid-cols-1' : 'grid-cols-3'
                }`}
              >
                {filteredLomba.map((item) => (
                  <article
                    key={item.id}
                    className="border border-slate-300 rounded-md bg-white flex flex-col overflow-hidden"
                  >
                    {/* Wireframe Image Placeholder */}
                    <div className="h-28 bg-slate-50 border-b border-slate-200 wireframe-placeholder-box relative flex items-center justify-center">
                      <div className="bg-white/90 border border-slate-300 px-2 py-1 rounded flex items-center gap-1.5 text-[11px] text-slate-500 font-mono">
                        <ImageIcon className="w-3 h-3" aria-hidden="true" />
                        <span>{item.id}</span>
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        {/* Unboxed Metadata */}
                        <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mb-1.5">
                          <span>{item.kategoriLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              item.status === 'buka'
                                ? 'font-medium text-emerald-700'
                                : 'text-slate-400'
                            }
                          >
                            {item.status === 'buka' ? 'Pendaftaran Buka' : 'Ditutup'}
                          </span>
                        </div>

                        <h3 className="text-sm font-semibold text-slate-900 leading-snug">
                          {item.nama}
                        </h3>

                        <p className="mt-1.5 text-xs text-slate-600">
                          {item.penyelenggara} · {item.tipeLabel}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-2">
                        <span className="text-[11px] text-slate-500 font-mono tabular-nums">
                          {item.biaya} · {item.deadline}
                        </span>
                        <button
                          type="button"
                          disabled={item.status === 'tutup'}
                          onClick={() => onOpenPopupModal(item.id)}
                          className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 ${
                            item.status === 'buka'
                              ? 'bg-white border-slate-800 text-slate-900 hover:bg-slate-900 hover:text-white'
                              : 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                          }`}
                        >
                          {item.status === 'buka' ? 'Daftar' : 'Tutup'}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 04. Section Perbandingan API Publik JSONPlaceholder */}
        <section id="sec-api" className="scroll-mt-20 bg-slate-50 border-b border-slate-300">
          <SectionTag
            number="04"
            title="Perbandingan API Publik (JSONPlaceholder)"
            htmlRef="#api-publik · #btnApiPublik · #daftarApiPublik"
            visible={showAnnotations}
          />
          <div className={isMobile ? 'p-5' : 'p-8 md:p-10'}>
            <h2 className="text-xl font-bold text-slate-900">Dari API Publik</h2>
            <p className="mt-1 text-xs text-slate-500">
              Perbandingan pengambilan data pengumuman dari API eksternal (JSONPlaceholder).
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setApiLoaded((prev) => !prev)}
                className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                {apiLoaded ? 'Reset Daftar Pengumuman' : 'Muat 5 Pengumuman'}
              </button>
              <span className="text-xs text-slate-500">
                {apiLoaded
                  ? 'Berhasil memuat 5 pengumuman dari API.'
                  : 'Belum ada data dimuat (#statusApiPublik).'}
              </span>
            </div>

            {apiLoaded && (
              <ul className="mt-4 bg-white border border-slate-300 rounded-md divide-y divide-slate-200">
                {API_PUBLIK_ITEMS.map((item) => (
                  <li key={item.id} className="px-4 py-3 flex items-start gap-3">
                    <span className="font-mono text-xs text-slate-400 tabular-nums pt-0.5 shrink-0">
                      0{item.id}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-900">{item.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{item.excerpt}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* 05. Section Form Kontak Bervalidasi + Info Panitia */}
        <section id="sec-kontak" className="scroll-mt-20 border-b border-slate-300">
          <SectionTag
            number="05"
            title="Form Kontak Bervalidasi & Info Panitia"
            htmlRef="#kontak · col-lg-7 + col-lg-5"
            visible={showAnnotations}
          />
          <div className={isMobile ? 'p-5' : 'p-8 md:p-10'}>
            <h2 className="text-xl font-bold text-slate-900 mb-5">Hubungi Kami</h2>

            <div
              className={`grid gap-6 items-stretch ${
                isMobile ? 'grid-cols-1' : 'grid-cols-12'
              }`}
            >
              {/* Left Col: Form Kontak (7 cols) */}
              <div className={isMobile ? '' : 'col-span-7'}>
                {contactState === 'success' && (
                  <div
                    role="alert"
                    className="mb-4 p-3.5 bg-emerald-50 border border-emerald-300 rounded text-xs text-emerald-900 flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                    <span>Terima kasih! Pertanyaan Anda sudah terkirim ke panitia.</span>
                  </div>
                )}

                <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
                  <div>
                    <label htmlFor="wfKontakNama" className="block text-xs font-medium text-slate-700 mb-1">
                      Nama
                    </label>
                    <input
                      id="wfKontakNama"
                      type="text"
                      value={kontakNama}
                      onChange={(e) => setKontakNama(e.target.value)}
                      placeholder="Masukkan nama lengkap"
                      className={`w-full px-3 py-2 text-xs bg-white border rounded focus:outline-none ${
                        contactState === 'invalid' && !kontakNama.trim()
                          ? 'border-red-500'
                          : 'border-slate-300 focus:border-blue-600'
                      }`}
                    />
                    {contactState === 'invalid' && !kontakNama.trim() && (
                      <p className="mt-1 text-[11px] text-red-600">Nama wajib diisi.</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="wfKontakEmail" className="block text-xs font-medium text-slate-700 mb-1">
                      Email
                    </label>
                    <input
                      id="wfKontakEmail"
                      type="email"
                      value={kontakEmail}
                      onChange={(e) => setKontakEmail(e.target.value)}
                      placeholder="nama@kampus.ac.id"
                      className={`w-full px-3 py-2 text-xs bg-white border rounded focus:outline-none ${
                        contactState === 'invalid' &&
                        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kontakEmail)
                          ? 'border-red-500'
                          : 'border-slate-300 focus:border-blue-600'
                      }`}
                    />
                    {contactState === 'invalid' &&
                      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(kontakEmail) && (
                        <p className="mt-1 text-[11px] text-red-600">
                          Masukkan alamat email yang benar.
                        </p>
                      )}
                  </div>

                  <div>
                    <label htmlFor="wfKontakPesan" className="block text-xs font-medium text-slate-700 mb-1">
                      Pesan / Pertanyaan
                    </label>
                    <textarea
                      id="wfKontakPesan"
                      rows={4}
                      value={kontakPesan}
                      onChange={(e) => setKontakPesan(e.target.value)}
                      placeholder="Minimal 10 karakter..."
                      className={`w-full px-3 py-2 text-xs bg-white border rounded focus:outline-none resize-none ${
                        contactState === 'invalid' && kontakPesan.trim().length < 10
                          ? 'border-red-500'
                          : 'border-slate-300 focus:border-blue-600'
                      }`}
                    />
                    {contactState === 'invalid' && kontakPesan.trim().length < 10 && (
                      <p className="mt-1 text-[11px] text-red-600">
                        Pesan wajib diisi, minimal 10 karakter.
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={kontakSetuju}
                        onChange={(e) => setKontakSetuju(e.target.checked)}
                        className="mt-0.5 rounded border-slate-300"
                      />
                      <span className="text-xs text-slate-700">
                        Saya setuju dihubungi kembali oleh Panitia CampusFest.
                      </span>
                    </label>
                    {contactState === 'invalid' && !kontakSetuju && (
                      <p className="mt-1 text-[11px] text-red-600">
                        Centang persetujuan untuk melanjutkan.
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white rounded hover:bg-slate-800 transition-colors"
                  >
                    Kirim Pesan
                  </button>
                </form>
              </div>

              {/* Right Col: Info Panitia Card (5 cols) */}
              <div className={isMobile ? '' : 'col-span-5'}>
                <div className="h-full border border-slate-300 rounded-md p-5 bg-slate-50 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-slate-900 pb-2.5 border-b border-slate-200">
                      Info Panitia
                    </h3>

                    <div className="flex items-start gap-2.5 text-xs text-slate-700">
                      <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <span className="font-semibold text-slate-900">Sekretariat: </span>
                        Gedung Student Center Lt. 1, Universitas Bhamada Slawi
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 text-xs text-slate-700">
                      <Clock className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <span className="font-semibold text-slate-900">Jam Layanan: </span>
                        Senin–Sabtu 08.00–16.00 WIB
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 text-xs text-slate-700">
                      <Phone className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <span className="font-semibold text-slate-900">WhatsApp Helpdesk: </span>
                        <span className="tabular-nums">0812-3456-7890</span>
                      </div>
                    </div>
                  </div>

                  {showAnnotations && (
                    <p className="mt-6 pt-3 border-t border-slate-200 font-mono text-[11px] text-slate-400">
                      .card.h-100.shadow-sm
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06. Footer */}
        <footer id="sec-footer" className="scroll-mt-20">
          <SectionTag
            number="06"
            title="Footer"
            htmlRef="footer.bg-dark.text-white"
            visible={showAnnotations}
          />
          <div className="bg-slate-800 text-slate-200 px-6 py-5 text-center text-xs">
            &copy; 2026 CampusFest Kampus. Semua hak dilindungi.
          </div>
        </footer>
      </div>

      {/* Sheet 2: Overlay & Dialog Components (#modalDaftar & #toastPendaftaran) */}
      <div
        className={`mx-auto transition-all duration-200 bg-white border border-slate-300 shadow-sm rounded-lg overflow-hidden print-full ${
          isMobile ? 'max-w-[390px]' : 'max-w-[1040px]'
        }`}
      >
        <div className="px-5 py-3.5 bg-slate-100 border-b border-slate-300 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Komponen Overlay &amp; Notifikasi (Modal &amp; Toast)
            </h2>
            <p className="text-xs text-slate-500">
              Muncul saat tombol &ldquo;Daftar Sekarang&rdquo; ditekan; blok tim otomatis tampil jika kuota peserta &gt; 1 orang.
            </p>
          </div>
          <div className="flex items-center gap-1.5 bg-white p-1 rounded border border-slate-200">
            <button
              type="button"
              onClick={() => {
                onSelectLombaId('LMB-01');
                onChangeModalMode('individu');
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
                modalMode === 'individu'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Mode Individu
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectLombaId('LMB-02');
                onChangeModalMode('tim');
              }}
              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors ${
                modalMode === 'tim'
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Mode Tim
            </button>
          </div>
        </div>

        <div
          className={`grid gap-8 items-start ${
            isMobile ? 'grid-cols-1 p-5' : 'grid-cols-12 p-8'
          }`}
        >
          {/* 07. Modal Pendaftaran */}
          <div id="sec-modal" className={`scroll-mt-20 ${isMobile ? '' : 'col-span-7'}`}>
            {showAnnotations && (
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  <span className="font-mono text-blue-700 mr-1.5">07.</span>
                  Modal Pendaftaran Lomba
                </span>
                <span className="font-mono text-[11px] text-slate-400">#modalDaftar</span>
              </div>
            )}
            <ModalWireframeCard
              selectedLombaId={selectedLombaId}
              onSelectLomba={onSelectLombaId}
              modalMode={modalMode}
              onChangeModalMode={onChangeModalMode}
              showAnnotations={showAnnotations}
              onSubmitDemo={onShowToast}
              onClose={() => onJumpToSection('sec-navbar')}
            />
          </div>

          {/* 08. Toast Ringkasan Pendaftaran */}
          <div id="sec-toast" className={`scroll-mt-20 space-y-4 ${isMobile ? '' : 'col-span-5'}`}>
            {showAnnotations && (
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">
                  <span className="font-mono text-blue-700 mr-1.5">08.</span>
                  Toast Ringkasan Pendaftaran
                </span>
                <span className="font-mono text-[11px] text-slate-400">#toastPendaftaran</span>
              </div>
            )}

            <ToastWireframeCard
              message={toastSummary}
              showAnnotations={showAnnotations}
            />

            <div className="p-4 border border-dashed border-slate-300 rounded-md bg-slate-50 space-y-2 text-xs text-slate-600">
              <p className="font-semibold text-slate-800">Catatan Alur Interaksi</p>
              <ul className="space-y-1.5 list-disc pl-4">
                <li>
                  Posisi tetap di pojok kanan bawah (<span className="font-mono text-[11px]">bottom-0 end-0</span>).
                </li>
                <li>
                  Otomatis terpicu setelah formulir <span className="font-mono text-[11px]">#formDaftar</span> valid dan dikirim.
                </li>
                <li>
                  Menampilkan ringkasan nama peserta/tim dan cabang lomba terpilih.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
