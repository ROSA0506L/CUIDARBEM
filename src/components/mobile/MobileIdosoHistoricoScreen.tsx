import React, { useState } from 'react';
import {
  speakPortuguese,
  stopSpeaking,
  useCuidaBem,
} from '../../context/CuidaBemContext';
import { MaterialIcon } from '../shared/MaterialIcon';
import { MobileViewportFrame } from './MobileViewportFrame';

export function MobileIdosoHistoricoScreen() {
  const { elderlyProfile, vitals, medications, setScreen } = useCuidaBem();
  const [helpOpen, setHelpOpen] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const latestPressure = vitals.find((v) => v.indicator === 'Pressão Arterial');
  const latestGlucose = vitals.find((v) => v.indicator === 'Glicemia Capilar');

  const morningMed = medications.find((m) => m.id === 'losartana') || medications[0];
  const afternoonMed = medications.find((m) => m.id === 'metformina') || medications[2];

  const handleSpeakSummary = () => {
    setSpeaking(true);
    const pressureText = latestPressure?.numericValue || '12 por 8';
    const glucoseText = latestGlucose?.numericValue || '96';
    speakPortuguese(
      `Resumo de hoje para ${elderlyProfile.displayName}. Sua pressão está normal em ${pressureText}, e a glicemia normal em ${glucoseText}. ${
        morningMed.status === 'taken'
          ? `Você já tomou a ${morningMed.name} das ${morningMed.time}.`
          : `Você tem ${morningMed.name} programada às ${morningMed.time}.`
      } O próximo remédio é ${afternoonMed.name} às ${afternoonMed.time}.`,
      () => setSpeaking(false)
    );
  };

  return (
    <MobileViewportFrame>
      <div className="flex-1 w-full px-page-margin py-gutter-lg flex flex-col gap-gutter-lg">
        {/* Top Bar Contextual: Voltar + Botão de Ajuda */}
        <header className="flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              setScreen('mobile-idoso-medicacao');
            }}
            className="min-h-[56px] px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-primary/25 transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-xs cursor-pointer"
          >
            <MaterialIcon name="arrow_back" className="text-[24px]" />
            <span className="font-label text-label-md">Voltar</span>
          </button>

          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              setSpeaking(false);
              setHelpOpen(true);
            }}
            className="min-h-[56px] px-gutter-md py-gutter-sm rounded-md bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container border-2 border-light-error dark:border-dark-error hover:bg-light-error hover:text-light-on-error focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-error/30 transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-xs cursor-pointer"
          >
            <MaterialIcon name="sos" className="text-[24px]" filled />
            <span className="font-label text-label-md">Ajuda</span>
          </button>
        </header>

        {!helpOpen ? (
          <main className="flex-1 flex flex-col gap-gutter-lg">
            {/* Título e Botão de Voz */}
            <section className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h1 className="font-display text-display-lg-mobile text-light-on-surface dark:text-dark-on-surface text-balance">
                  Histórico de Saúde
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {elderlyProfile.displayName} · Acompanhe suas medições e remédios de hoje
                </p>
              </div>

              <button
                type="button"
                onClick={handleSpeakSummary}
                className="w-full min-h-[56px] px-gutter-lg py-gutter-sm rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-primary/25 transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-sm cursor-pointer"
              >
                <MaterialIcon
                  name="volume_up"
                  className="text-[28px] text-light-primary dark:text-dark-primary"
                  filled
                />
                <span className="font-label text-label-md">
                  {speaking ? 'Falando resumo...' : 'Ouvir Resumo de Hoje'}
                </span>
              </button>
            </section>

            {/* Seção 1: Sinais Vitais de Hoje */}
            <section className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Sinais Vitais de Hoje
              </h2>

              <div className="grid grid-cols-1 gap-gutter-md">
                {/* Pressão Arterial */}
                <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
                  <header className="flex items-center gap-gutter-xs">
                    <MaterialIcon
                      name="favorite"
                      className="text-[28px] text-light-primary dark:text-dark-primary"
                      filled
                    />
                    <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      Pressão Arterial
                    </h3>
                  </header>

                  <div className="flex items-center justify-between gap-gutter-sm">
                    <div className="flex items-baseline gap-gutter-sm">
                      <span className="font-mono text-mono-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">
                        {latestPressure?.numericValue ?? '120/80'}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        mmHg
                      </span>
                    </div>
                    <span
                      role="status"
                      className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                    >
                      <MaterialIcon name="check_circle" className="text-[20px]" filled />
                      <span className="font-label text-label-md">
                        {latestPressure?.classification ?? 'Normal'}
                      </span>
                    </span>
                  </div>

                  <footer className="pt-gutter-xs">
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {latestPressure?.note ?? 'Aferida hoje às 08h15 por Sônia'}
                    </p>
                  </footer>
                </article>

                {/* Glicemia */}
                <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
                  <header className="flex items-center gap-gutter-xs">
                    <MaterialIcon
                      name="water_drop"
                      className="text-[28px] text-light-primary dark:text-dark-primary"
                      filled
                    />
                    <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      Glicemia
                    </h3>
                  </header>

                  <div className="flex items-center justify-between gap-gutter-sm">
                    <div className="flex items-baseline gap-gutter-sm">
                      <span className="font-mono text-mono-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">
                        {latestGlucose?.numericValue ?? '96'}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        mg/dL
                      </span>
                    </div>
                    <span
                      role="status"
                      className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                    >
                      <MaterialIcon name="check_circle" className="text-[20px]" filled />
                      <span className="font-label text-label-md">
                        {latestGlucose?.classification ?? 'Normal'}
                      </span>
                    </span>
                  </div>

                  <footer className="pt-gutter-xs">
                    <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {latestGlucose?.note ?? 'Em jejum · hoje às 07h40 por Sônia'}
                    </p>
                  </footer>
                </article>
              </div>
            </section>

            {/* Seção 2: Remédios de Hoje */}
            <section className="flex flex-col gap-gutter-md pb-gutter-lg">
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                Remédios de Hoje
              </h2>

              <div className="grid grid-cols-1 gap-gutter-md">
                {/* Dose da Manhã */}
                <article
                  className={`bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 ${
                    morningMed.status === 'taken'
                      ? 'border-light-primary dark:border-dark-primary'
                      : 'border-light-outline-variant dark:border-dark-outline-variant'
                  } rounded-xl p-gutter-lg flex flex-col gap-gutter-sm`}
                >
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      {morningMed.name}
                    </h3>
                    <span className="font-mono text-mono-lg tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {morningMed.time}
                    </span>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    1 comprimido após o café da manhã
                  </p>
                  <footer className="pt-gutter-xs">
                    {morningMed.status === 'taken' ? (
                      <span
                        role="status"
                        className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
                      >
                        <MaterialIcon name="check_circle" className="text-[20px]" filled />
                        <span className="font-label text-label-md tabular-nums">
                          Tomado às {morningMed.takenAt || '08h02'}
                        </span>
                      </span>
                    ) : (
                      <span
                        role="status"
                        className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-2 border-light-secondary dark:border-dark-secondary"
                      >
                        <MaterialIcon name="schedule" className="text-[20px]" filled />
                        <span className="font-label text-label-md">Próximo remédio</span>
                      </span>
                    )}
                  </footer>
                </article>

                {/* Próxima Dose (Tarde) */}
                <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
                  <header className="flex items-center justify-between gap-gutter-sm">
                    <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                      {afternoonMed.name}
                    </h3>
                    <span className="font-mono text-mono-lg tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {afternoonMed.time}
                    </span>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    1 comprimido após o almoço
                  </p>
                  <footer className="pt-gutter-xs">
                    <span
                      role="status"
                      className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-2 border-light-secondary dark:border-dark-secondary"
                    >
                      <MaterialIcon name="schedule" className="text-[20px]" filled />
                      <span className="font-label text-label-md">Próximo remédio</span>
                    </span>
                  </footer>
                </article>
              </div>
            </section>
          </main>
        ) : (
          <main className="flex-1 flex flex-col justify-between gap-gutter-lg">
            <section className="flex-1 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-error dark:border-dark-error rounded-xl p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-lg">
              <div className="w-24 h-24 rounded-full bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container border-2 border-light-error dark:border-dark-error flex items-center justify-center">
                <MaterialIcon name="phone_in_talk" className="text-[48px]" filled />
              </div>
              <div className="flex flex-col gap-gutter-sm">
                <h1 className="font-display text-display-lg-mobile text-light-error dark:text-dark-error text-balance">
                  Chamando {elderlyProfile.emergencyContactName}
                </h1>
                <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface text-pretty">
                  Seu contato de emergência ({elderlyProfile.emergencyContactPhone}) foi avisado e vai falar com você agora.
                </p>
              </div>
            </section>

            <button
              type="button"
              onClick={() => setHelpOpen(false)}
              className="w-full min-h-[64px] px-gutter-lg py-gutter-md rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-primary/25 transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-sm cursor-pointer"
            >
              <MaterialIcon name="arrow_back" className="text-[28px]" />
              <span className="font-label text-label-md">Voltar para o Histórico</span>
            </button>
          </main>
        )}
      </div>
    </MobileViewportFrame>
  );
}
