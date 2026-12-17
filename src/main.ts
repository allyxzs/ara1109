// main.ts — CLI of ARA 1109 Mindful Eating Plan (Plano de Alimentação Consciente).
//
//   bin/ara1109 demo [--json]
//   bin/ara1109 plan exemplo/plano.json [--json]
//   bin/ara1109 grafico [file.svg]
//   bin/ara1109 serve [--porta 11090]
//   bin/ara1109 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { montarPlano, ErroPlano } from "./plano.ts";
import { executarDemo, relatorioDemo } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1109 · Mindful Eating Plan ${VERSAO}
One small step a week toward calmer, more attentive meals — local and private.

Builds a gradual habit plan from the meals you have today: current
habits (screen-free meals, vegetables, slow meals, home cooking,
regular times), a gentle goal and 1–12 weeks become weekly steps
(one new habit per week, cumulative), a meal calendar for each week,
practice targets and a reflection prompt. Habit plan only: no
diagnosis, no prescribed diet, no calorie or weight targets, and it
does not replace a health professional or a registered dietitian.

Usage:
  ./bin/ara1109 demo                       offline demo (fictional person)
  ./bin/ara1109 demo --json                the same demo as JSON
  ./bin/ara1109 plan exemplo/plano.json    build a plan from a JSON file
  ./bin/ara1109 plan file.json --json      full plan as JSON
  ./bin/ara1109 grafico                    print assets/grafico.svg
  ./bin/ara1109 grafico out.svg            write the chart to out.svg
  ./bin/ara1109 serve                      meal calendar at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1109 --version                  version
  ./bin/ara1109 help                       this help

Input JSON: {name, weeks (1-12), goal (calmer-meals | more-variety |
regular-rhythm | home-kitchen | gentle-start), mealsPerDay (1-5),
minutesAvailablePerDay, focusAreas (variety | attention | rhythm |
kitchen | hydration), currentHabits {screenFreeMealsPerWeek,
vegetableMealsPerWeek, slowMealsPerWeek, homeCookedMealsPerWeek,
regularMealTimesPerWeek}}.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1109 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : relatorioDemo(demo).trimEnd());
    } else if (cmd === "plan" || cmd === "planejar") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new ErroPlano("usage: ara1109 plan <plan.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroPlano(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const plano = montarPlano(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(plano, null, 2) : relatorioDemo(plano, `plan from ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroPlano("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
