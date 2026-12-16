import { test } from "node:test";
import assert from "node:assert/strict";
import { msUntilTrMidnight, parseTaskTitle, trDay, MAX_TASK_TITLE } from "./daily-tasks";
import { resolveHomeLayout, HOME_SECTIONS } from "./home-sections";

test("trDay: gün sınırı Türkiye saatine göre (UTC+3)", () => {
  assert.equal(trDay(new Date("2026-12-16T20:59:59Z")), "2026-12-16"); // TR 23:59:59
  assert.equal(trDay(new Date("2026-12-16T21:00:00Z")), "2026-12-17"); // TR 00:00:00
  assert.equal(trDay(new Date("2026-12-31T21:30:00Z")), "2027-01-01"); // yıl dönümü
});

test("msUntilTrMidnight: gece yarısına kalan süre", () => {
  assert.equal(msUntilTrMidnight(new Date("2026-12-16T20:59:00Z")), 60_000);
  assert.equal(msUntilTrMidnight(new Date("2026-12-16T21:00:00Z")), 86_400_000);
  assert.ok(msUntilTrMidnight(new Date("2026-12-16T20:59:59.999Z")) >= 1000, "en az 1 sn");
});

test("parseTaskTitle: kırpar, boşlukları birleştirir, boşsa null, uzunluğu sınırlar", () => {
  assert.equal(parseTaskTitle("  Süt   al  "), "Süt al");
  assert.equal(parseTaskTitle("   "), null);
  assert.equal(parseTaskTitle(undefined), null);
  assert.equal(parseTaskTitle("x".repeat(500))!.length, MAX_TASK_TITLE);
});

test("ana sayfa düzeni: yeni 'daily' bölümü kayıtlı düzende Rutinim'in hemen arkasına eklenir", () => {
  const old = HOME_SECTIONS.map((s) => s.id).filter((id) => id !== "daily");
  const r = resolveHomeLayout({ order: ["moon", ...old.filter((i) => i !== "moon")], hidden: [] });
  assert.equal(r.order[r.order.indexOf("routine") + 1], "daily");
});

test("ana sayfa düzeni: kayıt yoksa varsayılan sıra; bilinmeyenler atılır, gizli korunur", () => {
  const r = resolveHomeLayout(null);
  assert.deepEqual(r.order, HOME_SECTIONS.map((s) => s.id));
  const r2 = resolveHomeLayout({ order: ["yok", "reading"], hidden: ["trend", "yok"] });
  assert.ok(!r2.order.includes("yok") && r2.hidden.has("trend") && !r2.hidden.has("yok"));
  assert.equal(r2.order.length, HOME_SECTIONS.length);
});
