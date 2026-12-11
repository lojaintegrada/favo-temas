# litheme-blocks

Tema de storefront para o **Favo**, a plataforma de loja virtual da Loja Integrada.
Versão do litheme com as páginas montadas por blocos, que o lojista organiza pelo editor.

Renderizado no servidor com Liquid. Sem framework frontend, sem bundler — só templates,
Web Components em vanilla JS e HTMX para as interações dinâmicas.

## Stack

| Camada | Tecnologia |
| ------ | ---------- |
| Templates | Liquid |
| CSS | Tailwind CSS 4 + DaisyUI 5 |
| Interatividade | HTMX 4 |
| Componentes client-side | Web Components (vanilla JS) |
| Carrossel | Embla Carousel |
| Máscara de input | iMask |

## Desenvolvimento

```bash
npm install
npm run build:css   # compila theme.css → theme.min.css (uma vez)
npm run watch:css   # rebuild automático ao salvar
```

**Nunca edite `assets/style/theme.min.css`** — é arquivo gerado. Edite
`assets/style/theme.css` e reconstrua. O `.min.css` é commitado de propósito, para que o
`.zip` da release funcione sem passo de build.

## Estrutura

```text
pages/         # configuração de páginas em JSON: quais componentes carregar + dados
blocks/        # componentes com configuração que o lojista pode mudar (JSON Schema)
templates/
  shared/      # componentes reutilizáveis (banner, header, footer, product-card…)
  pages/       # templates por página (home, product, search)
  store/       # endpoints HTMX de rotas internas — devolvem fragmentos HTML
assets/
  style/       # theme.css (fonte) + theme.min.css (gerado)
  scripts/     # Web Components (*.webc.js) + libs de terceiros em libs/
```

## Padrões

**Variantes de componente** ficam como arquivos irmãos na mesma pasta —
`banner/full.liquid`, `banner/mini.liquid`, `banner/stripe.liquid`. Não crie subpastas
para variante.

**Web Components** (`assets/scripts/*.webc.js`): arquivo em `kebab-case.webc.js`, classe
em `PascalCase extends HTMLElement`, configuração via atributos `data-*`
(ex: `data-buy-url`, `data-skus`). Inicialização em `connectedCallback()`, reatividade em
`attributeChangedCallback()`.

**Libs de terceiros** vão minificadas em `assets/scripts/libs/`, com a versão no nome do
arquivo (`htmx-4-0-2.min.js`).

**`data-send-only`** é do tema, não do HTMX. Um `<form>` sempre serializa todos os seus
inputs; esse atributo lista, separado por vírgula, quais devem sobreviver. Um listener de
`htmx:config:request` em `shared/utils/index.liquid` descarta o resto. Substitui o
`hx-params`, removido no HTMX 4. Não use o prefixo `data-hx-` para atributos do tema — ele
é o prefixo nativo do HTMX.

**Hooks `appsection`** são pontos de extensão nos templates Liquid, usados por apps
externas — ex: `{% appsection shelf_after_product_title %}`. Não remova nem renomeie.

**Pages JSON** (`pages/*.json`) definem quais componentes carregar em cada página e quais
dados injetar. Ao criar uma página nova, crie o JSON correspondente e mapeie os templates.
As páginas estão no formato `_version: "4"`, que **não aceita `properties` em componente
`template`**.

**Blocos** (`blocks/*.json`) são para o que o **lojista** configura pelo painel (ex.: título
da vitrine). Cada prop do schema vira um campo no painel, então só entra no schema o que o
lojista pode mudar. O bloco aponta para o template com o mesmo caminho usado nas páginas
(`shared/components/...`, sem `templates/` nem `.liquid`). Não use `templates/blocks/`. A
plataforma valida as props no `push`/`sync` e entrega `props` com os defaults aplicados,
então não use `| default:` para uma prop que está no schema.

Campos do bloco além de `name`, `template` e `properties_schema`:

- `display_name`: nome mostrado ao lojista. O `name` é só o identificador.
- `required_data`: os dados que o template usa, no mesmo formato do `data` da página (a chave
  é o nome em `data`, com `function` e `args`). Ele **não é usado no render**: serve para o
  editor saber o que declarar. O `data` continua obrigatório no componente da página, com as
  mesmas chaves e funções. A página pode completar os `args` (ex.: o `location` dos banners,
  que muda de página para página).
- `allowed_pages` e `_experimental` são opcionais e não afetam o render.

**Decisão do tema não é prop.** Modo esqueleto/conteúdo, slot e layout por tipo de página
ficam no próprio template:

- esqueleto que carrega via HTMX × conteúdo do partial → `ctx.location == 'partial'`
  (tarja de condições, recomendações, avaliações, aviso de cookies);
- variação por tipo de página → `ctx.location` (`product`, `cart`, `page`, `category`,
  `search`…), como na barra flutuante e no breadcrumb;
- variação dentro da mesma página → arquivo irmão que faz `render` com o valor fixo
  (`banner/full.liquid`, `buy-together/before-product.liquid`, `home/shelf-newest.liquid`).
- a posição do banner é fixa por bloco (`banner_full`, `banner_stripe`, `banner_mini`,
  `banner_showcase`), porque cada posição cadastrada no painel tem um layout próprio. O que o
  lojista escolhe é a proporção da imagem, se o título aparece sobre ela (`show_title`, menos
  na tarja, que não tem título) e, na vitrine, que parte da lista mostrar (`offset`/`limit`) e
  quantos por linha (`columns`).
- uma posição pode ter mais de um layout, cada um com o seu bloco. O "Full banner" tem três:
  `banner_full`, `banner_full_card` (banner ativo centralizado, com os vizinhos aparecendo dos
  lados no computador) e `banner_full_bleed` (imagem na largura toda da tela). O layout é
  escolhido pelo bloco, nunca por prop.

**CSS** usa as variáveis de tema do DaisyUI (`--color-primary`, `--color-base-100`).
Personalize em `theme.css` — não sobrescreva utilitários do DaisyUI dentro dos templates.
