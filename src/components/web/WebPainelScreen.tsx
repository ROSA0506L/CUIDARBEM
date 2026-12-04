import React from 'react';
import { useCuidaBem } from '../../context/CuidaBemContext';
import { MaterialIcon } from '../shared/MaterialIcon';
import { MedicationImage } from '../shared/MedicationImage';
import { WebShell } from './WebShell';

export function WebPainelScreen() {
  const {
    elderlyProfile,
    medications,
    vitals,
    shiftNote,
    weeklyAdherence,
    confirmDoseTaken,
    setScreen,
  } = useCuidaBem();

  const lowStockMed = medications.find((m) => m.stockCurrent <= 5);
  const nextPending = medications.find((m) => m.status === 'pending') || medications[0];
  const latestPressure = vitals.find((v) => v.indicator === 'Pressão Arterial');
  const latestGlucose = vitals.find((v) => v.indicator === 'Glicemia Capilar');

  const timelineMeds = medications.filter((m) => m.id !== 'sinvastatina');

  return (
    <WebShell
      activeScreen="web-painel"
      title="Painel de Gestão e Cuidado"
      subtitle={`Acompanhamento em tempo real entre ${elderlyProfile.emergencyContactName} (Gestor), Sônia (Cuidadora) e ${elderlyProfile.displayName} (${elderlyProfile.age} anos)`}
    >
      {/* Linha de Métricas (3 cards de altura igual) */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {/* KPI 1: Adesão */}
        <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Adesão Semanal
          </span>
          <span className="font-mono text-display-lg tabular-nums text-light-primary dark:text-dark-primary">
            {weeklyAdherence.percent}%
          </span>
          <div className="w-full h-3 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
            <div
              className="h-full bg-light-primary dark:bg-dark-primary rounded-full transition-all"
              style={{ width: `${weeklyAdherence.percent}%` }}
            />
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            {weeklyAdherence.takenDoses} de {weeklyAdherence.totalDoses} doses no horário
          </p>
        </article>

        {/* KPI 2: Próxima Dose */}
        <article className="h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Próxima Dose
          </span>
          <span className="font-mono text-display-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">
            {nextPending.time}
          </span>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {nextPending.name} · {nextPending.status === 'taken' ? 'Tomado' : 'Pendente'}
          </p>
        </article>

        {/* KPI 3: Alerta de Estoque */}
        <article
          role={lowStockMed ? 'alert' : undefined}
          onClick={() => setScreen('web-receitas')}
          className={`h-full rounded-xl p-gutter-lg flex flex-col justify-between gap-gutter-sm border-2 cursor-pointer transition-colors ${
            lowStockMed
              ? 'bg-light-secondary-container dark:bg-dark-secondary-container border-light-secondary dark:border-dark-secondary'
              : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-light-outline-variant dark:border-dark-outline-variant'
          }`}
        >
          <span
            className={`font-label text-label-md ${
              lowStockMed
                ? 'text-light-on-secondary-container dark:text-dark-on-secondary-container'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }`}
          >
            Reposição de Estoque
          </span>
          <span
            className={`font-mono text-display-lg tabular-nums ${
              lowStockMed
                ? 'text-light-on-secondary-container dark:text-dark-on-secondary-container'
                : 'text-light-primary dark:text-dark-primary'
            }`}
          >
            {lowStockMed ? `${lowStockMed.stockCurrent} un.` : 'Em dia'}
          </span>
          <p
            className={`font-body text-body-md ${
              lowStockMed
                ? 'text-light-on-secondary-container dark:text-dark-on-secondary-container'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }`}
          >
            {lowStockMed
              ? `${lowStockMed.name} · Repor logo`
              : 'Todos os medicamentos com estoque adequado'}
          </p>
        </article>
      </section>

      {/* Grade Principal (Linha do Tempo + Prontuário Clínico) */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-start">
        {/* Coluna Esquerda: Linha do Tempo de Medicação */}
        <div className="xl:col-span-7 flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Linha do Tempo de Hoje
          </h2>

          <div className="grid grid-cols-1 gap-gutter-md">
            {timelineMeds.map((med) => {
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
                  className={`bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 ${borderClass} rounded-xl p-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md`}
                >
                  <div className="flex items-center gap-gutter-md">
                    {med.imageUrl && (
                      <MedicationImage
                        src={med.imageUrl}
                        alt={med.imageAlt || med.name}
                        label={med.name}
                        className="w-16 h-16 rounded-md object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
                      />
                    )}
                    <div className="flex flex-col gap-gutter-xs">
                      <div className="flex items-center gap-gutter-sm flex-wrap">
                        <span
                          className={`font-mono text-mono-lg tabular-nums ${
                            isLate
                              ? 'text-light-error dark:text-dark-error'
                              : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                          }`}
                        >
                          {med.time}
                        </span>
                        <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                          {med.name}
                        </h3>
                      </div>
                      <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {isLate
                          ? `${med.dosageSummary} · Alerta enviado ao gestor`
                          : `${med.dosageSummary} · Restam ${med.stockCurrent} un.`}
                      </p>
                    </div>
                  </div>

                  {isTaken ? (
                    <span
                      role="status"
                      className="shrink-0 inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary self-start sm:self-center"
                    >
                      <MaterialIcon name="check_circle" className="text-[20px]" filled />
                      <span className="font-label text-label-md tabular-nums">Tomado</span>
                    </span>
                  ) : isLate ? (
                    <button
                      type="button"
                      onClick={() => confirmDoseTaken(med.id)}
                      title="Marcar dose como tomada"
                      className="shrink-0 inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container border border-light-error dark:border-dark-error self-start sm:self-center cursor-pointer hover:opacity-90"
                    >
                      <MaterialIcon name="notifications_active" className="text-[20px]" filled />
                      <span className="font-label text-label-md">
                        Atrasado (+{med.lateMinutes ?? 32}m)
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => confirmDoseTaken(med.id)}
                      title="Confirmar administração da dose"
                      className="shrink-0 inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-2 border-light-secondary dark:border-dark-secondary self-start sm:self-center cursor-pointer hover:opacity-90"
                    >
                      <MaterialIcon name="schedule" className="text-[20px]" filled />
                      <span className="font-label text-label-md">Pendente</span>
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {/* Coluna Direita: Prontuário Clínico e Passagem de Plantão */}
        <div className="xl:col-span-5 flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            Sinais Vitais e Plantão
          </h2>

          <div className="grid grid-cols-1 gap-gutter-md">
            {/* Pressão Arterial */}
            <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
              <header className="flex items-center justify-between gap-gutter-sm">
                <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                  Pressão Arterial
                </span>
                <span className="font-mono text-mono-lg tabular-nums text-light-primary dark:text-dark-primary">
                  {latestPressure?.numericValue ?? '120/80'}
                </span>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {latestPressure?.note ?? 'Aferida às 08h15 por Sônia'} ·{' '}
                {latestPressure?.classification ?? 'Normal'}
              </p>
            </article>

            {/* Glicemia */}
            <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
              <header className="flex items-center justify-between gap-gutter-sm">
                <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface whitespace-nowrap">
                  Glicemia
                </span>
                <span className="font-mono text-mono-lg tabular-nums text-light-primary dark:text-dark-primary">
                  {latestGlucose?.measurement ?? '96 mg/dL'}
                </span>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {latestGlucose?.note ?? 'Em jejum às 07h40 por Sônia'} ·{' '}
                {latestGlucose?.classification ?? 'Normal'}
              </p>
            </article>

            {/* Última Observação de Plantão */}
            <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
              <header className="flex flex-col gap-gutter-xs">
                <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  Observação de Turno
                </span>
                <span className="font-label text-label-sm text-light-primary dark:text-dark-primary tabular-nums">
                  Registrada por {shiftNote.author} · {shiftNote.time}
                </span>
              </header>
              <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
                {shiftNote.text}
              </p>
            </article>

            {/* Resumo Cadastral do Idoso */}
            <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
              <header className="flex items-center justify-between gap-gutter-sm">
                <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                  Ficha do Idoso
                </span>
                <button
                  type="button"
                  onClick={() => setScreen('web-cadastro-idoso')}
                  className="font-label text-label-sm text-light-primary dark:text-dark-primary underline cursor-pointer whitespace-nowrap"
                >
                  Editar cadastro
                </button>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {elderlyProfile.fullName} · Sangue {elderlyProfile.bloodType} ·{' '}
                {elderlyProfile.mobility}
              </p>
              {elderlyProfile.allergies && (
                <p className="font-label text-label-sm text-light-error dark:text-dark-error">
                  Alergias: {elderlyProfile.allergies}
                </p>
              )}
            </article>
          </div>
        </div>
      </section>
    </WebShell>
  );
}
