import React from 'react';
import { useCuidaBem } from '../../context/CuidaBemContext';
import { MaterialIcon } from '../shared/MaterialIcon';
import { WebShell } from './WebShell';

export function WebCuidadorSinaisScreen() {
  const { vitals, setScreen } = useCuidaBem();

  const latestPressure = vitals.find((v) => v.indicator === 'Pressão Arterial');
  const latestGlucose = vitals.find((v) => v.indicator === 'Glicemia Capilar');

  return (
    <WebShell
      activeScreen="web-cuidador-sinais"
      title="Sinais Vitais"
      subtitle="Aferições registradas no turno da cuidadora Sônia e histórico recente"
    >
      {/* Resumo Atual */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Pressão Arterial
          </span>
          <span className="font-mono text-display-lg tabular-nums text-light-primary dark:text-dark-primary">
            {latestPressure?.numericValue ?? '120/80'}
          </span>
          <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            mmHg · {latestPressure?.dateTimeLabel ?? 'Hoje · 08h15'}
          </span>
        </article>

        <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Glicemia Capilar
          </span>
          <span className="font-mono text-display-lg tabular-nums text-light-primary dark:text-dark-primary">
            {latestGlucose?.measurement ?? '96 mg/dL'}
          </span>
          <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            Em jejum · {latestGlucose?.dateTimeLabel ?? 'Hoje · 07h40'}
          </span>
        </article>

        <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Frequência Cardíaca
          </span>
          <span className="font-mono text-display-lg tabular-nums text-light-primary dark:text-dark-primary">
            72 bpm
          </span>
          <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            Ritmo estável · 08h15
          </span>
        </article>
      </section>

      {/* Histórico Cronológico Auditável */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Histórico de Aferições
          </h2>
          <button
            type="button"
            onClick={() => setScreen('web-plantao')}
            className="min-h-[48px] px-gutter-md rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm inline-flex items-center gap-gutter-xs cursor-pointer"
          >
            <MaterialIcon name="edit_note" className="text-[20px]" />
            <span>Nova Aferição no Plantão</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-light-outline-variant dark:border-dark-outline-variant">
                <th className="py-gutter-sm pr-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Data e Hora
                </th>
                <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Indicador
                </th>
                <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Medição
                </th>
                <th className="py-gutter-sm px-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Responsável
                </th>
                <th className="py-gutter-sm pl-gutter-md font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Classificação
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant font-body text-body-md">
              {vitals.map((row) => {
                const isWarning = row.classification === 'Atenção leve';
                return (
                  <tr key={row.id}>
                    <td className="py-gutter-md pr-gutter-md font-mono tabular-nums text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                      {row.dateTimeLabel}
                    </td>
                    <td className="py-gutter-md px-gutter-md text-light-on-surface dark:text-dark-on-surface font-bold whitespace-nowrap">
                      {row.indicator}
                    </td>
                    <td className="py-gutter-md px-gutter-md font-mono tabular-nums text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                      {row.measurement}
                    </td>
                    <td className="py-gutter-md px-gutter-md text-light-on-surface-variant dark:text-dark-on-surface-variant whitespace-nowrap">
                      {row.responsible}
                    </td>
                    <td className="py-gutter-md pl-gutter-md whitespace-nowrap">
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
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </WebShell>
  );
}
