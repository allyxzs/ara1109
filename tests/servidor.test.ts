import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import { criarServidor } from "../src/servidor.ts";

let server: Server;
let baseUrl = "";

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${typeof addr === "object" && addr ? addr.port : 0}`;
});
after(() => server.close());

test("GET /api/health exact contract", async () => {
  const r = await fetch(`${baseUrl}/api/health`);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara1109", porta: 11090 });
});

test("GET /api/demo returns the fictional 6-week plan", async () => {
  const r = await fetch(`${baseUrl}/api/demo`);
  const d = await r.json();
  assert.equal(d.weeksCount, 6);
  assert.equal(d.weeks.length, 6);
  assert.ok(d.summary.totalPractices > 0);
});

test("POST /api/plan builds a plan from current habits and goal", async () => {
  const r = await fetch(`${baseUrl}/api/plan`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({
      name: "Test", weeks: 4, goal: "more-variety", mealsPerDay: 3,
      currentHabits: { vegetableMealsPerWeek: 1, screenFreeMealsPerWeek: 5 },
    }),
  });
  assert.equal(r.status, 200);
  const d = await r.json();
  assert.equal(d.weeks.length, 4);
  assert.equal(d.weeks[3].activeSteps.length, 4);
  assert.equal(d.weeks[0].calendar.length, 7);
});

test("POST /api/plan rejects invalid JSON and invalid plans", async () => {
  const bad = await fetch(`${baseUrl}/api/plan`, { method: "POST", body: "{nope" });
  assert.equal(bad.status, 400);
  const bad2 = await fetch(`${baseUrl}/api/plan`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ weeks: 99 }),
  });
  assert.equal(bad2.status, 400);
});

test("GET / serves the trilingual page; unknown route 404s", async () => {
  const r = await fetch(`${baseUrl}/`);
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes("ARA 1109"));
  assert.ok(html.includes('data-lang="en"') && html.includes('data-lang="pt"') && html.includes('data-lang="es"'));
  const nf = await fetch(`${baseUrl}/nope`);
  assert.equal(nf.status, 404);
});
