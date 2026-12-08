"use server";

import { prisma } from "@/lib/prisma";
import { clampText, isId, oneOf } from "@/lib/validation";
import { INTERVIEW_TOPICS } from "@/lib/interview";
import { customIdOf, isStaticKey } from "@/lib/interview/keys";
import {
  DEFAULT_CUSTOM_CATEGORY, MAX_ANSWER, MAX_CATEGORY, MAX_CUSTOM_QUESTIONS, MAX_NOTE, MAX_QUESTION, STATUSES,
} from "@/lib/interview/limits";

export type ActionResult<T = undefined> = { ok: true; data?: T } | { ok: false; error: string };

const TOPIC_IDS = INTERVIEW_TOPICS.map((t) => t.id);
const FAIL: ActionResult = { ok: false, error: "Kaydedilemedi. Bağlantını kontrol edip tekrar dene." };

function log(where: string, e: unknown) {
  console.error(`[mulakat] ${where}`, e instanceof Error ? e.message : e);
}

/** Anahtar geçerli mi? Hazır soru kodda tanımlı, kendi soru ise veritabanında var olmalı. */
async function validKey(key: string): Promise<boolean> {
  if (isStaticKey(key)) return true;
  const id = customIdOf(key);
  if (!id) return false;
  return (await prisma.customInterviewQuestion.count({ where: { id } })) > 0;
}

/** Soruyu "biliyorum" ya da "tekrar çalış" olarak işaretler (notu korur). */
export async function setQuestionStatus(key: string, status: string): Promise<ActionResult> {
  const st = oneOf(status, STATUSES, "review");
  if (!STATUSES.includes(status as never)) return { ok: false, error: "Geçersiz durum." };
  try {
    if (!(await validKey(key))) return { ok: false, error: "Soru bulunamadı." };
    await prisma.interviewProgress.upsert({ where: { questionKey: key }, update: { status: st }, create: { questionKey: key, status: st } });
    return { ok: true };
  } catch (e) {
    log("durum", e);
    return FAIL;
  }
}

/** Soruya kişisel not (kendi cevabın) kaydeder. */
export async function saveQuestionNote(key: string, note: string): Promise<ActionResult> {
  const text = String(note ?? "").slice(0, MAX_NOTE);
  try {
    if (!(await validKey(key))) return { ok: false, error: "Soru bulunamadı." };
    await prisma.interviewProgress.upsert({ where: { questionKey: key }, update: { note: text }, create: { questionKey: key, note: text } });
    return { ok: true };
  } catch (e) {
    log("not", e);
    return FAIL;
  }
}

/** Bir konudaki tüm hazır soru durumlarını ve notlarını siler (kendi sorular silinmez). */
export async function resetTopicProgress(topicId: string): Promise<ActionResult> {
  if (!TOPIC_IDS.includes(topicId)) return { ok: false, error: "Konu bulunamadı." };
  try {
    await prisma.interviewProgress.deleteMany({ where: { questionKey: { startsWith: `${topicId}/` } } });
    return { ok: true };
  } catch (e) {
    log("sıfırla", e);
    return FAIL;
  }
}

interface QuestionFields { question: string; answer: string; category: string }

function readQuestionInput(input: { category?: string; question?: string; answer?: string }): QuestionFields | string {
  const question = clampText(input.question, MAX_QUESTION);
  if (!question) return "Soru metni boş olamaz.";
  return {
    question,
    answer: String(input.answer ?? "").trim().slice(0, MAX_ANSWER),
    category: clampText(input.category, MAX_CATEGORY) || DEFAULT_CUSTOM_CATEGORY,
  };
}

export async function addCustomQuestion(input: { topicId: string; category?: string; question: string; answer?: string }): Promise<ActionResult<{ id: string }>> {
  if (!TOPIC_IDS.includes(input.topicId)) return { ok: false, error: "Konu bulunamadı." };
  const parsed = readQuestionInput(input);
  if (typeof parsed === "string") return { ok: false, error: parsed };
  try {
    if ((await prisma.customInterviewQuestion.count()) >= MAX_CUSTOM_QUESTIONS) {
      return { ok: false, error: `En fazla ${MAX_CUSTOM_QUESTIONS} kendi soru eklenebilir.` };
    }
    const row = await prisma.customInterviewQuestion.create({ data: { topicId: input.topicId, question: parsed.question, answer: parsed.answer, category: parsed.category } });
    return { ok: true, data: { id: row.id } };
  } catch (e) {
    log("soru ekle", e);
    return FAIL;
  }
}

export async function updateCustomQuestion(id: string, input: { category?: string; question: string; answer?: string }): Promise<ActionResult> {
  if (!isId(id)) return { ok: false, error: "Soru bulunamadı." };
  const parsed = readQuestionInput(input);
  if (typeof parsed === "string") return { ok: false, error: parsed };
  try {
    const res = await prisma.customInterviewQuestion.updateMany({ where: { id }, data: { question: parsed.question, answer: parsed.answer, category: parsed.category } });
    return res.count > 0 ? { ok: true } : { ok: false, error: "Soru bulunamadı." };
  } catch (e) {
    log("soru güncelle", e);
    return FAIL;
  }
}

export async function deleteCustomQuestion(id: string): Promise<ActionResult> {
  if (!isId(id)) return { ok: false, error: "Soru bulunamadı." };
  try {
    await prisma.customInterviewQuestion.deleteMany({ where: { id } });
    await prisma.interviewProgress.deleteMany({ where: { questionKey: `custom:${id}` } });
    return { ok: true };
  } catch (e) {
    log("soru sil", e);
    return FAIL;
  }
}
