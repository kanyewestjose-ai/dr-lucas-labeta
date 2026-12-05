import type { ReactNode } from 'react';

type EyebrowProps = {
  children: ReactNode;
  tone?: 'default' | 'light';
  center?: boolean;
  className?: string;
};

/** Traço de 20px + identificação da seção em caixa alta */
export function Eyebrow({ children, tone = 'default', center = false, className = '' }: EyebrowProps) {
  const color = tone === 'light' ? 'text-[#9fc3dc]' : 'text-[#0B4F78]';
  const line = tone === 'light' ? 'bg-[#9fc3dc]' : 'bg-[#0B4F78]';
  return (
    <p
      className={`flex items-center gap-3 ${center ? 'justify-center' : ''} text-xs font-semibold tracking-[0.18em] uppercase ${color} ${className}`}
    >
      <span aria-hidden="true" className={`h-px w-5 shrink-0 ${line}`} />
      <span>{children}</span>
    </p>
  );
}
