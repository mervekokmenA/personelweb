import test from "node:test";
import assert from "node:assert/strict";
import { recordAttempt, resetAttempts, tooManyAttempts } from "./rate-limit";

test("sınıra ulaşınca engeller, süre dolunca açar, sıfırlanır", () => {
  const t0 = 1_000_000;
  for (let i = 0; i < 5; i++) { assert.equal(tooManyAttempts("k", 5, 60_000, t0), false); recordAttempt("k", t0); }
  assert.equal(tooManyAttempts("k", 5, 60_000, t0 + 1000), true);
  assert.equal(tooManyAttempts("k", 5, 60_000, t0 + 61_000), false); // pencere geçti
  recordAttempt("k", t0); resetAttempts("k");
  assert.equal(tooManyAttempts("k", 1, 60_000, t0), false);
});
