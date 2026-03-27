# Landing Page — Pilates Studio

Landing page de captação de leads para estúdio de Pilates, com foco em conversão, animações dinâmicas e validação de formulário. Implementa o **Material Design 3** como sistema de design base.

---

## Estrutura de Arquivos

```
lp-test/
├── index.html                      # Página principal (home)
├── app.html                        # Página dedicada ao app de nutrição
├── css/
│   ├── styles.css                  # Estilos principais + tokens M3
│   ├── themes.css                  # Temas (pink/yellow/purple) como esquemas M3
│   ├── animations.css              # Animações scroll-reveal, float, pulse, mandala
│   ├── components/
│   │   └── modal.css               # Estilos do modal de captação de leads
│   └── tela-app/
│       └── app-preview.css         # Estilos do mockup de app e página app.html
├── js/
│   ├── main.js                     # Scroll-reveal (IntersectionObserver) + parallax
│   ├── themes.js                   # Lógica de troca de tema + persistência localStorage
│   └── components/
│       └── modal.js                # Lógica do modal: abertura, fechamento, máscara, validação
└── assets/
    ├── design/
    │   └── Home.png                # Referência de design do app (Material 3)
    ├── images/                     # Imagens locais (fallback)
    └── icons/                      # Ícones SVG adicionais (opcional)
```

---

## Páginas

### `index.html` — Home

Seções da landing page principal:

1. **Hero** — Headline, subtítulo, botão CTA e imagem com mandalas animadas
2. **Jornada de Transformação** — 4 cards M3 Outlined com banner CTA inverse-surface
3. **Dores e Soluções** — Imagem com overlay, lista de dores tratadas, botão CTA
4. **Modal de Captação** — Form com validação, acessível por qualquer botão `.open-modal`

### `app.html` — Tela do App

Página dedicada ao showcase do app de acompanhamento nutricional:

1. **Hero** — Título expressivo, descrição, botões de loja (App Store / Google Play)
2. **Mockup de Phone** — Phone frame com app UI em escala real (375px → scale 0.885)
3. **Feature Cards** — 4 cards M3 Outlined com diferenciais do app
4. **CTA Banner** — Seção inverse-surface com link de volta para a home

---

## Material Design 3

O projeto adota o **M3 Design System** em 5 camadas:

### 1. Tokens de Cor (Color Roles)

Definidos em `css/styles.css` no `:root`. Baseados em uma fonte de cor teal/verde-água:

| Role M3                       | Uso principal                                      |
|-------------------------------|----------------------------------------------------|
| `--md-primary`                | Botões, destaques, ícones ativos                   |
| `--md-on-primary`             | Texto/ícone sobre primary                          |
| `--md-primary-container`      | Fundo de containers com destaque suave             |
| `--md-on-primary-container`   | Texto sobre primary-container                      |
| `--md-secondary`              | Ações secundárias, chips                           |
| `--md-tertiary`               | Elementos de acento (avatar, progresso)            |
| `--md-surface`                | Background de cards, modais                        |
| `--md-surface-container`      | Containers levemente elevados                      |
| `--md-on-surface`             | Texto principal                                    |
| `--md-on-surface-variant`     | Texto secundário, placeholders                     |
| `--md-outline`                | Bordas de campos de formulário                     |
| `--md-outline-variant`        | Bordas de cards outlined, divisores                |
| `--md-inverse-surface`        | Banners escuros (CTA sections)                     |
| `--md-inverse-on-surface`     | Texto sobre inverse-surface                        |
| `--md-inverse-primary`        | Botões dentro de banners escuros                   |
| `--md-error`                  | Estados de erro                                    |
| `--md-error-container`        | Fundo de mensagens de erro                         |
| `--md-surface-tint`           | Cor usada nas camadas de tint de elevação          |

**Aliases de compatibilidade** (apontam para roles M3):
`--teal`, `--navy`, `--cream`, `--text`, `--text-light`, `--shadow-*`, `--radius-*`

### 2. Tipografia (Type Scale)

Fonte principal alterada de `Inter` para `Roboto` (M3 default). `Playfair Display` mantida para títulos expressivos.

| Token                    | Size   | Weight | Uso                         |
|--------------------------|--------|--------|-----------------------------|
| `--md-display-large`     | 57px   | 400    | —                           |
| `--md-display-medium`    | 45px   | 400    | Títulos hero                |
| `--md-headline-large`    | 32px   | 400    | Títulos de seção            |
| `--md-headline-medium`   | 28px   | 400    | —                           |
| `--md-title-large`       | 22px   | 400    | —                           |
| `--md-title-medium`      | 16px   | 500    | Títulos de cards            |
| `--md-body-large`        | 16px   | 400    | Subtítulos, dores           |
| `--md-body-medium`       | 14px   | 400    | Texto de cards              |
| `--md-label-large`       | 14px   | 500    | Botões                      |
| `--md-label-medium`      | 12px   | 500    | Chips, labels nav           |

### 3. Shape Scale

| Token                      | Valor  | Uso                          |
|----------------------------|--------|------------------------------|
| `--md-shape-extra-small`   | 4px    | Chips, tooltips              |
| `--md-shape-small`         | 8px    | Campos, snackbars            |
| `--md-shape-medium`        | 12px   | Cards                        |
| `--md-shape-large`         | 16px   | Modais, nav drawers          |
| `--md-shape-extra-large`   | 28px   | Imagens destacadas, FABs     |
| `--md-shape-full`          | 9999px | Botões pill, badges          |

### 4. Elevation (Surface Tint)

M3 usa camadas de tint (cor primária com opacidade) sobre a surface:

| Nível | `background-image` (tint)         | Uso                            |
|-------|-----------------------------------|--------------------------------|
| 0     | nenhum                            | Surface base                   |
| 1     | `var(--md-tint-1)` (5% primary)   | Cards, nav bar                 |
| 2     | `var(--md-tint-2)` (8%)           | Hover de cards                 |
| 3     | `var(--md-tint-3)` (11%)          | Modal, dialogs                 |
| 4     | `var(--md-tint-4)` (12%)          | —                              |
| 5     | `var(--md-tint-5)` (14%)          | Navigation drawer              |

`box-shadow` correspondente: `--md-elevation-0` a `--md-elevation-5`.

### 5. Temas

Três esquemas de cor definidos em `css/themes.css`. Cada tema redefine todos os Color Roles M3:

| Classe           | Paleta base    |
|------------------|----------------|
| `[data-theme="pink"]`   | Rosa / magenta |
| `[data-theme="yellow"]` | Amarelo dourado |
| `[data-theme="purple"]` | Roxo / violeta |

Tema ativo persiste via `localStorage`. Botão de troca no header (`.theme-switcher`).

---

## Mockup de Phone (técnica CSS)

O app UI é desenhado em `375px × 804px` (viewport mobile real) e reduzido com `transform: scale()`:

```
.appui-scaler        → 375×816px, scale(0.725)   → encaixa em 272×592px (index preview)
.appui-scaler--lg    → 375×804px, scale(0.885)   → encaixa em 332×712px (app.html hero)
```

Isso garante que o layout interno use unidades `px` reais e fique pixel-perfect sem precisar reescalar fontes e espaçamentos manualmente.

---

## Animações

| Animação          | Elemento                  | Descrição                                           |
|-------------------|---------------------------|-----------------------------------------------------|
| `float`           | Imagem hero               | Flutuação suave vertical (5s loop)                  |
| `mandala-spin`    | Mandalas decorativas      | Rotação lenta 360° (90s loop)                       |
| `pulse-glow`      | Botões CTA                | Pulso com glow usando `--md-elevation-1` (2.5s loop)|
| `fade-up`         | Cards, títulos, listas    | Scroll-reveal com translateY (IntersectionObserver) |
| `fade-left/right` | Imagens                   | Scroll-reveal com translateX                        |
| `modal-enter`     | Modal                     | Slide-in + scale ao abrir                           |
| `overlay-fade`    | Overlay do modal          | Fade-in do backdrop                                 |
| `bounce-in`       | Ícone de sucesso          | Bounce elástico ao aparecer                         |
| Parallax          | Imagem da seção dor       | Leve deslocamento vertical no scroll                |

Todas respeitam `prefers-reduced-motion`.

---

## Modal de Lead

**Abertura:** qualquer botão com `.open-modal[data-modal="lead"]`

**Fechamento:** botão `×`, clique no overlay, tecla `Escape`, ou automático (5s após sucesso)

| Campo    | Tipo   | Máscara           | Validações                                                    |
|----------|--------|-------------------|---------------------------------------------------------------|
| Nome     | text   | —                 | Obrigatório · mín. 3 chars · apenas letras · nome + sobrenome |
| E-mail   | email  | —                 | Obrigatório · formato `user@domain.tld`                       |
| Telefone | tel    | `(XX) XXXXX-XXXX` | Obrigatório · 10–11 dígitos · DDD válido (11–99)              |

Para integrar com backend, editar `js/components/modal.js` → função `showSuccess()`:

```js
fetch('/api/leads', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(leadData)
});
```

---

## Responsividade

| Breakpoint  | Comportamento                                            |
|-------------|----------------------------------------------------------|
| `> 900px`   | Layout em duas colunas (hero, pain, app hero)            |
| `≤ 900px`   | Colunas empilhadas; phone frame centralizado             |
| `≤ 560px`   | Cards em coluna única; botões menores                    |

---

## Como Usar

1. Abra `index.html` no navegador (funciona sem servidor)
2. Navegue para a página do app via link "App" no menu ou `app.html` diretamente
3. Troque o tema pelo botão no header (pink / yellow / purple)
4. Para produção: hospedar em qualquer servidor estático (Netlify, Vercel, GitHub Pages)
5. Para integrar leads com CRM: editar `js/components/modal.js` → `showSuccess()`
