import { analist } from "./analist";
import { davranissal } from "./davranissal";
import { ikTestleri } from "./ik-testleri";
import { mendix } from "./mendix";
import { sqlApi } from "./sql-api";
import { yazilimTemelleri } from "./yazilim-temelleri";
import type { InterviewQuestion, InterviewTopic } from "./types";

export type { InterviewCategory, InterviewQuestion, InterviewTopic } from "./types";

/** Metinlerde ¦ işareti ters tırnak yerine yazılır (şablon dizgisi içinde kolaylık için). */
function normalize(topic: InterviewTopic): InterviewTopic {
  const fix = (s: string) => s.replaceAll("¦", "`");
  return {
    ...topic,
    categories: topic.categories.map((c) => ({
      ...c,
      title: fix(c.title),
      questions: c.questions.map((q) => ({ ...q, q: fix(q.q), a: fix(q.a), tip: q.tip ? fix(q.tip) : undefined })),
    })),
  };
}

export const INTERVIEW_TOPICS: InterviewTopic[] = [mendix, analist, sqlApi, davranissal, yazilimTemelleri, ikTestleri].map(normalize);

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

/**
 * Soru-cevap programının ders sistemindeki anlatımlı karşılığı: konu → modül kimliği.
 * Anlatım + etkileşimli sorular + konu denemeleri + karma deneme orada; soru-cevap kartları burada.
 */
export const INTERVIEW_LEARN_MODULES: Record<string, { moduleId: string; finalUnitId: string }> = {
  "yazilim-temelleri": { moduleId: "ek-mulakat-yazilim-temelleri", finalUnitId: "m6" },
  "ik-testleri": { moduleId: "ek-ik-testleri", finalUnitId: "k8" },
};
