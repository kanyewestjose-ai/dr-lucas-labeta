import { Instagram } from 'lucide-react';
import { Container } from '../ui/Container';
import { PillButton } from '../ui/PillButton';
import { Logo } from './Header';
import { SITE } from '../../config/site';
import { buildWhatsAppLink, WA_MESSAGES } from '../../lib/whatsapp';

type FooterProps = {
  links: ReadonlyArray<{ label: string; href: string }>;
  onOpenPrivacy: () => void;
};

export function Footer({ links, onOpenPrivacy }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      {/* CTA final */}
      <Container>
        <div className="flex flex-col gap-8 border-b border-white/10 py-16 sm:py-20 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[560px]">
            <p className="text-[30px] font-semibold leading-[1.15] tracking-[-0.03em] sm:text-[38px]">
              Seu sorriso merece um cuidado sem pressa.
            </p>
            <p className="mt-4 text-[16px] leading-[1.7] text-slate-300">
              Agende sua avaliação na {SITE.clinicShort}, em {SITE.location}.
            </p>
          </div>
          <PillButton variant="outlineLight" href={buildWhatsAppLink(WA_MESSAGES.footer)}>
            Agendar consulta com o Dr. Lucas
          </PillButton>
        </div>
      </Container>

      <Container>
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 text-[14.5px] leading-[1.7] text-slate-300">
              {SITE.profession} • {SITE.cro}
              <br />
              Especialista em {SITE.specialty} • {SITE.practice}
            </p>
            <p className="mt-4 text-[14.5px] italic text-slate-400">“{SITE.slogan}”</p>
          </div>

          <nav aria-label="Rodapé">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9fc3dc]">Navegação</p>
            <ul className="mt-5 space-y-3">
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-[14.5px] text-slate-300 transition-colors hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contato" className="text-[14.5px] text-slate-300 transition-colors hover:text-white">
                  Agendamento
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9fc3dc]">Atendimento</p>
            <ul className="mt-5 space-y-3 text-[14.5px] text-slate-300">
              <li>{SITE.clinic}</li>
              <li>{SITE.location}</li>
              <li>{SITE.hours}</li>
              <li>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Instagram size={16} aria-hidden="true" /> {SITE.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/10 py-7 text-[13px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.signature} • Responsável técnico: {SITE.displayName} — {SITE.cro}. Todos os direitos
            reservados.
          </p>
          <button type="button" onClick={onOpenPrivacy} className="self-start text-left underline-offset-4 hover:text-white hover:underline sm:self-auto">
            Política de Privacidade
          </button>
        </div>
      </Container>
    </footer>
  );
}
