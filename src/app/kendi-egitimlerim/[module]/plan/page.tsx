import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarCheck, Clock, Target } from "lucide-react";
import { hasDatabaseUrl } from "@/lib/prisma";
import { DbSetupNotice } from "@/components/ui/db-setup-notice";
import { AutoSubmitCheckbox } from "@/components/ui/auto-submit-checkbox";
import { getResolvedModule } from "@/lib/learning/resolve";
import { getProgressMap } from "@/lib/learning/progress";
import { getPracticeMap } from "@/lib/learning/practice";
import { moduleLessons, progressKey } from "@/lib/learning";
import { scanItems } from "@/lib/learning/blocks";
import { PLANS, planKey } from "@/lib/learning/plans";
import { toggleProgress } from "../../actions";

export const dynamic = "force-dynamic";

const fmt = (min: number) => (min >= 60 ? `${Math.floor(min / 60)} sa ${min % 60 ? `${min % 60} dk` : ""}`.trim() : `${min} dk`);

export default async function PlanPage({ params }: { params: Promise<{ module: string }> }) {
  const { module: moduleId } = await params;
  const plan = PLANS[moduleId];
  if (!plan) notFound();
  if (!hasDatabaseUrl) return <div className="agro"><DbSetupNotice /></div>;
  const [m, progress, practice] = await Promise.all([getResolvedModule(moduleId), getProgressMap(), getPracticeMap()]);
  if (!m) notFound();
  const lessons = new Map(moduleLessons(m).map((x) => [x.lesson.id, x.lesson]));
  const base = `/kendi-egitimlerim/${m.id}`;

  const days = plan.days.map((d) => {
    const ls = d.lessons.map((id) => lessons.get(id)).filter((l) => !!l);
    const lessonDone = ls.filter((l) => progress.get(progressKey(m.id, l!.id))?.done).length;
    const taskDone = d.tasks.filter((t) => progress.get(planKey(plan, d.no, t.id))?.done).length;
    const minutes = ls.reduce((s, l) => s + l!.minutes, 0) + d.tasks.reduce((s, t) => s + t.minutes, 0);
    const total = ls.length + d.tasks.length;
    const done = lessonDone + taskDone;
    return { d, ls, lessonDone, taskDone, minutes, total, done, complete: total > 0 && done === total };
  });
  const totalItems = days.reduce((s, x) => s + x.total, 0);
  const totalDone = days.reduce((s, x) => s + x.done, 0);
  const pct = totalItems ? Math.round((totalDone / totalItems) * 100) : 0;
  const totalMinutes = days.reduce((s, x) => s + x.minutes, 0);
  const current = days.find((x) => !x.complete)?.d.no ?? plan.days.length;

  return (
    <div className="agro flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <Link href={base} className="ag-btn ag-btn-outline"><ArrowLeft size={14} /> {m.title}</Link>
      </div>

      <header className="flex flex-col gap-3">
        <span className="ag-tag w-fit"><CalendarCheck size={12} /> Yoğun program</span>
        <h1 className="ag-title">{plan.title}</h1>
        <p className="text-sm ag-muted">{plan.intro}</p>
        <div className="ag-progress"><span style={{ width: `${pct}%` }} /></div>
        <p className="text-xs ag-muted">%{pct} · {totalDone}/{totalItems} madde · toplam ≈ {fmt(totalMinutes)} (günde ≈ {plan.hoursPerDay} saat) · şu an <strong>Gün {current}</strong></p>
      </header>

      <section className="grid gap-3 md:grid-cols-2">
        {plan.projects.map((p) => {
          const done = progress.get(`project:${m.id}/${p.projectId}`)?.done;
          return (
            <div key={p.projectId} className="ag-panel flex flex-col gap-2">
              <p className="flex items-center gap-2 text-sm font-medium"><Target size={15} /> Hafta {p.weeks[0]} · {p.title} {done && <span className="ag-pill">tamamlandı</span>}</p>
              <p className="text-sm ag-muted">{p.summary}</p>
              <Link href={`${base}#proje-${p.projectId}`} className="text-sm underline">Proje sayfası, özellikler ve kabul ölçütleri</Link>
            </div>
          );
        })}
      </section>

      <div className="flex flex-col gap-4">
        {days.map(({ d, ls, minutes, total, done, complete }) => (
          <details key={d.no} open={d.no === current} className="ag-panel group">
            <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2">
              <span className="flex min-w-0 items-center gap-2">
                <span className={`inline-grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold ${complete ? "bg-emerald-100 text-emerald-800" : d.no === current ? "bg-black text-white" : "bg-black/10"}`}>{complete ? "✓" : d.no}</span>
                <span className="min-w-0">
                  <span className="block text-xs ag-muted">Gün {d.no} · Hafta {d.no <= 7 ? 1 : 2}</span>
                  <span className="block font-medium">{d.title}</span>
                </span>
              </span>
              <span className="flex items-center gap-3 text-xs ag-muted"><span className="inline-flex items-center gap-1"><Clock size={12} /> {fmt(minutes)}</span><span>{done}/{total}</span></span>
            </summary>

            <div className="mt-4 flex flex-col gap-4">
              <p className="text-sm">{d.goal}</p>

              {ls.length > 0 && (
                <div>
                  <h3 className="mb-2 text-sm font-medium">1) Önce öğren</h3>
                  <ul className="flex flex-col gap-1.5">
                    {ls.map((l) => {
                      const key = progressKey(m.id, l!.id);
                      const isDone = progress.get(key)?.done;
                      const refs = l!.body ? scanItems(l!.body) : [];
                      const solved = refs.filter((r) => practice.get(key)?.items[r.id]?.ok).length;
                      return (
                        <li key={l!.id} className="flex items-center gap-3 rounded-xl bg-[var(--ag-card)] px-3 py-2 text-sm">
                          <span className={`inline-grid size-5 place-items-center rounded-full text-[11px] ${isDone ? "bg-emerald-100 text-emerald-800" : "bg-black/10"}`}>{isDone ? "✓" : ""}</span>
                          <Link href={`${base}/${l!.id}`} className={`min-w-0 flex-1 hover:underline ${isDone ? "line-through opacity-60" : "font-medium"}`}>{l!.title}</Link>
                          {refs.length > 0 && <span className="shrink-0 rounded-full bg-black/[0.06] px-2 py-0.5 text-[11px] ag-muted">✎ {solved}/{refs.length}</span>}
                          <span className="shrink-0 text-xs ag-muted">{l!.minutes} dk</span>
                        </li>
                      );
                    })}
                  </ul>
                  {d.optional && d.optional.length > 0 && (
                    <p className="mt-2 text-xs ag-muted">
                      İsteğe bağlı derinleşme:{" "}
                      {d.optional.map((id, i) => {
                        const l = lessons.get(id);
                        return l ? <span key={id}>{i > 0 && " · "}<Link href={`${base}/${id}`} className="underline">{l.title}</Link></span> : null;
                      })}
                    </p>
                  )}
                </div>
              )}

              <div>
                <h3 className="mb-2 text-sm font-medium">{ls.length > 0 ? "2) Sonra yap" : "Bugün yap"}</h3>
                <ul className="flex flex-col gap-2">
                  {d.tasks.map((t) => {
                    const key = planKey(plan, d.no, t.id);
                    const isDone = progress.get(key)?.done ?? false;
                    return (
                      <li key={t.id} className="flex items-start justify-between gap-3 rounded-xl bg-[var(--ag-card)] px-3 py-2 text-sm">
                        <AutoSubmitCheckbox action={toggleProgress} hidden={{ key, moduleId: m.id }} checked={isDone} label={<span className={isDone ? "line-through opacity-60" : ""}>{t.text}</span>} />
                        <span className="shrink-0 text-xs ag-muted">{t.minutes} dk</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900"><strong>Gün sonu yoklaması:</strong> {d.check}</p>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
