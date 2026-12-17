import { test } from "node:test";
import assert from "node:assert/strict";
import { montarPlano, CATALOGO, ErroPlano } from "../src/plano.ts";
import { executarDemo, ENTRADA_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("demo plan: 6 cumulative weekly steps, deterministic", () => {
  const a = executarDemo();
  const b = executarDemo();
  assert.deepEqual(a, b);
  assert.equal(a.weeksCount, 6);
  assert.equal(a.weeks.length, 6);
  a.weeks.forEach((w, i) => {
    assert.equal(w.week, i + 1);
    assert.equal(w.activeSteps.length, i + 1, "one new step per week, cumulative");
    assert.equal(w.activeSteps[w.activeSteps.length - 1].id, w.newStep.id);
    assert.equal(w.calendar.length, 7);
    assert.equal(w.calendar[0].meals.length, 3);
  });
  const ids = a.weeks.map((w) => w.newStep.id);
  assert.equal(new Set(ids).size, ids.length, "no repeated step");
  assert.equal(a.summary.finalActiveSteps, 6);
  assert.ok(a.summary.totalPractices > 0);
});

test("biggest habit gap comes first; goal steers the ranking", () => {
  const p = montarPlano({
    weeks: 3, goal: "calmer-meals",
    currentHabits: { screenFreeMealsPerWeek: 0, vegetableMealsPerWeek: 7, slowMealsPerWeek: 7, homeCookedMealsPerWeek: 7, regularMealTimesPerWeek: 7 },
  });
  assert.equal(p.weeks[0].newStep.id, "screen-free");
  const v = montarPlano({
    weeks: 3, goal: "more-variety",
    currentHabits: { screenFreeMealsPerWeek: 7, vegetableMealsPerWeek: 0, slowMealsPerWeek: 7, homeCookedMealsPerWeek: 7, regularMealTimesPerWeek: 7 },
  });
  assert.equal(v.weeks[0].newStep.category, "variety");
});

test("calendar places exactly the weekly practice targets", () => {
  const p = executarDemo();
  for (const w of p.weeks) {
    const placed = w.calendar.flatMap((d) => d.meals).filter((m) => m.stepId !== null);
    assert.equal(placed.length, w.practices);
    for (const ativo of w.activeSteps) {
      assert.equal(placed.filter((m) => m.stepId === ativo.id).length, ativo.targetPerWeek);
    }
  }
});

test("targets ramp gently and stay capped; short time lowers the cap", () => {
  const p = montarPlano({ ...ENTRADA_DEMO, weeks: 12 });
  for (const w of p.weeks)
    for (const a of w.activeSteps) assert.ok(a.targetPerWeek >= 2 && a.targetPerWeek <= 5);
  const curto = montarPlano({ ...ENTRADA_DEMO, weeks: 8, minutesAvailablePerDay: 5 });
  for (const w of curto.weeks)
    for (const a of w.activeSteps) assert.ok(a.targetPerWeek <= 3);
  assert.ok(curto.notes.includes("short-on-time"));
});

test("baseline coverage index from reported habits, capped at daily", () => {
  const zero = montarPlano({ weeks: 2, currentHabits: {} });
  assert.equal(zero.baseline.index, 0);
  const cheio = montarPlano({
    weeks: 2,
    currentHabits: { screenFreeMealsPerWeek: 21, vegetableMealsPerWeek: 7, slowMealsPerWeek: 7, homeCookedMealsPerWeek: 7, regularMealTimesPerWeek: 7 },
  });
  assert.equal(cheio.baseline.index, 100);
  assert.ok(cheio.notes.includes("already-strong-routine"));
  assert.ok(cheio.summary.projectedCoverage <= 100);
});

test("mealsPerDay shapes the calendar; 1 and 5 meals work", () => {
  const um = montarPlano({ weeks: 2, mealsPerDay: 1 });
  assert.deepEqual(um.weeks[0].calendar[0].meals.map((m) => m.meal), ["lunch"]);
  const cinco = montarPlano({ weeks: 2, mealsPerDay: 5 });
  assert.equal(cinco.weeks[0].calendar[0].meals.length, 5);
});

test("catalog steps are habit-only: no calories/weight/diagnosis language", () => {
  const texto = JSON.stringify(CATALOGO).toLowerCase();
  for (const proibido of ["calorie", "kcal", "weight", "kg", "bmi", "diet plan", "diagnos"])
    assert.ok(!texto.includes(proibido), `catalog must not mention ${proibido}`);
  assert.ok(executarDemo().limits.includes("does not replace"));
});

test("invalid inputs are rejected with ErroPlano", () => {
  for (const bad of [
    null, [], "x",
    { weeks: 0 }, { weeks: 13 }, { weeks: 2.5 }, { weeks: "6" },
    { goal: "lose-weight" },
    { mealsPerDay: 0 }, { mealsPerDay: 6 },
    { minutesAvailablePerDay: -5 },
    { focusAreas: ["calories"] },
    { currentHabits: { screenFreeMealsPerWeek: 99 } },
    { currentHabits: { slowMealsPerWeek: -1 } },
  ]) {
    assert.throws(() => montarPlano(bad), ErroPlano, JSON.stringify(bad));
  }
});

test("grafico is deterministic SVG mentioning the demo weeks", () => {
  const a = gerarGrafico();
  assert.equal(a, gerarGrafico());
  assert.ok(a.startsWith("<svg"));
  assert.ok(a.includes("ARA 1109"));
  assert.ok(a.includes("week 6"));
});
