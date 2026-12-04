import React, { useState } from 'react';
import {
  playMelodicChime,
  speakPortuguese,
  stopSpeaking,
  useCuidaBem,
} from '../../context/CuidaBemContext';
import { MaterialIcon } from '../shared/MaterialIcon';
import { WebShell } from './WebShell';

export function WebVincularIdosoScreen() {
  const { setScreen, setMobileAuthenticated, setMobileRole, lastSyncTime } =
    useCuidaBem();

  const [code, setCode] = useState('482915');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [linked, setLinked] = useState(false);
  const [testingVoice, setTestingVoice] = useState(false);

  const completePairing = () => {
    setErrorMsg(null);
    setMobileAuthenticated(true);
    setMobileRole('Idoso');
    playMelodicChime([523.25, 659.25, 783.99]);
    setLinked(true);
  };

  const handleCodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = code.replace(/\D/g, '');
    if (digits.length !== 6) {
      setErrorMsg('Digite os 6 números do código de pareamento.');
      return;
    }
    completePairing();
  };

  const handleTestAudio = () => {
    setTestingVoice(true);
    playMelodicChime([523.25, 659.25, 783.99]);
    setTimeout(() => {
      speakPortuguese(
        'Olá, Dona Helena! O celular está vinculado e pronto para avisar a hora dos seus remédios.',
        () => setTestingVoice(false)
      );
    }, 550);
  };

  return (
    <WebShell
      activeScreen="web-vincular-idoso"
      title="Vincular Modo Idoso"
      subtitle="Conecte o celular da Dona Helena ao painel web por código de 6 dígitos ou QR Code"
    >
      {!linked ? (
        <section className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Coluna Esquerda: QR Code gerado pelo Painel Web */}
          <article className="xl:col-span-6 h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-xl flex flex-col items-center justify-between text-center gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                QR Code para o Celular
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No aplicativo do celular da Dona Helena, toque em Vincular Modo Idoso e leia este código.
              </p>
            </div>

            <div className="w-56 h-56 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border-2 border-light-primary dark:border-dark-primary flex items-center justify-center p-gutter-md">
              <svg
                viewBox="0 0 120 120"
                className="w-40 h-40 text-light-primary dark:text-dark-primary"
                aria-label="QR Code de vínculo CuidaBem"
                role="img"
              >
                <rect x="6" y="6" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                <rect x="15" y="15" width="14" height="14" rx="2" fill="currentColor" />
                <rect x="82" y="6" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                <rect x="91" y="15" width="14" height="14" rx="2" fill="currentColor" />
                <rect x="6" y="82" width="32" height="32" rx="4" fill="none" stroke="currentColor" strokeWidth="6" />
                <rect x="15" y="91" width="14" height="14" rx="2" fill="currentColor" />
                <rect x="48" y="10" width="10" height="10" fill="currentColor" />
                <rect x="62" y="10" width="10" height="10" fill="currentColor" />
                <rect x="48" y="26" width="24" height="10" fill="currentColor" />
                <rect x="10" y="48" width="14" height="10" fill="currentColor" />
                <rect x="30" y="48" width="18" height="18" fill="currentColor" />
                <rect x="56" y="48" width="16" height="10" fill="currentColor" />
                <rect x="80" y="48" width="14" height="18" fill="currentColor" />
                <rect x="100" y="48" width="10" height="10" fill="currentColor" />
                <rect x="10" y="64" width="10" height="10" fill="currentColor" />
                <rect x="52" y="64" width="18" height="12" fill="currentColor" />
                <rect x="96" y="68" width="14" height="14" fill="currentColor" />
                <rect x="48" y="84" width="12" height="12" fill="currentColor" />
                <rect x="66" y="84" width="16" height="10" fill="currentColor" />
                <rect x="48" y="102" width="20" height="10" fill="currentColor" />
                <rect x="76" y="100" width="14" height="12" fill="currentColor" />
                <rect x="96" y="94" width="14" height="18" fill="currentColor" />
              </svg>
            </div>

            <div className="w-full rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Código de Vínculo
              </span>
              <span className="font-mono text-mono-lg tabular-nums text-light-primary dark:text-dark-primary tracking-widest">
                482 915
              </span>
            </div>
          </article>

          {/* Coluna Direita: Pareamento por Código e Teste de Áudio */}
          <form
            onSubmit={handleCodeSubmit}
            className="xl:col-span-6 h-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-xl flex flex-col justify-between gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                  Ativar Modo Idoso Agora
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Confirme o código de 6 dígitos para vincular o aparelho e ativar os lembretes com foto e voz.
                </p>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="web-codigo-vinculo"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Código de 6 dígitos
                </label>
                <input
                  id="web-codigo-vinculo"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value.replace(/\D/g, '').slice(0, 6));
                    if (errorMsg) setErrorMsg(null);
                  }}
                  className="w-full min-h-[72px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-primary dark:text-dark-primary border-2 border-light-outline dark:border-dark-outline font-mono text-display-lg tabular-nums tracking-[0.25em] text-center focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-md bg-light-error-container dark:bg-dark-error-container border border-light-error dark:border-dark-error px-gutter-md py-gutter-sm text-light-on-error-container dark:text-dark-on-error-container font-label text-label-sm"
                >
                  {errorMsg}
                </div>
              )}

              <div className="rounded-md bg-light-secondary-container dark:bg-dark-secondary-container border border-light-secondary dark:border-dark-secondary p-gutter-md flex items-center gap-gutter-sm">
                <MaterialIcon
                  name="verified_user"
                  className="text-[24px] text-light-on-secondary-container dark:text-dark-on-secondary-container shrink-0"
                  filled
                />
                <span className="font-body text-body-md text-light-on-secondary-container dark:text-dark-on-secondary-container">
                  Paciente vinculada: <strong>Dona Helena (74 anos)</strong> · Sincronizado às{' '}
                  {lastSyncTime}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={handleTestAudio}
                className="w-full min-h-[56px] px-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline hover:bg-light-surface-container dark:hover:bg-dark-surface-container inline-flex items-center justify-center gap-gutter-sm font-label text-label-md cursor-pointer"
              >
                <MaterialIcon
                  name="volume_up"
                  className="text-[24px] text-light-primary dark:text-dark-primary"
                  filled
                />
                <span>{testingVoice ? 'Falando boas-vindas...' : 'Testar Som e Voz'}</span>
              </button>

              <button
                type="submit"
                className="w-full min-h-[64px] px-gutter-xl rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container inline-flex items-center justify-center gap-gutter-sm font-label text-label-lg cursor-pointer"
              >
                <MaterialIcon name="link" className="text-[28px]" />
                <span>Vincular Modo Idoso</span>
              </button>
            </div>
          </form>
        </section>
      ) : (
        <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-primary dark:border-dark-primary rounded-xl p-gutter-xl flex flex-col items-center text-center gap-gutter-lg max-w-2xl mx-auto w-full">
          <div className="w-24 h-24 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center">
            <MaterialIcon name="phonelink_ring" className="text-[48px]" filled />
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-display text-display-lg text-light-primary dark:text-dark-primary">
              Aparelho Vinculado com Sucesso!
            </h2>
            <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface">
              O celular da Dona Helena está ativo no Modo Idoso e sincronizado com o Sistema Web.
            </p>
          </div>

          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                setMobileRole('Idoso');
                setScreen('web-idoso-medicacao');
              }}
              className="min-h-[56px] px-gutter-lg rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md inline-flex items-center justify-center gap-gutter-sm cursor-pointer"
            >
              <MaterialIcon name="elderly" className="text-[24px]" filled />
              <span>Abrir Hora da Medicação</span>
            </button>
            <button
              type="button"
              onClick={() => setLinked(false)}
              className="min-h-[56px] px-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md cursor-pointer"
            >
              Vincular Outro Aparelho
            </button>
          </div>
        </section>
      )}
    </WebShell>
  );
}
