# Ninou

Landing page institucional do Ninou, construída em Astro com CSS puro e variáveis de tema para controlar a paleta em um lugar só.

## Stack

- Astro
- CSS puro com variáveis
- JavaScript mínimo para troca de tema
- Vitest para testes unitários

## Como rodar

```bash
npm install
npm run dev
```

## Scripts

```bash
npm run dev
npm run build
npm run preview
npm test
```

## Tema

O tema segue dois modos:

- `dark`, por padrão
- `light`, opcional via `?theme=light`

O tema escolhido fica salvo apenas no navegador.

## Privacidade e segurança

- Não há formulário, login, analytics ou pixel de rastreamento
- Não há coleta de dados pessoais na página
- O único estado persistido localmente é o tema visual
- A página usa política de conteúdo, política de permissões e referrer policy

## Estrutura

- `src/pages/index.astro` - landing page
- `src/styles/global.css` - tokens e estilos globais
- `src/data/site.js` - conteúdo e paleta
- `src/lib/theme.js` - regras de tema reutilizáveis
- `src/scripts/theme.js` - alternância de tema no cliente

## Testes

Os testes cobrem:

- resolução de tema por URL e preferência
- rótulos do toggle
- estabilidade dos tokens de cor
- conteúdo principal da landing
