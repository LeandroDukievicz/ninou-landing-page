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

## Responsividade

O layout foi ajustado para funcionar bem em desktop, tablet e mobile:

- em telas largas, a composição fica em três colunas
- em telas intermediárias, os blocos empilham
- em mobile, o mockup vem primeiro, fica menor e os atalhos viram uma grade de duas colunas
- o footer explicativo é ocultado no mobile para evitar poluição visual e corte de conteúdo

O objetivo é manter o foco no mockup do app sem quebrar a leitura nem a exploração por toque.

## Estrutura

- `src/pages/index.astro` - landing page
- `src/styles/global.css` - tokens e estilos globais
- `src/data/site.js` - conteúdo e paleta
- `src/lib/theme.js` - regras de tema reutilizáveis
- `src/scripts/theme.js` - alternância de tema no cliente

## Telas do demo

As capturas estáticas ficam em `docs/screenshots/` e mostram cada estado do carrossel em modo de documentação.

| Tela | Preview | Arquivo | Função |
| --- | --- | --- | --- |
| Onboarding | <img src="docs/screenshots/01-onboarding.png" alt="Tela de onboarding do app Ninou" width="220"> | `docs/screenshots/01-onboarding.png` | Primeira entrada no app, com foco em criar o perfil da criança. |
| Home | <img src="docs/screenshots/02-home.png" alt="Tela inicial do app Ninou" width="220"> | `docs/screenshots/02-home.png` | Tela inicial com a continuação da rotina da noite. |
| Biblioteca de sons | <img src="docs/screenshots/03-sounds.png" alt="Biblioteca de sons do app Ninou" width="220"> | `docs/screenshots/03-sounds.png` | Catálogo de sons de fundo para misturar e tocar. |
| Player de som | <img src="docs/screenshots/04-sound-player.png" alt="Player de som do app Ninou" width="220"> | `docs/screenshots/04-sound-player.png` | Controle de reprodução, volume e timer. |
| Criar história | <img src="docs/screenshots/05-create-story.png" alt="Tela de criação de história do app Ninou" width="220"> | `docs/screenshots/05-create-story.png` | Fluxo para montar uma história personalizada. |
| Biblioteca de histórias | <img src="docs/screenshots/06-library.png" alt="Biblioteca de histórias do app Ninou" width="220"> | `docs/screenshots/06-library.png` | Lista de histórias prontas para escolher. |
| Player de história | <img src="docs/screenshots/07-story-player.png" alt="Player de história do app Ninou" width="220"> | `docs/screenshots/07-story-player.png` | Leitura guiada com ritmo mais sereno. |
| Rotina noturna | <img src="docs/screenshots/08-routine.png" alt="Tela de rotina noturna do app Ninou" width="220"> | `docs/screenshots/08-routine.png` | Sequência repetível para a noite. |
| Perfil | <img src="docs/screenshots/09-profile.png" alt="Tela de perfil do app Ninou" width="220"> | `docs/screenshots/09-profile.png` | Estado do perfil e voz dos pais no navegador. |
| Configurações | <img src="docs/screenshots/10-settings.png" alt="Tela de configurações do app Ninou" width="220"> | `docs/screenshots/10-settings.png` | Ajustes de tema, áudio e privacidade. |
| Gravar voz | <img src="docs/screenshots/11-voice.png" alt="Tela de gravação de voz do app Ninou" width="220"> | `docs/screenshots/11-voice.png` | Entrada para capturar a voz dos pais. |

Para renderizar uma tela específica e gerar documentação, use:

```text
/?autoplay=0&screen=voice
```

Esse modo desliga a rotação automática e mostra só a tela pedida.

## Testes

Os testes cobrem:

- resolução de tema por URL e preferência
- rótulos do toggle
- estabilidade dos tokens de cor
- conteúdo principal da landing
- helpers do carrossel
