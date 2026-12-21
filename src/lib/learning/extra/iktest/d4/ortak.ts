import { qz } from "../../../helpers";
import { cozumBicimi } from "../soru";
import type { QuizQuestion } from "../../../types";

/** Sayıyı Türkçe biçimde yazar (ondalık virgül, en çok 2 hane). */
export const fm = (x: number): string => {
  const r = Math.round(x * 100) / 100;
  return Number.isInteger(r) ? String(r) : String(r).replace(".", ",");
};

/** Metin soru: doğru şık + en az 3 farklı yanlış şık; çözüm "1) …" adımları ve "✗ …" notlarıyla verilir. */
export function metin(q: string, correct: string, wrongs: string[], cozum: string): QuizQuestion {
  const uniq = [...new Set(wrongs.filter((w) => w !== correct))];
  // Yanlış şıklar çakışırsa doğru cevabın sayısından türetilen yakın değerlerle tamamlanır.
  const m = /^(\D*?)(-?\d+(?:,\d+)?)(\D*)$/.exec(correct);
  if (uniq.length < 3 && m) {
    const v = Number(m[2].replace(",", "."));
    for (const k of [1.1, 0.9, 1.25, 0.8, 1.5, 2, 0.5]) {
      if (uniq.length >= 3) break;
      const alt = `${m[1]}${fm(Math.round(v * k * 100) / 100)}${m[3]}`;
      if (alt !== correct && !uniq.includes(alt)) uniq.push(alt);
    }
  }
  if (uniq.length < 3) throw new Error(`Yetersiz yanlış şık: ${q.slice(0, 60)}`);
  const qq = qz(q, [correct, ...uniq.slice(0, 3)], 0, "");
  qq.explain = cozumBicimi(qq, cozum);
  return qq;
}

/** Her p/n noktasından eşit aralıklı n örnek seçer (deterministik). */
export function ornekle<T>(liste: T[], n: number): T[] {
  if (liste.length < n) throw new Error(`Aday sayısı yetersiz: ${liste.length} < ${n}`);
  const out: T[] = [];
  for (let k = 0; k < n; k++) out.push(liste[Math.floor((k * liste.length) / n)]);
  return out;
}

export const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
