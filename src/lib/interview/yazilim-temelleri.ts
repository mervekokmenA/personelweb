import { java } from "./java";
import { javascript } from "./javascript";
import { oopSdlc } from "./oop-sdlc";
import { react } from "./react";
import { veriYapilari } from "./veri-yapilari";
import type { InterviewCategory, InterviewTopic } from "./types";

/**
 * "Yazılım Temelleri": mülakatlarda sorulan temel yazılım konuları tek programda.
 * Her alanın (OOP/SDLC, JavaScript, React, Java, Veri Yapıları) soruları kendi dosyasında yazılır; burada birleştirilir.
 * Soru kimliği = "<alan>-<eski soru kimliği>" (örn. "javascript-temel-1"), böylece çakışma olmaz.
 */
const AREAS: { id: string; label: string; topic: InterviewTopic }[] = [
  { id: "oop-sdlc", label: "OOP ve SDLC", topic: oopSdlc },
  { id: "javascript", label: "JavaScript ve TypeScript", topic: javascript },
  { id: "react", label: "React", topic: react },
  { id: "java", label: "Java", topic: java },
  { id: "veri-yapilari", label: "Veri yapıları ve algoritmalar", topic: veriYapilari },
];

const categories: InterviewCategory[] = AREAS.flatMap((a) =>
  a.topic.categories.map((c) => ({
    id: `${a.id}-${c.id}`,
    area: a.label,
    title: `${a.label}: ${c.title}`,
    questions: c.questions.map((q) => ({ ...q, id: `${a.id}-${q.id}` })),
  })),
);

export const yazilimTemelleri: InterviewTopic = {
  id: "yazilim-temelleri",
  group: "Yazılım temelleri",
  title: "Yazılım Temelleri",
  description: "Tek programda: OOP ve SDLC, JavaScript/TypeScript, React, Java ve veri yapıları/algoritmalar. Üstteki alan filtresiyle konuyu seç.",
  categories,
};
