import React, { useState } from 'react';
import {
  playMelodicChime,
  speakPortuguese,
  stopSpeaking,
  useCuidaBem,
} from '../../context/CuidaBemContext';
import { MaterialIcon } from '../shared/MaterialIcon';
import { MobileViewportFrame } from './MobileViewportFrame';

type PairingMethod = 'codigo' | 'qrcode';

export function MobileVincularIdosoScreen() {
  const { setScreen, setMobileAuthenticated, setMobileRole } = useCuidaBem();

  const [method, setMethod] = useState<PairingMethod>('codigo');
  const [code, setCode] = useState('482915');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [scanningCamera, setScanningCamera] = useState(false);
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
      setErrorMsg('Digite os 6 números do código exibido no painel do Rafael.');
      return;
    }
    completePairing();
  };

  const handleSimulateScan = () => {
    setScanningCamera(true);
    setErrorMsg(null);
    setTimeout(() => {
      setScanningCamera(false);
      completePairing();
    }, 900);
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

  const formattedDigits = code.replace(/\D/g, '').slice(0, 6);

  return (
    <MobileViewportFrame>
      <div className="flex-1 w-full px-page-margin py-gutter-lg flex flex-col justify-between gap-gutter-lg">
        {/* Top Bar Contextual */}
        <header className="flex items-center justify-between gap-gutter-sm">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              setScreen('mobile-login');
            }}
            className="min-h-[56px] px-gutter-md py-gutter-sm rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-primary/25 transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-xs cursor-pointer"
          >
            <MaterialIcon name="arrow_back" className="text-[24px]" />
            <span className="font-label text-label-md">Voltar</span>
          </button>

          <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-2 border-light-secondary dark:border-dark-secondary">
            <MaterialIcon name="elderly" className="text-[20px]" filled />
            <span className="font-label text-label-sm">Modo Idoso</span>
          </span>
        </header>

        {!linked ? (
          <main className="flex-1 flex flex-col gap-gutter-lg">
            {/* Título e Orientação */}
            <section className="flex flex-col gap-gutter-xs">
              <h1 className="font-display text-display-lg-mobile text-light-on-surface dark:text-dark-on-surface text-balance">
                Vincular Celular
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                Conecte o aparelho da Dona Helena uma única vez para receber os lembretes com foto e voz.
              </p>
            </section>

            {/* Seletor de Método: Código ou QR Code */}
            <div className="grid grid-cols-2 gap-gutter-xs p-1 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border-2 border-light-outline-variant dark:border-dark-outline-variant">
              <button
                type="button"
                onClick={() => {
                  setMethod('codigo');
                  setErrorMsg(null);
                }}
                className={`min-h-[52px] px-gutter-sm rounded-sm font-label text-label-sm inline-flex items-center justify-center gap-gutter-xs transition-colors cursor-pointer whitespace-nowrap ${
                  method === 'codigo'
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'text-light-on-surface dark:text-dark-on-surface'
                }`}
              >
                <MaterialIcon name="pin" className="text-[20px]" />
                <span>Código</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMethod('qrcode');
                  setErrorMsg(null);
                }}
                className={`min-h-[52px] px-gutter-sm rounded-sm font-label text-label-sm inline-flex items-center justify-center gap-gutter-xs transition-colors cursor-pointer whitespace-nowrap ${
                  method === 'qrcode'
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'text-light-on-surface dark:text-dark-on-surface'
                }`}
              >
                <MaterialIcon name="qr_code_scanner" className="text-[20px]" />
                <span>QR Code</span>
              </button>
            </div>

            {method === 'codigo' ? (
              <form
                onSubmit={handleCodeSubmit}
                className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md"
              >
                <div className="flex flex-col gap-gutter-xs">
                  <label
                    htmlFor="codigo-vinculo"
                    className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                  >
                    Código de 6 dígitos do Gestor
                  </label>
                  <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Peça ao Rafael o número exibido no Painel Web ou no App Gestor.
                  </p>
                </div>

                <input
                  id="codigo-vinculo"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={formattedDigits}
                  onChange={(e) => {
                    setCode(e.target.value.replace(/\D/g, '').slice(0, 6));
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="000000"
                  className="w-full min-h-[72px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-primary dark:text-dark-primary border-2 border-light-outline dark:border-dark-outline font-mono text-display-lg-mobile tabular-nums tracking-[0.25em] text-center focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />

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
                    Paciente selecionada: <strong>Dona Helena (74 anos)</strong>
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[64px] px-gutter-xl py-gutter-md rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-primary/30 transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-sm cursor-pointer"
                >
                  <MaterialIcon name="link" className="text-[28px]" />
                  <span className="font-label text-label-lg">Vincular Este Celular</span>
                </button>
              </form>
            ) : (
              <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col items-center text-center gap-gutter-md">
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Aponte a câmera para o QR Code na tela do computador do Rafael ou use o leitor abaixo.
                </p>

                {/* Moldura visual do QR Code de Pareamento */}
                <div className="w-48 h-48 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border-2 border-light-primary dark:border-dark-primary flex flex-col items-center justify-center gap-gutter-sm p-gutter-md">
                  <svg
                    viewBox="0 0 120 120"
                    className="w-32 h-32 text-light-primary dark:text-dark-primary"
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

                <span className="font-mono text-label-md tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  Código: 482 915
                </span>

                <button
                  type="button"
                  onClick={handleSimulateScan}
                  disabled={scanningCamera}
                  className="w-full min-h-[64px] px-gutter-xl py-gutter-md rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-primary/30 transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-sm cursor-pointer disabled:opacity-75"
                >
                  <MaterialIcon name="qr_code_scanner" className="text-[28px]" />
                  <span className="font-label text-label-lg">
                    {scanningCamera ? 'Lendo QR Code...' : 'Ler QR Code Agora'}
                  </span>
                </button>
              </section>
            )}
          </main>
        ) : (
          <main className="flex-1 flex flex-col justify-between gap-gutter-lg">
            <section className="flex-1 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-primary dark:border-dark-primary rounded-xl p-gutter-xl flex flex-col items-center justify-center text-center gap-gutter-md">
              <div className="w-24 h-24 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center">
                <MaterialIcon name="phonelink_ring" className="text-[48px]" filled />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <h1 className="font-display text-display-lg-mobile text-light-primary dark:text-dark-primary text-balance">
                  Celular Vinculado!
                </h1>
                <p className="font-body text-body-lg text-light-on-surface dark:text-dark-on-surface text-pretty">
                  Este aparelho agora está pronto no Modo Idoso para a Dona Helena.
                </p>
              </div>

              <div className="w-full rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs text-left">
                <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                  Configuração sincronizada
                </span>
                <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                  Gestor responsável: Rafael Silva
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Alertas com foto, toque melódico e leitura em voz alta ativos.
                </span>
              </div>

              <button
                type="button"
                onClick={handleTestAudio}
                className="w-full min-h-[56px] px-gutter-lg py-gutter-sm rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low transition-colors inline-flex items-center justify-center gap-gutter-sm cursor-pointer"
              >
                <MaterialIcon
                  name="volume_up"
                  className="text-[28px] text-light-primary dark:text-dark-primary"
                  filled
                />
                <span className="font-label text-label-md">
                  {testingVoice ? 'Falando boas-vindas...' : 'Testar Som e Voz'}
                </span>
              </button>
            </section>

            <div className="flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={() => {
                  stopSpeaking();
                  setScreen('mobile-idoso-medicacao');
                }}
                className="w-full min-h-[64px] px-gutter-xl py-gutter-md rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container transition-colors inline-flex items-center justify-center gap-gutter-sm cursor-pointer"
              >
                <MaterialIcon name="medication" className="text-[28px]" filled />
                <span className="font-label text-label-lg">Abrir Hora da Medicação</span>
              </button>

              <button
                type="button"
                onClick={() => setLinked(false)}
                className="w-full min-h-[56px] px-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md cursor-pointer"
              >
                Vincular Outro Código
              </button>
            </div>
          </main>
        )}
      </div>
    </MobileViewportFrame>
  );
}
