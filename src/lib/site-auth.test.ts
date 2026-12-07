import test from "node:test";
import assert from "node:assert/strict";
import { AUTH_MAX_AGE, isAuthenticated, passwordMatches, sessionToken } from "./site-auth";

process.env.SITE_PASSWORD = "deneme-parolasi";

test("geçerli belirteç kabul edilir", async () => {
  assert.equal(await isAuthenticated(await sessionToken()), true);
});

test("süresi dolmuş belirteç reddedilir", async () => {
  const now = Date.now();
  const old = await sessionToken(now - (AUTH_MAX_AGE + 10) * 1000);
  assert.equal(await isAuthenticated(old, now), false);
});

test("imzası bozulmuş, eski biçimli ya da boş belirteç reddedilir", async () => {
  const t = await sessionToken();
  assert.equal(await isAuthenticated(t.slice(0, -1) + (t.endsWith("0") ? "1" : "0")), false);
  assert.equal(await isAuthenticated("a".repeat(64)), false); // eski düz imza biçimi
  assert.equal(await isAuthenticated(""), false);
  assert.equal(await isAuthenticated(undefined), false);
  assert.equal(await isAuthenticated("v2.99999999999999.abc"), false);
});

test("belirteç başka bir parolayla üretildiyse geçersiz", async () => {
  const t = await sessionToken();
  process.env.SITE_PASSWORD = "baska-parola";
  assert.equal(await isAuthenticated(t), false);
  process.env.SITE_PASSWORD = "deneme-parolasi";
});

test("parola karşılaştırma", async () => {
  assert.equal(await passwordMatches("deneme-parolasi"), true);
  assert.equal(await passwordMatches("yanlis"), false);
  assert.equal(await passwordMatches(""), false);
});
