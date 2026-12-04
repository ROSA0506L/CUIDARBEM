import React, { useState } from 'react';
import { useCuidaBem } from '../../context/CuidaBemContext';
import type { MobileScreen } from '../../types/cuidabem';
import { MaterialIcon } from '../shared/MaterialIcon';
import { MobileNewMedicationModal } from './MobileNewMedicationModal';

interface MobileSubpageShellProps {
  activeTab:
    | 'mobile-gestor-painel'
    | 'mobile-cadastro-idoso'
    | 'mobile-receitas'
    | 'mobile-sinais'
    | 'mobile-relatorio';
  title: string;
  subtitle: string;
  triggerPrintOnExport?: boolean;
  children: React.ReactNode;
}

const MOBILE_SECTIONS: {
  id:
    | 'mobile-gestor-painel'
    | 'mobile-cadastro-idoso'
    | 'mobile-receitas'
    | 'mobile-sinais'
    | 'mobile-relatorio';
  label: string;
  icon: string;
}[] = [
  { id: 'mobile-gestor-painel', label: 'Painel', icon: 'dashboard' },
  { id: 'mobile-cadastro-idoso', label: 'Cadastro', icon: 'person_add' },
  { id: 'mobile-receitas', label: 'Receitas', icon: 'medication' },
  { id: 'mobile-sinais', label: 'Sinais', icon: 'monitoring' },
  { id: 'mobile-relatorio', label: 'Relatório', icon: 'description' },
];

export function MobileSubpageShell({
  activeTab,
  title,
  subtitle,
  triggerPrintOnExport = false,
  children,
}: MobileSubpageShellProps) {
  const { setScreen, lastSyncTime } = useCuidaBem();
  const [modalOpen, setModalOpen] = useState(false);
  const [pdfReady, setPdfReady] = useState(false);

  const handleExportPdf = () => {
    setPdfReady(true);
    setTimeout(() => setPdfReady(false), 2500);
    if (triggerPrintOnExport) {
      try {
        window.print();
      } catch {
        // ignore print errors
      }
    }
  };

  return (
    <div className="flex-1 w-full px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
      {/* Top Bar Contextual: Menu Inicial + Ações rápidas */}
      <header className="flex flex-col gap-gutter-md no-print">
        <div className="flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => setScreen('mobile-menu')}
            className="min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low inline-flex items-center gap-gutter-xs font-label text-label-sm cursor-pointer"
          >
            <MaterialIcon name="menu" className="text-[20px]" />
            <span>Menu</span>
          </button>

          <button
            type="button"
            onClick={() => setScreen('mobile-vincular-idoso')}
            className="min-h-[48px] px-gutter-sm rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-on-surface dark:text-dark-on-surface cursor-pointer"
          >
            <MaterialIcon
              name="qr_code_2"
              className="text-[18px] text-light-primary dark:text-dark-primary"
              filled
            />
            <span className="tabular-nums">Vincular · {lastSyncTime}</span>
          </button>
        </div>

        {/* Navegação entre as 5 áreas do Gestor */}
        <nav
          aria-label="Seções do aplicativo"
          className="grid grid-cols-5 gap-1 p-1 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border-2 border-light-outline-variant dark:border-dark-outline-variant"
        >
          {MOBILE_SECTIONS.map((sec) => {
            const isActive = sec.id === activeTab;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setScreen(sec.id as MobileScreen)}
                className={`min-h-[48px] px-0.5 rounded-sm font-label text-[11px] leading-tight flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
                }`}
              >
                <MaterialIcon name={sec.icon} className="text-[18px]" filled={isActive} />
                <span className="whitespace-nowrap truncate max-w-full">{sec.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Título da Página */}
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-display text-display-lg-mobile text-light-on-surface dark:text-dark-on-surface text-balance">
            {title}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {subtitle}
          </p>
        </div>

        {/* Botões de Ação (iguais ao cabeçalho do Sistema Web) */}
        <div className="grid grid-cols-2 gap-gutter-sm">
          <button
            type="button"
            onClick={handleExportPdf}
            className="min-h-[52px] px-gutter-sm rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low inline-flex items-center justify-center gap-gutter-xs font-label text-label-sm cursor-pointer whitespace-nowrap"
          >
            <MaterialIcon
              name={pdfReady ? 'check_circle' : 'picture_as_pdf'}
              className="text-[20px] text-light-primary dark:text-dark-primary"
              filled={pdfReady}
            />
            <span>{pdfReady ? 'PDF pronto!' : 'Exportar PDF'}</span>
          </button>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="min-h-[52px] px-gutter-sm rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container inline-flex items-center justify-center gap-gutter-xs font-label text-label-sm cursor-pointer whitespace-nowrap"
          >
            <MaterialIcon name="add_circle" className="text-[20px]" />
            <span>Novo Remédio</span>
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col gap-gutter-lg pb-gutter-lg">{children}</main>

      <MobileNewMedicationModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
