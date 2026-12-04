import React, { useState } from 'react';
import { useCuidaBem } from '../../context/CuidaBemContext';
import { getDefaultScreenForProfile } from '../../types/cuidabem';
import { MaterialIcon } from '../shared/MaterialIcon';
import { MobileViewportFrame } from './MobileViewportFrame';

type StaffProfile = 'Gestor' | 'Cuidador';

export function MobileLoginScreen() {
  const { setScreen, setMobileAuthenticated, mobileRole, setMobileRole } = useCuidaBem();
  const initialStaff: StaffProfile = mobileRole === 'Cuidador' ? 'Cuidador' : 'Gestor';
  const [staffProfile, setStaffProfile] = useState<StaffProfile>(initialStaff);
  const [identifier, setIdentifier] = useState(
    initialStaff === 'Cuidador'
      ? 'sonia.cuidadora@cuidabem.com.br'
      : 'rafael.silva@cuidabem.com.br'
  );
  const [password, setPassword] = useState('cuidabem2026');
  const [showPassword, setShowPassword] = useState(false);
  const [sessionActive, setSessionActive] = useState(false);
  const [recoveryNotice, setRecoveryNotice] = useState(false);

  const handleSelectStaff = (role: StaffProfile) => {
    setStaffProfile(role);
    setMobileRole(role);
    setIdentifier(
      role === 'Cuidador'
        ? 'sonia.cuidadora@cuidabem.com.br'
        : 'rafael.silva@cuidabem.com.br'
    );
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setMobileRole(staffProfile);
    setMobileAuthenticated(true);
    setSessionActive(true);
  };

  const handleLinkElderly = () => {
    setMobileRole('Idoso');
    setScreen('mobile-vincular-idoso');
  };

  return (
    <MobileViewportFrame>
      <main className="flex-1 w-full px-page-margin py-gutter-xl flex flex-col justify-center gap-gutter-lg">
        {/* Marca */}
        <header className="flex flex-col items-center text-center gap-gutter-sm">
          <div className="w-16 h-16 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center">
            <MaterialIcon name="health_and_safety" className="text-[36px]" filled />
          </div>
          <h1 className="font-display text-display-lg-mobile text-light-on-surface dark:text-dark-on-surface">
            CuidaBem
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Entre com seu perfil para usar apenas as abas do seu cuidado diário
          </p>
        </header>

        {!sessionActive ? (
          <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md">
            <form onSubmit={handleLogin} className="flex flex-col gap-gutter-md">
              {/* Perfil de Acesso */}
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  Perfil de Acesso
                </span>
                <div className="grid grid-cols-2 gap-gutter-xs p-1 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border-2 border-light-outline-variant dark:border-dark-outline-variant">
                  {(['Gestor', 'Cuidador'] as StaffProfile[]).map((role) => {
                    const isActive = staffProfile === role;
                    return (
                      <button
                        key={role}
                        type="button"
                        onClick={() => handleSelectStaff(role)}
                        className={`min-h-[48px] px-gutter-sm rounded-sm font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
                          isActive
                            ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                            : 'text-light-on-surface dark:text-dark-on-surface'
                        }`}
                      >
                        {role}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="mobile-email"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  E-mail ou CPF
                </label>
                <input
                  id="mobile-email"
                  type="text"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  required
                  className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-xs">
                  <label
                    htmlFor="mobile-senha"
                    className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                  >
                    Senha
                  </label>
                  <button
                    type="button"
                    onClick={() => setRecoveryNotice(true)}
                    className="font-label text-label-sm text-light-primary dark:text-dark-primary underline cursor-pointer"
                  >
                    Esqueci a senha
                  </button>
                </div>
                <div className="relative flex items-center">
                  <input
                    id="mobile-senha"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full min-h-[56px] pl-gutter-md pr-14 rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label="Mostrar ou ocultar senha"
                    className="absolute right-1 w-12 h-12 rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant flex items-center justify-center cursor-pointer"
                  >
                    <MaterialIcon
                      name={showPassword ? 'visibility_off' : 'visibility'}
                      className="text-[24px]"
                    />
                  </button>
                </div>
                {recoveryNotice && (
                  <p className="font-body text-label-sm text-light-primary dark:text-dark-primary mt-1">
                    Código de recuperação enviado para {identifier}.
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="w-full min-h-[64px] px-gutter-xl py-gutter-md rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-primary/30 transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-sm cursor-pointer"
              >
                <MaterialIcon name="login" className="text-[24px]" />
                <span className="font-label text-label-lg">
                  Entrar como {staffProfile}
                </span>
              </button>
            </form>

            <div className="pt-gutter-xs border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs">
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-center">
                Celular da Dona Helena?
              </p>
              <button
                type="button"
                onClick={handleLinkElderly}
                className="w-full min-h-[56px] px-gutter-lg py-gutter-sm rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-primary/25 transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-sm cursor-pointer"
              >
                <MaterialIcon
                  name="qr_code_2"
                  className="text-[24px] text-light-primary dark:text-dark-primary"
                />
                <span className="font-label text-label-md">Vincular Modo Idoso</span>
              </button>
            </div>
          </section>
        ) : (
          <section className="bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-primary dark:border-dark-primary rounded-xl p-gutter-xl flex flex-col items-center text-center gap-gutter-md">
            <div className="w-16 h-16 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center">
              <MaterialIcon name="check" className="text-[36px]" filled />
            </div>
            <h2 className="font-headline text-headline-lg text-light-primary dark:text-dark-primary">
              Sessão Ativa ({staffProfile})
            </h2>
            <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
              {staffProfile === 'Gestor'
                ? 'Conta do Gestor conectada. Painel, receitas, sinais e relatórios liberados.'
                : 'Conta da Cuidadora conectada. Plantão, doses do turno e sinais prontos.'}
            </p>
            <div className="w-full flex flex-col gap-gutter-sm">
              <button
                type="button"
                onClick={() => setScreen(getDefaultScreenForProfile('mobile', staffProfile))}
                className="w-full min-h-[56px] px-gutter-lg rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md cursor-pointer hover:bg-light-primary-container dark:hover:bg-dark-primary-container transition-colors"
              >
                Abrir {staffProfile}
              </button>
              <button
                type="button"
                onClick={() => setScreen('mobile-menu')}
                className="w-full min-h-[56px] px-gutter-lg rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline-variant dark:border-dark-outline-variant font-label text-label-md cursor-pointer"
              >
                Ir para Menu Inicial
              </button>
            </div>
          </section>
        )}
      </main>
    </MobileViewportFrame>
  );
}
