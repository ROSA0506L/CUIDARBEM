import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type {
  AppScreen,
  AuditLogEntry,
  ElderlyProfile,
  Medication,
  MobileRole,
  VitalRecord,
} from '../types/cuidabem';

export const LOSARTANA_IMAGE_URL =
  '/src/assets/images/losartana_caixa_comprimido_1796409642033.jpg';

const INITIAL_ELDERLY_PROFILE: ElderlyProfile = {
  fullName: 'Helena Silva',
  displayName: 'Dona Helena',
  birthDate: '1952-04-18',
  age: 74,
  cpf: '248.910.374-52',
  bloodType: 'O+',
  weightKg: '64',
  heightCm: '160',
  phone: '(11) 98412-3340',
  address: 'Rua das Acácias, 240 · Jardim Paulista, São Paulo - SP',
  conditions: ['Hipertensão Arterial', 'Diabetes Tipo 2', 'Dislipidemia'],
  allergies: 'Dipirona e medicamentos à base de Sulfa',
  mobility: 'Caminha com apoio leve',
  cognitiveStatus: 'Lúcida e orientada',
  dietNotes: 'Dieta hipossódica, baixo açúcar e hidratação fracionada ao longo do dia.',
  emergencyContactName: 'Rafael Silva',
  emergencyContactRelation: 'Filho (Gestor)',
  emergencyContactPhone: '(11) 99123-4567',
  primaryDoctor: 'Dr. Carlos Mendes · Geriatria / Cardiologia',
  healthPlan: 'Unimed Senior · Cart. 0049 8812 3301',
  preferredHospital: 'Hospital Santa Catarina (Av. Paulista, 200)',
  caregiverNotes: 'Prefere tomar os comprimidos com um copo cheio de água após as refeições.',
  updatedAt: 'Hoje · 08h15',
};

const INITIAL_MEDICATIONS: Medication[] = [
  {
    id: 'losartana',
    name: 'Losartana 50mg',
    time: '08h00',
    periodLabel: 'Manhã (08h00)',
    dosageSummary: '1 comp. após o café',
    voiceInstruction: 'Tomar 1 comprimido após o café da manhã.',
    stockCurrent: 29,
    stockTotal: 30,
    status: 'taken',
    takenAt: '08h02',
    adherencePercent: 98,
    imageUrl: LOSARTANA_IMAGE_URL,
    imageAlt: 'Caixa de Losartana 50mg ao lado de um comprimido branco pequeno',
  },
  {
    id: 'vitamina-d',
    name: 'Vitamina D 1000UI',
    time: '12h00',
    periodLabel: 'Almoço (12h00)',
    dosageSummary: '1 cápsula no almoço',
    voiceInstruction: 'Tomar 1 cápsula junto com o almoço.',
    stockCurrent: 22,
    stockTotal: 30,
    status: 'late',
    lateMinutes: 32,
    adherencePercent: 92,
  },
  {
    id: 'metformina',
    name: 'Metformina 850mg',
    time: '14h00',
    periodLabel: 'Tarde (14h00)',
    dosageSummary: '1 comp. após o almoço',
    voiceInstruction: 'Tomar 1 comprimido após o almoço.',
    stockCurrent: 18,
    stockTotal: 30,
    status: 'pending',
    adherencePercent: 95,
  },
  {
    id: 'sinvastatina',
    name: 'Sinvastatina 20mg',
    time: '21h00',
    periodLabel: 'Noite (21h00)',
    dosageSummary: '1 comp. antes de dormir',
    voiceInstruction: 'Tomar 1 comprimido antes de dormir.',
    stockCurrent: 4,
    stockTotal: 30,
    status: 'scheduled',
    adherencePercent: 98,
    lowStockNote: 'Restam apenas 4 comprimidos na caixa atual (dura até domingo).',
  },
];

const INITIAL_VITALS: VitalRecord[] = [
  {
    id: 'v-1',
    dateTimeLabel: 'Hoje · 08h15',
    indicator: 'Pressão Arterial',
    measurement: '120/80 mmHg',
    numericValue: '120/80',
    unit: 'mmHg',
    note: 'Aferida hoje às 08h15 por Sônia',
    responsible: 'Sônia (Cuidadora)',
    classification: 'Normal',
  },
  {
    id: 'v-2',
    dateTimeLabel: 'Hoje · 07h40',
    indicator: 'Glicemia Capilar',
    measurement: '96 mg/dL',
    numericValue: '96',
    unit: 'mg/dL',
    note: 'Em jejum · hoje às 07h40 por Sônia',
    responsible: 'Sônia (Cuidadora)',
    classification: 'Normal',
  },
  {
    id: 'v-3',
    dateTimeLabel: 'Ontem · 19h10',
    indicator: 'Pressão Arterial',
    measurement: '138/86 mmHg',
    numericValue: '138/86',
    unit: 'mmHg',
    note: 'Ontem à noite por Rafael',
    responsible: 'Rafael (Familiar)',
    classification: 'Atenção leve',
  },
  {
    id: 'v-4',
    dateTimeLabel: 'Ontem · 08h05',
    indicator: 'Glicemia Capilar',
    measurement: '99 mg/dL',
    numericValue: '99',
    unit: 'mg/dL',
    note: 'Em jejum · ontem às 08h05 por Sônia',
    responsible: 'Sônia (Cuidadora)',
    classification: 'Normal',
  },
];

const INITIAL_AUDIT_LOG: AuditLogEntry[] = [
  {
    id: 'log-1',
    title: 'Pressão 120/80',
    time: '08h15',
    subtitle: 'Assinado por Sônia · Sincronizado',
  },
  {
    id: 'log-2',
    title: 'Losartana 50mg',
    time: '08h02',
    subtitle: 'Administrada após café · Confirmada',
  },
];

const INITIAL_SHIFT_NOTE = {
  author: 'Sônia',
  time: '08h30',
  text: 'Aceitou bem o café da manhã, boa hidratação e sem queixas de tontura.',
};

interface CuidaBemState {
  screen: AppScreen;
  setScreen: (screen: AppScreen) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  mobileRole: MobileRole;
  setMobileRole: (role: MobileRole) => void;
  webAuthenticated: boolean;
  setWebAuthenticated: (v: boolean) => void;
  mobileAuthenticated: boolean;
  setMobileAuthenticated: (v: boolean) => void;
  elderlyProfile: ElderlyProfile;
  updateElderlyProfile: (next: ElderlyProfile) => void;
  medications: Medication[];
  vitals: VitalRecord[];
  auditLog: AuditLogEntry[];
  shiftNote: { author: string; time: string; text: string };
  lastSyncTime: string;
  weeklyAdherence: { percent: number; takenDoses: number; totalDoses: number };
  activeAlarmMedId: string;
  setActiveAlarmMedId: (id: string) => void;
  addMedication: (input: {
    name: string;
    time: string;
    stockTotal: number;
    voiceInstruction?: string;
  }) => void;
  restockMedication: (id: string, amount?: number) => void;
  confirmDoseTaken: (id: string) => void;
  undoDoseTaken: (id: string) => void;
  recordVitalSign: (vitalLabel: string) => void;
  recordObservation: (obsText: string) => void;
  signShiftHandover: () => void;
  resetDemoData: () => void;
}

const STORAGE_KEY = 'cuidabem_state_v1';

const CuidaBemContext = createContext<CuidaBemState | null>(null);

function formatCurrentTime(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${hh}h${mm}`;
}

export function calculateAgeFromBirthDate(birthDate: string, fallbackAge = 74): number {
  if (!birthDate) return fallbackAge;
  const parsed = new Date(`${birthDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return fallbackAge;
  const today = new Date();
  let age = today.getFullYear() - parsed.getFullYear();
  const m = today.getMonth() - parsed.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < parsed.getDate())) {
    age--;
  }
  return age > 0 && age < 130 ? age : fallbackAge;
}

export function playMelodicChime(notes: number[]) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.22);
      gain.gain.setValueAtTime(0.001, now + idx * 0.22);
      gain.gain.exponentialRampToValueAtTime(0.16, now + idx * 0.22 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.22 + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.22);
      osc.stop(now + idx * 0.22 + 0.48);
    });
  } catch {
    // Ignore audio context restrictions if not triggered by user gesture
  }
}

export function speakPortuguese(text: string, onDone?: () => void) {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'pt-BR';
      utterance.rate = 0.85;
      if (onDone) {
        utterance.onend = onDone;
        utterance.onerror = onDone;
      }
      window.speechSynthesis.speak(utterance);
      return;
    } catch {
      // Fall through to timer fallback
    }
  }
  if (onDone) {
    setTimeout(onDone, 2500);
  }
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }
}

export function CuidaBemProvider({ children }: { children: React.ReactNode }) {
  const [screen, setScreen] = useState<AppScreen>('web-painel');
  const [darkMode, setDarkMode] = useState(false);
  const [mobileRole, setMobileRole] = useState<MobileRole>('Gestor');
  const [webAuthenticated, setWebAuthenticated] = useState(false);
  const [mobileAuthenticated, setMobileAuthenticated] = useState(false);

  const [elderlyProfile, setElderlyProfile] = useState<ElderlyProfile>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.elderlyProfile?.fullName) {
          return { ...INITIAL_ELDERLY_PROFILE, ...parsed.elderlyProfile };
        }
      }
    } catch {
      // ignore
    }
    return INITIAL_ELDERLY_PROFILE;
  });

  const [medications, setMedications] = useState<Medication[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.medications)) return parsed.medications;
      }
    } catch {
      // ignore
    }
    return INITIAL_MEDICATIONS;
  });

  const [vitals, setVitals] = useState<VitalRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.vitals)) return parsed.vitals;
      }
    } catch {
      // ignore
    }
    return INITIAL_VITALS;
  });

  const [auditLog, setAuditLog] = useState<AuditLogEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.auditLog)) return parsed.auditLog;
      }
    } catch {
      // ignore
    }
    return INITIAL_AUDIT_LOG;
  });

  const [shiftNote, setShiftNote] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.shiftNote?.text) return parsed.shiftNote;
      }
    } catch {
      // ignore
    }
    return INITIAL_SHIFT_NOTE;
  });

  const [lastSyncTime, setLastSyncTime] = useState('08h15');
  const [activeAlarmMedId, setActiveAlarmMedId] = useState('losartana');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ elderlyProfile, medications, vitals, auditLog, shiftNote })
      );
    } catch {
      // ignore quota errors
    }
  }, [elderlyProfile, medications, vitals, auditLog, shiftNote]);

  const weeklyAdherence = useMemo(() => {
    const takenExtra = medications.filter((m) => m.status === 'taken').length - 1;
    const takenDoses = Math.min(28, Math.max(25, 27 + takenExtra));
    const totalDoses = 28;
    const percent = Math.round((takenDoses / totalDoses) * 100);
    return { percent, takenDoses, totalDoses };
  }, [medications]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  const updateElderlyProfile = (next: ElderlyProfile) => {
    const now = formatCurrentTime();
    const computedAge = calculateAgeFromBirthDate(next.birthDate, next.age);
    const updated: ElderlyProfile = {
      ...next,
      fullName: next.fullName.trim() || INITIAL_ELDERLY_PROFILE.fullName,
      displayName: next.displayName.trim() || next.fullName.trim() || INITIAL_ELDERLY_PROFILE.displayName,
      age: computedAge,
      updatedAt: `Hoje · ${now}`,
    };
    setElderlyProfile(updated);
    setLastSyncTime(now);
    setAuditLog((prev) => [
      {
        id: `log-${Date.now()}`,
        title: `Cadastro: ${updated.displayName}`,
        time: now,
        subtitle: 'Ficha clínica e contatos atualizados pelo Gestor',
        highlighted: true,
      },
      ...prev,
    ]);
  };

  const addMedication: CuidaBemState['addMedication'] = ({
    name,
    time,
    stockTotal,
    voiceInstruction,
  }) => {
    const cleanName = name.trim() || 'Losartana 50mg';
    const cleanTime = time.trim() || '20h00';
    const cleanStock = Number.isFinite(stockTotal) && stockTotal > 0 ? stockTotal : 30;
    const cleanInstruction =
      voiceInstruction?.trim() || 'Tomar 1 comprimido conforme prescrição médica.';

    const newMed: Medication = {
      id: `med-${Date.now()}`,
      name: cleanName,
      time: cleanTime,
      periodLabel: `Prescrito (${cleanTime})`,
      dosageSummary: cleanInstruction.replace(/\.$/, ''),
      voiceInstruction: cleanInstruction,
      stockCurrent: cleanStock,
      stockTotal: cleanStock,
      status: 'pending',
      adherencePercent: 100,
    };

    setMedications((prev) => [...prev, newMed]);
    const now = formatCurrentTime();
    setLastSyncTime(now);
    setAuditLog((prev) => [
      {
        id: `log-${Date.now()}`,
        title: `Receita: ${cleanName}`,
        time: now,
        subtitle: `Sincronizada com App Idoso · ${cleanTime}`,
        highlighted: true,
      },
      ...prev,
    ]);
  };

  const restockMedication = (id: string, amount = 30) => {
    const now = formatCurrentTime();
    setMedications((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              stockCurrent: m.stockCurrent + amount,
              lowStockNote: undefined,
            }
          : m
      )
    );
    setLastSyncTime(now);
    setAuditLog((prev) => [
      {
        id: `log-${Date.now()}`,
        title: 'Reposição de Estoque',
        time: now,
        subtitle: `+${amount} unidades registradas por ${elderlyProfile.emergencyContactName}`,
        highlighted: true,
      },
      ...prev,
    ]);
  };

  const confirmDoseTaken = (id: string) => {
    const now = formatCurrentTime();
    setMedications((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              status: 'taken',
              takenAt: now,
              stockCurrent: Math.max(0, m.stockCurrent - 1),
            }
          : m
      )
    );
    setLastSyncTime(now);
    const med = medications.find((m) => m.id === id);
    if (med) {
      setAuditLog((prev) => [
        {
          id: `log-${Date.now()}`,
          title: med.name,
          time: now,
          subtitle: `Confirmada por ${elderlyProfile.displayName} · Sincronizado`,
          highlighted: true,
        },
        ...prev,
      ]);
    }
  };

  const undoDoseTaken = (id: string) => {
    const now = formatCurrentTime();
    setMedications((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              status: 'pending',
              takenAt: undefined,
              stockCurrent: m.stockCurrent + 1,
            }
          : m
      )
    );
    setLastSyncTime(now);
  };

  const recordVitalSign = (vitalLabel: string) => {
    const now = formatCurrentTime();
    setLastSyncTime(now);
    setAuditLog((prev) => [
      {
        id: `log-${Date.now()}`,
        title: vitalLabel,
        time: now,
        subtitle: 'Registrado por Sônia · Salvo offline',
        highlighted: true,
      },
      ...prev,
    ]);

    const isPressure = vitalLabel.toLowerCase().includes('pressão');
    const isGlucose = vitalLabel.toLowerCase().includes('glicemia');

    if (isPressure) {
      const value = vitalLabel.replace(/Pressão\s*/i, '').replace(/\s*mmHg/i, '').trim();
      const systolic = parseInt(value.split('/')[0] || '120', 10);
      const classification = systolic >= 135 ? 'Atenção leve' : 'Normal';
      setVitals((prev) => [
        {
          id: `v-${Date.now()}`,
          dateTimeLabel: `Hoje · ${now}`,
          indicator: 'Pressão Arterial',
          measurement: `${value} mmHg`,
          numericValue: value,
          unit: 'mmHg',
          note: `Aferida hoje às ${now} por Sônia`,
          responsible: 'Sônia (Cuidadora)',
          classification,
        },
        ...prev,
      ]);
    } else if (isGlucose) {
      const value = vitalLabel.replace(/Glicemia\s*/i, '').replace(/\s*mg\/dL/i, '').trim();
      const num = parseInt(value, 10);
      const classification = num >= 130 ? 'Atenção leve' : 'Normal';
      setVitals((prev) => [
        {
          id: `v-${Date.now()}`,
          dateTimeLabel: `Hoje · ${now}`,
          indicator: 'Glicemia Capilar',
          measurement: `${value} mg/dL`,
          numericValue: value,
          unit: 'mg/dL',
          note: `Aferida hoje às ${now} por Sônia`,
          responsible: 'Sônia (Cuidadora)',
          classification,
        },
        ...prev,
      ]);
    }
  };

  const recordObservation = (obsText: string) => {
    const now = formatCurrentTime();
    setLastSyncTime(now);
    setShiftNote({ author: 'Sônia', time: now, text: obsText });
    setAuditLog((prev) => [
      {
        id: `log-${Date.now()}`,
        title: 'Observação',
        time: now,
        subtitle: `${obsText} · Sônia`,
        highlighted: true,
      },
      ...prev,
    ]);
  };

  const signShiftHandover = () => {
    const now = formatCurrentTime();
    setLastSyncTime(now);
    setAuditLog((prev) => [
      {
        id: `log-${Date.now()}`,
        title: 'Passagem de Plantão',
        time: now,
        subtitle: 'Turno assinado por Sônia · Enviado ao familiar',
        highlighted: true,
      },
      ...prev,
    ]);
  };

  const resetDemoData = () => {
    setElderlyProfile(INITIAL_ELDERLY_PROFILE);
    setMedications(INITIAL_MEDICATIONS);
    setVitals(INITIAL_VITALS);
    setAuditLog(INITIAL_AUDIT_LOG);
    setShiftNote(INITIAL_SHIFT_NOTE);
    setLastSyncTime('08h15');
    setActiveAlarmMedId('losartana');
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <CuidaBemContext.Provider
      value={{
        screen,
        setScreen,
        darkMode,
        toggleDarkMode,
        mobileRole,
        setMobileRole,
        webAuthenticated,
        setWebAuthenticated,
        mobileAuthenticated,
        setMobileAuthenticated,
        elderlyProfile,
        updateElderlyProfile,
        medications,
        vitals,
        auditLog,
        shiftNote,
        lastSyncTime,
        weeklyAdherence,
        activeAlarmMedId,
        setActiveAlarmMedId,
        addMedication,
        restockMedication,
        confirmDoseTaken,
        undoDoseTaken,
        recordVitalSign,
        recordObservation,
        signShiftHandover,
        resetDemoData,
      }}
    >
      {children}
    </CuidaBemContext.Provider>
  );
}

export function useCuidaBem() {
  const ctx = useContext(CuidaBemContext);
  if (!ctx) throw new Error('useCuidaBem must be used inside CuidaBemProvider');
  return ctx;
}
