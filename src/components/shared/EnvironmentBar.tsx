import React from 'react';
import { useCuidaBem } from '../../context/CuidaBemContext';
import {
  getDefaultScreenForProfile,
  type AppEnvironment,
  type AppScreen,
  type MobileRole,
} from '../../types/cuidabem';
import { MaterialIcon } from './MaterialIcon';

const WEB_SCREENS_BY_ROLE: Record<MobileRole, { id: AppScreen; label: string }[]> = {
  Gestor: [
    { id: 'web-login', label: 'Entrar' },
    { id: 'web-painel', label: 'Painel Geral' },
    { id: 'web-cadastro-idoso', label: 'Cadastro do Idoso' },
    { id: 'web-receitas', label: 'Receitas e Estoque' },
    { id: 'web-sinais', label: 'Sinais Vitais' },
    { id: 'web-relatorio', label: 'Relatório Médico' },
    { id: 'web-vincular-idoso', label: 'Vincular Idoso' },
  ],
  Cuidador: [
    { id: 'web-login', label: 'Entrar' },
    { id: 'web-plantao', label: 'Prontuário e Plantão' },
    { id: 'web-cuidador-doses', label: 'Doses do Turno' },
    { id: 'web-cuidador-sinais', label: 'Sinais Vitais' },
  ],
  Idoso: [
    { id: 'web-login', label: 'Entrar' },
    { id: 'web-idoso-medicacao', label: 'Hora da Medicação' },
    { id: 'web-idoso-historico', label: 'Histórico de Saúde' },
    { id: 'web-vincular-idoso', label: 'Vincular Celular' },
  ],
};

const MOBILE_SCREENS_BY_ROLE: Record<MobileRole, { id: AppScreen; label: string }[]> = {
  Gestor: [
    { id: 'mobile-login', label: 'Entrar' },
    { id: 'mobile-menu', label: 'Menu Inicial' },
    { id: 'mobile-gestor-painel', label: 'Painel Geral' },
    { id: 'mobile-cadastro-idoso', label: 'Cadastro do Idoso' },
    { id: 'mobile-receitas', label: 'Receitas e Estoque' },
    { id: 'mobile-sinais', label: 'Sinais Vitais' },
    { id: 'mobile-relatorio', label: 'Relatório Médico' },
    { id: 'mobile-vincular-idoso', label: 'Vincular Idoso' },
  ],
  Cuidador: [
    { id: 'mobile-login', label: 'Entrar' },
    { id: 'mobile-menu', label: 'Menu Inicial' },
    { id: 'mobile-cuidador-prontuario', label: 'Prontuário e Plantão' },
    { id: 'mobile-cuidador-doses', label: 'Doses do Turno' },
    { id: 'mobile-cuidador-sinais', label: 'Sinais Vitais' },
  ],
  Idoso: [
    { id: 'mobile-login', label: 'Entrar' },
    { id: 'mobile-menu', label: 'Menu Inicial' },
    { id: 'mobile-idoso-medicacao', label: 'Hora da Medicação' },
    { id: 'mobile-idoso-historico', label: 'Histórico de Saúde' },
    { id: 'mobile-vincular-idoso', label: 'Vincular Celular' },
  ],
};

const ROLES: MobileRole[] = ['Gestor', 'Cuidador', 'Idoso'];

export function EnvironmentBar() {
  const { screen, setScreen, mobileRole, setMobileRole, darkMode, toggleDarkMode } =
    useCuidaBem();
  const currentEnv: AppEnvironment = screen.startsWith('web-') ? 'web' : 'mobile';
  const activeList =
    currentEnv === 'web'
      ? WEB_SCREENS_BY_ROLE[mobileRole]
      : MOBILE_SCREENS_BY_ROLE[mobileRole];

  const handleEnvironmentSwitch = (env: AppEnvironment) => {
    if (env === currentEnv) return;
    setScreen(getDefaultScreenForProfile(env, mobileRole));
  };

  const handleProfileSwitch = (role: MobileRole) => {
    setMobileRole(role);
    setScreen(getDefaultScreenForProfile(currentEnv, role));
  };

  return (
    <header className="sticky top-0 z-40 min-h-14 w-full bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-lowest/95 backdrop-blur-sm border-b-2 border-light-outline-variant dark:border-dark-outline-variant px-gutter-md lg:px-gutter-xl py-1.5 flex flex-wrap items-center justify-between gap-gutter-sm no-print">
      {/* Zona 1: Seletor de Ambiente + Seletor de Perfil */}
      <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
        <div className="flex items-center gap-1 p-1 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant shrink-0">
          <button
            type="button"
            onClick={() => handleEnvironmentSwitch('web')}
            className={`px-3 py-1.5 rounded-sm font-label text-label-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
              currentEnv === 'web'
                ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            <MaterialIcon name="desktop_windows" className="text-[16px]" />
            <span>Sistema Web</span>
          </button>
          <button
            type="button"
            onClick={() => handleEnvironmentSwitch('mobile')}
            className={`px-3 py-1.5 rounded-sm font-label text-label-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
              currentEnv === 'mobile'
                ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
            }`}
          >
            <MaterialIcon name="smartphone" className="text-[16px]" />
            <span>App Mobile</span>
          </button>
        </div>

        {/* Seletor de Perfil */}
        <div
          role="group"
          aria-label="Perfil ativo"
          className="flex items-center gap-1 p-1 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
        >
          {ROLES.map((role) => {
            const active = mobileRole === role;
            return (
              <button
                key={role}
                type="button"
                onClick={() => handleProfileSwitch(role)}
                className={`px-2.5 py-1.5 rounded-sm font-label text-label-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container border border-light-secondary dark:border-dark-secondary'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {role}
              </button>
            );
          })}
        </div>
      </div>

      {/* Zona 2: Abas exclusivas do Ambiente + Perfil Ativo */}
      <nav
        aria-label={`Abas de ${mobileRole}`}
        className="flex items-center gap-1.5 overflow-x-auto py-1 flex-1 min-w-0"
      >
        {activeList.map((item) => {
          const active = screen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setScreen(item.id)}
              className={`px-3 py-1.5 rounded-sm font-label text-label-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Zona 3: Alternador de Tema */}
      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={toggleDarkMode}
          aria-label={darkMode ? 'Ativar modo claro' : 'Ativar modo escuro'}
          className="h-10 px-3 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary font-label text-label-sm inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
        >
          <MaterialIcon name={darkMode ? 'light_mode' : 'dark_mode'} className="text-[18px]" />
          <span className="hidden sm:inline">{darkMode ? 'Claro' : 'Escuro'}</span>
        </button>
      </div>
    </header>
  );
}
