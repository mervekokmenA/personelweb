import { prisma } from "@/lib/prisma";

export interface DashboardExtra {
  writings: { count: number; words: number; latestTitle: string | null };
  life: { goals: number; goalsDone: number; dreams: number; dreamsDone: number };
}

/** Ana sayfadaki ek kısayol kartları için özet sayılar. Tablo yoksa/okunamazsa null döner, ana sayfa yine açılır. */
export async function getDashboardExtra(): Promise<DashboardExtra | null> {
  try {
    const [wAgg, wLatest, lifeRows] = await Promise.all([
      prisma.writing.aggregate({ _count: true, _sum: { words: true } }),
      prisma.writing.findFirst({ orderBy: { updatedAt: "desc" }, select: { title: true } }),
      prisma.lifeItem.groupBy({ by: ["kind", "done"], where: { kind: { in: ["goal", "dream"] } }, _count: true }),
    ]);
    const n = (kind: string, done?: boolean) =>
      lifeRows.filter((r) => r.kind === kind && (done === undefined || r.done === done)).reduce((s, r) => s + r._count, 0);
    return {
      writings: { count: wAgg._count, words: wAgg._sum.words ?? 0, latestTitle: wLatest ? wLatest.title.trim() || "Başlıksız yazı" : null },
      life: { goals: n("goal"), goalsDone: n("goal", true), dreams: n("dream"), dreamsDone: n("dream", true) },
    };
  } catch {
    return null;
  }
}
