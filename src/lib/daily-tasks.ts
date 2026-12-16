/**
 * Günlük işler: gün sınırı Türkiye saatine (Europe/Istanbul) göre belirlenir; sunucunun saat dilimine bağlı değildir.
 * Gece 12'de bir önceki günün listesi "pasif" olur (ana sayfada görünmez, silinmez); yapıldı işaretleri geçmişte kalır.
 */
import { clampText } from "@/lib/validation";

export const DAILY_TZ = "Europe/Istanbul";
export const MAX_TASK_TITLE = 200;
export const MAX_TASKS_PER_DAY = 100;

const parts = (now: Date) => {
  const fmt = new Intl.DateTimeFormat("en-CA", {
    timeZone: DAILY_TZ,
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
  });
  return Object.fromEntries(fmt.formatToParts(now).map((p) => [p.type, p.value])) as Record<string, string>;
};

/** Türkiye saatine göre bugünün anahtarı: "YYYY-MM-DD". */
export function trDay(now: Date = new Date()): string {
  const p = parts(now);
  return `${p.year}-${p.month}-${p.day}`;
}

/** Türkiye saatine göre gece yarısına kalan milisaniye (en az 1 sn). */
export function msUntilTrMidnight(now: Date = new Date()): number {
  const p = parts(now);
  const secs = Number(p.hour) * 3600 + Number(p.minute) * 60 + Number(p.second);
  return Math.max((86400 - secs) * 1000 - now.getMilliseconds(), 1000);
}

export const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;

/** Başlığı doğrular: kırpılır, boşsa null, en fazla 200 karakter. */
export function parseTaskTitle(v: unknown): string | null {
  const t = clampText(v, MAX_TASK_TITLE).replace(/\s+/g, " ");
  return t.length > 0 ? t : null;
}

export interface DailyTaskDTO { id: string; title: string; done: boolean }
