import { SITE, WHATSAPP_NUMBER } from '../config/site';

/** Gera um link wa.me com a mensagem corretamente codificada. */
export function buildWhatsAppLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Mensagens prontas por contexto — o paciente chega com o assunto identificado. */
export const WA_MESSAGES = {
  general: `Olá, ${SITE.shortName}! Vim pelo site e gostaria de agendar uma consulta.`,
  hero: `Olá, ${SITE.shortName}! Vim pelo site e gostaria de agendar uma avaliação.`,
  treatments: `Olá, ${SITE.shortName}! Vi os tratamentos no site e gostaria de agendar uma avaliação para entender o melhor caminho para o meu caso.`,
  about: `Olá, ${SITE.shortName}! Conheci o seu trabalho pelo site e gostaria de agendar uma primeira consulta.`,
  differentials: `Olá, ${SITE.shortName}! Gostaria de agendar uma primeira consulta com calma para conversarmos sobre o meu sorriso.`,
  procedures: `Olá, ${SITE.shortName}! Gostaria de saber mais sobre os procedimentos e agendar uma avaliação.`,
  clinic: `Olá, ${SITE.shortName}! Gostaria de agendar um horário na ${SITE.clinicShort}, em ${SITE.city}.`,
  footer: `Olá, ${SITE.shortName}! Vim pelo site e gostaria de agendar uma consulta.`,
} as const;

export type AppointmentData = {
  name: string;
  phone: string;
  email: string;
  procedure: string;
};

/** Monta a mensagem organizada a partir do formulário de agendamento. */
export function buildAppointmentMessage(data: AppointmentData): string {
  return [
    `Olá, ${SITE.shortName}! Gostaria de agendar uma consulta.`,
    '',
    `*Nome:* ${data.name.trim()}`,
    `*WhatsApp:* ${data.phone.trim()}`,
    `*E-mail:* ${data.email.trim()}`,
    `*Procedimento de interesse:* ${data.procedure}`,
    '',
    'Mensagem enviada pelo formulário do site.',
  ].join('\n');
}
