import React from 'react';
import { useCuidaBem } from '../../context/CuidaBemContext';
import { MaterialIcon } from '../shared/MaterialIcon';
import { MobileCuidadorShell } from './MobileCuidadorShell';
import { MobileViewportFrame } from './MobileViewportFrame';

export function MobileCuidadorSinaisScreen() {
  const { vitals, setScreen } = useCuidaBem();

  const latestPressure = vitals.find((v) => v.indicator === 'Pressão Arterial');
  const latestGlucose = vitals.find((v) => v.indicator === 'Glicemia Capilar');

  return (
    <MobileViewportFrame>
      <MobileCuidadorShell
        activeTab="mobile-cuidador-sinais"
        title="Sinais Vitais"
        subtitle="Paciente: Dona Helena · Turno: Sônia (07h–19h)"
      >
        {/* Resumo Atual */}
        <section className="grid grid-cols-1 gap-gutter-md">
          <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex items-center justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Pressão Arterial
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                mmHg · {latestPressure?.dateTimeLabel ?? 'Hoje · 08h15'}
              </span>
            </div>
            <span className="font-mono text-headline-lg tabular-nums text-light-primary dark:text-dark-primary">
              {latestPressure?.numericValue ?? '120/80'}
            </span>
          </article>

          <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex items-center justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Glicemia Capilar
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                Em jejum · {latestGlucose?.dateTimeLabel ?? 'Hoje · 07h40'}
              </span>
            </div>
            <span className="font-mono text-headline-lg tabular-nums text-light-primary dark:text-dark-primary">
              {latestGlucose?.measurement ?? '96 mg/dL'}
            </span>
          </article>
        </section>

        <button
          type="button"
          onClick={() => setScreen('mobile-cuidador-prontuario')}
          className="w-full min-h-[56px] px-gutter-lg rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md inline-flex items-center justify-center gap-gutter-sm cursor-pointer"
        >
          <MaterialIcon name="edit_note" className="text-[24px]" />
          <span>Registrar Nova Aferição</span>
        </button>

        {/* Histórico de Aferições */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Histórico de Aferições
          </h2>
          <div className="grid grid-cols-1 gap-gutter-md">
            {vitals.map((row) => {
              const isWarning = row.classification === 'Atenção leve';
              return (
                <article
                  key={row.id}
                  className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm"
                >
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      {row.indicator}
                    </h3>
                    <span className="font-mono text-mono-lg tabular-nums text-light-primary dark:text-dark-primary">
                      {row.measurement}
                    </span>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {row.dateTimeLabel} · {row.responsible}
                  </p>
                  <footer>
                    {isWarning ? (
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border border-light-secondary dark:border-dark-secondary font-label text-label-sm">
                        <MaterialIcon name="warning" className="text-[18px]" filled />
                        <span>{row.classification}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm">
                        <MaterialIcon name="check_circle" className="text-[18px]" filled />
                        <span>{row.classification}</span>
                      </span>
                    )}
                  </footer>
                </article>
              );
            })}
          </div>
        </section>
      </MobileCuidadorShell>
    </MobileViewportFrame>
  );
}
