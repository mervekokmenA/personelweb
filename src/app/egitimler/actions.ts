"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { clampText, isId, oneOf, oneOfOrNull, optText, safeHttpUrl } from "@/lib/validation";

const TYPES = ["FREE", "PAID"] as const;
const STATUSES = ["PLANNED", "ONGOING", "COMPLETED", "PAUSED"] as const;

export async function addTraining(formData: FormData) {
  const name = clampText(formData.get("name"), 200);
  if (!name) return;
  const provider = optText(formData.get("provider"), 200);
  const url = safeHttpUrl(formData.get("url"));
  const type = oneOf(formData.get("type"), TYPES, "FREE");
  const category = optText(formData.get("category"), 100);
  const status = oneOf(formData.get("status"), STATUSES, "PLANNED");
  const description = optText(formData.get("description"), 5000);

  const count = await prisma.training.count();
  await prisma.training.create({
    data: { name, provider, url, type, category, status, description, order: count },
  });
  revalidatePath("/egitimler");
}

export async function updateTraining(formData: FormData) {
  const id = String(formData.get("id"));
  const name = clampText(formData.get("name"), 200);
  const provider = optText(formData.get("provider"), 200);
  const url = safeHttpUrl(formData.get("url"));
  const type = oneOf(formData.get("type"), TYPES, "FREE");
  const category = optText(formData.get("category"), 100);
  const status = oneOf(formData.get("status"), STATUSES, "PLANNED");
  const description = optText(formData.get("description"), 5000);
  const paymentInfo = optText(formData.get("paymentInfo"), 1000);
  const instructor = optText(formData.get("instructor"), 200);

  await prisma.training.update({
    where: { id },
    data: { name, provider, url, type, category, status, description, paymentInfo, instructor },
  });
  revalidatePath("/egitimler");
  revalidatePath(`/egitimler/${id}`);
}

export async function deleteTraining(formData: FormData) {
  const id = String(formData.get("id"));
  await prisma.training.deleteMany({ where: { id } });
  revalidatePath("/egitimler");
  redirect("/egitimler");
}

export async function addTrainingNote(formData: FormData) {
  const trainingId = String(formData.get("trainingId"));
  const title = String(formData.get("title") ?? "").trim() || null;
  const content = String(formData.get("content") ?? "").trim();
  const lessonDateRaw = String(formData.get("lessonDate") ?? "");
  if (!content) return;
  await prisma.trainingNote.create({
    data: {
      trainingId,
      title,
      content,
      lessonDate: lessonDateRaw ? new Date(lessonDateRaw) : null,
    },
  });
  revalidatePath(`/egitimler/${trainingId}`);
}

export async function deleteTrainingNote(formData: FormData) {
  const id = String(formData.get("id"));
  const trainingId = String(formData.get("trainingId"));
  await prisma.trainingNote.deleteMany({ where: { id } });
  revalidatePath(`/egitimler/${trainingId}`);
}

/** Mevcut filtreye uyan tüm eğitimleri (notlarıyla birlikte) siler; filtre boşsa hepsini siler. */
export async function deleteFilteredTrainings(formData: FormData) {
  const q = String(formData.get("q") ?? "").trim();
  const category = String(formData.get("category") ?? "");
  const status = oneOfOrNull(formData.get("status"), STATUSES);
  const type = oneOfOrNull(formData.get("type"), TYPES);
  await prisma.training.deleteMany({
    where: {
      ...(q ? { name: { contains: q, mode: "insensitive" as const } } : {}),
      ...(category ? { category } : {}),
      ...(status ? { status } : {}),
      ...(type ? { type } : {}),
    },
  });
  revalidatePath("/egitimler");
}
