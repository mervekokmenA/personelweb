/**
 * Sunucu eylemleri için ortak girdi doğrulama yardımcıları.
 * Kural: formdan gelen hiçbir değere güvenme — tür, uzunluk, aralık ve izinli değerleri sunucuda doğrula.
 */

/** cuid / uuid benzeri kimlik biçimi */
export const ID_RE = /^[A-Za-z0-9_-]{1,64}$/;
export const isId = (v: unknown): v is string => typeof v === "string" && ID_RE.test(v);

/** Kırpılmış ve en fazla `max` karakterlik metin ("" olabilir). */
export function clampText(v: unknown, max: number): string {
  return String(v ?? "").trim().slice(0, max);
}

/** Boşsa null. */
export function optText(v: unknown, max: number): string | null {
  return clampText(v, max) || null;
}

/** İzinli değerlerden biri; değilse `fallback`. */
export function oneOf<T extends string>(v: unknown, allowed: readonly T[], fallback: T): T {
  return typeof v === "string" && (allowed as readonly string[]).includes(v) ? (v as T) : fallback;
}

/** İzinli değerlerden biri; değilse null (filtreler için). */
export function oneOfOrNull<T extends string>(v: unknown, allowed: readonly T[]): T | null {
  return typeof v === "string" && (allowed as readonly string[]).includes(v) ? (v as T) : null;
}

/** Tam sayı ve [min, max] aralığında değilse null. */
export function intIn(v: unknown, min: number, max: number): number | null {
  const n = typeof v === "number" ? v : parseInt(String(v ?? "").trim(), 10);
  return Number.isInteger(n) && n >= min && n <= max ? n : null;
}

/** Ondalık sayı (virgül de kabul) ve [min, max] aralığında değilse null. */
export function numIn(v: unknown, min: number, max: number): number | null {
  const n = typeof v === "number" ? v : parseFloat(String(v ?? "").trim().replace(",", "."));
  return Number.isFinite(n) && n >= min && n <= max ? n : null;
}

/** Yalnızca http(s) adresleri; `javascript:` gibi şemalar reddedilir. Geçersizse null. */
export function safeHttpUrl(v: unknown, max = 500): string | null {
  const s = clampText(v, max);
  if (!s) return null;
  try {
    const u = new URL(s);
    return u.protocol === "http:" || u.protocol === "https:" ? u.toString() : null;
  } catch {
    return null;
  }
}
