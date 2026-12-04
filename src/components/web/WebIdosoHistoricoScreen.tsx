import React, { useState } from 'react';
import {
  speakPortuguese,
  stopSpeaking,
  useCuidaBem,
} from '../../context/CuidaBemContext';
import { MaterialIcon } from '../shared/MaterialIcon';
import { WebShell } from './WebShell';

export function WebIdosoHistoricoScreen() {
  const { elderlyProfile, vitals, medications } = useCuidaBem();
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
    <WebShell
      activeScreen="web-idoso-historico"
      title="Histórico de Saúde"
      subtitle={`${elderlyProfile.displayName} · Acompanhe suas medições e remédios de hoje`}
      onElderlyHelp={() => {
        stopSpeaking();
        setSpeaking(false);
        setHelpOpen(true);
      }}
    >
      {helpOpen ? (
        <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-error dark:border-dark-error rounded-xl p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-lg max-w-2xl mx-auto w-full">
          <div className="w-24 h-24 rounded-full bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container border-2 border-light-error dark:border-dark-error flex items-center justify-center">
            <MaterialIcon name="phone_in_talk" className="text-[48px]" filled />
          </div>
          <div className="flex flex-col gap-gutter-sm">
            <h2 className="font-display text-display-lg text-light-error dark:text-dark-error">
              Chamando {elderlyProfile.emergencyContactName}
            </h2>
            <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface">
              Seu contato de emergência ({elderlyProfile.emergencyContactPhone}) foi avisado e vai falar com você agora.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setHelpOpen(false)}
            className="min-h-[64px] px-gutter-xl rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-label text-label-md inline-flex items-center gap-gutter-sm cursor-pointer"
          >
            <MaterialIcon name="arrow_back" className="text-[24px]" />
            <span>Voltar para o Histórico</span>
          </button>
        </section>
      ) : (
        <div className="flex flex-col gap-gutter-lg">
          <button
            type="button"
            onClick={handleSpeakSummary}
            className="w-full max-w-md min-h-[64px] px-gutter-xl rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low inline-flex items-center justify-center gap-gutter-sm font-label text-label-md cursor-pointer"
          >
            <MaterialIcon
              name="volume_up"
              className="text-[28px] text-light-primary dark:text-dark-primary"
              filled
            />
            <span>{speaking ? 'Falando resumo...' : 'Ouvir Resumo de Hoje'}</span>
          </button>

          <section className="grid grid-cols-1 xl:grid-cols-2 gap-gutter-lg">
            {/* Sinais Vitais de Hoje */}
            <div className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                Sinais Vitais de Hoje
              </h2>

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
                    <span className="font-mono text-display-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">
                      {latestPressure?.numericValue ?? '120/80'}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      mmHg
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary">
                    <MaterialIcon name="check_circle" className="text-[20px]" filled />
                    <span className="font-label text-label-md">
                      {latestPressure?.classification ?? 'Normal'}
                    </span>
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {latestPressure?.note ?? 'Aferida hoje às 08h15 por Sônia'}
                </p>
              </article>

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
                    <span className="font-mono text-display-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">
                      {latestGlucose?.numericValue ?? '96'}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      mg/dL
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary">
                    <MaterialIcon name="check_circle" className="text-[20px]" filled />
                    <span className="font-label text-label-md">
                      {latestGlucose?.classification ?? 'Normal'}
                    </span>
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {latestGlucose?.note ?? 'Em jejum · hoje às 07h40 por Sônia'}
                </p>
              </article>
            </div>

            {/* Remédios de Hoje */}
            <div className="flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                Remédios de Hoje
              </h2>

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
                  {morningMed.voiceInstruction}
                </p>
                <footer>
                  {morningMed.status === 'taken' ? (
                    <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary">
                      <MaterialIcon name="check_circle" className="text-[20px]" filled />
                      <span className="font-label text-label-md tabular-nums">
                        Tomado às {morningMed.takenAt || '08h02'}
                      </span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-2 border-light-secondary dark:border-dark-secondary">
                      <MaterialIcon name="schedule" className="text-[20px]" filled />
                      <span className="font-label text-label-md">Próximo remédio</span>
                    </span>
                  )}
                </footer>
              </article>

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
                  {afternoonMed.voiceInstruction}
                </p>
                <footer>
                  <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-2 border-light-secondary dark:border-dark-secondary">
                    <MaterialIcon name="schedule" className="text-[20px]" filled />
                    <span className="font-label text-label-md">Próximo remédio</span>
                  </span>
                </footer>
              </article>
            </div>
          </section>
        </div>
      )}
    </WebShell>
  );
}
