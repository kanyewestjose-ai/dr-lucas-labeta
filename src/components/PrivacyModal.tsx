import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { SITE } from '../config/site';

/**
 * Política de Privacidade resumida (LGPD).
 * ⚠️ Texto-base: revisar com o profissional/assessoria jurídica antes da publicação.
 */
export function PrivacyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => e.target === dialogRef.current && onClose()}
      aria-labelledby="privacy-title"
      className="m-auto w-[calc(100%-2.5rem)] max-w-[640px] rounded-[24px] p-0 text-graphite shadow-float backdrop:bg-navy/50 backdrop:backdrop-blur-sm"
    >
      <div className="max-h-[80vh] overflow-y-auto p-7 sm:p-10">
        <div className="flex items-start justify-between gap-6">
          <h2 id="privacy-title" className="text-[22px] font-semibold tracking-[-0.02em] text-navy">
            Política de Privacidade
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-navy hover:bg-ice"
          >
            <X size={17} />
          </button>
        </div>
        <div className="mt-6 space-y-4 text-[15px] leading-[1.7] text-slate-600">
          <p>
            Este site pertence ao {SITE.displayName}, {SITE.profession} ({SITE.cro}), com atendimento na {SITE.clinic},
            em {SITE.location}. Respeitamos a sua privacidade e tratamos dados pessoais de acordo com a Lei Geral de
            Proteção de Dados (Lei nº 13.709/2018).
          </p>
          <p>
            <strong className="text-navy">Quais dados coletamos.</strong> No formulário de agendamento, você informa
            nome, WhatsApp, e-mail e o procedimento de interesse.
          </p>
          <p>
            <strong className="text-navy">Como usamos.</strong> Os dados servem apenas para montar a mensagem de
            agendamento enviada pelo WhatsApp e para retornar o seu contato. Eles não são usados para outras
            finalidades nem compartilhados com terceiros para fins comerciais.
          </p>
          <p>
            <strong className="text-navy">Armazenamento.</strong> Este site não grava os dados do formulário em banco
            de dados. A mensagem é montada no seu próprio navegador e enviada por você pelo WhatsApp, que tem a sua
            própria política de privacidade.
          </p>
          <p>
            <strong className="text-navy">Seus direitos.</strong> Você pode solicitar a qualquer momento acesso,
            correção ou exclusão dos dados compartilhados conosco, pelo WhatsApp ou pelo Instagram{' '}
            {SITE.instagramHandle}.
          </p>
        </div>
      </div>
    </dialog>
  );
}
