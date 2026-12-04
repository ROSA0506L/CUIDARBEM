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
import { WebShell } from './WebShell';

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

export function WebCadastroIdosoScreen() {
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
      setErrorMsg('Informe o nome completo do idoso e o contato de emergência.');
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
    <WebShell
      activeScreen="web-cadastro-idoso"
      title="Cadastro do Idoso"
      subtitle="Informações pessoais, histórico clínico, alergias e contatos de emergência sincronizados com toda a equipe"
    >
      {savedNotice && (
        <div
          role="status"
          className="rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary p-gutter-md flex flex-wrap items-center justify-between gap-gutter-md"
        >
          <div className="flex items-center gap-gutter-sm">
            <MaterialIcon name="check_circle" className="text-[24px]" filled />
            <span className="font-label text-label-md">
              Cadastro de {form.displayName || form.fullName} salvo e sincronizado com Cuidador e App Idoso!
            </span>
          </div>
          <button
            type="button"
            onClick={() => setScreen('web-vincular-idoso')}
            className="min-h-[44px] px-gutter-md rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface font-label text-label-sm cursor-pointer whitespace-nowrap"
          >
            Vincular Celular
          </button>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl bg-light-error-container dark:bg-dark-error-container border-2 border-light-error dark:border-dark-error text-light-on-error-container dark:text-dark-on-error-container p-gutter-md font-label text-label-md"
        >
          {errorMsg}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 xl:grid-cols-12 gap-gutter-lg items-start"
      >
        {/* Coluna Esquerda: Formulário Estruturado */}
        <div className="xl:col-span-8 flex flex-col gap-gutter-lg">
          {/* Seção 1: Identificação e Contato */}
          <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              01. Identificação e Dados Pessoais
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="cad-fullname"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Nome completo do idoso
                </label>
                <input
                  id="cad-fullname"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="cad-displayname"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Como prefere ser chamada(o) no App
                </label>
                <input
                  id="cad-displayname"
                  type="text"
                  required
                  value={form.displayName}
                  onChange={(e) => setForm({ ...form, displayName: e.target.value })}
                  placeholder="Ex.: Dona Helena"
                  className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="cad-birth"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Data de nascimento
                </label>
                <input
                  id="cad-birth"
                  type="date"
                  value={form.birthDate}
                  onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                  className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-mono text-body-md tabular-nums focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="cad-cpf"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  CPF
                </label>
                <input
                  id="cad-cpf"
                  type="text"
                  value={form.cpf}
                  onChange={(e) => setForm({ ...form, cpf: e.target.value })}
                  className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-mono text-body-md tabular-nums focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="cad-phone"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Telefone do idoso
                </label>
                <input
                  id="cad-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-mono text-body-md tabular-nums focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="cad-blood"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Tipo sanguíneo
                </label>
                <select
                  id="cad-blood"
                  value={form.bloodType}
                  onChange={(e) =>
                    setForm({ ...form, bloodType: e.target.value as BloodType })
                  }
                  className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-mono text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                >
                  {BLOOD_TYPES.map((bt) => (
                    <option key={bt} value={bt}>
                      {bt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="cad-weight"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Peso (kg)
                </label>
                <input
                  id="cad-weight"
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
                  htmlFor="cad-height"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Altura (cm)
                </label>
                <input
                  id="cad-height"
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
                htmlFor="cad-address"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Endereço residencial
              </label>
              <input
                id="cad-address"
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>
          </section>

          {/* Seção 2: Saúde, Alergias e Mobilidade */}
          <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              02. Histórico Clínico, Alergias e Rotina
            </h2>

            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Condições de saúde acompanhadas
              </span>
              <div className="flex flex-wrap gap-gutter-xs">
                {allConditions.map((cond) => {
                  const selected = form.conditions.includes(cond);
                  return (
                    <button
                      key={cond}
                      type="button"
                      onClick={() => toggleCondition(cond)}
                      className={`min-h-[44px] px-gutter-md rounded-md font-label text-label-sm border-2 transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap ${
                        selected
                          ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                          : 'bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary'
                      }`}
                    >
                      <MaterialIcon
                        name={selected ? 'check_circle' : 'add'}
                        className="text-[18px]"
                        filled={selected}
                      />
                      <span>{cond}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-gutter-sm mt-1">
                <input
                  type="text"
                  value={newCondition}
                  onChange={(e) => setNewCondition(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddCondition();
                    }
                  }}
                  placeholder="Adicionar outra condição (ex.: Artrose)"
                  className="flex-1 min-h-[48px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddCondition}
                  className="min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-label text-label-sm cursor-pointer whitespace-nowrap"
                >
                  Adicionar
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="cad-allergies"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Alergias a medicamentos ou alimentos
              </label>
              <input
                id="cad-allergies"
                type="text"
                value={form.allergies}
                onChange={(e) => setForm({ ...form, allergies: e.target.value })}
                placeholder="Ex.: Nenhuma alergia conhecida ou listar substâncias"
                className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="cad-mobility"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Grau de mobilidade
                </label>
                <select
                  id="cad-mobility"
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
                  htmlFor="cad-cognitive"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Orientação e cognição
                </label>
                <select
                  id="cad-cognitive"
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
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="cad-diet"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Restrições alimentares e hidratação
              </label>
              <textarea
                id="cad-diet"
                rows={2}
                value={form.dietNotes}
                onChange={(e) => setForm({ ...form, dietNotes: e.target.value })}
                className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>
          </section>

          {/* Seção 3: Emergência, Médico e Orientações */}
          <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              03. Rede de Apoio, Médico e Emergência
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="cad-em-name"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Contato de emergência
                </label>
                <input
                  id="cad-em-name"
                  type="text"
                  required
                  value={form.emergencyContactName}
                  onChange={(e) =>
                    setForm({ ...form, emergencyContactName: e.target.value })
                  }
                  className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="cad-em-rel"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Parentesco
                </label>
                <input
                  id="cad-em-rel"
                  type="text"
                  value={form.emergencyContactRelation}
                  onChange={(e) =>
                    setForm({ ...form, emergencyContactRelation: e.target.value })
                  }
                  className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="cad-em-phone"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Telefone de emergência
                </label>
                <input
                  id="cad-em-phone"
                  type="tel"
                  required
                  value={form.emergencyContactPhone}
                  onChange={(e) =>
                    setForm({ ...form, emergencyContactPhone: e.target.value })
                  }
                  className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-mono text-body-md tabular-nums focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="cad-doctor"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Médico de referência
                </label>
                <input
                  id="cad-doctor"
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
                  htmlFor="cad-plan"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Convênio médico / Cartão SUS
                </label>
                <input
                  id="cad-plan"
                  type="text"
                  value={form.healthPlan}
                  onChange={(e) => setForm({ ...form, healthPlan: e.target.value })}
                  className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="cad-hospital"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Hospital de preferência em urgências
              </label>
              <input
                id="cad-hospital"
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
                htmlFor="cad-carenotes"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Orientações práticas para a cuidadora
              </label>
              <textarea
                id="cad-carenotes"
                rows={2}
                value={form.caregiverNotes}
                onChange={(e) =>
                  setForm({ ...form, caregiverNotes: e.target.value })
                }
                className="p-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-end gap-gutter-md pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
              <button
                type="button"
                onClick={() => {
                  setForm(elderlyProfile);
                  setErrorMsg(null);
                }}
                className="min-h-[56px] px-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md cursor-pointer whitespace-nowrap"
              >
                Descartar alterações
              </button>
              <button
                type="submit"
                className="min-h-[56px] px-gutter-xl rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container font-label text-label-md inline-flex items-center gap-gutter-sm cursor-pointer whitespace-nowrap"
              >
                <MaterialIcon name="save" className="text-[22px]" filled />
                <span>Salvar Cadastro do Idoso</span>
              </button>
            </div>
          </section>
        </div>

        {/* Coluna Direita: Ficha Resumida de Consulta Rápida */}
        <aside className="xl:col-span-4 flex flex-col gap-gutter-lg">
          <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-primary dark:border-dark-primary rounded-xl p-gutter-xl flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-md">
              <div className="w-16 h-16 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
                <MaterialIcon name="elderly" className="text-[36px]" filled />
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                  Ficha Ativa
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                  {form.displayName || form.fullName}
                </h2>
                <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {form.fullName} · {previewAge} anos
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Sangue
                </span>
                <span className="font-mono text-mono-lg tabular-nums text-light-primary dark:text-dark-primary">
                  {form.bloodType}
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Peso
                </span>
                <span className="font-mono text-mono-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  {form.weightKg} kg
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Altura
                </span>
                <span className="font-mono text-mono-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">
                  {form.heightCm} cm
                </span>
              </div>
            </div>

            {form.allergies.trim() && (
              <div
                role="alert"
                className="rounded-md bg-light-error-container dark:bg-dark-error-container border border-light-error dark:border-dark-error p-gutter-md flex flex-col gap-gutter-xs"
              >
                <span className="font-label text-label-sm text-light-on-error-container dark:text-dark-on-error-container flex items-center gap-1.5">
                  <MaterialIcon name="warning" className="text-[18px]" filled />
                  <span>Alerta de Alergia</span>
                </span>
                <span className="font-body text-body-md text-light-on-error-container dark:text-dark-on-error-container">
                  {form.allergies}
                </span>
              </div>
            )}

            <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant dark:border-dark-outline-variant">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Condições ({form.conditions.length})
              </span>
              <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                {form.conditions.length > 0
                  ? form.conditions.join(' · ')
                  : 'Nenhuma condição registrada'}
              </p>
            </div>

            <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant dark:border-dark-outline-variant">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Emergência ({form.emergencyContactRelation})
              </span>
              <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                {form.emergencyContactName}
              </span>
              <span className="font-mono text-label-md tabular-nums text-light-primary dark:text-dark-primary">
                {form.emergencyContactPhone}
              </span>
            </div>

            <div className="flex flex-col gap-gutter-xs pt-gutter-xs border-t border-light-outline-variant dark:border-dark-outline-variant">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Médico e Hospital
              </span>
              <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
                {form.primaryDoctor}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {form.preferredHospital}
              </p>
            </div>

            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              Última atualização: {elderlyProfile.updatedAt}
            </span>
          </section>
        </aside>
      </form>
    </WebShell>
  );
}
