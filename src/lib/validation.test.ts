import test from "node:test";
import assert from "node:assert/strict";
import { clampText, intIn, isId, numIn, oneOf, oneOfOrNull, safeHttpUrl } from "./validation";

test("kimlik biçimi", () => {
  assert.ok(isId("cmx8zdy9e0000bm7d9smmom6x"));
  assert.ok(!isId("../../etc/passwd"));
  assert.ok(!isId(""));
  assert.ok(!isId("a".repeat(65)));
  assert.ok(!isId(42));
});

test("metin kırpma ve sınır", () => {
  assert.equal(clampText("  merhaba  ", 100), "merhaba");
  assert.equal(clampText("abcdef", 3), "abc");
  assert.equal(clampText(null, 10), "");
});

test("izinli değerler", () => {
  assert.equal(oneOf("PAID", ["FREE", "PAID"] as const, "FREE"), "PAID");
  assert.equal(oneOf("HACK", ["FREE", "PAID"] as const, "FREE"), "FREE");
  assert.equal(oneOfOrNull("x", ["a"] as const), null);
});

test("sayı aralıkları", () => {
  assert.equal(intIn("15", 1, 20), 15);
  assert.equal(intIn("21", 1, 20), null);
  assert.equal(intIn("1.5", 1, 20), 1); // parseInt davranışı: ondalık kısım atılır
  assert.equal(intIn("abc", 1, 20), null);
  assert.equal(numIn("69,5", 20, 500), 69.5);
  assert.equal(numIn("-3", 0, 10), null);
  assert.equal(numIn("Infinity", 0, 10), null);
});

test("yalnızca http(s) adresleri", () => {
  assert.equal(safeHttpUrl("https://ornek.com/a"), "https://ornek.com/a");
  assert.equal(safeHttpUrl("javascript:alert(1)"), null);
  assert.equal(safeHttpUrl("data:text/html,<script>"), null);
  assert.equal(safeHttpUrl("ornek.com"), null);
  assert.equal(safeHttpUrl(""), null);
});
