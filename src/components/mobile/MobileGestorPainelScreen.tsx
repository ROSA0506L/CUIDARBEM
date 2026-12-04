import React, { useState } from 'react';
import { useCuidaBem } from '../../context/CuidaBemContext';
import { MaterialIcon } from '../shared/MaterialIcon';
import { MedicationImage } from '../shared/MedicationImage';
import { MobileSubpageShell } from './MobileSubpageShell';
import { MobileViewportFrame } from './MobileViewportFrame';

export function MobileGestorPainelScreen() {
  const {
    elderlyProfile,
    medications,
    vitals,
    shiftNote,
    weeklyAdherence,
    confirmDoseTaken,
    setScreen,
  } = useCuidaBem();

  const [shareCopied, setShareCopied] = useState(false);

  const lowStockMed = medications.find((m) => m.stockCurrent <= 5);
  const nextPending = medications.find((m) => m.status === 'pending') || medications[0];
  const latestPressure = vitals.find((v) => v.indicator === 'Pressão Arterial');
  const latestGlucose = vitals.find((v) => v.indicator === 'Glicemia Capilar');
  const timelineMeds = medications.filter((m) => m.id !== 'sinvastatina');

  const handleShare = () => {
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2500);
  };

  return (
    <MobileViewportFrame>
      <MobileSubpageShell
        activeTab="mobile-gestor-painel"
        title="Painel de Gestão e Cuidado"
        subtitle={`Acompanhamento entre ${elderlyProfile.emergencyContactName} (Gestor), Sônia (Cuidadora) e ${elderlyProfile.displayName}`}
      >
        {/* Barra de Compartilhamento Familiar + Cadastro */}
        <div className="flex items-center justify-between gap-gutter-sm rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border-2 border-light-outline-variant dark:border-dark-outline-variant p-gutter-md">
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
              CuidaBem · Modo Gestor
            </span>
            <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {elderlyProfile.displayName} · {elderlyProfile.age} anos
            </span>
            <button
              type="button"
              onClick={() => setScreen('mobile-cadastro-idoso')}
              className="self-start font-label text-label-sm text-light-primary dark:text-dark-primary underline cursor-pointer mt-0.5"
            >
              Editar informações do idoso
            </button>
          </div>
          <button
            type="button"
            onClick={handleShare}
            aria-label={
              shareCopied
                ? 'Convite copiado para familiares'
                : 'Compartilhar acesso com familiares'
            }
            className="w-[48px] h-[48px] rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container inline-flex items-center justify-center cursor-pointer shrink-0"
          >
            <MaterialIcon
              name={shareCopied ? 'check' : 'group_add'}
              className="text-[22px]"
            />
          </button>
        </div>

        {shareCopied && (
          <div
            role="status"
            className="rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-md py-gutter-xs font-label text-label-sm flex items-center gap-gutter-xs"
          >
            <MaterialIcon name="check_circle" className="text-[18px]" filled />
            <span>Convite familiar copiado para compartilhar!</span>
          </div>
        )}

        {/* 3 KPIs equivalentes ao Sistema Web */}
        <section className="grid grid-cols-1 gap-gutter-md">
          {/* KPI 1: Adesão Semanal */}
          <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
            <header className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Adesão Semanal
              </h2>
              <span className="font-mono text-mono-lg tabular-nums text-light-primary dark:text-dark-primary">
                {weeklyAdherence.percent}%
              </span>
            </header>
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
          <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex items-center justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Próxima Dose
              </span>
              <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                {nextPending.name} · {nextPending.status === 'taken' ? 'Tomado' : 'Pendente'}
              </p>
            </div>
            <span className="font-mono text-headline-lg tabular-nums text-light-on-surface dark:text-dark-on-surface shrink-0">
              {nextPending.time}
            </span>
          </article>

          {/* KPI 3: Reposição de Estoque */}
          <article
            role={lowStockMed ? 'alert' : undefined}
            onClick={() => setScreen('mobile-receitas')}
            className={`rounded-xl p-gutter-lg flex items-start justify-between gap-gutter-sm border-2 cursor-pointer transition-colors ${
              lowStockMed
                ? 'bg-light-secondary-container dark:bg-dark-secondary-container border-light-secondary dark:border-dark-secondary'
                : 'bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-light-outline-variant dark:border-dark-outline-variant'
            }`}
          >
            <div className="flex items-start gap-gutter-sm">
              <MaterialIcon
                name="inventory_2"
                className={`text-[28px] shrink-0 ${
                  lowStockMed
                    ? 'text-light-on-secondary-container dark:text-dark-on-secondary-container'
                    : 'text-light-primary dark:text-dark-primary'
                }`}
                filled
              />
              <div className="flex flex-col gap-gutter-xs">
                <h2
                  className={`font-label text-label-md ${
                    lowStockMed
                      ? 'text-light-on-secondary-container dark:text-dark-on-secondary-container'
                      : 'text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  Reposição de Estoque
                </h2>
                <p
                  className={`font-body text-body-md ${
                    lowStockMed
                      ? 'text-light-on-secondary-container dark:text-dark-on-secondary-container'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                >
                  {lowStockMed
                    ? `${lowStockMed.name} · Repor logo`
                    : 'Todos os medicamentos em dia'}
                </p>
              </div>
            </div>
            <span
              className={`font-mono text-mono-lg tabular-nums shrink-0 ${
                lowStockMed
                  ? 'text-light-on-secondary-container dark:text-dark-on-secondary-container'
                  : 'text-light-primary dark:text-dark-primary'
              }`}
            >
              {lowStockMed ? `${lowStockMed.stockCurrent} un.` : 'OK'}
            </span>
          </article>
        </section>

        {/* Linha do Tempo de Hoje */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Linha do Tempo de Hoje
            </h2>
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {timelineMeds.length} doses
            </span>
          </div>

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
                  className={`bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 ${borderClass} rounded-xl p-gutter-lg flex flex-col gap-gutter-sm`}
                >
                  <div className="flex items-center gap-gutter-md">
                    {med.imageUrl && (
                      <MedicationImage
                        src={med.imageUrl}
                        alt={med.imageAlt || med.name}
                        label={med.name}
                        className="w-14 h-14 rounded-md object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
                      />
                    )}
                    <div className="flex-1 flex flex-col gap-gutter-xs">
                      <header className="flex items-center justify-between gap-gutter-sm">
                        <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                          {med.name}
                        </h3>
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
                        {isLate
                          ? `${med.dosageSummary} · Alerta enviado`
                          : `${med.dosageSummary} · Restam ${med.stockCurrent} un.`}
                      </p>
                    </div>
                  </div>

                  <footer className="pt-gutter-xs">
                    {isTaken ? (
                      <span
                        role="status"
                        className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                      >
                        <MaterialIcon name="check_circle" className="text-[20px]" filled />
                        <span className="font-label text-label-md tabular-nums">
                          Tomado às {med.takenAt || '08h02'}
                        </span>
                      </span>
                    ) : isLate ? (
                      <button
                        type="button"
                        onClick={() => confirmDoseTaken(med.id)}
                        className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container border border-light-error dark:border-dark-error cursor-pointer"
                      >
                        <MaterialIcon
                          name="notifications_active"
                          className="text-[20px]"
                          filled
                        />
                        <span className="font-label text-label-md">
                          Atrasado (+{med.lateMinutes ?? 32}m) · Confirmar
                        </span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => confirmDoseTaken(med.id)}
                        className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-2 border-light-secondary dark:border-dark-secondary cursor-pointer"
                      >
                        <MaterialIcon name="schedule" className="text-[20px]" filled />
                        <span className="font-label text-label-md">Pendente · Confirmar</span>
                      </button>
                    )}
                  </footer>
                </article>
              );
            })}
          </div>
        </section>

        {/* Sinais Vitais e Plantão (Espelho completo do Sistema Web) */}
        <section className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              Sinais Vitais e Plantão
            </h2>
            <button
              type="button"
              onClick={() => setScreen('mobile-sinais')}
              className="font-label text-label-sm text-light-primary dark:text-dark-primary underline cursor-pointer"
            >
              Ver todos
            </button>
          </div>

          <div className="grid grid-cols-1 gap-gutter-md">
            <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-xs">
              <header className="flex items-center justify-between gap-gutter-sm">
                <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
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

            <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-xs">
              <header className="flex items-center justify-between gap-gutter-sm">
                <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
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

            <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-xs">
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
          </div>
        </section>

        {/* Atalho para Relatório Médico */}
        <button
          type="button"
          onClick={() => setScreen('mobile-relatorio')}
          className="w-full min-h-[56px] px-gutter-lg py-gutter-sm rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low inline-flex items-center justify-center gap-gutter-sm font-label text-label-md cursor-pointer"
        >
          <MaterialIcon
            name="description"
            className="text-[24px] text-light-primary dark:text-dark-primary"
          />
          <span>Abrir Relatório Médico</span>
        </button>
      </MobileSubpageShell>
    </MobileViewportFrame>
  );
}
