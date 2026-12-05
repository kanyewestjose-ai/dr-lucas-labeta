import { Ear, Microscope, HeartHandshake } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Eyebrow } from '../components/ui/Eyebrow';
import { PillButton } from '../components/ui/PillButton';
import { Reveal } from '../components/ui/Reveal';
import { DIFFERENTIALS } from '../data/content';
import { buildWhatsAppLink, WA_MESSAGES } from '../lib/whatsapp';

const icons = [Ear, Microscope, HeartHandshake];

export function Differentials() {
  return (
    <section aria-labelledby="diferenciais-title" className="relative overflow-hidden bg-navy py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-petrol/25 blur-3xl"
      />
      <Container className="relative">
        <div className="mx-auto max-w-[640px] text-center">
          <Reveal>
            <Eyebrow tone="light" center>
              Diferenciais
            </Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="diferenciais-title"
              className="mt-5 text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-white sm:text-[44px]"
            >
              O que torna meu atendimento diferente
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 text-[16.5px] leading-[1.7] text-slate-300">
              Tratamentos odontológicos pedem confiança. Por isso, cada etapa é conduzida com tempo, clareza e
              proximidade.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 md:grid-cols-3">
          {DIFFERENTIALS.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal
                as="li"
                key={item.title}
                delay={i * 90}
                className="rounded-[22px] border border-white/10 bg-white/5 p-7 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.07] sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-petrol text-white">
                    <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="text-[13px] font-semibold tracking-[0.12em] text-white/35">0{i + 1}</span>
                </div>
                <h3 className="mt-7 text-[19px] font-semibold tracking-[-0.015em] text-white">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-slate-300">{item.description}</p>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="mt-14 flex justify-center">
          <PillButton variant="outlineLight" href={buildWhatsAppLink(WA_MESSAGES.differentials)}>
            Agendar minha primeira consulta
          </PillButton>
        </Reveal>
      </Container>
    </section>
  );
}
