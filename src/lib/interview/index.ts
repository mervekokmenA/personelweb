import { analist } from "./analist";
import { java } from "./java";
import { javascript } from "./javascript";
import { oopSdlc } from "./oop-sdlc";
import { react } from "./react";
import { veriYapilari } from "./veri-yapilari";
import { davranissal } from "./davranissal";
import { mendix } from "./mendix";
import { sqlApi } from "./sql-api";
import type { InterviewQuestion, InterviewTopic } from "./types";

export type { InterviewCategory, InterviewQuestion, InterviewTopic } from "./types";

/** Metinlerde ¦ işareti ters tırnak yerine yazılır (şablon dizgisi içinde kolaylık için). */
function normalize(topic: InterviewTopic): InterviewTopic {
  const fix = (s: string) => s.replaceAll("¦", "`");
  return {
    ...topic,
    categories: topic.categories.map((c) => ({
      ...c,
      questions: c.questions.map((q) => ({ ...q, q: fix(q.q), a: fix(q.a), tip: q.tip ? fix(q.tip) : undefined })),
    })),
  };
}

export const INTERVIEW_TOPICS: InterviewTopic[] = [mendix, analist, sqlApi, davranissal, oopSdlc, javascript, react, java, veriYapilari].map(normalize);

export const getInterviewTopic = (id: string) => INTERVIEW_TOPICS.find((t) => t.id === id);

/** İlerleme anahtarı: "<konu>/<kategori>-<soru>" — soru kimlikleri kategori önekiyle benzersizdir. */
export const staticKey = (topicId: string, questionId: string) => `${topicId}/${questionId}`;
export const customKey = (id: string) => `custom:${id}`;

export function allStaticKeys(): Set<string> {
  const keys = new Set<string>();
  for (const t of INTERVIEW_TOPICS) for (const c of t.categories) for (const q of c.questions) keys.add(staticKey(t.id, q.id));
  return keys;
}

export function topicQuestionCount(t: InterviewTopic): number {
  return t.categories.reduce((n, c) => n + c.questions.length, 0);
}

export function flatQuestions(t: InterviewTopic): { key: string; categoryId: string; categoryTitle: string; q: InterviewQuestion }[] {
  return t.categories.flatMap((c) => c.questions.map((q) => ({ key: staticKey(t.id, q.id), categoryId: c.id, categoryTitle: c.title, q })));
}
