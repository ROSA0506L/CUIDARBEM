import React, { useState } from 'react';
import { useCuidaBem } from '../../context/CuidaBemContext';
import {
  getDefaultScreenForProfile,
  type MobileRole,
  type WebScreen,
} from '../../types/cuidabem';
import { MaterialIcon } from '../shared/MaterialIcon';

interface WebShellProps {
  activeScreen: Exclude<WebScreen, 'web-login'>;
  title: string;
  subtitle: string;
  onElderlyHelp?: () => void;
  children: React.ReactNode;
}

const GESTOR_NAV_ITEMS: {
  id: Exclude<WebScreen, 'web-login'>;
  label: string;
  icon: string;
}[] = [
  { id: 'web-painel', label: 'Painel Geral', icon: 'dashboard' },
  { id: 'web-cadastro-idoso', label: 'Cadastro do Idoso', icon: 'person_add' },
  { id: 'web-receitas', label: 'Receitas e Estoque', icon: 'medication' },
  { id: 'web-sinais', label: 'Sinais Vitais', icon: 'monitoring' },
  { id: 'web-relatorio', label: 'Relatório Médico', icon: 'description' },
  { id: 'web-vincular-idoso', label: 'Vincular Idoso', icon: 'qr_code_2' },
];

const CUIDADOR_NAV_ITEMS: {
  id: Exclude<WebScreen, 'web-login'>;
  label: string;
  icon: string;
}[] = [
  { id: 'web-plantao', label: 'Prontuário e Plantão', icon: 'assignment_turned_in' },
  { id: 'web-cuidador-doses', label: 'Doses do Turno', icon: 'medication' },
  { id: 'web-cuidador-sinais', label: 'Sinais Vitais', icon: 'monitoring' },
];

const IDOSO_NAV_ITEMS: {
  id: Exclude<WebScreen, 'web-login'>;
  label: string;
  icon: string;
}[] = [
  { id: 'web-idoso-medicacao', label: 'Hora da Medicação', icon: 'medication' },
  { id: 'web-idoso-historico', label: 'Histórico de Saúde', icon: 'favorite' },
  { id: 'web-vincular-idoso', label: 'Vincular Celular', icon: 'qr_code_2' },
];

export function WebShell({
  activeScreen,
  title,
  subtitle,
  onElderlyHelp,
  children,
}: WebShellProps) {
  const {
    setScreen,
    elderlyProfile,
    medications,
    lastSyncTime,
    addMedication,
    mobileRole,
    setMobileRole,
  } = useCuidaBem();
  const [modalOpen, setModalOpen] = useState(false);
  const [pdfReady, setPdfReady] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);
  const [fallbackHelpOpen, setFallbackHelpOpen] = useState(false);

  const [medName, setMedName] = useState('Losartana 50mg');
  const [medTime, setMedTime] = useState('20h00');
  const [medQty, setMedQty] = useState('30');
  const [medInstruction, setMedInstruction] = useState(
    'Tomar 1 comprimido após o jantar'
  );

  const navItems =
    mobileRole === 'Gestor'
      ? GESTOR_NAV_ITEMS
      : mobileRole === 'Cuidador'
        ? CUIDADOR_NAV_ITEMS
        : IDOSO_NAV_ITEMS;

  const roles: MobileRole[] = ['Gestor', 'Cuidador', 'Idoso'];

  const handleRoleSwitch = (role: MobileRole) => {
    setMobileRole(role);
    setScreen(getDefaultScreenForProfile('web', role));
  };

  const handleExportPdf = () => {
    setPdfReady(true);
    setTimeout(() => setPdfReady(false), 2500);
    if (activeScreen === 'web-relatorio') {
      try {
        window.print();
      } catch {
        // Ignore print blockers
      }
    }
  };

  const handleShare = () => {
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2500);
  };

  const handleSaveMedication = (e: React.FormEvent) => {
    e.preventDefault();
    addMedication({
      name: medName,
      time: medTime,
      stockTotal: parseInt(medQty, 10) || 30,
      voiceInstruction: medInstruction,
    });
    setModalOpen(false);
  };

  const handleHelpClick = () => {
    if (onElderlyHelp) {
      onElderlyHelp();
    } else {
      setFallbackHelpOpen((prev) => !prev);
    }
  };

  const dailyMedCount = medications.length + 1;
  const profileSubtitle =
    mobileRole === 'Gestor'
      ? `Gestor · ${elderlyProfile.emergencyContactName}`
      : mobileRole === 'Cuidador'
        ? 'Cuidadora · Sônia'
        : `Modo Idoso · ${elderlyProfile.displayName}`;

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-12 bg-light-surface text-light-on-surface dark:bg-dark-surface dark:text-dark-on-surface">
      {/* Sidebar de Navegação Web */}
      <aside className="lg:col-span-3 lg:min-h-screen bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-b-2 lg:border-b-0 lg:border-r-2 border-light-outline-variant dark:border-dark-outline-variant p-gutter-xl flex flex-col justify-between gap-gutter-lg no-print">
        <div className="flex flex-col gap-gutter-lg">
          {/* Marca */}
          <div className="flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-12 h-12 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary flex items-center justify-center shrink-0">
                <MaterialIcon name="health_and_safety" className="text-[28px]" filled />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-headline-md text-light-on-surface dark:text-dark-on-surface leading-tight">
                  CuidaBem
                </span>
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {profileSubtitle}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setScreen('web-login')}
              title="Sair / Tela de Login"
              className="min-h-[44px] min-w-[44px] rounded-md text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Voltar ao login"
            >
              <MaterialIcon name="logout" className="text-[22px]" />
            </button>
          </div>

          {/* Paciente Selecionada */}
          <div className="rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container-low border-2 border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-xs">
              <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                Paciente Ativa
              </span>
              {mobileRole === 'Gestor' && (
                <button
                  type="button"
                  onClick={() => setScreen('web-cadastro-idoso')}
                  className="font-label text-label-sm text-light-primary dark:text-dark-primary underline cursor-pointer"
                >
                  Editar
                </button>
              )}
            </div>
            <span className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {elderlyProfile.displayName}
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {elderlyProfile.age} anos · {dailyMedCount} remédios/dia
            </span>
          </div>

          {/* Links de Navegação Filtrados pelo Perfil */}
          <nav
            aria-label={`Abas do perfil ${mobileRole}`}
            className="grid grid-cols-2 lg:grid-cols-1 gap-gutter-xs"
          >
            {navItems.map((item) => {
              const isActive = item.id === activeScreen;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScreen(item.id)}
                  className={`min-h-[52px] px-gutter-md rounded-md flex items-center gap-gutter-sm font-label text-label-md transition-colors duration-state-change ease-state-change text-left cursor-pointer ${
                    isActive
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low'
                  }`}
                >
                  <MaterialIcon
                    name={item.icon}
                    filled={isActive}
                    className={`text-[22px] shrink-0 ${
                      isActive
                        ? ''
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  />
                  <span className="whitespace-nowrap truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Alternar Perfil de Uso */}
          <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t-2 border-light-outline-variant dark:border-dark-outline-variant">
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
                    onClick={() => handleRoleSwitch(role)}
                    className={`min-h-[48px] px-gutter-xs rounded-md font-label text-label-sm cursor-pointer transition-colors whitespace-nowrap ${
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
          </div>
        </div>

        {/* Status de Sincronização do Perfil Ativo */}
        <button
          type="button"
          onClick={() =>
            setScreen(mobileRole === 'Cuidador' ? 'web-plantao' : 'web-vincular-idoso')
          }
          className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex items-center gap-gutter-sm text-left hover:border-light-primary dark:hover:border-dark-primary transition-colors cursor-pointer"
        >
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
        </button>
      </aside>

      {/* Conteúdo Principal */}
      <main className="lg:col-span-9 p-gutter-lg lg:p-section flex flex-col gap-gutter-xl">
        {/* Cabeçalho da Página (Ações específicas por perfil) */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-display text-display-lg text-light-on-surface dark:text-dark-on-surface text-balance">
              {title}
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {subtitle}
            </p>
          </div>

          {mobileRole === 'Gestor' && (
            <div className="flex flex-wrap items-center gap-gutter-md shrink-0 no-print">
              <button
                type="button"
                onClick={handleShare}
                aria-label={
                  shareCopied
                    ? 'Convite copiado para familiares'
                    : 'Compartilhar acesso com familiares'
                }
                title={
                  shareCopied
                    ? 'Convite copiado para familiares'
                    : 'Compartilhar acesso com familiares'
                }
                className="w-[56px] h-[56px] rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low inline-flex items-center justify-center cursor-pointer shrink-0"
              >
                <MaterialIcon
                  name={shareCopied ? 'check' : 'group_add'}
                  className="text-[24px]"
                />
              </button>

              <button
                type="button"
                onClick={handleExportPdf}
                className="min-h-[56px] px-gutter-lg py-gutter-sm rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-primary/25 transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                <MaterialIcon
                  name={pdfReady ? 'check_circle' : 'picture_as_pdf'}
                  className="text-[24px] text-light-primary dark:text-dark-primary"
                  filled={pdfReady}
                />
                <span className="font-label text-label-md">
                  {pdfReady ? 'PDF pronto!' : 'Exportar PDF'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="min-h-[56px] px-gutter-lg py-gutter-sm rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-primary/30 transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                <MaterialIcon name="add_circle" className="text-[24px]" />
                <span className="font-label text-label-md">Novo Medicamento</span>
              </button>
            </div>
          )}

          {mobileRole === 'Cuidador' && (
            <div className="flex flex-wrap items-center gap-gutter-sm shrink-0 no-print">
              <span className="min-h-[48px] px-gutter-md rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-on-surface dark:text-dark-on-surface inline-flex items-center gap-gutter-xs whitespace-nowrap">
                <MaterialIcon
                  name="badge"
                  className="text-[20px] text-light-primary dark:text-dark-primary"
                />
                <span>Turno Sônia · 07h–19h</span>
              </span>
              <span
                role="status"
                className="min-h-[48px] px-gutter-md rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm inline-flex items-center gap-gutter-xs whitespace-nowrap"
              >
                <MaterialIcon name="cloud_done" className="text-[20px]" filled />
                <span>Salvo offline</span>
              </span>
            </div>
          )}

          {mobileRole === 'Idoso' && (
            <div className="flex flex-wrap items-center gap-gutter-md shrink-0 no-print">
              <button
                type="button"
                onClick={handleHelpClick}
                className="min-h-[56px] px-gutter-lg py-gutter-sm rounded-md bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container border-2 border-light-error dark:border-dark-error hover:bg-light-error hover:text-light-on-error focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-light-error/30 transition-colors duration-state-change ease-state-change inline-flex items-center justify-center gap-gutter-xs cursor-pointer whitespace-nowrap shrink-0"
              >
                <MaterialIcon name="sos" className="text-[24px]" filled />
                <span className="font-label text-label-md">Ajuda</span>
              </button>
            </div>
          )}
        </header>

        {shareCopied && (
          <div
            role="status"
            className="rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-md py-gutter-sm font-label text-label-md flex items-center gap-gutter-sm no-print"
          >
            <MaterialIcon name="check_circle" className="text-[22px]" filled />
            <span>Convite familiar copiado para compartilhar!</span>
          </div>
        )}

        {fallbackHelpOpen && mobileRole === 'Idoso' && !onElderlyHelp && (
          <div
            role="alert"
            className="rounded-xl bg-light-error-container dark:bg-dark-error-container border-2 border-light-error dark:border-dark-error p-gutter-lg flex items-center justify-between gap-gutter-md no-print"
          >
            <div className="flex items-center gap-gutter-sm">
              <MaterialIcon
                name="phone_in_talk"
                className="text-[28px] text-light-on-error-container dark:text-dark-on-error-container"
                filled
              />
              <span className="font-label text-label-md text-light-on-error-container dark:text-dark-on-error-container">
                Chamando {elderlyProfile.emergencyContactName} · Seu contato foi avisado e vai falar com você agora.
              </span>
            </div>
            <button
              type="button"
              onClick={() => setFallbackHelpOpen(false)}
              className="min-h-[44px] px-gutter-md rounded-md bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest text-light-on-surface dark:text-dark-on-surface border border-light-outline dark:border-dark-outline font-label text-label-sm cursor-pointer whitespace-nowrap"
            >
              Fechar
            </button>
          </div>
        )}

        {children}
      </main>

      {/* Modal de Cadastro de Receita Web (exclusivo do Gestor) */}
      {modalOpen && mobileRole === 'Gestor' && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/50 dark:bg-black/70 flex items-center justify-center p-gutter-xl no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-novo-medicamento-titulo"
        >
          <form
            onSubmit={handleSaveMedication}
            className="w-full max-w-lg bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-xl flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between">
              <h2
                id="modal-novo-medicamento-titulo"
                className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface"
              >
                Novo Medicamento
              </h2>
              <button
                type="button"
                aria-label="Fechar"
                onClick={() => setModalOpen(false)}
                className="w-[56px] h-[56px] rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface flex items-center justify-center cursor-pointer hover:bg-light-surface-container dark:hover:bg-dark-surface-container"
              >
                <MaterialIcon name="close" className="text-[24px]" />
              </button>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Ao salvar, o lembrete com foto e áudio é sincronizado imediatamente com o celular da Dona Helena.
            </p>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="web-nome"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Nome do medicamento
              </label>
              <input
                id="web-nome"
                type="text"
                value={medName}
                onChange={(e) => setMedName(e.target.value)}
                required
                className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="web-hora"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Horário
                </label>
                <input
                  id="web-hora"
                  type="text"
                  value={medTime}
                  onChange={(e) => setMedTime(e.target.value)}
                  required
                  className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-mono text-body-md tabular-nums focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="web-qtd"
                  className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
                >
                  Comprimidos
                </label>
                <input
                  id="web-qtd"
                  type="number"
                  min={1}
                  value={medQty}
                  onChange={(e) => setMedQty(e.target.value)}
                  required
                  className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-mono text-body-md tabular-nums focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
                />
              </div>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="web-instrucao"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Instrução em voz alta
              </label>
              <input
                id="web-instrucao"
                type="text"
                value={medInstruction}
                onChange={(e) => setMedInstruction(e.target.value)}
                className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
            </div>

            <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border-2 border-dashed border-light-outline dark:border-dark-outline p-gutter-md flex items-center gap-gutter-sm">
              <MaterialIcon
                name="photo_camera"
                className="text-[28px] text-light-primary dark:text-dark-primary"
              />
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Foto da caixa vinculada para Dona Helena
              </span>
            </div>

            <button
              type="submit"
              className="min-h-[56px] px-gutter-xl rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md hover:bg-light-primary-container dark:hover:bg-dark-primary-container transition-colors cursor-pointer"
            >
              Sincronizar com App Idoso
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
