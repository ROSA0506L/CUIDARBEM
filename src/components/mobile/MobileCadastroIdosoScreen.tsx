import React, { useEffect, useState } from 'react';
import {
  calculateAgeFromBirthDate,
  useCuidaBem,
} from '../../context/CuidaBemContext';
import type {
  BloodType,
  CognitiveStatus,
  ElderlyProfile,
  MobilityLevel,
} from '../../types/cuidabem';
import { MaterialIcon } from '../shared/MaterialIcon';
import { MobileSubpageShell } from './MobileSubpageShell';
import { MobileViewportFrame } from './MobileViewportFrame';

const BLOOD_TYPES: BloodType[] = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const MOBILITY_OPTIONS: MobilityLevel[] = [
  'Independente',
  'Caminha com apoio leve',
  'Cadeira de rodas',
  'Acamado(a)',
];

const COGNITIVE_OPTIONS: CognitiveStatus[] = [
  'Lúcida e orientada',
  'Esquecimento leve',
  'Demência / Alzheimer',
  'Requer supervisão constante',
];

const COMMON_CONDITIONS = [
  'Hipertensão Arterial',
  'Diabetes Tipo 2',
  'Dislipidemia',
  'Osteoporose',
  'Arritmia Cardíaca',
  'Hipotireoidismo',
];

export function MobileCadastroIdosoScreen() {
  const { elderlyProfile, updateElderlyProfile, setScreen } = useCuidaBem();
  const [form, setForm] = useState<ElderlyProfile>(elderlyProfile);
  const [newCondition, setNewCondition] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setForm(elderlyProfile);
  }, [elderlyProfile]);

  const previewAge = calculateAgeFromBirthDate(form.birthDate, form.age);

  const toggleCondition = (cond: string) => {
    setForm((prev) => {
      const exists = prev.conditions.includes(cond);
      return {
        ...prev,
        conditions: exists
          ? prev.conditions.filter((c) => c !== cond)
          : [...prev.conditions, cond],
      };
    });
  };

  const handleAddCondition = () => {
    const clean = newCondition.trim();
    if (!clean) return;
    if (!form.conditions.includes(clean)) {
      setForm((prev) => ({ ...prev, conditions: [...prev.conditions, clean] }));
    }
    setNewCondition('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.emergencyContactName.trim()) {
      setErrorMsg('Preencha o nome completo do idoso e o contato de emergência.');
      return;
    }
    setErrorMsg(null);
    updateElderlyProfile(form);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 4000);
  };

  const allConditions = Array.from(
    new Set([...COMMON_CONDITIONS, ...form.conditions])
  );

  return (
    <MobileViewportFrame>
      <MobileSubpageShell
        activeTab="mobile-cadastro-idoso"
        title="Cadastro do Idoso"
        subtitle="Dados pessoais, histórico clínico, alergias e emergência"
      >
        {/* Cartão de Resumo Rápido */}
        <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-primary dark:border-dark-primary rounded-xl p-gutter-lg flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-md">
            <div className="w-12 h-12 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
              <MaterialIcon name="elderly" className="text-[28px]" filled />
            </div>
            <div className="flex flex-col">
              <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                {form.displayName || form.fullName}
              </h2>
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {previewAge} anos · Sangue {form.bloodType} · {form.weightKg} kg
              </span>
            </div>
          </div>

          {form.allergies.trim() && (
            <div
              role="alert"
              className="rounded-md bg-light-error-container dark:bg-dark-error-container border border-light-error dark:border-dark-error p-gutter-sm font-label text-label-sm text-light-on-error-container dark:text-dark-on-error-container flex items-start gap-gutter-xs"
            >
              <MaterialIcon name="warning" className="text-[18px] shrink-0 mt-0.5" filled />
              <span>Alergias: {form.allergies}</span>
            </div>
          )}
        </section>

        {savedNotice && (
          <div
            role="status"
            className="rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary p-gutter-md flex flex-col gap-gutter-xs"
          >
            <div className="flex items-center gap-gutter-xs font-label text-label-md">
              <MaterialIcon name="check_circle" className="text-[22px]" filled />
              <span>Cadastro salvo e sincronizado!</span>
            </div>
            <button
              type="button"
              onClick={() => setScreen('mobile-vincular-idoso')}
              className="self-start min-h-[44px] px-gutter-md rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface font-label text-label-sm cursor-pointer"
            >
              Vincular Celular do Idoso
            </button>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="rounded-md bg-light-error-container dark:bg-dark-error-container border border-light-error dark:border-dark-error p-gutter-md text-light-on-error-container dark:text-dark-on-error-container font-label text-label-sm"
          >
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-lg">
          {/* Bloco 1: Identificação */}
          <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              01. Dados Pessoais
            </h2>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="mob-fullname"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Nome completo
              </label>
              <input
                id="mob-fullname"
                type="text"
                required
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="mob-displayname"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Nome no aplicativo
              </label>
              <input
                id="mob-displayname"
                type="text"
                required
                value={form.displayName}
                onChange={(e) => setForm({ ...form, displayName: e.target.value })}
                className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="mob-birth"
                  className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
                >
                  Nascimento
                </label>
                <input
                  id="mob-birth"
                  type="date"
                  value={form.birthDate}
                  onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                  className="min-h-[56px] px-gutter-sm rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-mono text-body-md tabular-nums focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="mob-blood"
                  className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
                >
                  Tipo sanguíneo
                </label>
                <select
                  id="mob-blood"
                  value={form.bloodType}
                  onChange={(e) =>
                    setForm({ ...form, bloodType: e.target.value as BloodType })
                  }
                  className="min-h-[56px] px-gutter-sm rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-mono text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                >
                  {BLOOD_TYPES.map((bt) => (
                    <option key={bt} value={bt}>
                      {bt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="mob-weight"
                  className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
                >
                  Peso (kg)
                </label>
                <input
                  id="mob-weight"
                  type="number"
                  min={20}
                  max={250}
                  value={form.weightKg}
                  onChange={(e) => setForm({ ...form, weightKg: e.target.value })}
                  className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-mono text-body-md tabular-nums focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="mob-height"
                  className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
                >
                  Altura (cm)
                </label>
                <input
                  id="mob-height"
                  type="number"
                  min={100}
                  max={230}
                  value={form.heightCm}
                  onChange={(e) => setForm({ ...form, heightCm: e.target.value })}
                  className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-mono text-body-md tabular-nums focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="mob-cpf"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                CPF
              </label>
              <input
                id="mob-cpf"
                type="text"
                value={form.cpf}
                onChange={(e) => setForm({ ...form, cpf: e.target.value })}
                className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-mono text-body-md tabular-nums focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="mob-phone"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Telefone do idoso
              </label>
              <input
                id="mob-phone"
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-mono text-body-md tabular-nums focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="mob-address"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Endereço
              </label>
              <input
                id="mob-address"
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>
          </section>

          {/* Bloco 2: Histórico Clínico */}
          <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              02. Saúde e Alergias
            </h2>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Condições de saúde
              </span>
              <div className="flex flex-wrap gap-gutter-xs">
                {allConditions.map((cond) => {
                  const selected = form.conditions.includes(cond);
                  return (
                    <button
                      key={cond}
                      type="button"
                      onClick={() => toggleCondition(cond)}
                      className={`min-h-[44px] px-gutter-sm rounded-md font-label text-label-sm border-2 transition-colors cursor-pointer inline-flex items-center gap-1 ${
                        selected
                          ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                          : 'bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant'
                      }`}
                    >
                      <MaterialIcon
                        name={selected ? 'check_circle' : 'add'}
                        className="text-[16px]"
                        filled={selected}
                      />
                      <span>{cond}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-gutter-xs mt-1">
                <input
                  type="text"
                  value={newCondition}
                  onChange={(e) => setNewCondition(e.target.value)}
                  placeholder="Outra condição..."
                  className="flex-1 min-h-[48px] px-gutter-sm rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddCondition}
                  className="min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-label text-label-sm cursor-pointer whitespace-nowrap"
                >
                  Incluir
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="mob-allergies"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Alergias
              </label>
              <input
                id="mob-allergies"
                type="text"
                value={form.allergies}
                onChange={(e) => setForm({ ...form, allergies: e.target.value })}
                className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="mob-mobility"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Mobilidade
              </label>
              <select
                id="mob-mobility"
                value={form.mobility}
                onChange={(e) =>
                  setForm({ ...form, mobility: e.target.value as MobilityLevel })
                }
                className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              >
                {MOBILITY_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="mob-cognitive"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Estado cognitivo
              </label>
              <select
                id="mob-cognitive"
                value={form.cognitiveStatus}
                onChange={(e) =>
                  setForm({
                    ...form,
                    cognitiveStatus: e.target.value as CognitiveStatus,
                  })
                }
                className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              >
                {COGNITIVE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="mob-diet"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Alimentação e hidratação
              </label>
              <textarea
                id="mob-diet"
                rows={2}
                value={form.dietNotes}
                onChange={(e) => setForm({ ...form, dietNotes: e.target.value })}
                className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>
          </section>

          {/* Bloco 3: Emergência e Médico */}
          <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              03. Emergência e Médico
            </h2>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="mob-em-name"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Contato de emergência
              </label>
              <input
                id="mob-em-name"
                type="text"
                required
                value={form.emergencyContactName}
                onChange={(e) =>
                  setForm({ ...form, emergencyContactName: e.target.value })
                }
                className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="mob-em-rel"
                  className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
                >
                  Parentesco
                </label>
                <input
                  id="mob-em-rel"
                  type="text"
                  value={form.emergencyContactRelation}
                  onChange={(e) =>
                    setForm({ ...form, emergencyContactRelation: e.target.value })
                  }
                  className="min-h-[56px] px-gutter-sm rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="mob-em-phone"
                  className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface"
                >
                  Telefone
                </label>
                <input
                  id="mob-em-phone"
                  type="tel"
                  required
                  value={form.emergencyContactPhone}
                  onChange={(e) =>
                    setForm({ ...form, emergencyContactPhone: e.target.value })
                  }
                  className="min-h-[56px] px-gutter-sm rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-mono text-body-md tabular-nums focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="mob-doctor"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Médico de referência
              </label>
              <input
                id="mob-doctor"
                type="text"
                value={form.primaryDoctor}
                onChange={(e) =>
                  setForm({ ...form, primaryDoctor: e.target.value })
                }
                className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="mob-plan"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Convênio / SUS
              </label>
              <input
                id="mob-plan"
                type="text"
                value={form.healthPlan}
                onChange={(e) => setForm({ ...form, healthPlan: e.target.value })}
                className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="mob-hospital"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Hospital de preferência
              </label>
              <input
                id="mob-hospital"
                type="text"
                value={form.preferredHospital}
                onChange={(e) =>
                  setForm({ ...form, preferredHospital: e.target.value })
                }
                className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="mob-carenotes"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Orientações para cuidadora
              </label>
              <textarea
                id="mob-carenotes"
                rows={2}
                value={form.caregiverNotes}
                onChange={(e) =>
                  setForm({ ...form, caregiverNotes: e.target.value })
                }
                className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>
          </section>

          <button
            type="submit"
            className="w-full min-h-[64px] px-gutter-xl rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm cursor-pointer"
          >
            <MaterialIcon name="save" className="text-[26px]" filled />
            <span>Salvar Cadastro do Idoso</span>
          </button>
        </form>
      </MobileSubpageShell>
    </MobileViewportFrame>
  );
}
