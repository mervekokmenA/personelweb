import Link from "next/link";
import { ArrowLeft, ArrowRight, ClipboardCheck } from "lucide-react";
import { hasDatabaseUrl } from "@/lib/prisma";
import { DbSetupNotice } from "@/components/ui/db-setup-notice";
import { Markdown } from "@/components/learning/markdown";
import { LessonStateProvider } from "@/components/learning/lesson-state";
import { getAllResolvedModules, type ResolvedModule } from "@/lib/learning/resolve";
import { getPracticeMap, practiceKey, type PracticeData } from "@/lib/learning/practice";
import { getQuizStats } from "@/lib/learning/progress";
import { unsolvedFences, quizNeedsWork, pageSlice } from "@/lib/learning/unsolved";
import { isId } from "@/lib/validation";

export const dynamic = "force-dynamic";

const KIND_LABEL: Record<string, string> = { quiz: "Soru", exercise: "Alıştırma", reveal: "Düşün-aç", sqllab: "SQL laboratuvarı" };

interface LessonRow {
  lessonId: string;
  title: string;
  unitTitle: string;
  fences: ReturnType<typeof unsolvedFences>;
}

function lessonRows(m: ResolvedModule, practice: Map<string, PracticeData>): LessonRow[] {
  const rows: LessonRow[] = [];
  for (const t of m.tracks) {
    for (const u of t.units) {
      for (const l of u.lessons) {
        const key = `${m.id}/${l.id}`;
        const fences = unsolvedFences(l.body, practice.get(key)?.items);
        if (fences.length) rows.push({ lessonId: l.id, title: l.title, unitTitle: u.title, fences });
      }
    }
  }
  return rows;
}

function unitsToRetake(m: ResolvedModule, stats: Awaited<ReturnType<typeof getQuizStats>>) {
  const out: { id: string; title: string; n: number; best?: number; attempts: number }[] = [];
  for (const t of m.tracks) {
    for (const u of t.units) {
      if (!u.quiz || u.quiz.length === 0) continue;
      const s = stats.get(`${m.id}/${u.id}`);
      if (quizNeedsWork(s)) out.push({ id: u.id, title: u.title, n: u.quiz.length, best: s?.best, attempts: s?.attempts ?? 0 });
    }
  }
  return out;
}

function Back({ href, children }: { href: string; children: React.ReactNode }) {
  return <Link href={href} className="ag-btn ag-btn-outline w-fit"><ArrowLeft size={14} /> {children}</Link>;
}

export default async function UnsolvedPage({ searchParams }: { searchParams: Promise<{ modul?: string; ders?: string; sayfa?: string }> }) {
  if (!hasDatabaseUrl) return <div className="agro"><DbSetupNotice /></div>;
  const sp = await searchParams;
  const modul = sp.modul && isId(sp.modul) ? sp.modul : null;
  const ders = sp.ders && isId(sp.ders) ? sp.ders : null;

  let modules: ResolvedModule[];
  let practice: Map<string, PracticeData>;
  let stats: Awaited<ReturnType<typeof getQuizStats>>;
  try {
    [modules, practice, stats] = await Promise.all([getAllResolvedModules(), getPracticeMap(), getQuizStats()]);
  } catch (e) {
    console.error("cozmediklerim: veri okunamadı", e);
    return (
      <div className="agro flex flex-col gap-4">
        <Back href="/kendi-egitimlerim">Kendi Eğitimlerim</Back>
        <p className="ag-panel text-sm">Çözmediklerin şu an yüklenemedi. Biraz sonra yeniden dene.</p>
      </div>
    );
  }

  const m = modul ? modules.find((x) => x.id === modul) : null;

  // ---- Tüm modüller: özet ----
  if (!m) {
    const summary = modules
      .map((mod) => ({ mod, count: lessonRows(mod, practice).reduce((a, r) => a + r.fences.length, 0), retake: unitsToRetake(mod, stats).length }))
      .filter((s) => s.count > 0 || s.retake > 0);
    const total = summary.reduce((a, s) => a + s.count, 0);
    return (
      <div className="agro flex flex-col gap-6">
        <Back href="/kendi-egitimlerim">Kendi Eğitimlerim</Back>
        <header className="flex flex-col gap-2">
          <h1 className="ag-title">Çözmediklerim</h1>
          <p className="max-w-2xl text-sm ag-muted">
            Derslerdeki soru ve alıştırmalardan henüz doğru çözmediklerin burada bir arada. Bir modül seç; çözülmeyenleri tek sayfada görüp oradan çözebilirsin.
            {total > 0 && <> Toplam <strong className="text-[var(--ag-ink)]">{total}</strong> çözülmemiş öğe var.</>}
          </p>
        </header>
        {summary.length === 0 && <p className="ag-panel text-sm ag-muted">Çözülmemiş bir şey kalmadı. 🎉</p>}
        <ul className="flex flex-col gap-2">
          {summary.map(({ mod, count, retake }) => (
            <li key={mod.id}>
              <Link href={`/kendi-egitimlerim/cozmediklerim?modul=${mod.id}`} className="ag-panel flex flex-wrap items-center gap-3 hover:bg-black/[0.03]">
                <span className="min-w-0 flex-1 font-medium">{mod.title}</span>
                {count > 0 && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-900">✎ {count} çözülmemiş</span>}
                {retake > 0 && <span className="rounded-full bg-black/[0.06] px-2 py-0.5 text-xs ag-muted">{retake} konu denemesi</span>}
                <ArrowRight size={14} className="ag-muted" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  // ---- Tek modül ----
  const rows = lessonRows(m, practice);
  const retake = unitsToRetake(m, stats);
  const total = rows.reduce((a, r) => a + r.fences.length, 0);
  const shownRows = ders ? rows.filter((r) => r.lessonId === ders) : rows;
  const flat = shownRows.flatMap((r) => r.fences.map((f) => ({ row: r, f })));
  const pg = pageSlice(flat, Number(sp.sayfa));
  const groups: { row: LessonRow; fences: typeof flat }[] = [];
  for (const it of pg.items) {
    const last = groups[groups.length - 1];
    if (last && last.row.lessonId === it.row.lessonId) last.fences.push(it);
    else groups.push({ row: it.row, fences: [it] });
  }
  const base = `/kendi-egitimlerim/cozmediklerim?modul=${m.id}${ders ? `&ders=${ders}` : ""}`;

  return (
    <div className="agro flex flex-col gap-6">
      <div className="flex flex-wrap gap-2">
        <Back href="/kendi-egitimlerim/cozmediklerim">Tüm çözmediklerim</Back>
        <Link href={`/kendi-egitimlerim/${m.id}`} className="ag-btn ag-btn-outline">Modül sayfası</Link>
      </div>
      <header className="flex flex-col gap-2">
        <h1 className="ag-title">Çözmediklerim · {m.title}</h1>
        <p className="max-w-2xl text-sm ag-muted">
          {total > 0 ? <>Bu modülde <strong className="text-[var(--ag-ink)]">{total}</strong> çözülmemiş öğe var. Doğru çözdüğünde ders sayfandaki ilerlemene de işlenir; listeden sayfayı yenileyince çıkar.</> : "Bu modülde çözülmemiş soru ya da alıştırma kalmadı."}
        </p>
      </header>

      {retake.length > 0 && (
        <section className="ag-panel flex flex-col gap-2">
          <h2 className="text-sm font-medium">Konu denemeleri (hiç denenmemiş ya da %70 altı)</h2>
          <ul className="flex flex-col gap-1.5 text-sm">
            {retake.map((u) => (
              <li key={u.id} className="flex flex-wrap items-center gap-2">
                <ClipboardCheck size={14} className="ag-muted" />
                <Link href={`/kendi-egitimlerim/${m.id}/test/${u.id}`} className="font-medium hover:underline">{u.title}</Link>
                <span className="text-xs ag-muted">{u.n} soru · {u.attempts === 0 ? "hiç denenmedi" : `en iyi %${u.best}`}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {rows.length > 0 && (
        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-medium">Derse göre</h2>
          <div className="flex flex-wrap gap-2">
            <Link href={`/kendi-egitimlerim/cozmediklerim?modul=${m.id}`} className={`rounded-full px-3 py-1 text-xs ${!ders ? "bg-[var(--ag-ink)] text-white" : "bg-black/[0.06]"}`}>Hepsi ({total})</Link>
            {rows.map((r) => (
              <Link key={r.lessonId} href={`/kendi-egitimlerim/cozmediklerim?modul=${m.id}&ders=${r.lessonId}`} className={`rounded-full px-3 py-1 text-xs ${ders === r.lessonId ? "bg-[var(--ag-ink)] text-white" : "bg-black/[0.06]"}`}>
                {r.title} ({r.fences.length})
              </Link>
            ))}
          </div>
        </section>
      )}

      {groups.map((g) => (
        <section key={g.row.lessonId} className="flex flex-col gap-3">
          <h2 className="flex flex-wrap items-baseline gap-2 text-base font-medium">
            <Link href={`/kendi-egitimlerim/${m.id}/${g.row.lessonId}`} className="hover:underline">{g.row.title}</Link>
            <span className="text-xs font-normal ag-muted">{g.row.unitTitle} · {g.row.fences.length} çözülmemiş</span>
          </h2>
          <LessonStateProvider moduleId={m.id} lessonId={g.row.lessonId} initial={practice.get(practiceKey(m.id, g.row.lessonId))?.items ?? {}}>
            <div className="flex flex-col gap-4">
              {g.fences.map(({ f }) => (
                <div key={f.id} className="ag-panel flex flex-col gap-2">
                  <span className="ag-pill w-fit">{KIND_LABEL[f.kind] ?? f.kind}</span>
                  <Markdown source={f.text} />
                </div>
              ))}
            </div>
          </LessonStateProvider>
        </section>
      ))}

      {pg.pages > 1 && (
        <nav className="flex flex-wrap items-center gap-3 text-sm" aria-label="Sayfalama">
          {pg.page > 1 && <Link href={`${base}&sayfa=${pg.page - 1}`} className="ag-btn ag-btn-outline"><ArrowLeft size={14} /> Önceki</Link>}
          <span className="ag-muted">Sayfa {pg.page} / {pg.pages}</span>
          {pg.page < pg.pages && <Link href={`${base}&sayfa=${pg.page + 1}`} className="ag-btn ag-btn-dark">Sonraki <ArrowRight size={14} /></Link>}
        </nav>
      )}
    </div>
  );
}
