import { Check, HeartHandshake } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Eyebrow } from '../components/ui/Eyebrow';
import { Photo } from '../components/ui/Photo';
import { Reveal } from '../components/ui/Reveal';
import { PHOTOS } from '../config/site';
import { PAIN_POINTS } from '../data/content';

export function PatientIdentification() {
  return (
    <section aria-labelledby="identificacao-title" className="bg-white py-20 sm:py-28">
      <Container className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        {/* Composição assimétrica */}
        <Reveal className="relative order-2 mx-auto w-full max-w-[520px] pb-16 pr-10 sm:pb-20 sm:pr-16 lg:order-1">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-[26px] bg-mist">
            <Photo
              src={PHOTOS.officeMain}
              alt="Atendimento odontológico no consultório"
              placeholderLabel="Imagem do consultório"
              placeholderHint="Atendimento ou ambiente clínico real"
            />
          </div>
          <div className="absolute bottom-0 right-0 aspect-square w-[52%] overflow-hidden rounded-[22px] border-[6px] border-white bg-mist shadow-float">
            <Photo
              src={PHOTOS.officeDetail}
              alt="Detalhe de equipamento odontológico"
              placeholderLabel="Detalhe clínico"
            />
          </div>
          <div className="absolute left-4 top-6 flex max-w-[230px] items-start gap-3 rounded-2xl bg-white p-4 shadow-float sm:-left-6 sm:top-10">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-petrol/10 text-petrol">
              <HeartHandshake size={17} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <p className="text-[13px] font-medium leading-snug text-navy">
              Avaliação individual antes de qualquer procedimento
            </p>
          </div>
        </Reveal>

        {/* Texto */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <Eyebrow>Você se identifica?</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="identificacao-title"
              className="mt-5 text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-navy sm:text-[42px]"
            >
              Conviver com o desconforto virou rotina… <span className="text-petrol">mas não deveria.</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-[520px] text-[16.5px] leading-[1.7] text-slate-600">
              Muitas pessoas adiam o cuidado com o sorriso por medo, falta de tempo ou experiências ruins. Veja se
              alguma destas situações faz parte do seu dia a dia:
            </p>
          </Reveal>
          <ul className="mt-9 divide-y divide-line border-y border-line">
            {PAIN_POINTS.map((item, i) => (
              <Reveal as="li" key={item} delay={180 + i * 60} className="flex gap-4 py-5">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-petrol text-white">
                  <Check size={13} strokeWidth={2.6} aria-hidden="true" />
                </span>
                <span className="text-[15.5px] leading-[1.6] text-graphite">{item}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
