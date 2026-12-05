import { Container } from '../components/ui/Container';
import { Eyebrow } from '../components/ui/Eyebrow';
import { PillButton } from '../components/ui/PillButton';
import { Reveal } from '../components/ui/Reveal';
import { Stars } from '../components/ui/Stars';
import { PROCEDURES } from '../data/content';
import { SITE } from '../config/site';
import { buildWhatsAppLink, WA_MESSAGES } from '../lib/whatsapp';

export function Procedures() {
  return (
    <section aria-labelledby="procedimentos-title" className="bg-white py-20 sm:py-28">
      <Container className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <Eyebrow>Cuidado odontológico</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="procedimentos-title"
              className="mt-5 text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-navy sm:text-[44px]"
            >
              Procedimentos e tratamentos
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 text-[16.5px] leading-[1.7] text-slate-600">
              O {SITE.displayName} trabalha com soluções que vão desde os cuidados preventivos do dia a dia até
              reabilitações odontológicas completas, sempre com indicação baseada na avaliação de cada paciente.
            </p>
          </Reveal>
          <Reveal delay={200} className="mt-9 flex flex-col gap-6 sm:flex-row sm:flex-wrap sm:items-center">
            <PillButton href={buildWhatsAppLink(WA_MESSAGES.procedures)}>Agendar avaliação</PillButton>
            <div className="flex items-center gap-3 whitespace-nowrap">
              <Stars size={14} label="Atendimento bem avaliado" />
              <span className="text-[13px] font-medium text-slate-500">Atendimento individualizado</span>
            </div>
          </Reveal>
        </div>

        <ol className="border-t border-line">
          {PROCEDURES.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={i * 60}
              className="group grid grid-cols-[48px_1fr] gap-x-4 border-b border-line py-7 sm:grid-cols-[72px_1fr] sm:py-8"
            >
              <span className="pt-0.5 text-[15px] font-semibold tabular-nums text-petrol">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-[19px] font-semibold tracking-[-0.015em] text-navy transition-colors duration-300 group-hover:text-petrol sm:text-[21px]">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-[520px] text-[15px] leading-[1.65] text-slate-600">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
