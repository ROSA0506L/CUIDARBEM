import React from 'react';
import { useCuidaBem } from '../../context/CuidaBemContext';
import { MaterialIcon } from '../shared/MaterialIcon';
import { MedicationImage } from '../shared/MedicationImage';
import { WebShell } from './WebShell';

export function WebReceitasScreen() {
  const { medications, restockMedication } = useCuidaBem();
  const lowStockMed = medications.find((m) => m.stockCurrent <= 5);

  return (
    <WebShell
      activeScreen="web-receitas"
      title="Receitas e Estoque"
      subtitle="Prescrições sincronizadas com fotos e áudio para o celular da Dona Helena"
    >
      {/* Alerta de Reposição Prioritária */}
      {lowStockMed && (
        <section
          role="alert"
          className="bg-light-secondary-container dark:bg-dark-secondary-container border-2 border-light-secondary dark:border-dark-secondary rounded-xl p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg"
        >
          <div className="flex items-center gap-gutter-md">
            <MaterialIcon
              name="inventory_2"
              className="text-[32px] text-light-on-secondary-container dark:text-dark-on-secondary-container shrink-0"
              filled
            />
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-md text-light-on-secondary-container dark:text-dark-on-secondary-container">
                Aviso de Reposição: {lowStockMed.name}
              </h2>
              <p className="font-body text-body-md text-light-on-secondary-container dark:text-dark-on-secondary-container">
                {lowStockMed.lowStockNote ??
                  `Restam apenas ${lowStockMed.stockCurrent} comprimidos na caixa atual.`}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => restockMedication(lowStockMed.id, 30)}
            className="shrink-0 min-h-[56px] px-gutter-lg py-gutter-sm rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-secondary dark:border-dark-secondary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low font-label text-label-md cursor-pointer whitespace-nowrap"
          >
            Registrar +30 un.
          </button>
        </section>
      )}

      {/* Grade de Receitas Ativas */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {medications.map((med) => {
          const isLow = med.stockCurrent <= 5;
          return (
            <article
              key={med.id}
              className={`h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 ${
                isLow
                  ? 'border-light-secondary dark:border-dark-secondary'
                  : 'border-light-outline-variant dark:border-dark-outline-variant'
              } rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-md`}
            >
              <div className="flex items-start gap-gutter-md">
                {med.imageUrl && (
                  <MedicationImage
                    src={med.imageUrl}
                    alt={med.imageAlt || med.name}
                    label={med.name}
                    className="w-20 h-20 rounded-md object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
                  />
                )}
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-sm">
                    <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                      {med.name}
                    </h3>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {med.dosageSummary} ·{' '}
                    <span className="font-mono font-bold tabular-nums">{med.time}</span>
                  </p>
                </div>
              </div>

              <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant dark:border-dark-outline-variant">
                <span
                  className={`font-label text-label-md tabular-nums ${
                    isLow
                      ? 'text-light-secondary dark:text-dark-secondary'
                      : 'text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {med.stockCurrent} / {med.stockTotal} un.
                </span>

                {isLow ? (
                  <span
                    role="status"
                    className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-2 border-light-secondary dark:border-dark-secondary"
                  >
                    <MaterialIcon name="warning" className="text-[20px]" filled />
                    <span className="font-label text-label-md">Repor logo</span>
                  </span>
                ) : (
                  <span
                    role="status"
                    className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                  >
                    <MaterialIcon name="sync" className="text-[20px]" filled />
                    <span className="font-label text-label-md">Sincronizado</span>
                  </span>
                )}
              </footer>
            </article>
          );
        })}
      </section>
    </WebShell>
  );
}
