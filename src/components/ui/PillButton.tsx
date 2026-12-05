import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

type Variant = 'primary' | 'whatsapp' | 'outlineLight';

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  /** Ocupa a largura toda no mobile (padrão: true) */
  stretchOnMobile?: boolean;
  className?: string;
};

type LinkProps = BaseProps & { href: string; external?: boolean; type?: never; onClick?: never };
type ButtonProps = BaseProps & {
  href?: never;
  external?: never;
  type?: 'button' | 'submit';
  onClick?: () => void;
};

const variants: Record<Variant, { root: string; circle: string }> = {
  primary: {
    root: 'bg-petrol text-white hover:bg-petrol-hover',
    circle: 'bg-white text-petrol',
  },
  whatsapp: {
    root: 'bg-whatsapp text-white hover:bg-whatsapp-hover',
    circle: 'bg-white text-whatsapp',
  },
  outlineLight: {
    root: 'bg-petrol text-white ring-1 ring-white/15 hover:bg-[#0d5c8b]',
    circle: 'bg-white text-petrol',
  },
};

/** Botão pill padrão do site: texto + círculo branco com seta ↗ */
export function PillButton(props: LinkProps | ButtonProps) {
  const { children, variant = 'primary', stretchOnMobile = true, className = '' } = props;
  const v = variants[variant];

  const classes = [
    'group inline-flex items-center justify-between gap-3 rounded-full py-1.5 pl-5 pr-1.5 sm:gap-4 sm:pl-6',
    'text-[14.5px] sm:text-[15px] sm:whitespace-nowrap font-semibold tracking-[-0.005em] transition-colors duration-300',
    'focus-visible:outline-offset-4',
    stretchOnMobile ? 'w-full sm:w-auto' : '',
    v.root,
    className,
  ].join(' ');

  const content = (
    <>
      <span className="py-1.5 text-left leading-snug">{children}</span>
      <span
        aria-hidden="true"
        className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${v.circle}`}
      >
        <ArrowUpRight size={17} strokeWidth={2.2} />
      </span>
    </>
  );

  if ('href' in props && props.href) {
    const external = props.external ?? /^https?:/.test(props.href);
    return (
      <a
        href={props.href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={(props as ButtonProps).type ?? 'button'} onClick={(props as ButtonProps).onClick} className={classes}>
      {content}
    </button>
  );
}
