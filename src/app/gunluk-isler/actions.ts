"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { isId } from "@/lib/validation";
import { MAX_TASKS_PER_DAY, parseTaskTitle, trDay, type DailyTaskDTO } from "@/lib/daily-tasks";

export type TaskResult<T = undefined> = { ok: true; data?: T } | { ok: false; error: string };

const DB_ERROR = "Kaydedilemedi. Bağlantını kontrol edip tekrar dene.";

function refresh() {
  revalidatePath("/");
  revalidatePath("/gunluk-isler");
}

/** Bugüne iş ekler. Gün sunucuda Türkiye saatine göre belirlenir (istemciye güvenilmez). */
export async function addDailyTask(title: unknown): Promise<TaskResult<DailyTaskDTO>> {
  const t = parseTaskTitle(title);
  if (!t) return { ok: false, error: "İş adı boş olamaz (en fazla 200 karakter)." };
  const day = trDay();
  try {
    if ((await prisma.dailyTask.count({ where: { day } })) >= MAX_TASKS_PER_DAY) {
      return { ok: false, error: `Bir günde en fazla ${MAX_TASKS_PER_DAY} iş eklenebilir.` };
    }
    const row = await prisma.dailyTask.create({ data: { title: t, day }, select: { id: true, title: true, done: true } });
    refresh();
    return { ok: true, data: row };
  } catch (err) {
    console.error("Günlük iş eklenemedi:", err);
    return { ok: false, error: DB_ERROR };
  }
}

/** Yapıldı işaretler / geri alır. Yalnızca bugünün işleri değiştirilebilir (geçmiş günler pasiftir). */
export async function setDailyTaskDone(id: unknown, done: unknown): Promise<TaskResult> {
  if (!isId(id) || typeof done !== "boolean") return { ok: false, error: "Geçersiz istek." };
  try {
    const res = await prisma.dailyTask.updateMany({
      where: { id, day: trDay() },
      data: { done, doneAt: done ? new Date() : null },
    });
    if (res.count === 0) return { ok: false, error: "Bu iş bugüne ait değil ya da silinmiş; liste yenilendi." };
    refresh();
    return { ok: true };
  } catch (err) {
    console.error("Günlük iş güncellenemedi:", err);
    return { ok: false, error: DB_ERROR };
  }
}

/** Bugünün bir işini siler (geçmiş günlerin kayıtları korunur). */
export async function deleteDailyTask(id: unknown): Promise<TaskResult> {
  if (!isId(id)) return { ok: false, error: "Geçersiz istek." };
  try {
    await prisma.dailyTask.deleteMany({ where: { id, day: trDay() } });
    refresh();
    return { ok: true };
  } catch (err) {
    console.error("Günlük iş silinemedi:", err);
    return { ok: false, error: DB_ERROR };
  }
}
