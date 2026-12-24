"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { GOAL_TYPES, MAX_CONTENT_CHARS, PAGE_SIZES } from "@/lib/writing";

const ID = /^[A-Za-z0-9]+$/;
const MAX_CONTENT = MAX_CONTENT_CHARS;
const MAX_NOTE = 2000;

const clampInt = (n: unknown, min: number, max: number) => {
  const v = Math.round(Number(n));
  return Number.isFinite(v) ? Math.min(Math.max(v, min), max) : min;
};

export async function createWriting() {
  // Çift tıklama / yavaş yanıt sonrası tekrar gönderimde boş kopya oluşmasın: son 15 sn içinde açılmış,
  // hiç dokunulmamış boş yazı varsa yenisini oluşturmak yerine onu aç.
  const since = new Date(Date.now() - 15_000);
  const fresh = await prisma.writing.findFirst({
    where: { title: "", content: "", createdAt: { gte: since } },
    orderBy: { createdAt: "desc" },
  });
  const w = fresh ?? (await prisma.writing.create({ data: {} }));
  revalidatePath("/yazilarim");
  redirect(`/yazilarim/${w.id}`);
}

export interface SaveInput {
  title: string;
  content: string;
  pageSize: string;
  pages: number;
  words: number;
  sentences: number;
  goalType: string;
  goalValue: number;
  note: string;
}

/** Yazıyı kaydeder (elle veya 5 dakikalık otomatik kayıt). Kayıt zamanını döndürür. */
export async function saveWriting(
  id: string,
  input: SaveInput,
  /** Yerel taslak gönderilirken: sunucudaki sürüm bundan yeniyse üzerine yazılmaz (conflict). */
  baseUpdatedAt?: string,
): Promise<{ ok: boolean; at?: string; error?: string; conflict?: boolean; gone?: boolean }> {
  if (!ID.test(id)) return { ok: false, error: "Geçersiz kimlik" };
  if (typeof input.content !== "string" || input.content.length > MAX_CONTENT) return { ok: false, error: "Yazı çok büyük" };
  const pageSize = PAGE_SIZES.some((p) => p.id === input.pageSize) ? input.pageSize : "A4";
  try {
    if (baseUpdatedAt) {
      const cur = await prisma.writing.findUnique({ where: { id }, select: { updatedAt: true } });
      if (!cur) return { ok: false, gone: true, error: "Yazı bulunamadı" };
      if (cur.updatedAt.getTime() > new Date(baseUpdatedAt).getTime()) return { ok: false, conflict: true, error: "Sunucuda daha yeni bir sürüm var" };
    }
    const w = await prisma.writing.update({
      where: { id },
      data: {
        title: String(input.title ?? "").slice(0, 200),
        content: input.content,
        pageSize,
        pages: clampInt(input.pages, 1, 100000),
        words: clampInt(input.words, 0, 10_000_000),
        sentences: clampInt(input.sentences, 0, 10_000_000),
        goalType: GOAL_TYPES.includes(input.goalType) ? input.goalType : "",
        goalValue: clampInt(input.goalValue, 0, 10_000_000),
        note: String(input.note ?? "").slice(0, MAX_NOTE),
      },
    });
    // revalidatePath burada bilinçli yok: kayıt (özellikle 5 dakikalık otomatik kayıt) yazarken sayfayı
    // yenilememeli. Liste sayfası zaten dinamik; açıldığında güncel veriyi okur.
    return { ok: true, at: w.updatedAt.toISOString() };
  } catch {
    return { ok: false, error: "Kaydedilemedi" };
  }
}

export async function deleteWriting(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!ID.test(id)) return;
  await prisma.writing.deleteMany({ where: { id } });
  revalidatePath("/yazilarim");
}

/** Yazı sayfasından silme: siler ve listeye döner. */
export async function deleteWritingAndGo(formData: FormData) {
  const id = String(formData.get("id") ?? "");
  if (!ID.test(id)) return;
  try {
    await prisma.writing.deleteMany({ where: { id } });
  } catch (e) {
    console.error("deleteWritingAndGo: silinemedi", e);
    return;
  }
  revalidatePath("/yazilarim");
  redirect("/yazilarim");
}
