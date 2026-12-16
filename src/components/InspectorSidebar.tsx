import React from 'react';
import { Monitor, Smartphone, Eye, EyeOff, Layers } from 'lucide-react';
import { WIREFRAME_SECTIONS } from '../data/wireframeData';

export type ViewportMode = 'desktop' | 'mobile';
export type LombaStateMode = 'normal' | 'loading' | 'error' | 'empty';
export type ModalMode = 'individu' | 'tim';
export type ContactStateMode = 'idle' | 'invalid' | 'success';

interface InspectorSidebarProps {
  activeSectionId: string;
  onJumpToSection: (id: string) => void;
  viewport: ViewportMode;
  onChangeViewport: (v: ViewportMode) => void;
  showAnnotations: boolean;
  onToggleAnnotations: () => void;
  lombaState: LombaStateMode;
  onChangeLombaState: (s: LombaStateMode) => void;
  modalMode: ModalMode;
  onChangeModalMode: (m: ModalMode) => void;
  contactState: ContactStateMode;
  onChangeContactState: (c: ContactStateMode) => void;
  onOpenPopupModal: () => void;
}

export const InspectorSidebar: React.FC<InspectorSidebarProps> = ({
  activeSectionId,
  onJumpToSection,
  viewport,
  onChangeViewport,
  showAnnotations,
  onToggleAnnotations,
  lombaState,
  onChangeLombaState,
  modalMode,
  onChangeModalMode,
  contactState,
  onChangeContactState,
  onOpenPopupModal,
}) => {
  return (
    <aside
      aria-label="Kontrol dan Struktur Wireframe"
      className="no-print w-full lg:w-72 shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 lg:h-[calc(100vh-57px)] lg:sticky lg:top-[57px] overflow-y-auto"
    >
      <div className="p-5 space-y-6">
        {/* Viewport & Anotasi */}
        <section aria-labelledby="heading-tampilan">
          <h2 id="heading-tampilan" className="text-xs font-semibold text-slate-900 mb-3">
            Tampilan Kanvas
          </h2>
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-md border border-slate-200">
            <button
              type="button"
              onClick={() => onChangeViewport('desktop')}
              className={`flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                viewport === 'desktop'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Desktop</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewport('mobile')}
              className={`flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                viewport === 'mobile'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Mobile</span>
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleAnnotations}
            className="mt-2.5 w-full flex items-center justify-between px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors"
          >
            <span className="flex items-center gap-2">
              {showAnnotations ? (
                <Eye className="w-3.5 h-3.5 text-blue-600" aria-hidden="true" />
              ) : (
                <EyeOff className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              )}
              <span>Label Struktur HTML</span>
            </span>
            <span className="font-mono text-[11px] text-slate-500">
              {showAnnotations ? 'Aktif' : 'Nonaktif'}
            </span>
          </button>
        </section>

        <hr className="border-slate-200" />

        {/* Simulasi State Komponen */}
        <section aria-labelledby="heading-state" className="space-y-4">
          <h2 id="heading-state" className="text-xs font-semibold text-slate-900">
            Simulasi State Dinamis
          </h2>

          {/* State Daftar Lomba */}
          <div>
            <p className="text-[11px] font-medium text-slate-500 mb-1.5">
              Daftar Lomba (#daftarLomba)
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: 'normal', label: 'Normal' },
                  { id: 'loading', label: 'Loading' },
                  { id: 'error', label: 'Error' },
                  { id: 'empty', label: 'Kosong' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeLombaState(item.id)}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded border transition-colors text-left ${
                    lombaState === item.id
                      ? 'bg-blue-50 border-blue-600 text-blue-700'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mode Modal Pendaftaran */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[11px] font-medium text-slate-500">
                Modal Daftar (#modalDaftar)
              </p>
              <button
                type="button"
                onClick={onOpenPopupModal}
                className="text-[11px] font-medium text-blue-600 hover:underline whitespace-nowrap"
              >
                Buka Popup
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => onChangeModalMode('individu')}
                className={`px-2.5 py-1.5 text-xs font-medium rounded border transition-colors text-left ${
                  modalMode === 'individu'
                    ? 'bg-blue-50 border-blue-600 text-blue-700'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                Individu (1 Org)
              </button>
              <button
                type="button"
                onClick={() => onChangeModalMode('tim')}
                className={`px-2.5 py-1.5 text-xs font-medium rounded border transition-colors text-left ${
                  modalMode === 'tim'
                    ? 'bg-blue-50 border-blue-600 text-blue-700'
                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                Tim (&gt; 1 Org)
              </button>
            </div>
          </div>

          {/* State Form Kontak */}
          <div>
            <p className="text-[11px] font-medium text-slate-500 mb-1.5">
              Validasi Kontak (#formKontak)
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'idle', label: 'Awal' },
                  { id: 'invalid', label: 'Error' },
                  { id: 'success', label: 'Terkirim' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onChangeContactState(item.id)}
                  className={`px-2 py-1.5 text-xs font-medium rounded border transition-colors text-center ${
                    contactState === item.id
                      ? 'bg-blue-50 border-blue-600 text-blue-700'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <hr className="border-slate-200" />

        {/* Outline Struktur Halaman */}
        <nav aria-labelledby="heading-outline">
          <div className="flex items-center gap-1.5 mb-2.5">
            <Layers className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
            <h2 id="heading-outline" className="text-xs font-semibold text-slate-900">
              Peta Bagian HTML (8 Bagian)
            </h2>
          </div>
          <ol className="space-y-1">
            {WIREFRAME_SECTIONS.map((sec) => {
              const isActive = activeSectionId === sec.id;
              return (
                <li key={sec.id}>
                  <button
                    type="button"
                    onClick={() => onJumpToSection(sec.id)}
                    className={`w-full text-left px-2.5 py-2 rounded-md transition-colors flex items-start gap-2.5 ${
                      isActive
                        ? 'bg-slate-100 text-slate-900'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span className="font-mono text-[11px] text-blue-700 tabular-nums pt-0.5 shrink-0">
                      {sec.number}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-medium leading-snug">
                        {sec.title}
                      </span>
                      <span className="block text-[11px] text-slate-400 font-mono truncate">
                        {sec.htmlRef}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
    </aside>
  );
};
