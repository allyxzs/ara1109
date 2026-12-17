// demo.ts — deterministic offline demo: a fictional person, fixed date.
import { montarPlano } from "./plano.ts";
import type { Plano } from "./plano.ts";

export const DATA_REFERENCIA = "2026-12-17";

export const ENTRADA_DEMO = {
  name: "Alex (fictional)",
  weeks: 6,
  goal: "calmer-meals",
  mealsPerDay: 3,
  minutesAvailablePerDay: 20,
  focusAreas: ["attention", "variety"],
  currentHabits: {
    screenFreeMealsPerWeek: 1,
    vegetableMealsPerWeek: 3,
    slowMealsPerWeek: 2,
    homeCookedMealsPerWeek: 4,
    regularMealTimesPerWeek: 3,
  },
};

export function executarDemo(): Plano {
  return montarPlano(ENTRADA_DEMO, DATA_REFERENCIA);
}

export function relatorioDemo(p: Plano = executarDemo(), titulo = "demo (fictional person)"): string {
  const lines = [
    `ARA 1109 Mindful Eating Plan — ${titulo} (${p.referenceDate})`,
    `For: ${p.name} · goal: ${p.goal} · ${p.weeksCount} weeks · ${p.mealsPerDay} meals/day`,
    `Baseline habit coverage: ${p.baseline.index}/100 → projected ${p.summary.projectedCoverage}/100 (planning estimate, not a health score)`,
    "",
    "Weekly steps (one new habit per week, cumulative):",
    ...p.weeks.map((w) =>
      `  week ${w.week}: + ${w.newStep.titleEn} [${w.newStep.category}] · ${w.practices} practices · ~${w.weeklyMinutes} min/week · reflect: ${w.reflectionId}`),
    "",
    `Total practices: ${p.summary.totalPractices} · final active steps: ${p.summary.finalActiveSteps} · categories: ${p.summary.categoriesCovered.join(", ")}`,
    `Notes: ${p.notes.join(", ")}`,
    "",
    "Honest limits: habit plan only — no diagnosis, no prescribed",
    "diet, no calorie or weight targets. It does not replace a",
    "health professional or a registered dietitian.",
  ];
  return lines.join("\n") + "\n";
}
