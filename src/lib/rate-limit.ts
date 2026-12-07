/**
 * Basit bellek içi oran sınırı (kayan pencere). Sunucusuz ortamda her örnek kendi sayacını tutar, yani kesin bir
 * koruma değil, kaba kuvvet denemelerini ciddi ölçüde yavaşlatan bir ek katmandır; asıl koruma güçlü parola ve
 * her başarısız denemedeki gecikmedir.
 */
const hits = new Map<string, number[]>();

export function tooManyAttempts(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  hits.set(key, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= windowMs)) hits.delete(k); // sınırsız büyümesin
  return recent.length >= limit;
}

export function recordAttempt(key: string, now = Date.now()) {
  hits.set(key, [...(hits.get(key) ?? []), now]);
}

export function resetAttempts(key: string) {
  hits.delete(key);
}
