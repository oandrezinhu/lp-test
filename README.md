# Landing Page — Pilates Studio

Replica fiel da landing page de captação de leads para estúdio de Pilates, com foco em conversão, animações dinâmicas e validação de formulário.

---

## Estrutura de Arquivos

```
lp-test/
├── index.html              # Estrutura HTML da página
├── css/
│   ├── styles.css          # Estilos principais (layout, tipografia, componentes)
│   ├── animations.css      # Animações scroll-reveal, float, pulse, mandala
│   └── modal.css           # Estilos do modal de captação de leads
├── js/
│   ├── main.js             # Scroll-reveal (IntersectionObserver) + parallax
│   └── modal.js            # Lógica do modal: abertura, fechamento, máscara, validação
└── assets/
    ├── images/             # Imagens locais (fallback)
    └── icons/              # Ícones SVG adicionais (opcional)
```

---

## Seções da Landing Page

### 1. Hero Section (`#hero`)
- Headline principal com destaque em teal
- Subtítulo com texto em negrito e sublinhado
- Botão CTA "Comece sua aula hoje" que abre o modal de lead
- Imagem de mulher praticando Pilates com card rotacionado ao fundo
- Mandalas decorativas animadas (rotação lenta)
- Animação de flutuação (`float`) na imagem

### 2. Jornada de Transformação (`#jornada`)
- Título de seção centralizado
- 4 cards com ícones SVG, título e descrição:
  1. Agendamento de Aula Experimental
  2. Anamnese Personalizada
  3. Plano Sob Medida *(card destacado)*
  4. Acompanhamento Constante
- Banner escuro (navy) full-width com CTA "Agende sua aula experimental"

### 3. Dores e Soluções (`#beneficios`)
- Imagem do reformer com fundo teal e overlay de mandala
- Título persuasivo direcionado a sedentários, atletas e pessoas com dor
- Lista de 9 dores tratadas com bullet teal animado no hover
- Botão CTA "Experimente o Pilates agora"

### 4. Modal de Captação (`#modal-lead`)
- Disparado pelos 3 botões CTA da página
- Campos obrigatórios: Nome, E-mail, Telefone
- Estado de sucesso após envio válido

---

## Design Tokens

| Token         | Valor       | Uso                          |
|---------------|-------------|------------------------------|
| `--teal`      | `#2BBFB3`   | Cor primária, botões, bullets |
| `--teal-dark` | `#1A9B90`   | Hover de botões               |
| `--navy`      | `#1E3A5F`   | Títulos, banner CTA           |
| `--cream`     | `#F8F5F0`   | Background principal          |
| `--text`      | `#1A2B3C`   | Corpo de texto                |
| `--text-light`| `#4A6070`   | Textos secundários            |

**Fontes:**
- Títulos: `Playfair Display` (serif) — elegância e autoridade
- Corpo: `Inter` (sans-serif) — legibilidade moderna

---

## Animações

| Animação          | Elemento                  | Descrição                                     |
|-------------------|---------------------------|-----------------------------------------------|
| `float`           | Imagem hero               | Flutuação suave vertical (5s loop)            |
| `mandala-spin`    | Mandalas decorativas      | Rotação lenta 360° (90s loop)                 |
| `pulse-glow`      | Botões CTA                | Pulso de brilho teal (2.5s loop)              |
| `fade-up`         | Cards, títulos, listas    | Scroll-reveal com translateY (IntersectionObserver) |
| `fade-left/right` | Imagens                   | Scroll-reveal com translateX                  |
| `modal-enter`     | Modal                     | Slide-in + scale ao abrir                     |
| `overlay-fade`    | Overlay do modal          | Fade-in do backdrop                           |
| `bounce-in`       | Ícone de sucesso          | Bounce elástico ao aparecer                   |
| Parallax          | Imagem da seção dor       | Leve deslocamento vertical no scroll          |
| Hover cards       | Cards da jornada          | translateY(-6px) + glow radial interno        |
| Hover pain items  | Itens da lista de dores   | translateX(4px) + bullet scale                |

Todas as animações respeitam `prefers-reduced-motion` — usuários com sensibilidade a movimento não são afetados.

---

## Modal de Lead

### Abertura
Qualquer botão com `.open-modal[data-modal="lead"]` abre o modal.

### Fechamento
- Botão `×` no canto superior direito
- Clique no overlay (fora do modal)
- Tecla `Escape`
- Automático após 5 segundos no estado de sucesso

### Campos e Validações

| Campo    | Tipo   | Máscara               | Validações                                                |
|----------|--------|-----------------------|-----------------------------------------------------------|
| Nome     | `text` | —                     | Obrigatório · mín. 3 chars · apenas letras · nome + sobrenome |
| E-mail   | `email`| —                     | Obrigatório · formato `user@domain.tld`                   |
| Telefone | `tel`  | `(XX) XXXXX-XXXX`     | Obrigatório · 10–11 dígitos · DDD válido (11–99)          |

- Validação ao sair do campo (`blur`) e em tempo real após primeiro erro
- Primeiro campo inválido recebe foco automaticamente no submit
- Mensagens de erro acessíveis (aria-invalid)

### Após Envio Válido
Os dados são logados via `console.info('[Lead captured]', leadData)`.
Para integrar com backend/CRM, substituir o `console.info` pelo `fetch` apontado para sua API:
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
| `> 900px`   | Layout em duas colunas (hero, pain)                      |
| `≤ 900px`   | Colunas empilhadas; imagem acima do conteúdo no hero     |
| `≤ 560px`   | Cards da jornada em coluna única; botões menores         |

---

## Imagens

As imagens são carregadas via Unsplash (CDN público):
- **Hero:** foto de mulher em pose de Pilates no chão
- **Pain/Benefícios:** foto de mulher no reformer de Pilates

Atributo `onerror` aponta para fallback local em `assets/images/` caso o CDN esteja indisponível.

---

## Como Usar

1. Abra `index.html` diretamente no navegador (funciona sem servidor)
2. Para produção, hospedar os arquivos em qualquer servidor estático (Netlify, Vercel, GitHub Pages, etc.)
3. Integrar o form com seu CRM/backend editando `js/modal.js` na função `showSuccess()`
