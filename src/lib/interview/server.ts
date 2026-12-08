import { prisma, hasDatabaseUrl } from "@/lib/prisma";
import type { InterviewStatus } from "./limits";

export interface ProgressEntry { status: InterviewStatus; note: string }
export interface CustomQuestion { id: string; topicId: string; category: string; question: string; answer: string }

export interface InterviewState {
  progress: Record<string, ProgressEntry>;
  custom: CustomQuestion[];
  /** Veritabanı okunamadıysa true: içerik yine gösterilir, ama durum/not/özel sorular boş gelir. */
  degraded: boolean;
}

/** Çalışma durumu, notlar ve kendi sorular. DB hatasında çalışma ekranı yine açılsın diye boş + degraded döner. */
export async function loadInterviewState(): Promise<InterviewState> {
  if (!hasDatabaseUrl) return { progress: {}, custom: [], degraded: true };
  try {
    const [rows, custom] = await Promise.all([
      prisma.interviewProgress.findMany({ select: { questionKey: true, status: true, note: true } }),
      prisma.customInterviewQuestion.findMany({ orderBy: { createdAt: "asc" } }),
    ]);
    const progress: Record<string, ProgressEntry> = {};
    for (const r of rows) progress[r.questionKey] = { status: r.status === "known" ? "known" : "review", note: r.note };
    return {
      progress,
      custom: custom.map((c) => ({ id: c.id, topicId: c.topicId, category: c.category, question: c.question, answer: c.answer })),
      degraded: false,
    };
  } catch (e) {
    console.error("[mulakat] durum okunamadı", e instanceof Error ? e.message : e);
    return { progress: {}, custom: [], degraded: true };
  }
}
