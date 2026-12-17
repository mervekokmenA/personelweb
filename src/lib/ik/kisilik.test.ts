import { test } from "node:test";
import assert from "node:assert/strict";
import { FACTORS, ITEMS, score } from "./kisilik";

test("50 madde, her faktörde 10; kimlikler benzersiz", () => {
  assert.equal(ITEMS.length, 50);
  assert.equal(new Set(ITEMS.map((i) => i.id)).size, 50);
  for (const f of FACTORS) assert.equal(ITEMS.filter((i) => i.factor === f.id).length, 10);
});

test("tüm maddelere 5 → ters maddeler 1 sayılır: dışadönüklükte 5 doğru + 5 ters = (5*5+5*1-10)/40 = %50", () => {
  const r = score(ITEMS.map(() => 5));
  assert.equal(r.factors.find((f) => f.id === "E")!.percent, 50);
});

test("kendi yönünde en uç yanıtlar %100, tersi %0", () => {
  const hi = score(ITEMS.map((i) => (i.reversed ? 1 : 5)));
  assert.ok(hi.factors.every((f) => f.percent === 100 && f.level === "yüksek"));
  const lo = score(ITEMS.map((i) => (i.reversed ? 5 : 1)));
  assert.ok(lo.factors.every((f) => f.percent === 0 && f.level === "düşük"));
});

test("hepsi 3 (kararsız) → %50 orta", () => {
  const r = score(ITEMS.map(() => 3));
  assert.ok(r.factors.every((f) => f.percent === 50 && f.level === "orta"));
});

test("tutarlılık: eşleşen maddelere çok farklı yanıt verilirse işaretlenir", () => {
  const idx = (id: string) => ITEMS.findIndex((i) => i.id === id);
  const a = ITEMS.map(() => 3);
  assert.equal(score(a).consistency.ok, true);
  for (const [x, y] of [["E2", "E6"], ["A5", "A7"], ["C2", "C6"], ["N5", "N6"], ["O2", "O4"]]) { a[idx(x)] = 1; a[idx(y)] = 5; }
  assert.equal(score(a).consistency.ok, false);
});

test("boş yanıtlar nötr (3) sayılır, yanıtlanan sayısı döner", () => {
  const r = score(ITEMS.map((_, i) => (i < 10 ? 5 : null)));
  assert.equal(r.answered, 10);
});
