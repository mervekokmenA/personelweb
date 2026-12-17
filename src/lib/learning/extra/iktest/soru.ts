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
