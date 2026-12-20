import { scanItemFences, type ItemFence } from "./blocks";
import type { ItemState } from "./practice";

/** Dersteki henüz çözülmemiş (ok olmayan) etkileşimli bloklar. */
export function unsolvedFences(body: string | undefined, items: Record<string, ItemState> | undefined): ItemFence[] {
  if (!body) return [];
  return scanItemFences(body).filter((f) => !items?.[f.id]?.ok);
}

export interface QuizUnitStat {
  best: number;
  attempts: number;
}

/** Konu denemesi "çözülmüş" sayılması için en iyi sonuç eşiği (yüzde). */
export const QUIZ_PASS_PCT = 70;

/** Hiç denenmemiş ya da eşiğin altında kalmış konu denemesi mi? */
export function quizNeedsWork(stat: QuizUnitStat | undefined): boolean {
  return !stat || stat.attempts === 0 || stat.best < QUIZ_PASS_PCT;
}

export const UNSOLVED_PAGE_SIZE = 15;

export function pageSlice<T>(list: T[], page: number, size = UNSOLVED_PAGE_SIZE): { items: T[]; page: number; pages: number } {
  const pages = Math.max(1, Math.ceil(list.length / size));
  const p = Math.min(Math.max(Math.floor(page) || 1, 1), pages);
  return { items: list.slice((p - 1) * size, p * size), page: p, pages };
}
