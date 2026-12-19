import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Pencil } from "lucide-react";
import { hasDatabaseUrl } from "@/lib/prisma";
import { DbSetupNotice } from "@/components/ui/db-setup-notice";
import { QuizRunner } from "@/components/learning/quiz-runner";
import { QuizResetButton } from "@/components/learning/quiz-reset-button";
import { getResolvedModule } from "@/lib/learning/resolve";
import { hashText } from "@/lib/learning/review";

export const dynamic = "force-dynamic";

const TIME_OPTIONS = [10, 15, 20, 30, 45, 60] as const;

export default async function QuizPage({ params, searchParams }: { params: Promise<{ module: string; unit: string }>; searchParams: Promise<{ sure?: string }> }) {
  const { module: moduleId, unit: unitId } = await params;
  const { sure } = await searchParams;
  // Süre yalnızca izinli değerlerden biri olabilir (URL'den gelen değere güvenilmez).
  const sureMin = (TIME_OPTIONS as readonly number[]).find((t) => String(t) === sure) ?? null;
  if (!hasDatabaseUrl) return <div className="agro"><DbSetupNotice /></div>;
  const m = await getResolvedModule(moduleId);
  if (!m) notFound();
  const unit = m.tracks.flatMap((t) => t.units).find((u) => u.id === unitId);
  if (!unit) notFound();
  const questions = unit.quiz ?? [];
  const base = `/kendi-egitimlerim/${m.id}`;

  return (
    <div className="agro flex flex-col gap-6">
      <div className="flex flex-wrap items-center gap-2">
        <Link href={base} className="ag-btn ag-btn-outline"><ArrowLeft size={14} /> {m.title}</Link>
        {questions.length > 0 && <span className="ml-auto"><QuizResetButton unitKey={`${m.id}/${unit.id}`} hardReload label="Bu denemeyi sıfırla" /></span>}
        <Link href={`${base}/test/${unit.id}/duzenle`} className="ag-btn ag-btn-soft"><Pencil size={14} /> Soruları düzenle</Link>
      </div>
      <header className="flex flex-col gap-2">
        <span className="ag-tag w-fit"><span className="ag-dot" /> Konu denemesi</span>
        <h1 className="ag-title">{unit.title.replace(/^\d+\.\s*/, "")}</h1>
        <p className="text-sm ag-muted">{questions.length} soru · geçme sınırı %70 · yanıtlar kontrol edildikten sonra doğru cevap ve açıklamalar görünür.</p>
        {questions.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-sm" aria-label="Süre seçimi">
            <span className="ag-muted">Süreli çöz:</span>
            <Link href={`${base}/test/${unit.id}`} className={`ag-pill ${sureMin === null ? "ag-pill-green" : ""}`}>Süresiz</Link>
            {TIME_OPTIONS.map((t) => (
              <Link key={t} href={`${base}/test/${unit.id}?sure=${t}`} className={`ag-pill ${sureMin === t ? "ag-pill-green" : ""}`}>{t} dk</Link>
            ))}
          </div>
        )}
      </header>
      {questions.length === 0 ? (
        <p className="ag-panel text-sm ag-muted">Bu program için henüz soru yok. &quot;Soruları düzenle&quot; ile ekleyebilirsin.</p>
      ) : (
        <QuizRunner key={sureMin ?? "x"} timeLimitMin={sureMin ?? undefined} unitKey={`${m.id}/${unit.id}`} questions={questions} meta={questions.map((q) => ({ unitKey: `${m.id}/${unit.id}`, h: hashText(q.q) }))} />
      )}
    </div>
  );
}
