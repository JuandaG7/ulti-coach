// Pruebas de los datos del plan: torneos, ejercicios y que la app quede solo con lo físico
// (los lanzamientos viven en Ulti Coach 2.0).
import { tournamentPhase } from "../data/tournament.js";
import { findExercise } from "../data/exercises.js";
import { TESTS, TESTS_BY_ID, CATEGORIES } from "../data/tests.js";
import { MUSCLES } from "../data/muscles.js";
import { STAGES, SPORT_TEST } from "../data/return.js";
import { GOALS, FEELS } from "../data/plan-prefs.js";

const results = [];
function test(name, fn) {
  try {
    fn();
    results.push({ name, ok: true });
  } catch (err) {
    results.push({ name, ok: false, msg: err.message });
  }
}
function ok(cond, what) {
  if (!cond) throw new Error(what);
}

test("Torneo: la fase según cuánto falta (torneo del 10 al 12 de noviembre)", () => {
  const t = { start: "2026-11-10", days: 3 };
  const at = (today) => tournamentPhase(t, today);
  const cases = [
    ["2026-09-20", "construir"], ["2026-10-20", "especifico"], ["2026-11-03", "puesta"],
    ["2026-11-08", "activacion"], ["2026-11-10", "torneo"], ["2026-11-12", "torneo"], ["2026-11-14", "recuperacion"],
  ];
  for (const [day, phase] of cases) ok(at(day)?.phase === phase, `${day}: ${at(day)?.phase} (esperaba ${phase})`);
  ok(at("2026-11-03").daysTo === 7, `faltan ${at("2026-11-03").daysTo} días`);
  ok(at("2026-11-11").day === 2, `día ${at("2026-11-11").day}`);
  ok(at("2026-11-20") === null, "a la semana de terminar ya no cuenta");
});

test("Solo físico: no queda la categoría ni las pruebas de lanzamiento", () => {
  ok(!CATEGORIES.some((c) => c.id === "lanzamiento"), "sigue la categoría Lanzamiento");
  const left = ["fhDistance", "bhDistance", "fhSpeed", "throwAccuracy"].filter((id) => TESTS_BY_ID[id]);
  ok(!left.length, `siguen: ${left.join(", ")}`);
  const cats = new Set(CATEGORIES.map((c) => c.id));
  const orphan = TESTS.filter((t) => !cats.has(t.cat)).map((t) => t.id);
  ok(!orphan.length, `pruebas sin categoría: ${orphan.join(", ")}`);
});

test("Solo físico: los objetivos del diagnóstico no apuntan a lanzamiento", () => {
  const bad = [...GOALS, ...FEELS].filter((g) => g.cats.includes("lanzamiento")).map((g) => g.id);
  ok(!bad.length, `objetivos de lanzamiento: ${bad.join(", ")}`);
});

test("Músculos: cada prueba que los califica existe", () => {
  const missing = Object.entries(MUSCLES).flatMap(([id, m]) => Object.keys(m.tests).filter((t) => !TESTS_BY_ID[t]).map((t) => `${id}→${t}`));
  ok(!missing.length, `pruebas que no existen: ${missing.join(", ")}`);
});

test("Vuelta tras lesión: las pruebas de criterio existen", () => {
  for (const [zone, id] of Object.entries(SPORT_TEST)) ok(TESTS_BY_ID[id], `${zone}: ${id} no existe`);
});

test("Vuelta tras lesión: todos los ejercicios tienen instrucciones", () => {
  const all = STAGES.flatMap((s) => Object.values(s.drills ?? {}).flat());
  const missing = all.filter((d) => !findExercise(d));
  ok(!missing.length, `sin instrucciones: ${missing.join(", ")}`);
});

export { results };
