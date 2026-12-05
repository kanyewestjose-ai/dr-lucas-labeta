import { Container } from '../components/ui/Container';
import { Eyebrow } from '../components/ui/Eyebrow';
import { PillButton } from '../components/ui/PillButton';
import { Reveal } from '../components/ui/Reveal';
import { TREATMENTS } from '../data/content';
import { buildWhatsAppLink, WA_MESSAGES } from '../lib/whatsapp';

export function Treatments() {
  return (
    <section id="tratamentos" aria-labelledby="tratamentos-title" className="bg-ice py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-[680px] text-center">
          <Reveal>
            <Eyebrow center>Especialidades e tratamentos</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="tratamentos-title"
              className="mt-5 text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-navy sm:text-[44px]"
            >
              Veja como o <span className="text-petrol">Dr. Lucas</span> pode te ajudar
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 text-[16.5px] leading-[1.7] text-slate-600">
              Da prevenção à reabilitação completa, cada tratamento começa com escuta, diagnóstico cuidadoso e um
              plano pensado para a sua realidade.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map(({ icon: Icon, title, description }, i) => (
            <Reveal
              as="li"
              key={title}
              delay={(i % 3) * 80}
              className="group rounded-[22px] border border-line bg-white p-7 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-petrol/25 hover:shadow-soft sm:p-8"
            >
              <span className="grid h-12 w-12 place-items-center rounded-[14px] bg-petrol text-white transition-colors duration-300 group-hover:bg-petrol-hover">
                <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-7 text-[19px] font-semibold tracking-[-0.015em] text-navy">{title}</h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-slate-600">{description}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-14 flex flex-col items-center gap-6 text-center">
          <p className="max-w-[520px] text-[15.5px] leading-[1.7] text-slate-600">
            Não sabe qual tratamento é o ideal para você? Agende uma avaliação e entenda, com calma, o melhor caminho
            para o seu sorriso.
          </p>
          <PillButton href={buildWhatsAppLink(WA_MESSAGES.treatments)}>Agendar minha avaliação</PillButton>
        </Reveal>
      </Container>
    </section>
  );
}
