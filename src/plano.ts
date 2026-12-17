// plano.ts — core of ARA 1109 Mindful Eating Plan.
// Builds a gradual, week-by-week habit plan (one new small step per
// week, cumulative) from the habits you report today, a gentle goal
// and how many weeks you want. It is about attention and routine at
// the table — never calories, weight, diagnosis or a prescribed diet.

export class ErroPlano extends Error {}

export type Categoria = "variety" | "attention" | "rhythm" | "kitchen" | "hydration";
export type Objetivo = "calmer-meals" | "more-variety" | "regular-rhythm" | "home-kitchen" | "gentle-start";

export interface PassoCatalogo {
  id: string;
  category: Categoria;
  difficulty: 1 | 2 | 3;
  minutesPerPractice: number;
  /** habit key whose low value makes this step a priority, if any */
  habitKey?: string;
  titleEn: string;
}

export const CATALOGO: PassoCatalogo[] = [
  { id: "add-vegetable", category: "variety", difficulty: 1, minutesPerPractice: 5, habitKey: "vegetableMealsPerWeek", titleEn: "Add one vegetable to a meal" },
  { id: "screen-free", category: "attention", difficulty: 2, minutesPerPractice: 0, habitKey: "screenFreeMealsPerWeek", titleEn: "One screen-free meal" },
  { id: "slow-chewing", category: "attention", difficulty: 1, minutesPerPractice: 5, habitKey: "slowMealsPerWeek", titleEn: "Fork down between bites" },
  { id: "sit-down", category: "attention", difficulty: 1, minutesPerPractice: 2, titleEn: "Sit down to eat, plate on the table" },
  { id: "first-bites", category: "attention", difficulty: 1, minutesPerPractice: 1, titleEn: "Notice the first three bites" },
  { id: "hunger-check", category: "attention", difficulty: 2, minutesPerPractice: 1, titleEn: "Hunger check before and after" },
  { id: "regular-anchor", category: "rhythm", difficulty: 2, minutesPerPractice: 0, habitKey: "regularMealTimesPerWeek", titleEn: "One anchor meal at a regular time" },
  { id: "cook-simple", category: "kitchen", difficulty: 3, minutesPerPractice: 25, habitKey: "homeCookedMealsPerWeek", titleEn: "Cook one simple meal at home" },
  { id: "colorful-plate", category: "variety", difficulty: 1, minutesPerPractice: 4, habitKey: "vegetableMealsPerWeek", titleEn: "Add a colour to the plate" },
  { id: "fruit-add", category: "variety", difficulty: 1, minutesPerPractice: 2, titleEn: "Add a fruit to the day" },
  { id: "water-with-meal", category: "hydration", difficulty: 1, minutesPerPractice: 1, titleEn: "A glass of water with the meal" },
  { id: "plan-two-meals", category: "kitchen", difficulty: 2, minutesPerPractice: 10, titleEn: "Plan two meals for the week" },
  { id: "eat-together", category: "rhythm", difficulty: 2, minutesPerPractice: 5, titleEn: "Share a meal with someone" },
  { id: "mindful-snack", category: "attention", difficulty: 2, minutesPerPractice: 3, titleEn: "Snack on a plate, not from the packet" },
  { id: "grocery-list", category: "kitchen", difficulty: 1, minutesPerPractice: 8, titleEn: "Write the grocery list before shopping" },
  { id: "leftovers-ready", category: "kitchen", difficulty: 2, minutesPerPractice: 6, habitKey: "homeCookedMealsPerWeek", titleEn: "Keep one ready leftover portion" },
];

const OBJETIVO_CATEGORIA: Record<Objetivo, Categoria | null> = {
  "calmer-meals": "attention",
  "more-variety": "variety",
  "regular-rhythm": "rhythm",
  "home-kitchen": "kitchen",
  "gentle-start": null,
};

export const REFLEXOES = [
  "which-meal-felt-calmest",
  "what-made-it-easy",
  "what-got-in-the-way",
  "one-flavour-you-noticed",
  "keep-or-adjust",
  "who-could-join",
] as const;

export const DIAS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;
const REFEICOES_POR_DIA: Record<number, string[]> = {
  1: ["lunch"],
  2: ["lunch", "dinner"],
  3: ["breakfast", "lunch", "dinner"],
  4: ["breakfast", "lunch", "snack", "dinner"],
  5: ["breakfast", "morning-snack", "lunch", "snack", "dinner"],
};

export interface HabitosEntrada {
  screenFreeMealsPerWeek?: number;
  vegetableMealsPerWeek?: number;
  slowMealsPerWeek?: number;
  homeCookedMealsPerWeek?: number;
  regularMealTimesPerWeek?: number;
}

export interface EntradaPlano {
  name?: string;
  weeks?: number;
  goal?: string;
  mealsPerDay?: number;
  minutesAvailablePerDay?: number;
  focusAreas?: string[];
  currentHabits?: HabitosEntrada;
}

const HABIT_KEYS = [
  "screenFreeMealsPerWeek", "vegetableMealsPerWeek", "slowMealsPerWeek",
  "homeCookedMealsPerWeek", "regularMealTimesPerWeek",
] as const;

function num(v: unknown, campo: string, min: number, max: number, padrao: number): number {
  if (v === undefined || v === null) return padrao;
  if (typeof v !== "number" || !Number.isFinite(v) || v < min || v > max)
    throw new ErroPlano(`${campo} must be a number between ${min} and ${max}`);
  return v;
}

function alvoSemanal(semanasAtivo: number, teto: number): number {
  // Gentle ramp: 2x in the first week, +1 every two weeks, capped.
  return Math.min(teto, 2 + Math.floor(semanasAtivo / 2));
}

export function montarPlano(entrada: unknown, dataReferencia = "2026-12-17") {
  if (!entrada || typeof entrada !== "object" || Array.isArray(entrada))
    throw new ErroPlano("input must be a JSON object with weeks, goal and currentHabits");
  const e = entrada as EntradaPlano & Record<string, unknown>;

  const name = typeof e.name === "string" && e.name.trim() ? e.name.trim().slice(0, 60) : "You";
  const weeksRaw = num(e.weeks, "weeks", 1, 12, 6);
  if (!Number.isInteger(weeksRaw)) throw new ErroPlano("weeks must be a whole number between 1 and 12");
  const weeks = weeksRaw;
  const goal = (typeof e.goal === "string" ? e.goal : "gentle-start") as Objetivo;
  if (!(goal in OBJETIVO_CATEGORIA))
    throw new ErroPlano(`goal must be one of: ${Object.keys(OBJETIVO_CATEGORIA).join(", ")}`);
  const mealsPerDay = num(e.mealsPerDay, "mealsPerDay", 1, 5, 3);
  if (!Number.isInteger(mealsPerDay)) throw new ErroPlano("mealsPerDay must be a whole number between 1 and 5");
  const minutesPerDay = num(e.minutesAvailablePerDay, "minutesAvailablePerDay", 0, 240, 20);

  const habIn = (e.currentHabits ?? {}) as Record<string, unknown>;
  if (typeof habIn !== "object" || Array.isArray(habIn))
    throw new ErroPlano("currentHabits must be an object");
  const habits: Record<string, number> = {};
  for (const k of HABIT_KEYS) habits[k] = num(habIn[k], `currentHabits.${k}`, 0, 21, 0);

  const focus = Array.isArray(e.focusAreas) ? e.focusAreas.filter((f) => typeof f === "string") : [];
  const categoriasValidas = ["variety", "attention", "rhythm", "kitchen", "hydration"];
  for (const f of focus)
    if (!categoriasValidas.includes(f as string))
      throw new ErroPlano(`focusAreas entries must be among: ${categoriasValidas.join(", ")}`);

  // Baseline habit-coverage index (0–100): how often each reported
  // habit already happens, capped at once a day. A routine index,
  // explicitly not a health score.
  const breakdown = HABIT_KEYS.map((k) => ({
    habit: k,
    perWeek: habits[k],
    coveragePct: Math.round(Math.min(7, habits[k]) / 7 * 100),
  }));
  const baselineIndex = Math.round(
    breakdown.reduce((s, b) => s + b.coveragePct, 0) / breakdown.length);

  // Rank steps: biggest habit gap first, goal/focus boost, easier and
  // shorter first when time is scarce. Deterministic tie-break by id.
  const categoriaObjetivo = OBJETIVO_CATEGORIA[goal];
  const pontuados = CATALOGO.map((p) => {
    let score = 0;
    if (p.habitKey) score += (7 - Math.min(7, habits[p.habitKey])) * 6;
    if (categoriaObjetivo && p.category === categoriaObjetivo) score += 18;
    if (focus.includes(p.category)) score += 12;
    if (goal === "gentle-start") score += (4 - p.difficulty) * 8;
    score -= p.difficulty * 3;
    if (minutesPerDay < 15) score -= Math.max(0, p.minutesPerPractice - 5);
    return { passo: p, score };
  }).sort((a, b) => b.score - a.score || a.passo.difficulty - b.passo.difficulty || a.passo.id.localeCompare(b.passo.id));

  const escolhidos = pontuados.slice(0, weeks).map((x) => x.passo);
  const tetoAlvo = minutesPerDay < 10 ? 3 : 5;
  const refeicoes = REFEICOES_POR_DIA[mealsPerDay];

  const semanas = escolhidos.map((novo, wi) => {
    const ativos = escolhidos.slice(0, wi + 1).map((p, pi) => ({
      id: p.id,
      category: p.category,
      targetPerWeek: alvoSemanal(wi - pi, tetoAlvo),
      minutesPerPractice: p.minutesPerPractice,
    }));
    // Meal calendar: spread each active step's weekly target across
    // days/meals in rotation, so no day carries everything.
    const calendar = DIAS.map((day) => ({
      day,
      meals: refeicoes.map((meal) => ({ meal, stepId: null as string | null })),
    }));
    let slot = wi * 3;
    for (const ativo of ativos) {
      for (let n = 0; n < ativo.targetPerWeek; n++) {
        for (let tentativas = 0; tentativas < 7 * refeicoes.length; tentativas++) {
          const d = slot % 7;
          const m = Math.floor(slot / 7) % refeicoes.length;
          slot++;
          if (calendar[d].meals[m].stepId === null) {
            calendar[d].meals[m].stepId = ativo.id;
            break;
          }
        }
      }
    }
    const weeklyMinutes = ativos.reduce((s, a) => s + a.targetPerWeek * a.minutesPerPractice, 0);
    const practices = ativos.reduce((s, a) => s + a.targetPerWeek, 0);
    return {
      week: wi + 1,
      newStep: { id: novo.id, category: novo.category, difficulty: novo.difficulty, minutesPerPractice: novo.minutesPerPractice, titleEn: novo.titleEn },
      activeSteps: ativos,
      calendar,
      practices,
      weeklyMinutes,
      reflectionId: REFLEXOES[wi % REFLEXOES.length],
    };
  });

  const totalPractices = semanas.reduce((s, w) => s + w.practices, 0);
  const categorias = [...new Set(escolhidos.map((p) => p.category))];
  // Projected coverage: baseline plus a modest, capped lift per step
  // kept — a planning estimate, not a promised outcome.
  const projectedCoverage = Math.min(100, baselineIndex + Math.round(weeks * 4.5));

  const notes: string[] = [];
  if (baselineIndex >= 70) notes.push("already-strong-routine");
  if (minutesPerDay < 10) notes.push("short-on-time");
  if (weeks >= 9) notes.push("long-plan-review");
  if (habits.screenFreeMealsPerWeek <= 1) notes.push("screens-at-table");
  notes.push("one-step-at-a-time");

  return {
    agent: "ara1109",
    referenceDate: dataReferencia,
    name,
    goal,
    weeksCount: weeks,
    mealsPerDay,
    minutesAvailablePerDay: minutesPerDay,
    baseline: { index: baselineIndex, breakdown },
    weeks: semanas,
    summary: {
      totalPractices,
      finalActiveSteps: semanas.length ? semanas[semanas.length - 1].activeSteps.length : 0,
      categoriesCovered: categorias,
      projectedCoverage,
      averageWeeklyMinutes: weeks ? Math.round(semanas.reduce((s, w) => s + w.weeklyMinutes, 0) / weeks) : 0,
    },
    notes,
    limits: "Habit plan only: no diagnosis, no prescribed diet, no calorie or weight targets. It does not replace a health professional or a registered dietitian.",
  };
}

export type Plano = ReturnType<typeof montarPlano>;
