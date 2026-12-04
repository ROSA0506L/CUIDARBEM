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
import { WebShell } from './WebShell';

export function WebIdosoMedicacaoScreen() {
  const {
    elderlyProfile,
    medications,
    activeAlarmMedId,
    confirmDoseTaken,
    undoDoseTaken,
    setScreen,
  } = useCuidaBem();

  const [alarmState, setAlarmState] = useState<'alarme' | 'confirmado' | 'ajuda'>('alarme');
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
    setAlarmState('confirmado');
  };

  const handleUndo = () => {
    undoDoseTaken(activeMed.id);
    setAlarmState('alarme');
  };

  return (
    <WebShell
      activeScreen="web-idoso-medicacao"
      title="Hora da Medicação"
      subtitle={`Bom dia, ${elderlyProfile.displayName} · Siga as instruções na tela ou ouça o áudio`}
      onElderlyHelp={() => {
        stopSpeaking();
        setSpeaking(false);
        setAlarmState('ajuda');
      }}
    >
      {alarmState === 'ajuda' ? (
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
            onClick={() => setAlarmState('alarme')}
            className="min-h-[64px] px-gutter-xl rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-label text-label-md inline-flex items-center gap-gutter-sm cursor-pointer"
          >
            <MaterialIcon name="arrow_back" className="text-[24px]" />
            <span>Voltar para o Remédio</span>
          </button>
        </section>
      ) : alarmState === 'alarme' ? (
        <div className="max-w-2xl mx-auto w-full flex flex-col gap-gutter-lg">
          <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
            <span className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-2 border-light-secondary dark:border-dark-secondary">
              <MaterialIcon name="wb_sunny" className="text-[24px]" filled />
              <span className="font-label text-label-md tabular-nums">
                Manhã · {activeMed.time}
              </span>
            </span>

            <div
              role="status"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-md bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border border-light-secondary dark:border-dark-secondary"
            >
              <MaterialIcon name="notifications_active" className="text-[20px]" filled />
              <span className="font-label text-label-sm">Emitindo som melódico e voz</span>
            </div>
          </div>

          <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
            <div className="w-full h-64 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden">
              <MedicationImage
                src={activeMed.imageUrl || LOSARTANA_IMAGE_URL}
                alt={activeMed.imageAlt || activeMed.name}
                label={activeMed.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-display text-display-lg text-light-on-surface dark:text-dark-on-surface">
                {activeMed.name}
              </h2>
              <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface">
                {activeMed.voiceInstruction}
              </p>
            </div>

            <button
              type="button"
              onClick={handleHearAgain}
              className="w-full min-h-[56px] px-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low inline-flex items-center justify-center gap-gutter-sm font-label text-label-md cursor-pointer"
            >
              <MaterialIcon
                name="volume_up"
                className="text-[28px] text-light-primary dark:text-dark-primary"
                filled
              />
              <span>{speaking ? 'Tocando som e voz...' : 'Ouvir Novamente'}</span>
            </button>
          </article>

          <button
            type="button"
            onClick={handleConfirmTaken}
            className="w-full min-h-[84px] px-gutter-xl py-gutter-lg rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container inline-flex items-center justify-center gap-gutter-sm font-label text-label-lg cursor-pointer"
          >
            <MaterialIcon name="check_circle" className="text-[32px]" filled />
            <span>JÁ TOMEI O REMÉDIO</span>
          </button>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto w-full flex flex-col gap-gutter-lg">
          <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-primary dark:border-dark-primary rounded-xl p-gutter-xl flex flex-col items-center text-center gap-gutter-lg">
            <div className="w-24 h-24 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center">
              <MaterialIcon name="check" className="text-[56px]" filled />
            </div>
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-display text-display-lg text-light-primary dark:text-dark-primary">
                Tudo certo!
              </h2>
              <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface">
                Próximo remédio só às{' '}
                <span className="font-mono text-mono-lg tabular-nums font-bold">
                  {nextMed.time}
                </span>
                .
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {elderlyProfile.emergencyContactName} já recebeu a confirmação.
              </p>
            </div>
          </article>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <button
              type="button"
              onClick={handleUndo}
              className="min-h-[64px] px-gutter-lg rounded-md bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-2 border-light-secondary dark:border-dark-secondary inline-flex items-center justify-center gap-gutter-sm font-label text-label-md cursor-pointer"
            >
              <MaterialIcon name="undo" className="text-[24px]" />
              <span>Desfazer (Toquei sem querer)</span>
            </button>

            <button
              type="button"
              onClick={() => setScreen('web-idoso-historico')}
              className="min-h-[64px] px-gutter-lg rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md cursor-pointer"
            >
              Ver Histórico de Saúde
            </button>
          </div>
        </div>
      )}
    </WebShell>
  );
}
