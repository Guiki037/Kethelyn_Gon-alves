# Kethelyn Gonçalves · Psicoterapia on-line

Landing page em **React 19 + GSAP 3** (ScrollTrigger, ScrollSmoother, SplitText), compilada com **esbuild** e **pré-renderizada** (o HTML já sai com todo o conteúdo, o que ajuda o SEO).

## Como rodar

```bash
npm install
npm run dev      # http://localhost:5173 (recompila sozinho a cada alteração)
npm run build    # gera a pasta dist/
npm run build:pages  # gera dist/ e copia para docs/ (GitHub Pages)
npm run preview  # serve a pasta dist/ localmente
```

Qualquer hospedagem estática serve (Vercel, Netlify, Hostinger…): basta publicar a pasta `dist/`.

## Publicar no GitHub Pages

O site pronto fica na pasta **`docs/`** (é ela que o GitHub Pages publica).

1. No GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch `main`, pasta `/docs` → Save**.
2. Em 1 a 2 minutos o site abre em **https://guiki037.github.io/kethelyn_gon-alves/**.

Depois de editar qualquer coisa em `src/`, rode `npm run build:pages` e faça commit da pasta `docs/` atualizada.

Quando a Kethelyn tiver um domínio próprio, troque `url` em `src/content.js` (canonical, Open Graph, sitemap e dados estruturados usam esse campo) e rode o build de novo.

## Antes de publicar: preencher

Edite **`src/content.js`**:

| Campo | O que é |
|---|---|
| `url` | domínio final (usado em canonical, Open Graph, sitemap e JSON-LD) |
| `crp` | número do CRP, obrigatório em divulgação profissional |
| `whatsappNumber` / `whatsappDisplay` | WhatsApp no formato `55DDDNUMERO` |
| `email`, `instagram` | contatos |

Todos os textos (temas, etapas, FAQ) também ficam nesse arquivo.

## Estrutura

```
src/
  content.js            textos e contatos
  lib/gsap.js           registro dos plugins + hook useGsap (matchMedia: reduced-motion, desktop/mobile)
  App.jsx               ScrollSmoother + rolagem acessível para âncoras
  components/
    Header.jsx          barra de vidro fixa, some ao descer e volta ao subir, menu mobile
    Hero.jsx            intro com SplitText + parallax da foto e do cartão de vidro
    Manifesto.jsx       texto central revelado palavra por palavra (pin + scrub)
    Principles.jsx      coluna fixa (pin) com retrato em parallax + itens ativados pelo scroll
    Topics.jsx          scroll horizontal fixo (desktop) / carrossel nativo com snap (mobile)
    Process.jsx         linha do tempo desenhada pelo scroll
    Audience.jsx        cartões de vidro com parallax e brilho que acompanha o cursor
    Faq.jsx             <details> nativo + FAQ em JSON-LD
    Closing.jsx         frases deslizando com o scroll + chamada final
    MagneticButton.jsx  botão de vidro com efeito magnético
  styles.css            tokens de cor e tipografia + todos os estilos
build.mjs               build, pré-renderização, sitemap.xml e robots.txt
```

## Acessibilidade
- HTML semântico (`header`, `nav`, `main`, `section` com `aria-labelledby`, um único `h1`), `lang="pt-BR"`, link "Pular para o conteúdo".
- Com `prefers-reduced-motion`, o smooth scroll e as animações ficam desligados e o scroll horizontal vira uma lista nativa.
- Foco visível em todos os elementos interativos; menu mobile com `aria-expanded` e fecha com Esc; links externos avisam "abre em nova aba".
- SplitText com `aria: 'auto'` (leitores de tela leem a frase inteira, não letra por letra).
- Contraste: textos pequenos em #4A4540 (7,9:1) ou #7A4C2E (6:1, um tom derivado do #95603C). O #95603C fica nos títulos grandes (4,36:1, passa AA para texto grande). O #AC8B73 é usado só em ornamentos.

## SEO
- Conteúdo pré-renderizado no HTML, title e description, canonical, Open Graph e Twitter Card (imagem 1200×630).
- JSON-LD: `WebSite`, `Person` (com CRP), `ProfessionalService` e `FAQPage`.
- `sitemap.xml` e `robots.txt` gerados no build.
- Imagens em AVIF/WebP com fallback JPG, `width`/`height` definidos, preload da imagem do hero e lazy loading no resto.
