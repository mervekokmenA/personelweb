import { prisma } from "@/lib/prisma";

export interface ItemState {
  ok?: boolean;
  tries?: number;
  shown?: boolean;
  code?: string;
}

export interface PracticeData {
  items: Record<string, ItemState>;
  step: number;
  maxStep: number;
}

export const EMPTY_PRACTICE: PracticeData = { items: {}, step: 0, maxStep: 0 };

export const practiceKey = (moduleId: string, lessonId: string) => `lp:${moduleId}/${lessonId}`;

function coerce(data: unknown): PracticeData {
  const d = (data ?? {}) as Partial<PracticeData>;
  return {
    items: d.items && typeof d.items === "object" ? d.items : {},
    step: typeof d.step === "number" ? d.step : 0,
    maxStep: typeof d.maxStep === "number" ? d.maxStep : 0,
  };
}

export async function getPractice(moduleId: string, lessonId: string): Promise<PracticeData> {
  const row = await prisma.learningEdit.findUnique({ where: { key: practiceKey(moduleId, lessonId) } });
  return row ? coerce(row.data) : EMPTY_PRACTICE;
}

/** Tüm dersler: "modül/ders" → uygulama verisi (modül ve ana sayfa göstergeleri için). */
export async function getPracticeMap(): Promise<Map<string, PracticeData>> {
  const rows = await prisma.learningEdit.findMany({ where: { key: { startsWith: "lp:" } } });
  return new Map(rows.map((r) => [r.key.slice(3), coerce(r.data)]));
}
