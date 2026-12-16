import Link from "next/link";
import { ArrowLeft, Check, Circle } from "lucide-react";
import { hasDatabaseUrl } from "@/lib/prisma";
import { DbSetupNotice } from "@/components/ui/db-setup-notice";
import { dayKey, formatTrLong } from "@/lib/date";
import { trDay } from "@/lib/daily-tasks";
import { getTaskHistory } from "@/lib/daily-tasks-db";

export const dynamic = "force-dynamic";

export default async function GunlukIslerPage() {
  if (!hasDatabaseUrl) return <div className="flex flex-col gap-6"><DbSetupNotice /></div>;
  const today = trDay();
  const history = await getTaskHistory(today);

  return (
    <div className="flex flex-col gap-6">
      <Link href="/" className="flex w-fit items-center gap-1 text-sm text-muted hover:text-foreground"><ArrowLeft size={14} /> Ana sayfa</Link>
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold">Günlük işler — geçmiş</h1>
        <p className="text-sm text-muted">Her gece 12&apos;de (Türkiye saati) o günün listesi pasif olur. Yapıldı işaretleri burada kalır; geçmiş günler değiştirilemez.</p>
      </header>

      {history === null ? (
        <p role="alert" className="card p-5 text-sm">Geçmiş şu an okunamadı. Biraz sonra tekrar dene.</p>
      ) : history.length === 0 ? (
        <p className="card p-5 text-sm text-muted">Henüz kayıtlı iş yok.</p>
      ) : (
        history.map((g) => {
          const done = g.tasks.filter((t) => t.done).length;
          return (
            <section key={g.day} className="card flex flex-col gap-2 p-5" aria-label={g.day}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-medium">{formatTrLong(dayKey(g.day))}{g.day === today && <span className="ml-2 text-xs text-muted">(bugün, aktif)</span>}</h2>
                <span className="text-xs text-muted">{done}/{g.tasks.length} yapıldı</span>
              </div>
              <ul className="flex flex-col gap-1 text-sm">
                {g.tasks.map((t) => (
                  <li key={t.id} className="flex items-start gap-2">
                    {t.done ? <Check size={15} className="mt-0.5 shrink-0 text-emerald-700" aria-label="Yapıldı" /> : <Circle size={15} className="mt-0.5 shrink-0 text-muted" aria-label="Yapılmadı" />}
                    <span className={t.done ? "text-muted line-through" : ""}>{t.title}</span>
                  </li>
                ))}
              </ul>
            </section>
          );
        })
      )}
    </div>
  );
}
