import { UserRound } from 'lucide-react';
import { Stars } from './Stars';
import { SITE } from '../../config/site';

const tones = ['bg-[#dbe8f1]', 'bg-[#c9dceb]', 'bg-[#b7cfe2]', 'bg-[#0B4F78]'];

/** Prova social visual: avatares neutros + estrelas + frase de atendimento */
export function SocialProof({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <div className="flex -space-x-2.5" aria-hidden="true">
        {tones.map((tone, i) => (
          <span
            key={i}
            className={`grid h-10 w-10 place-items-center rounded-full ring-[3px] ring-white ${tone} ${i === 3 ? 'text-white' : 'text-[#0B4F78]/70'}`}
          >
            <UserRound size={17} strokeWidth={1.8} />
          </span>
        ))}
      </div>
      <div className="flex flex-col gap-1">
        <Stars size={14} label="Atendimento bem avaliado" />
        <p className="text-[13px] font-medium text-slate-600">Atendimento individualizado em {SITE.location}</p>
      </div>
    </div>
  );
}
