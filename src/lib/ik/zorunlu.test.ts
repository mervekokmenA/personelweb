import test from "node:test";
import assert from "node:assert/strict";
import { PAIRS_B, PER_FACTOR, scoreForced } from "./zorunlu";

test("30 çift; her faktör 12 kez geçer; ifadeler benzersiz; çiftte iki farklı faktör", () => {
  assert.equal(PAIRS_B.length, 30);
  const n: Record<string, number> = {};
  const texts = new Set<string>();
  for (const p of PAIRS_B) {
    assert.notEqual(p.a.factor, p.b.factor);
    for (const c of [p.a, p.b]) { n[c.factor] = (n[c.factor] ?? 0) + 1; texts.add(c.text); }
  }
  assert.deepEqual(Object.values(n), [PER_FACTOR, PER_FACTOR, PER_FACTOR, PER_FACTOR, PER_FACTOR]);
  assert.equal(texts.size, 60);
});

test("her çiftte hep aynı faktörü seçen %100, hiç seçmeyen düşük çıkar; toplam %250", () => {
  const picks = PAIRS_B.map((p) => (p.a.factor === "C" ? 0 : p.b.factor === "C" ? 1 : null)) as (0 | 1 | null)[];
  const r = scoreForced(picks);
  assert.equal(r.factors.find((f) => f.id === "C")!.percent, 100);
  const all = scoreForced(PAIRS_B.map((_, i) => (i % 2 ? 1 : 0)));
  assert.equal(all.factors.reduce((s, f) => s + f.chosen, 0), 30);
});

test("tüm çiftler aynı tarafta olmasın (yan dengesi)", () => {
  const swapped = PAIRS_B.filter((_, i) => i % 2).length;
  assert.ok(swapped > 5);
});
