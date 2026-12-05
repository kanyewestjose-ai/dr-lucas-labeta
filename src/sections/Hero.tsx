import { Award, Building2, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Eyebrow } from '../components/ui/Eyebrow';
import { PillButton } from '../components/ui/PillButton';
import { Photo } from '../components/ui/Photo';
import { SocialProof } from '../components/ui/SocialProof';
import { Reveal } from '../components/ui/Reveal';
import { PHOTOS, SITE } from '../config/site';
import { buildWhatsAppLink, WA_MESSAGES } from '../lib/whatsapp';

function FloatingBadge({ icon: Icon, children, className }: { icon: LucideIcon; children: string; className: string }) {
  return (
    <div
      className={`absolute z-10 flex items-center gap-2.5 rounded-2xl border border-white/70 bg-white/95 py-2.5 pl-2.5 pr-4 shadow-float backdrop-blur-sm ${className}`}
    >
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-petrol text-white">
        <Icon size={15} strokeWidth={2} aria-hidden="true" />
      </span>
      <span className="text-[12.5px] font-semibold leading-tight text-navy sm:text-[13px]">{children}</span>
    </div>
  );
}

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden bg-ice pt-[72px]">
      <Container className="grid items-center gap-14 pb-20 pt-10 sm:pt-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:pb-28 lg:pt-16">
        {/* Coluna esquerda */}
        <div>
          <Reveal>
            <Eyebrow>
              {SITE.profession} • {SITE.cro}
            </Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h1
              id="hero-title"
              className="mt-6 text-[38px] font-semibold leading-[1.08] tracking-[-0.035em] text-navy sm:text-[52px] lg:text-[60px]"
            >
              Especialista em <span className="text-petrol">Implantodontia</span> e Reabilitação Oral
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-[540px] text-[17px] leading-[1.7] text-slate-600 sm:text-[18px]">
              {SITE.slogan} Um atendimento humanizado em {SITE.city} para ouvir você, entender o que o seu sorriso
              representa e devolver saúde, função e confiança.
            </p>
          </Reveal>
          <Reveal delay={240} className="mt-9">
            <PillButton href={buildWhatsAppLink(WA_MESSAGES.hero)}>Agendar consulta com o Dr. Lucas</PillButton>
          </Reveal>
          <Reveal delay={320}>
            <SocialProof className="mt-10 border-t border-line pt-8" />
          </Reveal>
        </div>

        {/* Coluna direita */}
        <Reveal delay={150} className="relative mx-auto w-full max-w-[480px] lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-mist shadow-soft">
            <Photo
              src={PHOTOS.doctorHero}
              alt={`${SITE.displayName}, ${SITE.profession}, de jaleco branco e braços cruzados`}
              placeholderLabel="Fotografia do Dr. Lucas"
              placeholderHint="Jaleco branco, camisa preta e braços cruzados"
              kind="portrait"
              priority
            />
          </div>

          <FloatingBadge icon={Award} className="left-3 top-6 sm:-left-8 sm:top-10">
            Especialista em Implantodontia
          </FloatingBadge>
          <FloatingBadge icon={ShieldCheck} className="right-3 top-[68%] sm:-right-6 sm:top-[66%]">
            {`${SITE.cro} • ${SITE.location}`}
          </FloatingBadge>
          <FloatingBadge icon={Building2} className="bottom-6 left-3 sm:-left-6 sm:bottom-10">
            {SITE.clinic}
          </FloatingBadge>
        </Reveal>
      </Container>
    </section>
  );
}
