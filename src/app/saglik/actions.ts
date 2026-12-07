"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { intIn, numIn } from "@/lib/validation";

function toDate(value: string): Date {
  return new Date(value + "T00:00:00.000Z");
}

export async function addPeriod(formData: FormData) {
  const startDate = String(formData.get("startDate") ?? "");
  const endDateRaw = String(formData.get("endDate") ?? "");
  const notes = String(formData.get("notes") ?? "").trim() || null;
  if (!startDate) return;
  await prisma.periodEntry.create({
    data: {
      startDate: toDate(startDate),
      endDate: endDateRaw ? toDate(endDateRaw) : null,
      notes,
    },
  });
  revalidatePath("/saglik");
}

export async function deletePeriod(formData: FormData) {
  const id = String(formData.get("id"));
  await prisma.periodEntry.deleteMany({ where: { id } });
  revalidatePath("/saglik");
}

export async function addLaserSession(formData: FormData) {
  const date = String(formData.get("date") ?? "");
  const area = String(formData.get("area") ?? "").trim() || null;
  const notes = String(formData.get("notes") ?? "").trim() || null;
  if (!date) return;
  await prisma.laserSession.create({ data: { date: toDate(date), area, notes } });
  revalidatePath("/saglik");
}

export async function deleteLaserSession(formData: FormData) {
  const id = String(formData.get("id"));
  await prisma.laserSession.deleteMany({ where: { id } });
  revalidatePath("/saglik");
}

export async function addWeightEntry(formData: FormData) {
  const date = String(formData.get("date") ?? "");
  const weightKg = numIn(formData.get("weightKg"), 20, 500);
  const notes = String(formData.get("notes") ?? "").trim() || null;
  if (!date || weightKg === null) return;
  await prisma.weightEntry.create({ data: { date: toDate(date), weightKg, notes } });
  revalidatePath("/saglik");
}

export async function deleteWeightEntry(formData: FormData) {
  const id = String(formData.get("id"));
  await prisma.weightEntry.deleteMany({ where: { id } });
  revalidatePath("/saglik");
}

export async function updateHealthSettings(formData: FormData) {
  const avgCycleLengthDays = intIn(formData.get("avgCycleLengthDays"), 15, 120);
  const avgPeriodLengthDays = intIn(formData.get("avgPeriodLengthDays"), 1, 30);
  const laserIntervalDays = intIn(formData.get("laserIntervalDays"), 7, 365);
  const heightCmRaw = String(formData.get("heightCm") ?? "").replace(",", ".");
  const targetWeightKgRaw = String(formData.get("targetWeightKg") ?? "").replace(",", ".");
  const heightCm = heightCmRaw ? numIn(heightCmRaw, 80, 260) : null;
  const targetWeightKg = targetWeightKgRaw ? numIn(targetWeightKgRaw, 20, 500) : null;

  await prisma.appSettings.upsert({
    where: { id: "singleton" },
    update: {
      ...(avgCycleLengthDays !== null ? { avgCycleLengthDays } : {}),
      ...(avgPeriodLengthDays !== null ? { avgPeriodLengthDays } : {}),
      ...(laserIntervalDays !== null ? { laserIntervalDays } : {}),
      heightCm,
      targetWeightKg,
    },
    create: {
      id: "singleton",
      avgCycleLengthDays: avgCycleLengthDays ?? 28,
      avgPeriodLengthDays: avgPeriodLengthDays ?? 5,
      laserIntervalDays: laserIntervalDays ?? 42,
      heightCm,
      targetWeightKg,
    },
  });
  revalidatePath("/saglik");
  revalidatePath("/parametreler");
}
