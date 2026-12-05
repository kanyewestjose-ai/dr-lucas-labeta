import { BadgeCheck, Stethoscope } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Eyebrow } from '../components/ui/Eyebrow';
import { PillButton } from '../components/ui/PillButton';
import { Photo } from '../components/ui/Photo';
import { Reveal } from '../components/ui/Reveal';
import { PHOTOS, SITE } from '../config/site';
import { buildWhatsAppLink, WA_MESSAGES } from '../lib/whatsapp';

export function About() {
  const credentials = [
    { icon: BadgeCheck, text: `${SITE.profession} • ${SITE.cro}` },
    { icon: Stethoscope, text: `Especialista em ${SITE.specialty} e ${SITE.practice} — ${SITE.clinicShort} ${SITE.city}` },
  ];

  return (
    <section id="sobre" aria-labelledby="sobre-title" className="bg-white py-20 sm:py-28">
      <Container className="grid items-center gap-16 lg:grid-cols-[1fr_0.9fr] lg:gap-24">
        <div>
          <Reveal>
            <Eyebrow>Conheça o {SITE.displayName}</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="sobre-title"
              className="mt-5 text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-navy sm:text-[44px]"
            >
              Odontologia <span className="text-petrol">com propósito</span> e acolhimento
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-7 text-[18px] font-medium leading-[1.65] text-navy">
              “Mais do que avaliar dentes, quero conhecer você, entender o que o seu sorriso representa na sua vida e
              construir um plano seguro e transparente.”
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-5 text-[16px] leading-[1.75] text-slate-600">
              Cada paciente chega com uma história, um receio e um objetivo diferentes. Por isso, o atendimento começa
              pela escuta e segue com um planejamento individualizado, explicado em detalhes, para que você saiba
              exatamente o que será feito, por que e em quais etapas. O cuidado continua do primeiro contato ao
              acompanhamento depois do tratamento.
            </p>
          </Reveal>

          <ul className="mt-9 space-y-4">
            {credentials.map(({ icon: Icon, text }, i) => (
              <Reveal as="li" key={text} delay={240 + i * 60} className="flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px] bg-ice text-petrol">
                  <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="text-[15px] font-semibold leading-snug text-navy">{text}</span>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={360} className="mt-10">
            <PillButton href={buildWhatsAppLink(WA_MESSAGES.about)}>Agendar consulta com o Dr. Lucas</PillButton>
          </Reveal>
        </div>

        <Reveal delay={120} className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
          <div className="aspect-[4/5] overflow-hidden rounded-[28px] bg-mist">
            <Photo
              src={PHOTOS.doctorAbout}
              alt={`Retrato editorial do ${SITE.displayName}`}
              placeholderLabel="Retrato editorial do Dr. Lucas"
              placeholderHint="Jaleco branco, camisa preta e braços cruzados"
              kind="portrait"
            />
          </div>
          <div className="absolute -bottom-6 left-4 right-4 rounded-2xl bg-navy p-5 text-white shadow-float sm:-left-8 sm:right-auto sm:max-w-[300px]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9fc3dc]">{SITE.signature}</p>
            <p className="mt-2 text-[15px] font-medium leading-snug">{SITE.slogan}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
