import React, { useState } from 'react';
import { useCuidaBem } from '../../context/CuidaBemContext';
import { MaterialIcon } from '../shared/MaterialIcon';
import { MobileCuidadorShell } from './MobileCuidadorShell';
import { MobileViewportFrame } from './MobileViewportFrame';

const PRESSURE_OPTIONS = [
  { label: '110/70', value: 'Pressão 110/70 mmHg' },
  { label: '120/80', value: 'Pressão 120/80 mmHg' },
  { label: '130/80', value: 'Pressão 130/80 mmHg' },
  { label: '140/90', value: 'Pressão 140/90 mmHg' },
];

const GLUCOSE_OPTIONS = [
  { label: '85 mg/dL', value: 'Glicemia 85 mg/dL' },
  { label: '96 mg/dL', value: 'Glicemia 96 mg/dL' },
  { label: '110 mg/dL', value: 'Glicemia 110 mg/dL' },
  { label: '135 mg/dL', value: 'Glicemia 135 mg/dL' },
];

const OBS_OPTIONS = [
  'Aceitou bem a alimentação',
  'Boa hidratação no período',
  'Sem queixas ou tonturas',
];

export function MobileCuidadorProntuarioScreen() {
  const {
    elderlyProfile,
    auditLog,
    recordVitalSign,
    recordObservation,
    signShiftHandover,
  } = useCuidaBem();

  const [selectedPressure, setSelectedPressure] = useState('Pressão 120/80 mmHg');
  const [selectedGlucose, setSelectedGlucose] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const handleVitalClick = (value: string, isPressure: boolean) => {
    if (isPressure) {
      setSelectedPressure(value);
    } else {
      setSelectedGlucose(value);
    }
    recordVitalSign(value);
    showToast(`${value} salvo no prontuário!`);
  };

  const handleObsClick = (obs: string) => {
    recordObservation(obs);
    showToast('Observação adicionada ao turno!');
  };

  const handleSignShift = () => {
    signShiftHandover();
    showToast('Plantão assinado e sincronizado!');
  };

  return (
    <MobileViewportFrame>
      <MobileCuidadorShell
        activeTab="mobile-cuidador-prontuario"
        title="Prontuário Diário"
        subtitle={`Paciente: ${elderlyProfile.displayName} · Turno: Sônia (07h–19h)`}
      >
        {/* Ficha Clínica Resumida */}
        <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-md flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
              Ficha · Sangue {elderlyProfile.bloodType}
            </span>
            <span className="font-mono text-label-sm tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {elderlyProfile.emergencyContactPhone}
            </span>
          </div>
          <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
            {elderlyProfile.mobility} · Alergias:{' '}
            <strong>{elderlyProfile.allergies || 'Nenhuma'}</strong>
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {elderlyProfile.caregiverNotes}
          </p>
        </section>
        {/* Feedback visual imediato de registro salvo */}
        {toastMsg && (
          <div
            role="status"
            className="bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary rounded-md px-gutter-md py-gutter-sm flex items-center gap-gutter-sm"
          >
            <MaterialIcon name="check_circle" className="text-[24px] shrink-0" filled />
            <span className="font-label text-label-md">{toastMsg}</span>
          </div>
        )}

        {/* Seção 1: Seleção Rápida de Sinais Vitais */}
        <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Registrar Sinais Vitais
          </h2>

          {/* Pressão Arterial por toque */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Pressão Arterial (mmHg)
            </span>
            <div className="grid grid-cols-2 gap-gutter-sm">
              {PRESSURE_OPTIONS.map((opt) => {
                const isActive = selectedPressure === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleVitalClick(opt.value, true)}
                    className={`min-h-[56px] px-gutter-sm rounded-md font-mono text-label-md tabular-nums cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-light-primary dark:border-dark-primary'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Glicemia por toque */}
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
              Glicemia Capilar (mg/dL)
            </span>
            <div className="grid grid-cols-2 gap-gutter-sm">
              {GLUCOSE_OPTIONS.map((opt) => {
                const isActive = selectedGlucose === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleVitalClick(opt.value, false)}
                    className={`min-h-[56px] px-gutter-sm rounded-md font-mono text-label-md tabular-nums cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-light-primary dark:border-dark-primary'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Seção 2: Passagem de Plantão */}
        <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Passagem de Plantão
          </h2>

          <div className="grid grid-cols-1 gap-gutter-sm">
            {OBS_OPTIONS.map((obs) => (
              <button
                key={obs}
                type="button"
                onClick={() => handleObsClick(obs)}
                className="min-h-[56px] px-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary font-body text-body-md text-left flex items-center justify-between cursor-pointer transition-colors"
              >
                <span>{obs}</span>
                <MaterialIcon
                  name="add_circle"
                  className="text-[24px] text-light-primary dark:text-dark-primary shrink-0"
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleSignShift}
            className="w-full min-h-[64px] px-gutter-xl py-gutter-md rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-primary/30 active:scale-[0.99] transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-sm cursor-pointer"
          >
            <MaterialIcon name="assignment_turned_in" className="text-[28px]" filled />
            <span className="font-label text-label-lg">Assinar Plantão</span>
          </button>
        </section>

        {/* Seção 3: Histórico Cronológico Auditável */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            Histórico Auditável
          </h2>

          <div className="grid grid-cols-1 gap-gutter-md">
            {auditLog.map((entry) => (
              <article
                key={entry.id}
                className={`bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 ${
                  entry.highlighted
                    ? 'border-light-primary dark:border-dark-primary'
                    : 'border-light-outline-variant dark:border-dark-outline-variant'
                } rounded-xl p-gutter-lg flex flex-col gap-gutter-xs`}
              >
                <header className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                    {entry.title}
                  </h3>
                  <span className="font-mono text-mono-lg tabular-nums text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {entry.time}
                  </span>
                </header>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {entry.subtitle}
                </p>
              </article>
            ))}
          </div>
        </section>
      </MobileCuidadorShell>
    </MobileViewportFrame>
  );
}
