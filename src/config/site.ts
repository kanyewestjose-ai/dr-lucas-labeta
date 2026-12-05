/**
 * Dados centrais do profissional.
 * Todo texto institucional, link e contato deve vir daqui —
 * não repita números ou URLs diretamente nos componentes.
 */

export const SITE = {
  /** Nome usado em textos corridos */
  displayName: 'Dr. Lucas Labeta',
  /** Assinatura visual (logo tipográfico, rodapé) */
  signature: 'Dr. Lucas Labeta',
  shortName: 'Dr. Lucas',
  profession: 'Cirurgião-Dentista',
  croNumber: '55693',
  cro: 'CRO-RJ 55693',
  specialty: 'Implantodontia',
  practice: 'Clínico Geral',
  clinic: 'OralDents Clínica Odontológica',
  clinicShort: 'OralDents',
  city: 'Itaperuna',
  state: 'RJ',
  location: 'Itaperuna - RJ',
  slogan: 'Mais do que tratamentos, realizamos sorrisos.',
  hours: 'Segunda a sexta, 08h às 18h',
  instagramHandle: '@dr.lucaslabetta',
  instagramUrl: 'https://instagram.com/dr.lucaslabetta',
  /** Busca no Google Maps — sem endereço inventado. Trocar por link direto quando o endereço for confirmado. */
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('OralDents Clínica Odontológica Itaperuna RJ'),
} as const;

/** WhatsApp do Dr. Lucas — formato internacional, só dígitos (55 + DDD + número). */
export const WHATSAPP_NUMBER = '5522991053974';

/**
 * Fotografias. Enquanto o valor for `null`, o site exibe um espaço estruturado
 * no lugar da foto (sem usar imagens de outras pessoas).
 * Para ativar: coloque o arquivo em /public/images e informe o caminho,
 * ex.: '/images/dr-lucas-jaleco-bracos-cruzados.jpg'
 */
export const PHOTOS: Record<
  'doctorHero' | 'doctorAbout' | 'officeMain' | 'officeDetail' | 'clinicWide',
  string | null
> = {
  // Dr. Lucas de jaleco branco, camisa preta, braços cruzados
  doctorHero: '/images/dr-lucas-labeta.webp',
  doctorAbout: '/images/dr-lucas-labeta.webp',
  // Imagens complementares reais (consultório, equipamentos, atendimento)
  officeMain: null,
  officeDetail: null,
  clinicWide: null,
};

/**
 * Depoimentos: enquanto não houver relatos reais e autorizados,
 * os exemplos aparecem identificados como "Exemplo".
 * ⚠️ Antes de publicar: defina como `false` ou substitua pelos depoimentos reais em src/data/content.ts.
 */
export const SHOW_DEMO_TESTIMONIALS = true;

export const NAV_LINKS = [
  { label: 'Tratamentos', href: '#tratamentos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Consultório', href: '#consultorio' },
  { label: 'Dúvidas', href: '#duvidas' },
] as const;
