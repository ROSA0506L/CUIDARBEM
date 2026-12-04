import React, { useState } from 'react';
import {
  LOSARTANA_IMAGE_URL,
  playMelodicChime,
  speakPortuguese,
  stopSpeaking,
  useCuidaBem,
} from '../../context/CuidaBemContext';
import { MaterialIcon } from '../shared/MaterialIcon';
import { MedicationImage } from '../shared/MedicationImage';
import { MobileViewportFrame } from './MobileViewportFrame';

type ElderlyAlarmView = 'alarme' | 'confirmado' | 'ajuda';

export function MobileIdosoMedicacaoScreen() {
  const {
    elderlyProfile,
    medications,
    activeAlarmMedId,
    confirmDoseTaken,
    undoDoseTaken,
    setScreen,
  } = useCuidaBem();

  const [view, setView] = useState<ElderlyAlarmView>('alarme');
  const [speaking, setSpeaking] = useState(false);

  const activeMed =
    medications.find((m) => m.id === activeAlarmMedId) || medications[0];

  const nextMed =
    medications.find((m) => m.id !== activeMed.id && m.status !== 'taken') ||
    medications[2] ||
    activeMed;

  const handleHearAgain = () => {
    setSpeaking(true);
    playMelodicChime([523.25, 659.25, 783.99]);
    setTimeout(() => {
      speakPortuguese(
        `Bom dia, ${elderlyProfile.displayName}. Está na hora de tomar ${activeMed.name}. ${activeMed.voiceInstruction}`,
        () => setSpeaking(false)
      );
    }, 550);
  };

  const handleConfirmTaken = () => {
    stopSpeaking();
    setSpeaking(false);
    playMelodicChime([659.25, 880.0]);
    confirmDoseTaken(activeMed.id);
    setView('confirmado');
  };

  const handleUndo = () => {
    undoDoseTaken(activeMed.id);
    setView('alarme');
  };

  const handleHelp = () => {
    stopSpeaking();
    setSpeaking(false);
    setView('ajuda');
  };

  return (
    <MobileViewportFrame>
      <div className="flex-1 w-full px-page-margin py-gutter-lg flex flex-col justify-between gap-gutter-md">
        {/* Top Bar: Período do dia + Botão de Ajuda */}
        <header className="flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => setScreen('mobile-idoso-historico')}
            title="Ver histórico de saúde de hoje"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-2 border-light-secondary dark:border-dark-secondary cursor-pointer"
          >
            <MaterialIcon name="wb_sunny" className="text-[24px]" filled />
            <span className="font-label text-label-md tabular-nums">
              Manhã · {activeMed.time}
            </span>
          </button>

          <button
            type="button"
            onClick={handleHelp}
            className="min-h-[56px] px-gutter-md py-gutter-sm rounded-md bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container border-2 border-light-error dark:border-dark-error hover:bg-light-error hover:text-light-on-error focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-error/30 transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-xs cursor-pointer"
          >
            <MaterialIcon name="sos" className="text-[24px]" filled />
            <span className="font-label text-label-md">Ajuda</span>
          </button>
        </header>

        {/* Estado 1: Alarme Ativo (Padrão) */}
        {view === 'alarme' && (
          <main className="flex-1 flex flex-col justify-between gap-gutter-lg">
            {/* Saudação simples + Indicador de Som Ativo */}
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-headline text-headline-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Bom dia, {elderlyProfile.displayName}
              </p>
              <div
                role="status"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-md bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border border-light-secondary dark:border-dark-secondary self-start"
              >
                <MaterialIcon name="notifications_active" className="text-[20px]" filled />
                <span className="font-label text-label-sm">
                  Emitindo som melódico e voz
                </span>
              </div>
            </div>

            {/* Card Focal do Medicamento */}
            <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
              <div className="w-full h-48 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden">
                <MedicationImage
                  src={activeMed.imageUrl || LOSARTANA_IMAGE_URL}
                  alt={
                    activeMed.imageAlt ||
                    'Caixa de Losartana 50mg ao lado de um comprimido branco pequeno'
                  }
                  label={activeMed.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <header className="flex flex-col gap-gutter-xs">
                <h1 className="font-display text-display-lg-mobile text-light-on-surface dark:text-dark-on-surface text-balance">
                  {activeMed.name}
                </h1>
                <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface text-pretty">
                  {activeMed.voiceInstruction}
                </p>
              </header>

              {/* Botão de Áudio Falado */}
              <button
                type="button"
                onClick={handleHearAgain}
                className="w-full min-h-[56px] px-gutter-lg py-gutter-sm rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-primary/25 transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-sm cursor-pointer"
              >
                <MaterialIcon
                  name="volume_up"
                  className="text-[28px] text-light-primary dark:text-dark-primary"
                  filled
                />
                <span className="font-label text-label-md">
                  {speaking ? 'Tocando som e voz...' : 'Ouvir Novamente'}
                </span>
              </button>
            </article>

            {/* Botão Principal Único (Metade Inferior) */}
            <div className="pt-gutter-xs flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={handleConfirmTaken}
                className="w-full min-h-[84px] px-gutter-xl py-gutter-lg rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-primary/30 active:scale-[0.99] transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-sm cursor-pointer"
              >
                <MaterialIcon name="check_circle" className="text-[32px]" filled />
                <span className="font-label text-label-lg">JÁ TOMEI O REMÉDIO</span>
              </button>
            </div>
          </main>
        )}

        {/* Estado 2: Confirmação + Desfazer */}
        {view === 'confirmado' && (
          <main className="flex-1 flex flex-col justify-between gap-gutter-lg">
            <section className="flex-1 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-primary dark:border-dark-primary rounded-xl p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-lg">
              <div className="w-24 h-24 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center">
                <MaterialIcon name="check" className="text-[56px]" filled />
              </div>

              <div className="flex flex-col gap-gutter-sm">
                <h1 className="font-display text-display-lg-mobile text-light-primary dark:text-dark-primary text-balance">
                  Tudo certo!
                </h1>
                <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface text-pretty">
                  Próximo remédio só às{' '}
                  <span className="font-mono text-mono-lg tabular-nums font-bold">
                    {nextMed.time}
                  </span>
                  .
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {elderlyProfile.emergencyContactName} já recebeu a confirmação.
                </p>
              </div>
            </section>

            <div className="flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={handleUndo}
                className="w-full min-h-[64px] px-gutter-lg py-gutter-md rounded-md bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-2 border-light-secondary dark:border-dark-secondary hover:opacity-90 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-secondary/30 transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-sm cursor-pointer"
              >
                <MaterialIcon name="undo" className="text-[28px]" />
                <span className="font-label text-label-md">
                  Desfazer (Toquei sem querer)
                </span>
              </button>

              <button
                type="button"
                onClick={() => setScreen('mobile-idoso-historico')}
                className="w-full min-h-[56px] px-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md cursor-pointer"
              >
                Ver Histórico de Saúde
              </button>
            </div>
          </main>
        )}

        {/* Estado 3: Ajuda Acionada */}
        {view === 'ajuda' && (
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
              onClick={() => setView('alarme')}
              className="w-full min-h-[64px] px-gutter-lg py-gutter-md rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-primary/25 transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-sm cursor-pointer"
            >
              <MaterialIcon name="arrow_back" className="text-[28px]" />
              <span className="font-label text-label-md">Voltar para o Remédio</span>
            </button>
          </main>
        )}
      </div>
    </MobileViewportFrame>
  );
}
