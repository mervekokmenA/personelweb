import { qz } from "../../helpers";
import { quizBlock } from "../mulakat/kit";
import type { QuizQuestion } from "../../types";

/** Sayıyı Türkçe biçimde yazar (ondalık virgül, en çok 2 hane). */
export const fmt = (x: number): string => {
  const r = Math.round(x * 100) / 100;
  return Number.isInteger(r) ? String(r) : String(r).replace(".", ",");
};

/** Tek soru: ilk seçenek DOĞRU olarak verilir, sıra soru metnine göre sabit karıştırılır. */
export const it = (q: string, correct: string, wrongs: string[], explain: string): QuizQuestion => qz(q, [correct, ...wrongs], 0, explain);

/** Soruyu ders içi etkileşimli bloğa çevirir. */
export const blk = (x: QuizQuestion): string => quizBlock(x.q, x.options, x.answer, x.explain ?? "");

/**
 * Çözümlü açıklama biçimi:
 *   **Çözüm:** 1) … 2) …   →   **Cevap: …**   →   (varsa) **Diğer şıklar neden olmaz:** ✗ …
 * `cozum` metninde adımlar "1) …" ile başlar; "✗ …" ile başlayan satırlar yanlış şık notlarıdır.
 */
export function cozumBicimi(q: QuizQuestion, cozum: string): string {
  const lines = cozum.split("\n").map((l) => l.trim()).filter(Boolean);
  const steps = lines.filter((l) => !l.startsWith("✗"));
  const wrongs = lines.filter((l) => l.startsWith("✗"));
  return [
    "**Çözüm:**",
    ...steps,
    `**Cevap: ${q.options[q.answer]}**`,
    ...(wrongs.length ? ["**Diğer şıklar neden olmaz:**", ...wrongs] : []),
  ].join("\n");
}

/** Bir soru kümesindeki her sorunun açıklamasını çözümlü biçime çevirir (anahtar: "<AD>.<soru>"). Çözümü olmayan soru HATA verir. */
export function cozumle<T extends Record<string, QuizQuestion>>(ad: string, kume: T, cozumler: Record<string, string>): T {
  for (const [k, q] of Object.entries(kume)) {
    const c = cozumler[`${ad}.${k}`];
    if (!c) throw new Error(`Çözüm eksik: ${ad}.${k}`);
    q.explain = cozumBicimi(q, c);
  }
  return kume;
}
