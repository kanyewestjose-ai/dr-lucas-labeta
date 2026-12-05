import { Camera, UserRound } from 'lucide-react';

type PhotoProps = {
  src: string | null;
  alt: string;
  /** Texto exibido no espaço reservado enquanto a foto não é enviada */
  placeholderLabel: string;
  placeholderHint?: string;
  kind?: 'portrait' | 'scene';
  className?: string;
  /** Prioriza o carregamento (foto do Hero) */
  priority?: boolean;
};

/**
 * Fotografia com fallback estruturado.
 * Sem foto real disponível, mostra um espaço reservado — nunca uma imagem de outra pessoa.
 */
export function Photo({
  src,
  alt,
  placeholderLabel,
  placeholderHint,
  kind = 'scene',
  className = '',
  priority = false,
}: PhotoProps) {
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-full w-full object-cover object-top ${className}`}
      />
    );
  }

  const Icon = kind === 'portrait' ? UserRound : Camera;

  return (
    <div
      role="img"
      aria-label={`${alt} (fotografia a ser adicionada)`}
      className={`photo-slot relative flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center ${className}`}
    >
      {kind === 'portrait' && (
        <svg
          aria-hidden="true"
          viewBox="0 0 200 240"
          className="absolute inset-x-0 bottom-0 mx-auto h-[78%] w-auto text-[#cddae4]"
          fill="currentColor"
        >
          <circle cx="100" cy="72" r="38" />
          <path d="M18 240c4-58 38-96 82-96s78 38 82 96Z" />
        </svg>
      )}
      <div className="relative z-10 flex flex-col items-center gap-2 rounded-2xl bg-white/80 px-5 py-4 backdrop-blur-sm">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-[#0B4F78]/10 text-[#0B4F78]">
          <Icon size={18} strokeWidth={1.8} />
        </span>
        <span className="text-[13px] font-semibold text-[#082A42]">{placeholderLabel}</span>
        {placeholderHint && <span className="hidden max-w-[220px] text-xs sm:block leading-relaxed text-slate-500">{placeholderHint}</span>}
      </div>
    </div>
  );
}
