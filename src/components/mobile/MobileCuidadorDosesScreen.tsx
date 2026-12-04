import React from 'react';
import { useCuidaBem } from '../../context/CuidaBemContext';
import { MaterialIcon } from '../shared/MaterialIcon';
import { MedicationImage } from '../shared/MedicationImage';
import { MobileCuidadorShell } from './MobileCuidadorShell';
import { MobileViewportFrame } from './MobileViewportFrame';

export function MobileCuidadorDosesScreen() {
  const { medications, confirmDoseTaken, undoDoseTaken } = useCuidaBem();

  return (
    <MobileViewportFrame>
      <MobileCuidadorShell
        activeTab="mobile-cuidador-doses"
        title="Doses do Turno"
        subtitle="Paciente: Dona Helena · Turno: Sônia (07h–19h)"
      >
        <section className="grid grid-cols-1 gap-gutter-md">
          {medications.map((med) => {
            const isTaken = med.status === 'taken';
            const isLate = med.status === 'late';
            const borderClass = isTaken
              ? 'border-light-primary dark:border-dark-primary'
              : isLate
                ? 'border-light-error dark:border-dark-error'
                : 'border-light-outline-variant dark:border-dark-outline-variant';

            return (
              <article
                key={med.id}
                className={`bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 ${borderClass} rounded-xl p-gutter-lg flex flex-col gap-gutter-md`}
              >
                <div className="flex items-start gap-gutter-md">
                  {med.imageUrl && (
                    <MedicationImage
                      src={med.imageUrl}
                      alt={med.imageAlt || med.name}
                      label={med.name}
                      className="w-16 h-16 rounded-md object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
                    />
                  )}
                  <div className="flex-1 flex flex-col gap-gutter-xs">
                    <header className="flex items-center justify-between gap-gutter-sm">
                      <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                        {med.name}
                      </h2>
                      <span
                        className={`font-mono text-mono-lg tabular-nums ${
                          isLate
                            ? 'text-light-error dark:text-dark-error'
                            : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                        }`}
                      >
                        {med.time}
                      </span>
                    </header>
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {med.voiceInstruction}
                    </p>
                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      Estoque: {med.stockCurrent} un.
                    </span>
                  </div>
                </div>

                {isTaken ? (
                  <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant dark:border-dark-outline-variant">
                    <span
                      role="status"
                      className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                    >
                      <MaterialIcon name="check_circle" className="text-[20px]" filled />
                      <span className="font-label text-label-sm tabular-nums">
                        Administrado {med.takenAt ? `às ${med.takenAt}` : ''}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => undoDoseTaken(med.id)}
                      className="min-h-[44px] px-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm cursor-pointer"
                    >
                      Desfazer
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => confirmDoseTaken(med.id)}
                    className={`w-full min-h-[56px] px-gutter-lg rounded-md font-label text-label-md inline-flex items-center justify-center gap-gutter-sm cursor-pointer transition-colors ${
                      isLate
                        ? 'bg-light-error dark:bg-dark-error text-light-on-error dark:text-dark-on-error'
                        : 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container'
                    }`}
                  >
                    <MaterialIcon name="check_circle" className="text-[22px]" filled />
                    <span>
                      {isLate
                        ? `Confirmar Atrasada (+${med.lateMinutes ?? 32}m)`
                        : 'Confirmar Administração'}
                    </span>
                  </button>
                )}
              </article>
            );
          })}
        </section>
      </MobileCuidadorShell>
    </MobileViewportFrame>
  );
}
