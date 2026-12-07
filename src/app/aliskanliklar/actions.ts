"use server";

import { prisma } from "@/lib/prisma";
import { dayKey, todayKey } from "@/lib/date";
import { revalidatePath } from "next/cache";
import { clampText, intIn, oneOf } from "@/lib/validation";

export async function addHabit(formData: FormData) {
  const title = clampText(formData.get("title"), 200);
  if (!title) return;
  const frequency = oneOf(formData.get("frequency"), ["DAILY", "WEEKLY", "MONTHLY", "CUSTOM"] as const, "MONTHLY");
  const indefinite = formData.get("indefinite") === "on";
  const totalPeriodsRaw = String(formData.get("totalPeriods") ?? "").trim();
  const totalPeriods = !indefinite && totalPeriodsRaw ? intIn(totalPeriodsRaw, 1, 36500) : null;
  const customIntervalDays = frequency === "CUSTOM" ? intIn(formData.get("customIntervalDays"), 1, 3650) : null;

  const count = await prisma.habit.count();
  await prisma.habit.create({
    data: {
      title,
      frequency,
      customIntervalDays,
      indefinite,
      totalPeriods,
      order: count,
    },
  });
  revalidatePath("/aliskanliklar");
}

export async function toggleHabitDay(formData: FormData) {
  const habitId = String(formData.get("habitId"));
  const date = String(formData.get("date"));
  const dKey = dayKey(date);
  const existing = await prisma.habitCompletion.findUnique({
    where: { habitId_date: { habitId, date: dKey } },
  });
  await prisma.habitCompletion.upsert({
    where: { habitId_date: { habitId, date: dKey } },
    update: { done: !(existing?.done ?? false) },
    create: { habitId, date: dKey, done: true },
  });
  revalidatePath("/aliskanliklar", "layout");
  revalidatePath("/");
}

export async function deleteHabit(formData: FormData) {
  const id = String(formData.get("id"));
  await prisma.habit.deleteMany({ where: { id } });
  revalidatePath("/aliskanliklar");
}

export async function toggleHabitActive(formData: FormData) {
  const id = String(formData.get("id"));
  const current = await prisma.habit.findUnique({ where: { id } });
  if (!current) return;
  await prisma.habit.update({ where: { id }, data: { active: !current.active } });
  revalidatePath("/aliskanliklar");
}

/** Tüm işaretlemeleri siler ve alışkanlığın başlangıcını bugüne alır (tarihler bugünden yeniden başlar). */
export async function resetHabit(formData: FormData) {
  const id = String(formData.get("id"));
  const habit = await prisma.habit.findUnique({ where: { id } });
  if (!habit) return;
  await prisma.$transaction([
    prisma.habitCompletion.deleteMany({ where: { habitId: id } }),
    prisma.habit.update({ where: { id }, data: { startDate: todayKey() } }),
  ]);
  revalidatePath("/aliskanliklar", "layout");
  revalidatePath("/");
}
