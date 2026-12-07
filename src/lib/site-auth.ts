/** Tek parolalı site koruması. SITE_PASSWORD tanımlı değilse koruma kapalıdır (yerel geliştirme / kurulum öncesi). */
export const AUTH_COOKIE = "panel_oturum";
export const AUTH_MAX_AGE = 60 * 60 * 24 * 180; // 180 gün

export function authEnabled(): boolean {
  return !!process.env.SITE_PASSWORD;
}

async function hmacHex(key: string, msg: string): Promise<string> {
  const enc = new TextEncoder();
  const k = await crypto.subtle.importKey("raw", enc.encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, enc.encode(msg));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Sabit zamanlı karşılaştırma (aynı uzunlukta hex metinler). */
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/**
 * Oturum belirteci: `v2.<bitişZamanı>.<imza>`. İmza parolaya bağlıdır (parola değişince eski çerezler geçersiz olur)
 * ve bitiş zamanını kapsar; sunucu süresi dolmuş belirteci, çerez saklansa bile kabul etmez.
 */
export async function sessionToken(now = Date.now()): Promise<string> {
  const exp = now + AUTH_MAX_AGE * 1000;
  const sig = await hmacHex(process.env.SITE_PASSWORD ?? "", `kisisel-panel-oturum-v2.${exp}`);
  return `v2.${exp}.${sig}`;
}

export async function isAuthenticated(cookieValue: string | undefined, now = Date.now()): Promise<boolean> {
  if (!authEnabled()) return true;
  if (!cookieValue || cookieValue.length > 200) return false;
  const [ver, expRaw, sig] = cookieValue.split(".");
  if (ver !== "v2" || !/^\d{10,16}$/.test(expRaw ?? "") || !sig) return false;
  const exp = Number(expRaw);
  if (!(exp > now) || exp > now + (AUTH_MAX_AGE + 60) * 1000) return false; // süresi dolmuş ya da uydurma uzak tarih
  const expected = await hmacHex(process.env.SITE_PASSWORD ?? "", `kisisel-panel-oturum-v2.${exp}`);
  return safeEqual(sig, expected);
}

/** Zamanlamaya dayanıklı parola karşılaştırması (uzunluk farkı da sızmasın diye özetler karşılaştırılır). */
export async function passwordMatches(input: string): Promise<boolean> {
  const pw = process.env.SITE_PASSWORD;
  if (!pw) return false;
  const [a, b] = await Promise.all([hmacHex("cmp", input), hmacHex("cmp", pw)]);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
