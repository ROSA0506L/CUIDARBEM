import React, { useState } from 'react';
import { useCuidaBem } from '../../context/CuidaBemContext';
import { MaterialIcon } from '../shared/MaterialIcon';

interface MobileNewMedicationModalProps {
  open: boolean;
  onClose: () => void;
}

export function MobileNewMedicationModal({ open, onClose }: MobileNewMedicationModalProps) {
  const { addMedication } = useCuidaBem();
  const [medName, setMedName] = useState('Losartana 50mg');
  const [medTime, setMedTime] = useState('20h00');
  const [medQty, setMedQty] = useState('30');
  const [medInstruction, setMedInstruction] = useState('Tomar 1 comprimido após o jantar');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addMedication({
      name: medName,
      time: medTime,
      stockTotal: parseInt(medQty, 10) || 30,
      voiceInstruction: medInstruction,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-light-on-surface/50 dark:bg-black/70 flex items-end sm:items-center justify-center p-gutter-md no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-modal-novo-medicamento"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[390px] bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border-2 border-light-outline-variant dark:border-dark-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between gap-gutter-sm">
          <h2
            id="mobile-modal-novo-medicamento"
            className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
          >
            Novo Medicamento
          </h2>
          <button
            type="button"
            aria-label="Fechar"
            onClick={onClose}
            className="w-[48px] h-[48px] rounded-full bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface flex items-center justify-center cursor-pointer"
          >
            <MaterialIcon name="close" className="text-[24px]" />
          </button>
        </div>

        <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Ao salvar, o lembrete com foto e áudio é sincronizado imediatamente com o celular da Dona Helena.
        </p>

        <div className="flex flex-col gap-gutter-xs">
          <label
            htmlFor="mob-web-nome"
            className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
          >
            Nome do remédio
          </label>
          <input
            id="mob-web-nome"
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
              htmlFor="mob-web-hora"
              className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
            >
              Horário
            </label>
            <input
              id="mob-web-hora"
              type="text"
              value={medTime}
              onChange={(e) => setMedTime(e.target.value)}
              required
              className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-mono text-body-md tabular-nums focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="mob-web-qtd"
              className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
            >
              Comprimidos
            </label>
            <input
              id="mob-web-qtd"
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
            htmlFor="mob-web-instrucao"
            className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
          >
            Instrução em voz alta
          </label>
          <input
            id="mob-web-instrucao"
            type="text"
            value={medInstruction}
            onChange={(e) => setMedInstruction(e.target.value)}
            className="min-h-[56px] px-gutter-md rounded-md bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-2 border-light-outline dark:border-dark-outline font-body text-body-md focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
          />
        </div>

        <div className="rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border-2 border-dashed border-light-outline dark:border-dark-outline p-gutter-md flex items-center gap-gutter-sm">
          <MaterialIcon
            name="photo_camera"
            className="text-[28px] text-light-primary dark:text-dark-primary shrink-0"
          />
          <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Foto da caixa vinculada para Dona Helena
          </span>
        </div>

        <button
          type="submit"
          className="w-full min-h-[64px] px-gutter-xl py-gutter-md rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-2 border-light-primary dark:border-dark-primary hover:bg-light-primary-container dark:hover:bg-dark-primary-container transition-colors inline-flex items-center justify-center gap-gutter-sm cursor-pointer"
        >
          <MaterialIcon name="sync" className="text-[28px]" filled />
          <span className="font-label text-label-lg">Sincronizar com Idoso</span>
        </button>
      </form>
    </div>
  );
}
