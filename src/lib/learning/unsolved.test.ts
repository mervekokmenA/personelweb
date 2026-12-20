import test from "node:test";
import assert from "node:assert/strict";
import { scanItems } from "./blocks";
import { unsolvedFences, quizNeedsWork, pageSlice } from "./unsolved";

const body = [
  "Giriş",
  "```quiz",
  "2+2?",
  "- 3",
  "+ 4",
  "```",
  "Metin",
  "```reveal",
  "Düşün",
  "--- cevap",
  "Şu",
  "```",
  "```js",
  "var a = 1;",
  "```",
].join("\n");

test("unsolvedFences: çözülenleri eler, kimlikler scanItems ile aynı", () => {
  const refs = scanItems(body);
  assert.equal(refs.length, 2);
  assert.equal(unsolvedFences(body, {}).length, 2);
  const left = unsolvedFences(body, { [refs[0].id]: { ok: true } });
  assert.equal(left.length, 1);
  assert.equal(left[0].id, refs[1].id);
  assert.ok(left[0].text.startsWith("```reveal") && left[0].text.endsWith("```"));
  assert.deepEqual(unsolvedFences(body, { [refs[0].id]: { ok: true }, [refs[1].id]: { ok: true } }), []);
  assert.deepEqual(unsolvedFences(undefined, {}), []);
});

test("unsolvedFences: yalnızca ok=true çözülmüş sayılır", () => {
  const refs = scanItems(body);
  assert.equal(unsolvedFences(body, { [refs[0].id]: { tries: 3 } }).length, 2);
});

test("quizNeedsWork", () => {
  assert.equal(quizNeedsWork(undefined), true);
  assert.equal(quizNeedsWork({ best: 60, attempts: 2 }), true);
  assert.equal(quizNeedsWork({ best: 70, attempts: 1 }), false);
});

test("pageSlice sınırları", () => {
  const l = Array.from({ length: 31 }, (_, i) => i);
  assert.equal(pageSlice(l, 1).items.length, 15);
  assert.equal(pageSlice(l, 3).items.length, 1);
  assert.equal(pageSlice(l, 99).page, 3);
  assert.equal(pageSlice(l, -4).page, 1);
  assert.equal(pageSlice([], 1).pages, 1);
});
