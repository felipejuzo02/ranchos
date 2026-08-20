# Project: Ranchos

## Tech Stack
- Nuxt 4
- Nuxt UI v4
- Tailwind CSS v4 (via @nuxt/ui, sem config própria)

## Commands
- `npm install` — instala dependências
- `npm run dev` — servidor local (porta 3000)
- `npm run build` — build de produção
- `npm run lint` — eslint
- `npm run typecheck` — checagem de tipos

## Structure
- `app/` — código-fonte (srcDir padrão do Nuxt 4): `pages/`, `components/`, `app.vue`, `app.config.ts`, `utils/`
- `app/data/ranchos.ts` — array `ranchos` (tipo `Rancho`: id, name, location, totalPrice, capacity, description, amenities, whatsapp?, coverImage, images) com os dados mockados. `totalPrice` é o valor **total do pacote** (não diária — os ranchos são sempre alugados em pacote fechado). Todos os ranchos cadastrados são reais (nenhum dado fictício); fonte única de dados por enquanto, pensado para ser substituído por uma API depois sem mudar as páginas.
- `app/utils/currency.ts` — `formatPrice()`, formatação de preço em BRL (auto-import do Nuxt)
- `public/images/ranchos/<id>/` — fotos de cada rancho (`capa.{jpg,png}` + `01`, `02`, ...), referenciadas em `data/ranchos.ts` por caminho absoluto (`/images/ranchos/<id>/capa.jpg`). Ficam em `public/` (não em `app/assets/`) porque os caminhos são dinâmicos, vindos dos dados — o pipeline de build de `assets/` exige imports estáticos.
  - `caubi/`, `munda-da-moda/`, `rio-azul/`, `lagoa-azul/`, `castelo-1/` — todos em Miguelópolis - SP. As fotos do `munda-da-moda` vieram de outro site de anúncio (marca d'água "RanchoParaAlugar.com.br") — uso interno OK, o projeto não é uma vitrine pública
- `app/pages/index.vue` — listagem minimalista dos ranchos (nome, valor do pacote, capacidade, localização), sem fotos
- `app/pages/ranchos/[slug].vue` — página de detalhe: galeria (`UCarousel`), descrição, comodidades/informações adicionais. Sem botão de contato no momento (removido).

Ao adicionar um novo rancho: criar a pasta `public/images/ranchos/<id>/` com `capa.*` + fotos numeradas, e um objeto novo em `app/data/ranchos.ts` seguindo o padrão dos existentes.