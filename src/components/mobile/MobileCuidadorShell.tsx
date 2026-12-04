import React from 'react';
import { useCuidaBem } from '../../context/CuidaBemContext';
import type { MobileScreen } from '../../types/cuidabem';
import { MaterialIcon } from '../shared/MaterialIcon';

interface MobileCuidadorShellProps {
  activeTab: 'mobile-cuidador-prontuario' | 'mobile-cuidador-doses' | 'mobile-cuidador-sinais';
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const CUIDADOR_TABS: {
  id: 'mobile-cuidador-prontuario' | 'mobile-cuidador-doses' | 'mobile-cuidador-sinais';
  label: string;
  icon: string;
}[] = [
  { id: 'mobile-cuidador-prontuario', label: 'Plantão', icon: 'assignment_turned_in' },
  { id: 'mobile-cuidador-doses', label: 'Doses', icon: 'medication' },
  { id: 'mobile-cuidador-sinais', label: 'Sinais', icon: 'monitoring' },
];

export function MobileCuidadorShell({
  activeTab,
  title,
  subtitle,
  children,
}: MobileCuidadorShellProps) {
  const { setScreen } = useCuidaBem();

  return (
    <div className="flex-1 w-full px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
      {/* Header do Cuidador + Indicador Offline-First */}
      <header className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => setScreen('mobile-menu')}
            className="min-h-[44px] px-gutter-sm rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-primary dark:text-dark-primary inline-flex items-center gap-gutter-xs cursor-pointer"
          >
            <MaterialIcon name="menu" className="text-[18px]" />
            <span>CuidaBem · Cuidador</span>
          </button>

          <span
            role="status"
            className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
          >
            <MaterialIcon name="cloud_done" className="text-[16px]" filled />
            <span className="font-label text-label-sm">Salvo offline</span>
          </span>
        </div>

        {/* Abas exclusivas do Cuidador */}
        <nav
          aria-label="Abas do cuidador"
          className="grid grid-cols-3 gap-1 p-1 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border-2 border-light-outline-variant dark:border-dark-outline-variant"
        >
          {CUIDADOR_TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setScreen(tab.id as MobileScreen)}
                className={`min-h-[48px] px-1 rounded-sm font-label text-[13px] leading-tight flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
                  isActive
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container'
                }`}
              >
                <MaterialIcon name={tab.icon} className="text-[18px]" filled={isActive} />
                <span className="whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-display text-display-lg-mobile text-light-on-surface dark:text-dark-on-surface text-balance">
            {title}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {subtitle}
          </p>
        </div>
      </header>

      <main className="flex-1 flex flex-col gap-gutter-lg pb-gutter-lg">{children}</main>
    </div>
  );
}
