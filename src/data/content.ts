import type { LucideIcon } from 'lucide-react';
import { Anchor, Crown, Sparkles, Stethoscope, Layers, ShieldCheck } from 'lucide-react';

export type Treatment = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const TREATMENTS: Treatment[] = [
  {
    icon: Anchor,
    title: 'Implantodontia',
    description:
      'Reposição fixa e segura de dentes perdidos com planejamento individualizado e estética natural.',
  },
  {
    icon: Crown,
    title: 'Próteses Dentárias & Roach Metálico',
    description: 'Reabilitação funcional com próteses fixas, totais e parciais removíveis.',
  },
  {
    icon: Sparkles,
    title: 'Clareamento Dental',
    description:
      'Protocolos seguros e supervisionados para remover manchas e devolver luminosidade ao sorriso.',
  },
  {
    icon: Stethoscope,
    title: 'Cirurgia Oral Menor & Siso',
    description:
      'Extrações planejadas com técnica moderna para máximo conforto e recuperação tranquila.',
  },
  {
    icon: Layers,
    title: 'Restaurações Estéticas',
    description:
      'Reconstrução anatômica com resinas de alta estética para devolver resistência e naturalidade.',
  },
  {
    icon: ShieldCheck,
    title: 'Limpeza e Prevenção',
    description:
      'Profilaxia completa, check-up preventivo e acompanhamento contínuo da saúde bucal.',
  },
];

/** Lista numerada da seção 06 — mesmas descrições do briefing (seção 03). */
export const PROCEDURES = [
  { title: 'Implantes Dentários', description: TREATMENTS[0].description },
  { title: 'Prótese Dentária e Roach Metálico', description: TREATMENTS[1].description },
  { title: 'Clareamento Dental', description: TREATMENTS[2].description },
  { title: 'Cirurgia de Siso e Oral Menor', description: TREATMENTS[3].description },
  { title: 'Restaurações Estéticas', description: TREATMENTS[4].description },
  { title: 'Limpeza e Prevenção', description: TREATMENTS[5].description },
];

export const PAIN_POINTS = [
  'Você evita sorrir com naturalidade por insegurança com a cor ou formato dos dentes.',
  'Sente dificuldade para mastigar por falta de dentes ou prótese mal adaptada.',
  'Adia a cirurgia do siso por receio de dor ou pós-operatório complicado.',
  'Convive com sensibilidade, cáries ou restaurações antigas que precisam de atenção.',
  'Busca um dentista que escute sua história antes de propor qualquer procedimento.',
];

export const DIFFERENTIALS = [
  {
    title: 'Primeira consulta sem pressa',
    description:
      'Escuta ativa e diagnóstico completo para entender suas necessidades reais antes de iniciar.',
  },
  {
    title: 'Técnica moderna e previsibilidade',
    description:
      'Materiais de qualidade em implantes, próteses e clareamento, com planejamento individualizado.',
  },
  {
    title: 'Acompanhamento próximo',
    description: 'Orientação clara em cada etapa e suporte no pós-operatório cirúrgico.',
  },
];

export const PROCEDURE_OPTIONS = [
  'Implantodontia',
  'Prótese / Roach Metálico',
  'Clareamento Dental',
  'Cirurgia de Siso',
  'Restaurações',
  'Limpeza e Prevenção',
];

export type Testimonial = {
  name: string;
  text: string;
  /** true = conteúdo ilustrativo para a prévia. Nunca publicar como avaliação real. */
  isDemo: boolean;
  /** Use 'google' apenas para avaliações reais publicadas no Google, com autorização. */
  source?: 'google' | 'instagram' | 'direto';
};

/**
 * ⚠️ DEPOIMENTOS ILUSTRATIVOS (isDemo: true).
 * Substitua por relatos reais e autorizados pelos pacientes antes de publicar.
 * Para avaliações reais do Google, use source: 'google' e isDemo: false.
 */
export const TESTIMONIALS: Testimonial[] = [
  { name: 'Paciente', isDemo: true, text: 'Espaço para o relato de um paciente sobre a primeira consulta e a forma como foi recebido.' },
  { name: 'Paciente', isDemo: true, text: 'Espaço para um depoimento real sobre tratamento com implante, com autorização do paciente.' },
  { name: 'Paciente', isDemo: true, text: 'Espaço para um relato sobre clareamento dental e o acompanhamento durante o processo.' },
  { name: 'Paciente', isDemo: true, text: 'Espaço para um depoimento sobre cirurgia de siso e a recuperação no pós-operatório.' },
  { name: 'Paciente', isDemo: true, text: 'Espaço para um relato sobre prótese ou roach metálico e a adaptação no dia a dia.' },
  { name: 'Paciente', isDemo: true, text: 'Espaço para um depoimento sobre restaurações estéticas e o resultado percebido.' },
  { name: 'Paciente', isDemo: true, text: 'Espaço para um relato sobre limpeza, prevenção e a clareza das orientações.' },
  { name: 'Paciente', isDemo: true, text: 'Espaço para um depoimento sobre o atendimento humanizado na OralDents, em Itaperuna.' },
];

export const FAQ = [
  {
    question: 'O que acontece na primeira consulta com o Dr. Lucas Labeta?',
    answer:
      'A primeira consulta é um momento de conversa. O Dr. Lucas ouve a sua história, entende suas queixas e expectativas e faz um exame clínico completo. Quando necessário, solicita exames de imagem para complementar o diagnóstico. Em seguida, explica com clareza as opções de tratamento indicadas para o seu caso, para que você decida com segurança e sem pressa.',
  },
  {
    question: 'Quanto tempo dura o tratamento com implante dentário?',
    answer:
      'O prazo varia de pessoa para pessoa. Ele depende da quantidade e da qualidade do osso, da necessidade de enxerto e da saúde geral do paciente. De forma geral, o tratamento envolve a etapa cirúrgica, um período de cicatrização para que o implante se integre ao osso — que costuma levar alguns meses — e a etapa de instalação da prótese. O tempo estimado para o seu caso é definido após a avaliação clínica e os exames.',
  },
  {
    question: 'O clareamento dental causa sensibilidade nos dentes?',
    answer:
      'Algumas pessoas podem sentir sensibilidade temporária durante o clareamento, em geral leve e passageira. Por isso, o tratamento começa com uma avaliação da saúde dos dentes e das gengivas, e o protocolo é acompanhado de perto, com ajustes quando necessário. O clareamento não é indicado para todos os casos, e essa orientação faz parte da consulta.',
  },
  {
    question: 'Como é a recuperação após a cirurgia de siso?',
    answer:
      'Nos primeiros dias, é comum haver algum inchaço e desconforto, que costumam ser controlados com as orientações e as medicações prescritas. Repouso, alimentação fria ou pastosa e cuidados com a higiene ajudam na cicatrização. A recuperação varia conforme a posição do dente e o organismo de cada paciente, e você recebe acompanhamento e orientações claras em todo o pós-operatório.',
  },
  {
    question: 'Qual a diferença entre prótese fixa e roach metálico?',
    answer:
      'A prótese fixa é presa a dentes preparados ou a implantes e não é retirada pelo paciente no dia a dia. O roach metálico é uma prótese parcial removível com estrutura metálica, que se apoia nos dentes remanescentes e pode ser retirada para a higienização. A escolha entre uma e outra depende da condição da boca, da quantidade de dentes presentes e dos seus objetivos — e é definida em conjunto, após a avaliação.',
  },
];
