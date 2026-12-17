# ARA 1109 · Plan de Alimentación Consciente

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demostración del ARA 1109 Plan de Alimentación Consciente](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo del ARA 1109" width="96" align="left">

**Un paso pequeño por semana hacia comidas más tranquilas y
atentas: un plan gradual de hábitos con calendario de comidas,
armado localmente a partir de los hábitos que relatas hoy.**

El ARA 1109 · Plano de Alimentação Consciente arma planes graduales
para la alimentación consciente (familia ARA 11xx). Cuenta cómo son
tus comidas hoy — sin pantalla, con verdura, lentas, caseras, a hora
regular — más un objetivo amable y 1–12 semanas, y devuelve
escalones semanales (un hábito pequeño nuevo por semana, acumulativo,
como sumar una verdura, comer sin pantalla o masticar despacio),
metas amables de práctica, un calendario de comidas de 7 días para
cada semana y una pregunta de reflexión. Es sobre hábitos y atención
en la mesa: nunca una dieta prescrita, conteo de calorías ni metas
de peso. Todo funciona en tu máquina: sin cuenta, sin telemetría,
sin red externa, cero dependencias (solo la biblioteca estándar de
Node 22+).

<br clear="left">

![Página del calendario de comidas con los escalones semanales](assets/print.png)

## Qué hace

- **Escalones semanales, uno a la vez** — 16 hábitos en variedad,
  atención, ritmo, cocina e hidratación, ordenados por tu mayor
  brecha de hábito, objetivo y áreas de enfoque; cada semana suma un
  escalón y mantiene los anteriores.
- **Metas amables de práctica** — cada escalón empieza en 2×/semana
  y sube despacio (tope de 5×/semana, o 3× si tienes poco tiempo).
- **Calendario de comidas** — las prácticas de cada semana se
  reparten entre los 7 días y tus comidas por día (1–5), para que
  ningún día cargue con todo.
- **Cobertura inicial de hábitos (0–100)** — un índice de rutina a
  partir de los hábitos relatados, con una cobertura proyectada
  modesta al final. Explícitamente no es una nota de salud.
- **Reflexiones y notas amables** — una pregunta por semana, además
  de notas como empezar con una sola comida sin pantalla.
- **Página trilingüe** — calendario de comidas verde salvia/crema
  oscuro con escalones semanales clicables; interfaz en inglés
  (predeterminado), portugués y español, con la preferencia guardada
  en el navegador.

## Ejemplo real (demo determinística)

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

![Prácticas por semana en el plan de la demo](assets/grafico.svg)

## Cómo ejecutar

Requiere Node 22+ (type stripping nativo de TypeScript). Sin
instalación, sin dependencias.

```console
./bin/ara1109 demo                        # demo sin conexión (persona ficticia)
./bin/ara1109 demo --json                 # la misma demo en JSON
./bin/ara1109 plan exemplo/plano.json     # arma un plan desde un archivo JSON
./bin/ara1109 plan exemplo/plano.json --json
./bin/ara1109 grafico                     # imprime assets/grafico.svg
./bin/ara1109 serve                       # http://127.0.0.1:11090/
./bin/ara1109 --version
make check                                # pruebas + diff del gráfico determinístico
```

JSON de entrada (`exemplo/plano.json`):

```json
{"name": "Alex (fictional)", "weeks": 6, "goal": "calmer-meals", "mealsPerDay": 3, "minutesAvailablePerDay": 20, "focusAreas": ["attention", "variety"], "currentHabits": {"screenFreeMealsPerWeek": 1, "vegetableMealsPerWeek": 3, "slowMealsPerWeek": 2, "homeCookedMealsPerWeek": 4, "regularMealTimesPerWeek": 3}}
```

`goal` es uno de `calmer-meals`, `more-variety`, `regular-rhythm`,
`home-kitchen`, `gentle-start`; los elementos de `focusAreas` están
entre `variety`, `attention`, `rhythm`, `kitchen`, `hydration`; los
hábitos son comidas por semana (0–21).

## API local

El servidor escucha **solo** en `127.0.0.1:11090`.

| Ruta | Qué devuelve |
| --- | --- |
| `GET /` | Página trilingüe del calendario de comidas (EN/PT/ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1109","porta":11090}` |
| `GET /api/demo` | El plan determinístico de la demo en JSON |
| `POST /api/plan` | Un plan armado desde tu JSON (mismo formato de `exemplo/plano.json`) |

## Pruebas

```console
node --test tests/*.test.ts
```

Pruebas del núcleo (escalones acumulativos, orden por brecha de
hábito, ubicación en el calendario, topes amables, validación), del
servidor (contrato de health, demo, POST del plan, errores) y de
i18n (claves EN/PT/ES idénticas, todos los escalones traducidos,
READMEs enlazados).

## Privacidad

Local y privado por diseño: el servidor escucha solo en
`127.0.0.1:11090`, no hay cuenta, telemetría ni llamada de red
externa, y tus hábitos nunca salen de tu máquina. Lo único guardado
es tu preferencia de idioma, en el localStorage del navegador.

## Límites honestos

Esto es **solo un plan de hábitos**. No diagnostica nada, no
prescribe una dieta ni un menú y no define metas de calorías,
nutrientes o peso. **No reemplaza a un profesional de la salud o
dietista**: para nutrición personalizada o cualquier condición de
salud, habla con un profesional cualificado. Si comer se siente
difícil o angustiante, busca apoyo cualificado. La persona de la
demo es ficticia y la cobertura proyectada es una estimación de
planificación, no un resultado prometido.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).
