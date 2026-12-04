import React from 'react';
import { useCuidaBem } from '../../context/CuidaBemContext';
import { MaterialIcon } from '../shared/MaterialIcon';
import { MobileSubpageShell } from './MobileSubpageShell';
import { MobileViewportFrame } from './MobileViewportFrame';

export function MobileRelatorioScreen() {
  const { elderlyProfile, medications, weeklyAdherence, shiftNote } = useCuidaBem();

  return (
    <MobileViewportFrame>
      <MobileSubpageShell
        activeTab="mobile-relatorio"
        title="Relatório Médico"
        subtitle="Resumo consolidado dos últimos 30 dias para consulta geriátrica e cardiológica"
        triggerPrintOnExport
      >
        {/* Folha Consolidada do Relatório */}
        <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-lg">
          {/* Identificação do Relatório */}
          <div className="flex flex-col gap-gutter-sm pb-gutter-md border-b-2 border-light-outline-variant dark:border-dark-outline-variant">
            <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              {elderlyProfile.fullName} · {elderlyProfile.age} anos
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Médico: {elderlyProfile.primaryDoctor} · Responsável:{' '}
              {elderlyProfile.emergencyContactName}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Sangue {elderlyProfile.bloodType} · Alergias:{' '}
              {elderlyProfile.allergies || 'Nenhuma informada'}
            </p>
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md tabular-nums self-start">
              <MaterialIcon name="verified" className="text-[20px]" filled />
              <span>Adesão Geral: {weeklyAdherence.percent}%</span>
            </span>
          </div>

          {/* Adesão por Medicamento */}
          <div className="flex flex-col gap-gutter-md">
            <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Adesão por Medicamento Contínuo
            </h3>

            <div className="grid grid-cols-1 gap-gutter-sm">
              {medications.map((med) => {
                const isAttention = med.adherencePercent < 95;
                return (
                  <div
                    key={med.id}
                    className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex items-center justify-between gap-gutter-sm"
                  >
                    <div className="flex flex-col">
                      <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                        {med.name}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {med.periodLabel}
                      </span>
                    </div>
                    <span
                      className={`font-mono text-mono-lg tabular-nums ${
                        isAttention
                          ? 'text-light-secondary dark:text-dark-secondary'
                          : 'text-light-primary dark:text-dark-primary'
                      }`}
                    >
                      {med.adherencePercent}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Síntese Clínica */}
          <div className="grid grid-cols-1 gap-gutter-md">
            <div className="rounded-md bg-light-surface dark:bg-dark-surface border-2 border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Média de Sinais Vitais
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Pressão arterial média de{' '}
                <span className="font-mono font-bold tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  122/78 mmHg
                </span>{' '}
                e glicemia de jejum média de{' '}
                <span className="font-mono font-bold tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  98 mg/dL
                </span>
                .
              </p>
            </div>

            <div className="rounded-md bg-light-secondary-container dark:bg-dark-secondary-container border-2 border-light-secondary dark:border-dark-secondary p-gutter-md flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-secondary-container dark:text-dark-on-secondary-container">
                Observações de Enfermagem
              </span>
              <p className="font-body text-body-md text-light-on-secondary-container dark:text-dark-on-secondary-container">
                Sem episódios de tontura nos últimos 30 dias. Último registro de{' '}
                {shiftNote.author} ({shiftNote.time}): {shiftNote.text}
              </p>
            </div>
          </div>
        </section>
      </MobileSubpageShell>
    </MobileViewportFrame>
  );
}
