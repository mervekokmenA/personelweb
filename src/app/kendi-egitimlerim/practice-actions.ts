"use server";

import { prisma } from "@/lib/prisma";
import { getModule } from "@/lib/learning";
import { practiceKey, type ItemState, type PracticeData } from "@/lib/learning/practice";

const ID = /^[A-Za-z0-9-]+$/;
const ITEM = /^[a-z]+-[a-z0-9]+$/;

async function load(key: string): Promise<PracticeData> {
  const row = await prisma.learningEdit.findUnique({ where: { key } });
  const d = (row?.data ?? {}) as Partial<PracticeData>;
  return { items: d.items ?? {}, step: d.step ?? 0, maxStep: d.maxStep ?? 0 };
}

async function store(key: string, data: PracticeData) {
  await prisma.learningEdit.upsert({ where: { key }, update: { data: data as never }, create: { key, data: data as never } });
}

/** Etkileşimli bir öğenin (soru, alıştırma…) durumunu kaydeder; yalnızca bilinen alanlar alınır. */
export async function saveLessonItem(moduleId: string, lessonId: string, itemId: string, patch: ItemState) {
  if (!getModule(moduleId) || !ID.test(lessonId) || !ITEM.test(itemId)) return;
  const key = practiceKey(moduleId, lessonId);
  const data = await load(key);
  const prev = data.items[itemId] ?? {};
  const next: ItemState = { ...prev };
  if (typeof patch.ok === "boolean") next.ok = prev.ok || patch.ok; // bir kez doğru olan geri alınmaz
  if (typeof patch.tries === "number") next.tries = Math.min(Math.max(patch.tries, 0), 999);
  if (typeof patch.shown === "boolean") next.shown = patch.shown;
  if (typeof patch.code === "string") next.code = patch.code.slice(0, 20000);
  data.items[itemId] = next;
  await store(key, data);
}

export async function saveLessonStep(moduleId: string, lessonId: string, step: number) {
  if (!getModule(moduleId) || !ID.test(lessonId) || !Number.isInteger(step) || step < 0 || step > 200) return;
  const key = practiceKey(moduleId, lessonId);
  const data = await load(key);
  data.step = step;
  data.maxStep = Math.max(data.maxStep, step);
  await store(key, data);
}

/** Dersin tüm etkileşim durumunu sıfırlar (yeniden çalışmak için). */
export async function resetLessonPractice(moduleId: string, lessonId: string) {
  if (!getModule(moduleId) || !ID.test(lessonId)) return;
  await prisma.learningEdit.deleteMany({ where: { key: practiceKey(moduleId, lessonId) } });
}
