import { prisma } from "@/lib/prisma";

export interface DashboardExtra {
  writings: { count: number; words: number; latestTitle: string | null };
  life: { goals: number; goalsDone: number; dreams: number; dreamsDone: number };
  costProducts: { count: number; names: string[] };
}

/** Ana sayfadaki ek kısayol kartları için özet sayılar. Tablo yoksa/okunamazsa null döner, ana sayfa yine açılır. */
export async function getDashboardExtra(): Promise<DashboardExtra | null> {
  try {
    const [wAgg, wLatest, lifeRows, products, productCount] = await Promise.all([
      prisma.writing.aggregate({ _count: true, _sum: { words: true } }),
      prisma.writing.findFirst({ orderBy: { updatedAt: "desc" }, select: { title: true } }),
      prisma.lifeItem.groupBy({ by: ["kind", "done"], where: { kind: { in: ["goal", "dream"] } }, _count: true }),
      prisma.costProduct.findMany({ orderBy: { order: "asc" }, take: 3, select: { name: true } }),
      prisma.costProduct.count(),
    ]);
    const n = (kind: string, done?: boolean) =>
      lifeRows.filter((r) => r.kind === kind && (done === undefined || r.done === done)).reduce((s, r) => s + r._count, 0);
    return {
      writings: { count: wAgg._count, words: wAgg._sum.words ?? 0, latestTitle: wLatest ? wLatest.title.trim() || "Başlıksız yazı" : null },
      life: { goals: n("goal"), goalsDone: n("goal", true), dreams: n("dream"), dreamsDone: n("dream", true) },
      costProducts: { count: productCount, names: products.map((p) => p.name) },
    };
  } catch {
    return null;
  }
}
