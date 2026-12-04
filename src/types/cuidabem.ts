export type AppEnvironment = 'web' | 'mobile';

export type MobileRole = 'Gestor' | 'Cuidador' | 'Idoso';

export type WebScreen =
  | 'web-login'
  | 'web-vincular-idoso'
  | 'web-painel'
  | 'web-cadastro-idoso'
  | 'web-receitas'
  | 'web-sinais'
  | 'web-relatorio'
  | 'web-plantao'
  | 'web-cuidador-doses'
  | 'web-cuidador-sinais'
  | 'web-idoso-medicacao'
  | 'web-idoso-historico';

export type MobileScreen =
  | 'mobile-login'
  | 'mobile-vincular-idoso'
  | 'mobile-menu'
  | 'mobile-gestor-painel'
  | 'mobile-cadastro-idoso'
  | 'mobile-receitas'
  | 'mobile-sinais'
  | 'mobile-relatorio'
  | 'mobile-cuidador-prontuario'
  | 'mobile-cuidador-doses'
  | 'mobile-cuidador-sinais'
  | 'mobile-idoso-medicacao'
  | 'mobile-idoso-historico';

export type AppScreen = WebScreen | MobileScreen;

export type MedicationStatus = 'taken' | 'late' | 'pending' | 'scheduled';

export interface Medication {
  id: string;
  name: string;
  time: string;
  periodLabel: string;
  dosageSummary: string;
  voiceInstruction: string;
  stockCurrent: number;
  stockTotal: number;
  status: MedicationStatus;
  takenAt?: string;
  lateMinutes?: number;
  adherencePercent: number;
  imageUrl?: string;
  imageAlt?: string;
  lowStockNote?: string;
}

export type VitalClassification = 'Normal' | 'Atenção leve';

export interface VitalRecord {
  id: string;
  dateTimeLabel: string;
  indicator: 'Pressão Arterial' | 'Glicemia Capilar' | 'Frequência Cardíaca';
  measurement: string;
  numericValue: string;
  unit: string;
  note: string;
  responsible: string;
  classification: VitalClassification;
}

export interface AuditLogEntry {
  id: string;
  title: string;
  time: string;
  subtitle: string;
  highlighted?: boolean;
}

export type BloodType = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export type MobilityLevel =
  | 'Independente'
  | 'Caminha com apoio leve'
  | 'Cadeira de rodas'
  | 'Acamado(a)';

export type CognitiveStatus =
  | 'Lúcida e orientada'
  | 'Esquecimento leve'
  | 'Demência / Alzheimer'
  | 'Requer supervisão constante';

export interface ElderlyProfile {
  fullName: string;
  displayName: string;
  birthDate: string;
  age: number;
  cpf: string;
  bloodType: BloodType;
  weightKg: string;
  heightCm: string;
  phone: string;
  address: string;
  conditions: string[];
  allergies: string;
  mobility: MobilityLevel;
  cognitiveStatus: CognitiveStatus;
  dietNotes: string;
  emergencyContactName: string;
  emergencyContactRelation: string;
  emergencyContactPhone: string;
  primaryDoctor: string;
  healthPlan: string;
  preferredHospital: string;
  caregiverNotes: string;
  updatedAt: string;
}

export function getDefaultScreenForProfile(
  env: AppEnvironment,
  role: MobileRole
): AppScreen {
  if (env === 'web') {
    if (role === 'Gestor') return 'web-painel';
    if (role === 'Cuidador') return 'web-plantao';
    return 'web-idoso-medicacao';
  }
  if (role === 'Gestor') return 'mobile-gestor-painel';
  if (role === 'Cuidador') return 'mobile-cuidador-prontuario';
  return 'mobile-idoso-medicacao';
}
