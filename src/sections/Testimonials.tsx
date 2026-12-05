import { Info } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Eyebrow } from '../components/ui/Eyebrow';
import { Reveal } from '../components/ui/Reveal';
import { Stars } from '../components/ui/Stars';
import type { Testimonial } from '../data/content';

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-label="Avaliação do Google" role="img">
      <path fill="#4285F4" d="M23.5 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.45a5.5 5.5 0 0 1-2.4 3.62v3h3.88c2.27-2.1 3.57-5.18 3.57-8.81Z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.94-2.92l-3.88-3c-1.07.72-2.45 1.15-4.06 1.15-3.13 0-5.78-2.11-6.72-4.95H1.27v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.28 14.28a7.2 7.2 0 0 1 0-4.56v-3.1H1.27a12 12 0 0 0 0 10.76l4.01-3.1Z" />
      <path fill="#EA4335" d="M12 4.77c1.76 0 3.34.6 4.59 1.8l3.44-3.44A11.97 11.97 0 0 0 12 0 12 12 0 0 0 1.27 6.62l4.01 3.1C6.22 6.88 8.87 4.77 12 4.77Z" />
    </svg>
  );
}

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-[20px] border border-line bg-white p-6 transition-shadow duration-300 hover:shadow-soft">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-[15px] font-semibold ${
            item.isDemo ? 'bg-slate-100 text-slate-400' : 'bg-petrol/10 text-petrol'
          }`}
        >
          {item.name.charAt(0).toUpperCase()}
        </span>
        <figcaption className="min-w-0 flex-1">
          <p className={`truncate text-[14.5px] font-semibold ${item.isDemo ? 'text-slate-500' : 'text-navy'}`}>
            {item.name}
          </p>
          <Stars size={12} muted={item.isDemo} label={item.isDemo ? 'Exemplo de avaliação' : 'Cinco estrelas'} />
        </figcaption>
        {item.isDemo ? (
          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-amber-700">
            Exemplo
          </span>
        ) : (
          item.source === 'google' && <GoogleMark />
        )}
      </div>
      <blockquote className={`mt-4 text-[14.5px] leading-[1.65] ${item.isDemo ? 'italic text-slate-400' : 'text-slate-600'}`}>
        {item.text}
      </blockquote>
    </figure>
  );
}

export function Testimonials({ items }: { items: Testimonial[] }) {
  const hasDemo = items.some((t) => t.isDemo);

  return (
    <section id="depoimentos" aria-labelledby="depoimentos-title" className="bg-ice py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-[640px] text-center">
          <Reveal>
            <Eyebrow center>Depoimentos</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="depoimentos-title"
              className="mt-5 text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-navy sm:text-[44px]"
            >
              O que nossos <span className="text-petrol">pacientes dizem?</span>
            </h2>
          </Reveal>
          {hasDemo && (
            <Reveal delay={140}>
              <p className="mx-auto mt-6 inline-flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-left text-[13px] leading-snug text-amber-800">
                <Info size={16} className="mt-px shrink-0" aria-hidden="true" />
                Prévia: os cards abaixo são espaços de exemplo e serão substituídos por depoimentos reais, autorizados
                pelos pacientes.
              </p>
            </Reveal>
          )}
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal as="li" key={i} delay={(i % 4) * 60}>
              <TestimonialCard item={item} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
