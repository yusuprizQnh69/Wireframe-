/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Printer } from 'lucide-react';
import {
  InspectorSidebar,
  type ViewportMode,
  type LombaStateMode,
  type ModalMode,
  type ContactStateMode,
} from './components/InspectorSidebar';
import { WireframeArtboard } from './components/WireframeArtboard';
import { ModalWireframeCard, ToastWireframeCard } from './components/ModalToastWireframe';
import { WIREFRAME_LOMBA_DATA } from './data/wireframeData';

export default function App() {
  const [viewport, setViewport] = React.useState<ViewportMode>('desktop');
  const [showAnnotations, setShowAnnotations] = React.useState<boolean>(true);
  const [lombaState, setLombaState] = React.useState<LombaStateMode>('normal');
  const [modalMode, setModalMode] = React.useState<ModalMode>('individu');
  const [contactState, setContactState] = React.useState<ContactStateMode>('idle');
  const [selectedLombaId, setSelectedLombaId] = React.useState<string>('LMB-01');
  const [activeSectionId, setActiveSectionId] = React.useState<string>('sec-navbar');

  const [isPopupModalOpen, setIsPopupModalOpen] = React.useState<boolean>(false);
  const [toastSummary, setToastSummary] = React.useState<string>(
    'Rizky Pratama berhasil didaftarkan pada cabang Web Design & UI/UX Challenge (LMB-01).'
  );
  const [floatingToastVisible, setFloatingToastVisible] = React.useState<boolean>(false);

  const handleJumpToSection = React.useCallback((id: string) => {
    setActiveSectionId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleOpenPopupModal = React.useCallback((lombaId?: string) => {
    if (lombaId) {
      setSelectedLombaId(lombaId);
      const found = WIREFRAME_LOMBA_DATA.find((item) => item.id === lombaId);
      if (found) {
        setModalMode(found.tipe);
      }
    }
    setIsPopupModalOpen(true);
  }, []);

  const handleShowToast = React.useCallback((summary: string) => {
    setToastSummary(summary);
    setIsPopupModalOpen(false);
    setFloatingToastVisible(true);
  }, []);

  React.useEffect(() => {
    if (!floatingToastVisible) return;
    const timer = window.setTimeout(() => setFloatingToastVisible(false), 5000);
    return () => window.clearTimeout(timer);
  }, [floatingToastVisible]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F5F7] text-[#0F172A]">
      {/* Top Bar (Strict 3-Zone Contract) */}
      <header className="no-print sticky top-0 z-30 h-[57px] bg-white border-b border-slate-200 px-5 flex items-center justify-between gap-8">
        <a
          href="#sec-navbar"
          onClick={(e) => {
            e.preventDefault();
            handleJumpToSection('sec-navbar');
          }}
          className="text-sm font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
        >
          CampusFest Wireframe
        </a>

        <nav
          aria-label="Navigasi cepat bagian"
          className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => handleJumpToSection('sec-hero')}
            className="hover:text-slate-900 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Navbar &amp; Hero
          </button>
          <button
            type="button"
            onClick={() => handleJumpToSection('sec-lomba')}
            className="hover:text-slate-900 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Daftar Lomba
          </button>
          <button
            type="button"
            onClick={() => handleJumpToSection('sec-api')}
            className="hover:text-slate-900 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            API Publik
          </button>
          <button
            type="button"
            onClick={() => handleJumpToSection('sec-kontak')}
            className="hover:text-slate-900 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Kontak &amp; Footer
          </button>
          <button
            type="button"
            onClick={() => handleJumpToSection('sec-modal')}
            className="hover:text-slate-900 hover:underline transition-colors whitespace-nowrap shrink-0"
          >
            Modal &amp; Toast
          </button>
        </nav>

        <div className="shrink-0">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Cetak / PDF</span>
          </button>
        </div>
      </header>

      {/* Workspace Body: Sidebar + Artboard Canvas */}
      <div className="flex-1 flex flex-col lg:flex-row">
        <InspectorSidebar
          activeSectionId={activeSectionId}
          onJumpToSection={handleJumpToSection}
          viewport={viewport}
          onChangeViewport={setViewport}
          showAnnotations={showAnnotations}
          onToggleAnnotations={() => setShowAnnotations((prev) => !prev)}
          lombaState={lombaState}
          onChangeLombaState={setLombaState}
          modalMode={modalMode}
          onChangeModalMode={setModalMode}
          contactState={contactState}
          onChangeContactState={setContactState}
          onOpenPopupModal={() => handleOpenPopupModal(selectedLombaId)}
        />

        <main className="flex-1 wireframe-canvas-bg p-4 sm:p-8 overflow-x-auto print-full">
          <WireframeArtboard
            viewport={viewport}
            showAnnotations={showAnnotations}
            lombaState={lombaState}
            onChangeLombaState={setLombaState}
            modalMode={modalMode}
            onChangeModalMode={setModalMode}
            contactState={contactState}
            onChangeContactState={setContactState}
            selectedLombaId={selectedLombaId}
            onSelectLombaId={setSelectedLombaId}
            onOpenPopupModal={handleOpenPopupModal}
            onJumpToSection={handleJumpToSection}
            toastSummary={toastSummary}
            onShowToast={handleShowToast}
          />
        </main>
      </div>

      {/* Interactive Popup Modal Preview */}
      {isPopupModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau Modal Pendaftaran Lomba"
          className="no-print fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[1px] flex items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsPopupModalOpen(false);
          }}
        >
          <ModalWireframeCard
            isPopup
            selectedLombaId={selectedLombaId}
            onSelectLomba={setSelectedLombaId}
            modalMode={modalMode}
            onChangeModalMode={setModalMode}
            showAnnotations={showAnnotations}
            onSubmitDemo={handleShowToast}
            onClose={() => setIsPopupModalOpen(false)}
          />
        </div>
      )}

      {/* Interactive Floating Toast Preview */}
      {floatingToastVisible && (
        <div className="no-print fixed bottom-5 right-5 z-50">
          <ToastWireframeCard
            message={toastSummary}
            showAnnotations={showAnnotations}
            onDismiss={() => setFloatingToastVisible(false)}
          />
        </div>
      )}
    </div>
  );
}
