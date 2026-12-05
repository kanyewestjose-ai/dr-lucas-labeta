import { useId, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { AlertCircle, CheckCircle2, ChevronDown, Instagram, MapPin, Clock } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Eyebrow } from '../components/ui/Eyebrow';
import { PillButton } from '../components/ui/PillButton';
import { Reveal } from '../components/ui/Reveal';
import { SITE } from '../config/site';
import { PROCEDURE_OPTIONS } from '../data/content';
import { buildAppointmentMessage, buildWhatsAppLink, WA_MESSAGES } from '../lib/whatsapp';

type Fields = { name: string; phone: string; email: string; procedure: string; consent: boolean };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: '', phone: '', email: '', procedure: '', consent: false };

/** (22) 99999-9999 */
function maskPhone(value: string) {
  const d = value.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function validate(f: Fields): Errors {
  const e: Errors = {};
  const name = f.name.trim().replace(/\s+/g, ' ');
  if (!name) e.name = 'Informe seu nome completo.';
  else if (name.split(' ').length < 2 || name.length < 5) e.name = 'Informe nome e sobrenome.';

  const digits = f.phone.replace(/\D/g, '');
  if (!digits) e.phone = 'Informe seu WhatsApp com DDD.';
  else if (!(digits.length === 11 && digits[2] === '9') && digits.length !== 10)
    e.phone = 'Use o formato (DDD) 9XXXX-XXXX.';

  if (!f.email.trim()) e.email = 'Informe seu e-mail.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Informe um e-mail válido.';

  if (!f.procedure) e.procedure = 'Selecione o procedimento de interesse.';
  if (!f.consent) e.consent = 'É necessário concordar com a Política de Privacidade.';
  return e;
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[13.5px] font-semibold text-navy">
        {label} <span className="text-petrol" aria-hidden="true">*</span>
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-[13px] text-red-700">
          <AlertCircle size={14} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  );
}

const inputBase =
  'w-full rounded-xl border bg-white px-4 py-3.5 text-[15px] text-graphite placeholder:text-slate-400 transition-[border-color,box-shadow] duration-200 focus:outline-none focus:ring-4';
const inputState = (hasError: boolean) =>
  hasError
    ? 'border-red-300 focus:border-red-500 focus:ring-red-100'
    : 'border-line hover:border-slate-300 focus:border-petrol focus:ring-petrol/10';

export function Contact({ onOpenPrivacy }: { onOpenPrivacy: () => void }) {
  const uid = useId();
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [sentLink, setSentLink] = useState<string | null>(null);

  const ids = {
    name: `${uid}-name`,
    phone: `${uid}-phone`,
    email: `${uid}-email`,
    procedure: `${uid}-procedure`,
    consent: `${uid}-consent`,
  };

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    setSentLink(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(fields);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as (keyof Fields)[])[0];
    if (firstInvalid) {
      document.getElementById(ids[firstInvalid])?.focus();
      return;
    }
    const link = buildWhatsAppLink(
      buildAppointmentMessage({
        name: fields.name.replace(/\s+/g, ' '),
        phone: fields.phone,
        email: fields.email,
        procedure: fields.procedure,
      }),
    );
    // Nenhum dado é armazenado: a mensagem é montada no navegador e enviada ao WhatsApp.
    window.open(link, '_blank', 'noopener,noreferrer');
    setSentLink(link);
    setFields(EMPTY);
  }

  const describedBy = (k: keyof Fields) => (errors[k] ? `${ids[k]}-error` : undefined);

  return (
    <section id="contato" aria-labelledby="contato-title" className="bg-ice py-20 sm:py-28">
      <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        {/* Coluna esquerda */}
        <div className="lg:pt-4">
          <Reveal>
            <Eyebrow>Agendamento</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="contato-title"
              className="mt-5 text-[32px] font-semibold leading-[1.12] tracking-[-0.03em] text-navy sm:text-[44px]"
            >
              Agende a sua consulta comigo
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-[460px] text-[16.5px] leading-[1.7] text-slate-600">
              Conte um pouco sobre o que você procura. Vou receber sua mensagem pelo WhatsApp e retornar para
              combinarmos o melhor dia e horário para a sua avaliação.
            </p>
          </Reveal>

          <Reveal delay={200}>
            <ul className="mt-9 space-y-4">
              <li className="flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px] bg-white text-petrol shadow-soft">
                  <MapPin size={19} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="text-[15px] font-medium text-navy">
                  {SITE.clinic} — {SITE.location}
                </span>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px] bg-white text-petrol shadow-soft">
                  <Clock size={19} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="text-[15px] font-medium text-navy">{SITE.hours}</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px] bg-white text-petrol shadow-soft">
                  <Instagram size={19} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[15px] font-medium text-navy underline-offset-4 hover:text-petrol hover:underline"
                >
                  Instagram: {SITE.instagramHandle}
                </a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={260} className="mt-10">
            <PillButton variant="whatsapp" href={buildWhatsAppLink(WA_MESSAGES.general)}>
              Enviar mensagem no WhatsApp
            </PillButton>
          </Reveal>
        </div>

        {/* Formulário */}
        <Reveal delay={120}>
          <form
            noValidate
            onSubmit={handleSubmit}
            aria-labelledby={`${uid}-form-title`}
            className="rounded-[26px] border border-line/70 bg-white px-5 py-7 shadow-soft sm:p-10"
          >
            <h3 id={`${uid}-form-title`} className="text-[22px] font-semibold tracking-[-0.02em] text-navy">
              Formulário de agendamento
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-slate-500">
              Ao enviar, o WhatsApp abre com sua mensagem pronta. Campos com * são obrigatórios.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Field id={ids.name} label="Nome completo" error={errors.name}>
                  <input
                    id={ids.name}
                    type="text"
                    autoComplete="name"
                    placeholder="Seu nome e sobrenome"
                    value={fields.name}
                    onChange={(e) => update('name', e.target.value)}
                    aria-invalid={!!errors.name}
                    aria-describedby={describedBy('name')}
                    className={`${inputBase} ${inputState(!!errors.name)}`}
                  />
                </Field>
              </div>
              <Field id={ids.phone} label="WhatsApp" error={errors.phone}>
                <input
                  id={ids.phone}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  placeholder="(22) 99999-9999"
                  value={fields.phone}
                  onChange={(e) => update('phone', maskPhone(e.target.value))}
                  aria-invalid={!!errors.phone}
                  aria-describedby={describedBy('phone')}
                  className={`${inputBase} ${inputState(!!errors.phone)}`}
                />
              </Field>
              <Field id={ids.email} label="E-mail" error={errors.email}>
                <input
                  id={ids.email}
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="voce@email.com"
                  value={fields.email}
                  onChange={(e) => update('email', e.target.value)}
                  aria-invalid={!!errors.email}
                  aria-describedby={describedBy('email')}
                  className={`${inputBase} ${inputState(!!errors.email)}`}
                />
              </Field>
              <div className="sm:col-span-2">
                <Field id={ids.procedure} label="Procedimento de interesse" error={errors.procedure}>
                  <div className="relative">
                    <select
                      id={ids.procedure}
                      value={fields.procedure}
                      onChange={(e) => update('procedure', e.target.value)}
                      aria-invalid={!!errors.procedure}
                      aria-describedby={describedBy('procedure')}
                      className={`${inputBase} ${inputState(!!errors.procedure)} appearance-none pr-11 ${
                        fields.procedure ? '' : 'text-slate-400'
                      }`}
                    >
                      <option value="" disabled>
                        Selecione uma opção
                      </option>
                      {PROCEDURE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="text-graphite">
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                  </div>
                </Field>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-start gap-3">
                <input
                  id={ids.consent}
                  type="checkbox"
                  checked={fields.consent}
                  onChange={(e) => update('consent', e.target.checked)}
                  aria-invalid={!!errors.consent}
                  aria-describedby={describedBy('consent')}
                  className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-slate-300 accent-[#0B4F78]"
                />
                <label htmlFor={ids.consent} className="cursor-pointer text-[14px] leading-relaxed text-slate-600">
                  Li e concordo com a{' '}
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="font-semibold text-petrol underline underline-offset-4 hover:text-petrol-hover"
                  >
                    Política de Privacidade
                  </button>{' '}
                  e autorizo o uso dos dados para o contato sobre o agendamento.{' '}
                  <span className="text-petrol" aria-hidden="true">*</span>
                </label>
              </div>
              {errors.consent && (
                <p id={`${ids.consent}-error`} className="mt-1.5 flex items-center gap-1.5 text-[13px] text-red-700">
                  <AlertCircle size={14} aria-hidden="true" /> {errors.consent}
                </p>
              )}
            </div>

            <div className="mt-8">
              <PillButton type="submit">Agendar consulta com o Dr. Lucas</PillButton>
            </div>

            <div aria-live="polite">
              {sentLink && (
                <p className="mt-6 flex items-start gap-2.5 rounded-2xl bg-ice px-4 py-3.5 text-[14px] leading-relaxed text-navy">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-whatsapp" aria-hidden="true" />
                  <span>
                    Abrimos o WhatsApp com a sua mensagem pronta — é só tocar em enviar. Não abriu?{' '}
                    <a
                      href={sentLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-petrol underline underline-offset-4"
                    >
                      Clique aqui
                    </a>
                    .
                  </span>
                </p>
              )}
            </div>
          </form>
        </Reveal>
      </Container>
    </section>
  );
}
