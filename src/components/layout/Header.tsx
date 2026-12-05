import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Container } from '../ui/Container';
import { PillButton } from '../ui/PillButton';
import { NAV_LINKS, SITE } from '../../config/site';
import { buildWhatsAppLink, WA_MESSAGES } from '../../lib/whatsapp';

export function Logo({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const main = tone === 'light' ? 'text-white' : 'text-navy';
  const sub = tone === 'light' ? 'text-white/60' : 'text-slate-500';
  const bar = tone === 'light' ? 'bg-white/25' : 'bg-slate-300';
  return (
    <span className="flex items-center gap-3 whitespace-nowrap">
      <span className={`text-[17px] font-bold tracking-[-0.02em] ${main}`}>{SITE.signature}</span>
      <span aria-hidden="true" className={`h-4 w-px ${bar}`} />
      <span className={`text-[15px] font-medium ${sub}`}>Odontologia</span>
    </span>
  );
}

type HeaderProps = { links?: ReadonlyArray<{ label: string; href: string }> };

export function Header({ links = NAV_LINKS }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        solid ? 'border-b border-line/80 bg-white/90 backdrop-blur-md' : 'border-b border-transparent bg-ice'
      }`}
    >
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <a href="#inicio" aria-label={`${SITE.signature} — voltar ao início`} onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative text-[14.5px] font-medium text-slate-600 transition-colors hover:text-petrol after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-petrol after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <a
            href={buildWhatsAppLink(WA_MESSAGES.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center whitespace-nowrap rounded-full border border-petrol/25 px-5 py-2.5 text-[14px] font-semibold text-petrol transition-colors hover:border-petrol hover:bg-petrol hover:text-white"
          >
            Agendar consulta
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full text-navy transition-colors hover:bg-navy/5 lg:hidden"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} strokeWidth={1.8} /> : <Menu size={22} strokeWidth={1.8} />}
        </button>
      </Container>
    </header>

      {/* Menu mobile (fora do header: o backdrop-blur do header prenderia o painel fixo) */}
      <div
        id="menu-mobile"
        className={`lg:hidden fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto bg-white transition-[opacity,visibility] duration-300 ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <Container className="flex h-full flex-col pb-10 pt-4">
          <nav aria-label="Navegação mobile">
            <ul className="divide-y divide-line">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between py-5 text-[22px] font-semibold tracking-[-0.02em] text-navy"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto space-y-5">
            <p className="text-sm text-slate-500">
              {SITE.profession} • {SITE.cro} • {SITE.location}
            </p>
            <PillButton href={buildWhatsAppLink(WA_MESSAGES.general)}>Agendar consulta com o Dr. Lucas</PillButton>
          </div>
        </Container>
      </div>
    </>
  );
}
