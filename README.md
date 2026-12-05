# Site institucional — Dr. Lucas Labeta

Cirurgião-Dentista • CRO-RJ 55693 • OralDents Clínica Odontológica • Itaperuna - RJ

React 19 + TypeScript + Tailwind CSS 4 + Lucide React, empacotado com Vite.
Página única com navegação por âncoras (React Router não foi necessário).

## Rodar localmente

Requer Node.js 18 ou superior.

```bash
npm install
npm run dev        # abre em http://localhost:5173
```

## Gerar a versão de produção

```bash
npm run build      # checa os tipos e gera a pasta dist/
npm run preview    # serve a pasta dist/ para conferência
```

## Publicar

A pasta `dist/` é um site estático e pode ir para qualquer hospedagem.

- **Vercel**: importe o repositório em vercel.com → framework "Vite" → Deploy. Ou, pelo terminal: `npx vercel`.
- **Netlify**: build command `npm run build`, publish directory `dist`. Ou arraste a pasta `dist/` em app.netlify.com/drop.
- **Hospedagem comum (cPanel/FTP)**: envie o conteúdo de `dist/` para a pasta `public_html`.

Depois, aponte o domínio e preencha a tag `canonical` no `index.html`.

## ✅ Checklist antes de publicar

1. **WhatsApp** — `src/config/site.ts` → `WHATSAPP_NUMBER` (atual: (22) 99105-3974).
2. **Fotografias** — coloque os arquivos em `public/images/` e preencha `PHOTOS` em `src/config/site.ts`.
   Sugestão de nomes: `dr-lucas-jaleco-bracos-cruzados.jpg` (Hero), `dr-lucas-editorial.jpg` (Sobre),
   `consultorio-atendimento.jpg`, `consultorio-detalhe.jpg`, `oraldents-ambiente.jpg`.
   Proporções: retratos 4:5 (mín. 1000×1250 px); imagem ampla 21:9 (mín. 2000 px de largura).
3. **Depoimentos** — os 8 cards atuais são espaços de exemplo. Substitua em `src/data/content.ts`
   (`isDemo: false`; `source: 'google'` apenas para avaliações reais do Google) ou defina
   `SHOW_DEMO_TESTIMONIALS = false` — a seção e o link do menu somem automaticamente.
4. **Política de Privacidade** — texto-base em `src/components/PrivacyModal.tsx`; revisar com o profissional.
5. **Endereço** — o site mostra apenas "Itaperuna - RJ". Com o endereço confirmado, atualize `SITE.mapsUrl`
   e o bloco `address` dos dados estruturados no `index.html`.
6. **Grafias** — nome confirmado como "Labeta" (bordado do jaleco). Falta confirmar o Instagram: "@dr.lucaslabelta" ou "@dr.lucaslabetta".
7. **Open Graph** — após definir o domínio, troque `/og-image.jpg` por URL absoluta (ex.: `https://dominio.com.br/og-image.jpg`).
8. **Favicon** — `public/favicon.svg` é um monograma provisório; substituir se houver identidade visual.

## Estrutura

```
src/
  config/site.ts        dados do profissional, WhatsApp, fotos, menu
  lib/whatsapp.ts       geração de links e mensagem do formulário
  data/content.ts       tratamentos, procedimentos, diferenciais, depoimentos, FAQ
  components/ui/        PillButton, Eyebrow, Photo, Stars, Reveal, SocialProof, Container
  components/layout/    Header (menu mobile), Footer
  components/           PrivacyModal
  sections/             as 10 seções, na ordem do site
  index.css             design system (cores, fonte, animações)
public/                 favicon, og-image, images/
```

## Formulário

Valida nome completo, WhatsApp (DDD + número), e-mail, procedimento e o aceite da política.
Ao enviar, monta a mensagem e abre o WhatsApp do profissional. Nenhum dado é gravado pelo site.
