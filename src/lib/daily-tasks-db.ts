import { prisma, hasDatabaseUrl } from "@/lib/prisma";
import type { DailyTaskDTO } from "@/lib/daily-tasks";

/** Bugünün (aktif) işleri. Veritabanı yoksa/okunamazsa boş liste döner; ana sayfa bozulmaz. */
export async function getTodayTasks(day: string): Promise<DailyTaskDTO[]> {
  if (!hasDatabaseUrl) return [];
  try {
    const rows = await prisma.dailyTask.findMany({ where: { day }, orderBy: { createdAt: "asc" }, select: { id: true, title: true, done: true } });
    return rows;
  } catch (err) {
    console.error("Günlük işler okunamadı:", err);
    return [];
  }
}

export interface DayGroup { day: string; tasks: DailyTaskDTO[] }

/** Geçmiş günler (yeniden eskiye): her günün işleri ve yapıldı durumu. */
export async function getTaskHistory(beforeOrOn: string, days = 60): Promise<DayGroup[] | null> {
  if (!hasDatabaseUrl) return [];
  try {
    const rows = await prisma.dailyTask.findMany({
      where: { day: { lte: beforeOrOn } },
      orderBy: [{ day: "desc" }, { createdAt: "asc" }],
      take: 2000,
      select: { id: true, title: true, done: true, day: true },
    });
    const groups = new Map<string, DailyTaskDTO[]>();
    for (const r of rows) groups.set(r.day, [...(groups.get(r.day) ?? []), { id: r.id, title: r.title, done: r.done }]);
    return [...groups.entries()].slice(0, days).map(([day, tasks]) => ({ day, tasks }));
  } catch (err) {
    console.error("Günlük iş geçmişi okunamadı:", err);
    return null;
  }
}
