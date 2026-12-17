# ARA 1109 · Plano de Alimentação Consciente

[English](README.md) · **Português** · [Español](README.es.md)

![Demonstração do ARA 1109 Plano de Alimentação Consciente](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1109" width="96" align="left">

**Um passo pequeno por semana rumo a refeições mais calmas e
atentas — um plano gradual de hábitos com calendário de refeições,
montado localmente a partir dos hábitos que você relata hoje.**

O ARA 1109 · Plano de Alimentação Consciente monta planos graduais
para alimentação consciente (família ARA 11xx). Conte como são suas
refeições hoje — refeições sem tela, com vegetal, lentas, feitas em
casa, em horário regular — mais um objetivo gentil e 1–12 semanas, e
ele devolve degraus semanais (um hábito pequeno novo por semana,
cumulativo, como adicionar um vegetal, comer sem tela ou mastigar
devagar), metas gentis de prática, um calendário de refeições de 7
dias para cada semana e uma pergunta de reflexão. É sobre hábitos e
atenção à mesa: nunca dieta prescrita, contagem de calorias ou metas
de peso. Tudo roda na sua máquina: sem conta, sem telemetria, sem
rede externa, zero dependências (só a biblioteca padrão do Node 22+).

<br clear="left">

![Página do calendário de refeições com os degraus semanais](assets/print.png)

## O que faz

- **Degraus semanais, um de cada vez** — 16 hábitos em variedade,
  atenção, ritmo, cozinha e hidratação, ordenados pela sua maior
  lacuna de hábito, objetivo e áreas de foco; cada semana adiciona
  um degrau e mantém os anteriores.
- **Metas gentis de prática** — cada degrau começa em 2×/semana e
  sobe devagar (teto de 5×/semana, ou 3× se você tem pouco tempo).
- **Calendário de refeições** — as práticas de cada semana se
  espalham pelos 7 dias e pelas suas refeições por dia (1–5), para
  nenhum dia carregar tudo.
- **Cobertura inicial de hábitos (0–100)** — um índice de rotina a
  partir dos hábitos relatados, com uma cobertura projetada modesta
  ao final. Explicitamente não é nota de saúde.
- **Reflexões e notas gentis** — uma pergunta por semana, além de
  notas como começar com uma única refeição sem tela.
- **Página trilíngue** — calendário de refeições verde-sálvia/creme
  escuro com degraus semanais clicáveis; interface em inglês
  (padrão), português e espanhol, com a preferência salva no
  navegador.

## Exemplo real (demo determinística)

```console
$ ./bin/ara1109 demo
ARA 1109 Mindful Eating Plan — demo (fictional person) (2026-12-17)
For: Alex (fictional) · goal: calmer-meals · 6 weeks · 3 meals/day
Baseline habit coverage: 37/100 → projected 64/100 (planning estimate, not a health score)

Weekly steps (one new habit per week, cumulative):
  week 1: + One screen-free meal [attention] · 2 practices · ~0 min/week · reflect: which-meal-felt-calmest
  week 2: + Fork down between bites [attention] · 4 practices · ~10 min/week · reflect: what-made-it-easy
  week 3: + Add one vegetable to a meal [variety] · 7 practices · ~20 min/week · reflect: what-got-in-the-way
  week 4: + Add a colour to the plate [variety] · 10 practices · ~33 min/week · reflect: one-flavour-you-noticed
  week 5: + Notice the first three bites [attention] · 14 practices · ~40 min/week · reflect: keep-or-adjust
  week 6: + Sit down to eat, plate on the table [attention] · 18 practices · ~53 min/week · reflect: who-could-join

Total practices: 55 · final active steps: 6 · categories: attention, variety
Notes: screens-at-table, one-step-at-a-time
```

![Práticas por semana no plano da demo](assets/grafico.svg)

## Como rodar

Requer Node 22+ (type stripping nativo de TypeScript). Sem
instalação, sem dependências.

```console
./bin/ara1109 demo                        # demo offline (pessoa fictícia)
./bin/ara1109 demo --json                 # a mesma demo em JSON
./bin/ara1109 plan exemplo/plano.json     # monta um plano de um arquivo JSON
./bin/ara1109 plan exemplo/plano.json --json
./bin/ara1109 grafico                     # imprime assets/grafico.svg
./bin/ara1109 serve                       # http://127.0.0.1:11090/
./bin/ara1109 --version
make check                                # testes + diff do gráfico determinístico
```

JSON de entrada (`exemplo/plano.json`):

```json
{"name": "Alex (fictional)", "weeks": 6, "goal": "calmer-meals", "mealsPerDay": 3, "minutesAvailablePerDay": 20, "focusAreas": ["attention", "variety"], "currentHabits": {"screenFreeMealsPerWeek": 1, "vegetableMealsPerWeek": 3, "slowMealsPerWeek": 2, "homeCookedMealsPerWeek": 4, "regularMealTimesPerWeek": 3}}
```

`goal` é um de `calmer-meals`, `more-variety`, `regular-rhythm`,
`home-kitchen`, `gentle-start`; os itens de `focusAreas` são entre
`variety`, `attention`, `rhythm`, `kitchen`, `hydration`; os hábitos
são refeições por semana (0–21).

## API local

O servidor escuta **somente** em `127.0.0.1:11090`.

| Rota | O que devolve |
| --- | --- |
| `GET /` | Página trilíngue do calendário de refeições (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1109","porta":11090}` |
| `GET /api/demo` | O plano determinístico da demo em JSON |
| `POST /api/plan` | Um plano montado do seu JSON (mesmo formato de `exemplo/plano.json`) |

## Testes

```console
node --test tests/*.test.ts
```

Testes do núcleo (degraus cumulativos, ordenação por lacuna de
hábito, alocação no calendário, tetos gentis, validação), do
servidor (contrato de health, demo, POST do plano, erros) e de i18n
(chaves EN/PT/ES idênticas, todos os degraus traduzidos, READMEs
linkados).

## Privacidade

Local e privado por desenho: o servidor escuta só em
`127.0.0.1:11090`, não há conta, telemetria nem chamada de rede
externa, e seus hábitos nunca saem da sua máquina. A única coisa
guardada é sua preferência de idioma, no localStorage do navegador.

## Limites honestos

Isto é **só um plano de hábitos**. Não diagnostica nada, não
prescreve dieta nem cardápio e não define metas de calorias,
nutrientes ou peso. **Não substitui um profissional de saúde ou
nutricionista** — para nutrição personalizada ou qualquer condição
de saúde, procure um profissional qualificado. Se comer parece
difícil ou angustiante, busque apoio qualificado. A pessoa da demo
é fictícia e a cobertura projetada é uma estimativa de planejamento,
não um resultado prometido.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
