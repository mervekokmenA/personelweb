import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { INTERVIEW_LEARN_MODULES, getInterviewTopic } from "@/lib/interview";
import { loadInterviewState } from "@/lib/interview/server";
import { InterviewStudy, type StudyTopic } from "@/components/interview/interview-study";

export const dynamic = "force-dynamic";

export default async function MulakatKonuPage({
  params,
  searchParams,
}: {
  params: Promise<{ topic: string }>;
  searchParams: Promise<{ mod?: string; filtre?: string }>;
}) {
  const { topic: topicId } = await params;
  const { mod, filtre } = await searchParams;
  const topic = getInterviewTopic(topicId);
  if (!topic) notFound();
  const state = await loadInterviewState();

  const study: StudyTopic = {
    id: topic.id,
    title: topic.title,
    description: topic.description,
    categories: topic.categories.map((c) => ({ id: c.id, title: c.title, area: c.area, questions: c.questions })),
  };

  return (
    <div className="agro flex flex-col gap-6">
      <header className="flex flex-col gap-3">
        <Link href="/kendi-egitimlerim/mulakat" className="ag-btn ag-btn-outline w-fit"><ArrowLeft size={14} /> Mülakat hazırlık</Link>
        <h1 className="ag-title">{topic.title}</h1>
        <p className="max-w-2xl text-sm ag-muted">{topic.description}</p>
        {INTERVIEW_LEARN_MODULES[topic.id] && (
          <div className="flex flex-wrap gap-2">
            <Link href={`/kendi-egitimlerim/${INTERVIEW_LEARN_MODULES[topic.id].moduleId}`} className="ag-btn ag-btn-outline">Anlatım ve alıştırmalar</Link>
            <Link href={`/kendi-egitimlerim/${INTERVIEW_LEARN_MODULES[topic.id].moduleId}/test/${INTERVIEW_LEARN_MODULES[topic.id].finalUnitId}`} className="ag-btn ag-btn-outline">Soru çöz: karma deneme</Link>
          </div>
        )}
      </header>
      <InterviewStudy
        topic={study}
        initialProgress={state.progress}
        initialCustom={state.custom}
        degraded={state.degraded}
        initialMode={mod === "kart" ? "card" : "list"}
        initialFilter={filtre === "tekrar" ? "review" : filtre === "yeni" ? "new" : filtre === "biliyorum" ? "known" : "all"}
      />
    </div>
  );
}
