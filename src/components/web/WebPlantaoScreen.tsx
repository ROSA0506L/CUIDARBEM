import React, { useState } from 'react';
import { useCuidaBem } from '../../context/CuidaBemContext';
import { MaterialIcon } from '../shared/MaterialIcon';
import { WebShell } from './WebShell';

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

export function WebPlantaoScreen() {
  const {
    elderlyProfile,
    auditLog,
    recordVitalSign,
    recordObservation,
    signShiftHandover,
  } = useCuidaBem();

  const [selectedPressure, setSelectedPressure] = useState('Pressão 120/80 mmHg');
  const [selectedGlucose, setSelectedGlucose] = useState('');
  const [customObs, setCustomObs] = useState('');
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

  const handleCustomObsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customObs.trim()) return;
    recordObservation(customObs.trim());
    setCustomObs('');
    showToast('Observação personalizada salva no turno!');
  };

  const handleSignShift = () => {
    signShiftHandover();
    showToast('Plantão assinado e sincronizado!');
  };

  return (
    <WebShell
      activeScreen="web-plantao"
      title="Prontuário e Plantão"
      subtitle="Registro rápido da cuidadora Sônia (07h–19h) com histórico cronológico auditável"
    >
      {/* Indicador Offline-First e Toast */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-md">
        <span
          role="status"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary"
        >
          <MaterialIcon name="cloud_done" className="text-[20px]" filled />
          <span className="font-label text-label-sm">Salvo offline e sincronizado</span>
        </span>

        {toastMsg && (
          <div
            role="status"
            className="bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary rounded-md px-gutter-md py-gutter-xs flex items-center gap-gutter-sm"
          >
            <MaterialIcon name="check_circle" className="text-[20px]" filled />
            <span className="font-label text-label-sm">{toastMsg}</span>
          </div>
        )}
      </div>

      {/* Ficha Clínica de Consulta Rápida da Cuidadora */}
      <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
            Paciente · Sangue {elderlyProfile.bloodType}
          </span>
          <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            {elderlyProfile.fullName} ({elderlyProfile.age} anos)
          </span>
          <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {elderlyProfile.mobility} · {elderlyProfile.cognitiveStatus}
          </span>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-error dark:text-dark-error">
            Alergias e Cuidados
          </span>
          <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
            {elderlyProfile.allergies || 'Sem alergias registradas'}
          </span>
          <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {elderlyProfile.caregiverNotes}
          </span>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Emergência ({elderlyProfile.emergencyContactRelation})
          </span>
          <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            {elderlyProfile.emergencyContactName}
          </span>
          <span className="font-mono text-label-md tabular-nums text-light-primary dark:text-dark-primary">
            {elderlyProfile.emergencyContactPhone}
          </span>
        </div>
      </section>

      {/* Grade principal: Sinais + Plantão | Histórico Auditável */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-start">
        {/* Coluna Esquerda: Registro por toque + Passagem de Plantão */}
        <div className="xl:col-span-7 flex flex-col gap-gutter-lg">
          {/* Registrar Sinais Vitais */}
          <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Registrar Sinais Vitais
            </h2>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Pressão Arterial (mmHg)
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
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

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Glicemia Capilar (mg/dL)
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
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
          </article>

          {/* Passagem de Plantão */}
          <article className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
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

            <form onSubmit={handleCustomObsSubmit} className="flex gap-gutter-sm">
              <input
                type="text"
                value={customObs}
                onChange={(e) => setCustomObs(e.target.value)}
                placeholder="Adicionar anotação livre do turno..."
                className="flex-1 min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[56px] px-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-label text-label-md cursor-pointer"
              >
                Registrar
              </button>
            </form>

            <button
              type="button"
              onClick={handleSignShift}
              className="w-full min-h-[64px] px-gutter-xl py-gutter-md rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container inline-flex items-center justify-center gap-gutter-sm font-label text-label-lg cursor-pointer"
            >
              <MaterialIcon name="assignment_turned_in" className="text-[28px]" filled />
              <span>Assinar Plantão</span>
            </button>
          </article>
        </div>

        {/* Coluna Direita: Histórico Cronológico Auditável */}
        <div className="xl:col-span-5 flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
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
        </div>
      </section>
    </WebShell>
  );
}
