import React from 'react';
import { useCuidaBem } from '../../context/CuidaBemContext';
import {
  getDefaultScreenForProfile,
  type AppScreen,
  type MobileRole,
} from '../../types/cuidabem';
import { MaterialIcon } from '../shared/MaterialIcon';
import { MobileViewportFrame } from './MobileViewportFrame';

interface MenuItem {
  id: string;
  label: string;
  icon: string;
  active?: boolean;
  target: AppScreen;
}

const MENU_BY_ROLE: Record<MobileRole, MenuItem[]> = {
  Gestor: [
    {
      id: 'painel',
      label: 'Painel Geral',
      icon: 'dashboard',
      active: true,
      target: 'mobile-gestor-painel',
    },
    {
      id: 'cadastro-idoso',
      label: 'Cadastro do Idoso',
      icon: 'person_add',
      target: 'mobile-cadastro-idoso',
    },
    {
      id: 'receitas',
      label: 'Receitas e Estoque',
      icon: 'medication',
      target: 'mobile-receitas',
    },
    {
      id: 'sinais',
      label: 'Sinais Vitais',
      icon: 'monitoring',
      target: 'mobile-sinais',
    },
    {
      id: 'relatorios',
      label: 'Relatório Médico',
      icon: 'description',
      target: 'mobile-relatorio',
    },
    {
      id: 'vincular',
      label: 'Vincular Idoso',
      icon: 'qr_code_2',
      target: 'mobile-vincular-idoso',
    },
  ],
  Cuidador: [
    {
      id: 'plantao',
      label: 'Prontuário e Plantão',
      icon: 'assignment_turned_in',
      active: true,
      target: 'mobile-cuidador-prontuario',
    },
    {
      id: 'doses',
      label: 'Doses do Turno',
      icon: 'medication',
      target: 'mobile-cuidador-doses',
    },
    {
      id: 'cuidador-sinais',
      label: 'Sinais Vitais',
      icon: 'monitoring',
      target: 'mobile-cuidador-sinais',
    },
  ],
  Idoso: [
    {
      id: 'medicacao',
      label: 'Hora da Medicação',
      icon: 'medication',
      active: true,
      target: 'mobile-idoso-medicacao',
    },
    {
      id: 'historico',
      label: 'Histórico de Saúde',
      icon: 'favorite',
      target: 'mobile-idoso-historico',
    },
    {
      id: 'vincular-celular',
      label: 'Vincular Celular',
      icon: 'qr_code_2',
      target: 'mobile-vincular-idoso',
    },
  ],
};

export function MobileMenuScreen() {
  const {
    setScreen,
    elderlyProfile,
    mobileRole,
    setMobileRole,
    medications,
    lastSyncTime,
  } = useCuidaBem();

  const handleSelectRole = (role: MobileRole) => {
    setMobileRole(role);
  };

  const openRoleWorkspace = (role: MobileRole) => {
    setMobileRole(role);
    setScreen(getDefaultScreenForProfile('mobile', role));
  };

  const menuDestinations = MENU_BY_ROLE[mobileRole];
  const roles: MobileRole[] = ['Gestor', 'Cuidador', 'Idoso'];
  const dailyCount = medications.length + 1;

  const roleHeaderLabel =
    mobileRole === 'Gestor'
      ? `Gestor · ${elderlyProfile.emergencyContactName}`
      : mobileRole === 'Cuidador'
        ? 'Cuidadora · Sônia'
        : `Idosa · ${elderlyProfile.displayName}`;

  return (
    <MobileViewportFrame bordered>
      <div className="flex-1 w-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-page-margin py-gutter-lg flex flex-col justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-lg">
          {/* Marca */}
          <header className="flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-12 h-12 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
                <MaterialIcon name="health_and_safety" className="text-[28px]" filled />
              </div>
              <div className="flex flex-col">
                <h1 className="font-display text-headline-md text-light-on-surface dark:text-dark-on-surface leading-tight">
                  CuidaBem
                </h1>
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {roleHeaderLabel}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-gutter-xs">
              <span
                role="status"
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-2 border-light-secondary dark:border-dark-secondary"
              >
                <MaterialIcon name="wb_sunny" className="text-[18px]" filled />
                <span className="font-label text-label-sm tabular-nums">{lastSyncTime}</span>
              </span>
              <button
                type="button"
                onClick={() => setScreen('mobile-login')}
                aria-label="Sair para login"
                className="min-h-[44px] min-w-[44px] rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low flex items-center justify-center cursor-pointer"
              >
                <MaterialIcon name="logout" className="text-[20px]" />
              </button>
            </div>
          </header>

          {/* Paciente Selecionada */}
          <section className="rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border-2 border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
              Paciente Ativa
            </span>
            <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {elderlyProfile.displayName}
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {elderlyProfile.age} anos · {dailyCount} remédios/dia
            </span>
          </section>

          {/* Menu Principal Filtrado pelo Perfil Ativo */}
          <nav
            aria-label={`Abas do perfil ${mobileRole}`}
            className="flex flex-col gap-gutter-xs"
          >
            {menuDestinations.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setScreen(item.target)}
                className={`min-h-[56px] px-gutter-md rounded-md flex items-center justify-between gap-gutter-sm font-label text-label-md transition-colors duration-state-change ease-state-change cursor-pointer text-left ${
                  item.active
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low border border-transparent hover:border-light-outline-variant dark:hover:border-dark-outline-variant'
                }`}
              >
                <span className="flex items-center gap-gutter-sm">
                  <MaterialIcon
                    name={item.icon}
                    filled={Boolean(item.active)}
                    className={`text-[24px] ${
                      item.active
                        ? ''
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  />
                  <span>{item.label}</span>
                </span>
                <MaterialIcon
                  name="chevron_right"
                  className={`text-[22px] ${
                    item.active
                      ? ''
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Troca de Perfil do Aplicativo */}
          <section className="flex flex-col gap-gutter-xs pt-gutter-xs border-t-2 border-light-outline-variant dark:border-dark-outline-variant">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Alternar Perfil de Uso
            </span>
            <div className="grid grid-cols-3 gap-gutter-xs">
              {roles.map((role) => {
                const isSelected = mobileRole === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => handleSelectRole(role)}
                    onDoubleClick={() => openRoleWorkspace(role)}
                    className={`min-h-[56px] px-gutter-xs rounded-md font-label text-label-sm cursor-pointer transition-colors whitespace-nowrap ${
                      isSelected
                        ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border-2 border-light-secondary dark:border-dark-secondary'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline-variant dark:border-dark-outline-variant'
                    }`}
                  >
                    {role}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => openRoleWorkspace(mobileRole)}
              className="mt-1 w-full min-h-[52px] px-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border-2 border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md text-light-primary dark:text-dark-primary flex items-center justify-center gap-gutter-xs cursor-pointer hover:border-light-primary dark:hover:border-dark-primary"
            >
              <span>Abrir Modo {mobileRole}</span>
              <MaterialIcon name="arrow_forward" className="text-[20px]" />
            </button>
          </section>
        </div>

        {/* Status de Sincronização */}
        <footer className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex items-center gap-gutter-sm">
          <MaterialIcon
            name={mobileRole === 'Cuidador' ? 'cloud_done' : 'smartphone'}
            className="text-[24px] text-light-primary dark:text-dark-primary shrink-0"
            filled
          />
          <div className="flex flex-col">
            <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
              Perfil {mobileRole} Ativo
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              Sincronizado às {lastSyncTime}
            </span>
          </div>
        </footer>
      </div>
    </MobileViewportFrame>
  );
}
