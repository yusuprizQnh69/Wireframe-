import React from 'react';
import { X, CheckCircle2, Users, User } from 'lucide-react';
import { WIREFRAME_LOMBA_DATA } from '../data/wireframeData';
import type { ModalMode } from './InspectorSidebar';

interface ModalWireframeCardProps {
  selectedLombaId: string;
  onSelectLomba: (id: string) => void;
  modalMode: ModalMode;
  onChangeModalMode: (m: ModalMode) => void;
  showAnnotations: boolean;
  onSubmitDemo: (summary: string) => void;
  onClose?: () => void;
  isPopup?: boolean;
}

export const ModalWireframeCard: React.FC<ModalWireframeCardProps> = ({
  selectedLombaId,
  onSelectLomba,
  modalMode,
  onChangeModalMode,
  showAnnotations,
  onSubmitDemo,
  onClose,
  isPopup = false,
}) => {
  const [nama, setNama] = React.useState('Rizky Pratama');
  const [nim, setNim] = React.useState('24010012 - S1 Informatika');
  const [wa, setWa] = React.useState('081234567890');
  const [namaTim, setNamaTim] = React.useState('Informatika FC');
  const [jumlahAnggota, setJumlahAnggota] = React.useState('5');

  const selectedLomba =
    WIREFRAME_LOMBA_DATA.find((l) => l.id === selectedLombaId) ??
    WIREFRAME_LOMBA_DATA[0];

  const isTeam = modalMode === 'tim';

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newId = e.target.value;
    onSelectLomba(newId);
    const found = WIREFRAME_LOMBA_DATA.find((item) => item.id === newId);
    if (found) {
      onChangeModalMode(found.tipe);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pesertaInfo = isTeam
      ? `Tim ${namaTim || 'Informatika FC'} (${jumlahAnggota} orang)`
      : nama || 'Peserta';
    onSubmitDemo(
      `${pesertaInfo} berhasil didaftarkan pada cabang ${selectedLomba.nama} (${selectedLomba.id}).`
    );
  };

  return (
    <div
      className={`bg-white border border-slate-400 rounded-md overflow-hidden ${
        isPopup ? 'shadow-xl w-full max-w-lg mx-auto' : 'w-full'
      }`}
    >
      {/* Modal Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-300 bg-slate-50">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            Form Pendaftaran Lomba
          </h4>
          {showAnnotations && (
            <span className="text-[11px] font-mono text-slate-500">
              #modalDaftarLabel · .modal-header
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup modal"
          className="w-7 h-7 flex items-center justify-center rounded border border-slate-300 text-slate-500 hover:text-slate-900 hover:bg-white transition-colors"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Modal Body */}
      <form onSubmit={handleSubmit} className="p-5 space-y-4">
        {/* Cabang Lomba Select */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label
              htmlFor={isPopup ? 'popupSelectLomba' : 'sheetSelectLomba'}
              className="text-xs font-medium text-slate-700"
            >
              Cabang Lomba
            </label>
            {showAnnotations && (
              <span className="text-[10px] font-mono text-slate-400">
                #daftarLombaSelect
              </span>
            )}
          </div>
          <select
            id={isPopup ? 'popupSelectLomba' : 'sheetSelectLomba'}
            value={selectedLomba.id}
            onChange={handleSelectChange}
            className="w-full px-3 py-2 text-xs text-slate-800 bg-white border border-slate-300 rounded focus:outline-none focus:border-blue-600"
          >
            {WIREFRAME_LOMBA_DATA.filter((item) => item.status === 'buka').map(
              (item) => (
                <option key={item.id} value={item.id}>
                  {item.id} — {item.nama} ({item.tipe === 'tim' ? 'Tim' : 'Individu'})
                </option>
              )
            )}
          </select>
        </div>

        {/* Biaya & Kategori Peserta */}
        <div className="flex items-center justify-between gap-4 py-2.5 px-3 bg-slate-50 border border-slate-200 rounded">
          <div>
            <span className="block text-[11px] text-slate-500">
              Biaya Pendaftaran:
            </span>
            <span className="text-xs font-semibold text-slate-900">
              {selectedLomba.biaya}
            </span>
          </div>
          <div className="text-right">
            <span className="block text-[11px] text-slate-500">
              Kategori Peserta:
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
              {isTeam ? (
                <Users className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <User className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{isTeam ? 'Tim (> 1 Orang)' : 'Individu (1 Orang)'}</span>
            </span>
          </div>
        </div>

        {/* Nama Peserta / Ketua */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-medium text-slate-700">
              {isTeam ? 'Nama Lengkap Ketua Tim' : 'Nama Lengkap Peserta'}
            </label>
            {showAnnotations && (
              <span className="text-[10px] font-mono text-slate-400">
                #daftarNama
              </span>
            )}
          </div>
          <input
            type="text"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="w-full px-3 py-2 text-xs text-slate-800 bg-white border border-slate-300 rounded focus:outline-none focus:border-blue-600"
          />
        </div>

        {/* NIM & Prodi */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-medium text-slate-700">
              NIM &amp; Program Studi
            </label>
            {showAnnotations && (
              <span className="text-[10px] font-mono text-slate-400">
                #daftarNim
              </span>
            )}
          </div>
          <input
            type="text"
            value={nim}
            onChange={(e) => setNim(e.target.value)}
            placeholder="Contoh: 24010012 - S1 Informatika"
            className="w-full px-3 py-2 text-xs text-slate-800 bg-white border border-slate-300 rounded focus:outline-none focus:border-blue-600"
          />
        </div>

        {/* Nomor WhatsApp */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-medium text-slate-700">
              Nomor WhatsApp Aktif
            </label>
            {showAnnotations && (
              <span className="text-[10px] font-mono text-slate-400">
                #daftarWa
              </span>
            )}
          </div>
          <input
            type="tel"
            value={wa}
            onChange={(e) => setWa(e.target.value)}
            placeholder="Contoh: 081234567890"
            className="w-full px-3 py-2 text-xs text-slate-800 bg-white border border-slate-300 rounded focus:outline-none focus:border-blue-600 tabular-nums"
          />
        </div>

        {/* Conditional Team Fields (#opsiTambahanTim) */}
        {isTeam ? (
          <div className="p-3.5 bg-slate-50 border border-dashed border-blue-500 rounded space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h5 className="text-xs font-semibold text-blue-700">
                  Opsi Tambahan Pendaftaran Tim
                </h5>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Lomba ini bersifat beregu/tim. Lengkapi data tim di bawah ini:
                </p>
              </div>
              {showAnnotations && (
                <span className="text-[10px] font-mono text-blue-600 shrink-0">
                  #opsiTambahanTim
                </span>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Nama Tim / Kontingen
              </label>
              <input
                type="text"
                value={namaTim}
                onChange={(e) => setNamaTim(e.target.value)}
                placeholder="Contoh: Informatika FC / Garuda Voli"
                className="w-full px-3 py-1.5 text-xs text-slate-800 bg-white border border-slate-300 rounded focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Jumlah Pemain / Anggota Tim
              </label>
              <input
                type="number"
                min={2}
                max={15}
                value={jumlahAnggota}
                onChange={(e) => setJumlahAnggota(e.target.value)}
                className="w-full px-3 py-1.5 text-xs text-slate-800 bg-white border border-slate-300 rounded tabular-nums focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Daftar Nama &amp; NIM Anggota Tim
              </label>
              <textarea
                rows={2}
                readOnly
                value="1. Rizky Pratama (24010012)&#10;2. Dimas Saputra (24010018)"
                className="w-full px-3 py-1.5 text-xs text-slate-600 bg-white border border-slate-300 rounded resize-none"
              />
            </div>
          </div>
        ) : (
          <div className="px-3 py-2.5 bg-slate-50 border border-dashed border-slate-300 rounded flex items-center justify-between gap-3">
            <span className="text-[11px] text-slate-500">
              Blok <span className="font-mono">#opsiTambahanTim</span> tersembunyi pada mode Individu.
            </span>
            <button
              type="button"
              onClick={() => {
                onSelectLomba('LMB-02');
                onChangeModalMode('tim');
              }}
              className="text-[11px] font-medium text-blue-600 hover:underline whitespace-nowrap shrink-0"
            >
              Lihat Mode Tim
            </button>
          </div>
        )}

        <button
          type="submit"
          className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded transition-colors"
        >
          Kirim Pendaftaran
        </button>
      </form>
    </div>
  );
};

interface ToastWireframeCardProps {
  message: string;
  showAnnotations: boolean;
  onDismiss?: () => void;
}

export const ToastWireframeCard: React.FC<ToastWireframeCardProps> = ({
  message,
  showAnnotations,
  onDismiss,
}) => {
  return (
    <div className="bg-white border border-slate-400 rounded-md shadow-sm overflow-hidden max-w-sm w-full">
      <div className="flex items-center justify-between px-3.5 py-2.5 bg-slate-50 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
          <strong className="text-xs font-semibold text-slate-900">
            Pendaftaran Terkirim
          </strong>
        </div>
        <div className="flex items-center gap-2">
          {showAnnotations && (
            <span className="text-[10px] font-mono text-slate-400">
              #toastPendaftaran
            </span>
          )}
          {onDismiss && (
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Tutup toast"
              className="text-slate-400 hover:text-slate-700"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
      <div className="px-3.5 py-3 text-xs text-slate-600 leading-relaxed">
        {message}
      </div>
    </div>
  );
};
