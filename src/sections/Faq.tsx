import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Eyebrow } from '../components/ui/Eyebrow';
import { Reveal } from '../components/ui/Reveal';
import { FAQ } from '../data/content';
import { SITE } from '../config/site';
import { buildWhatsAppLink, WA_MESSAGES } from '../lib/whatsapp';

export function Faq() {
  const uid = useId();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="duvidas" aria-labelledby="duvidas-title" className="bg-white py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <Eyebrow>Dúvidas frequentes</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="duvidas-title"
              className="mt-5 text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-navy sm:text-[44px]"
            >
              Perguntas que meus pacientes <span className="text-petrol">sempre fazem</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 text-[16px] leading-[1.7] text-slate-600">
              As respostas são orientações gerais e não substituem a avaliação individual. Ficou com alguma dúvida?{' '}
              <a
                href={buildWhatsAppLink(WA_MESSAGES.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-petrol underline underline-offset-4 hover:text-petrol-hover"
              >
                Fale com o {SITE.shortName}
              </a>
              .
            </p>
          </Reveal>
        </div>

        <ul className="border-t border-line">
          {FAQ.map((item, i) => {
            const isOpen = open === i;
            const btnId = `${uid}-q${i}`;
            const panelId = `${uid}-a${i}`;
            return (
              <Reveal as="li" key={item.question} delay={i * 60} className="border-b border-line">
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-start gap-4 py-6 text-left sm:gap-6"
                  >
                    <span className="pt-0.5 text-[14px] font-semibold tabular-nums text-petrol">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 text-[17px] font-semibold leading-snug tracking-[-0.01em] text-navy transition-colors group-hover:text-petrol sm:text-[18px]">
                      {item.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                        isOpen ? 'rotate-45 border-petrol bg-petrol text-white' : 'border-line text-navy group-hover:border-petrol/40'
                      }`}
                    >
                      <Plus size={16} strokeWidth={2} />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  className={`grid transition-[grid-template-rows] duration-400 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden" {...(!isOpen ? { inert: true } : {})}>
                    <p className="pb-7 pl-[34px] pr-2 text-[15.5px] leading-[1.75] text-slate-600 sm:pl-[46px] sm:pr-14">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
