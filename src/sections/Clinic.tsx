import { Clock, MapPin, ShieldCheck, Sofa, Cpu, ExternalLink } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Eyebrow } from '../components/ui/Eyebrow';
import { PillButton } from '../components/ui/PillButton';
import { Photo } from '../components/ui/Photo';
import { Reveal } from '../components/ui/Reveal';
import { PHOTOS, SITE } from '../config/site';
import { buildWhatsAppLink, WA_MESSAGES } from '../lib/whatsapp';

const pillars = [
  { icon: Cpu, title: 'Estrutura moderna', text: 'Recursos atualizados para diagnóstico e tratamento.' },
  { icon: Sofa, title: 'Conforto', text: 'Ambiente pensado para você se sentir tranquilo.' },
  { icon: ShieldCheck, title: 'Biossegurança', text: 'Protocolos rigorosos de higiene e esterilização.' },
];

/** Referência geográfica visual — sem endereço inventado */
function LocationCard() {
  return (
    <div className="relative overflow-hidden rounded-[22px] border border-line bg-ice">
      <svg aria-hidden="true" viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" className="h-[200px] w-full sm:h-[220px]">
        <rect width="400" height="220" fill="#eef3f7" />
        <path d="M-10 150 C 80 120, 140 190, 230 150 S 360 90, 420 120" fill="none" stroke="#cfe0ec" strokeWidth="18" strokeLinecap="round" />
        <g stroke="#dde7ee" strokeWidth="6" fill="none">
          <path d="M60 -10 L 90 230" />
          <path d="M-10 70 L 410 40" />
          <path d="M250 -10 L 300 230" />
          <path d="M-10 200 L 410 185" />
          <path d="M150 -10 L 175 230" />
        </g>
        <circle cx="200" cy="105" r="38" fill="#0B4F78" opacity="0.08" />
        <circle cx="200" cy="105" r="20" fill="#0B4F78" opacity="0.12" />
      </svg>
      <div className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-full">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-petrol text-white shadow-float ring-4 ring-white">
          <MapPin size={19} strokeWidth={2} />
        </span>
      </div>
      <div className="flex flex-col gap-3 border-t border-line bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[15px] font-semibold text-navy">{SITE.clinic}</p>
          <p className="text-[14px] text-slate-500">{SITE.location}</p>
        </div>
        <a
          href={SITE.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-petrol hover:text-petrol-hover"
        >
          Ver no Google Maps <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function Clinic() {
  return (
    <section id="consultorio" aria-labelledby="consultorio-title" className="bg-white py-20 sm:py-28">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-20">
          <div>
            <Reveal>
              <Eyebrow>Consultório</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h2
                id="consultorio-title"
                className="mt-5 text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-navy sm:text-[44px]"
              >
                Um espaço pensado para <span className="text-petrol">cuidar de você</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <p className="text-[16.5px] leading-[1.7] text-slate-600">
              O atendimento acontece na {SITE.clinic}, em {SITE.city}. Um ambiente organizado para oferecer
              estrutura moderna, conforto durante a consulta e protocolos de biossegurança em todas as etapas do
              tratamento.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-12 aspect-[16/10] overflow-hidden rounded-[28px] bg-mist sm:aspect-[21/9]">
          <Photo
            src={PHOTOS.clinicWide}
            alt={`Consultório da ${SITE.clinic}`}
            placeholderLabel="Imagem ampla do consultório"
            placeholderHint="Fotografia real da OralDents"
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <ul className="grid gap-6 sm:grid-cols-3 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-line">
              {pillars.map(({ icon: Icon, title, text }, i) => (
                <Reveal as="li" key={title} delay={i * 70} className="flex gap-4 lg:py-5 lg:first:pt-0">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px] bg-ice text-petrol">
                    <Icon size={19} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold text-navy">{title}</h3>
                    <p className="mt-1 text-[14.5px] leading-[1.6] text-slate-600">{text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-8 flex items-center gap-3 rounded-2xl bg-ice px-5 py-4">
              <Clock size={18} className="shrink-0 text-petrol" aria-hidden="true" />
              <p className="text-[15px] text-navy">
                <span className="font-semibold">Horário de atendimento:</span> {SITE.hours}
              </p>
            </Reveal>
            <Reveal className="mt-8">
              <PillButton href={buildWhatsAppLink(WA_MESSAGES.clinic)}>Agendar um horário</PillButton>
            </Reveal>
          </div>
          <Reveal delay={120}>
            <LocationCard />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
