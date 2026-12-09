import { cache } from "react";
import { prisma } from "@/lib/prisma";
import { bookAccessAllowed } from "./books";
import { extractAstroSections, type AstroSection } from "./astro-sections";

/** Kaynak PDF = "Lirvian notları" kitabı; astroloji bölümü 4. bölümde (idx 3) başlar. */
const BOOK_ID = "ek-lirvian-notlari";

const loadAll = cache(async (): Promise<Record<string, AstroSection>> => {
  const rows = await prisma.bookChapter.findMany({
    where: { bookId: BOOK_ID, idx: { in: [2, 3, 4] } },
    orderBy: { idx: "asc" },
    select: { content: true },
  });
  return extractAstroSections(rows.map((r) => r.content).join("\n\n"));
});

/** Bir dersin işaret ettiği PDF bölümlerini getirir. Kitap erişimi kapalıysa ya da veritabanı yoksa boş döner (sayfa bozulmaz). */
export async function getPdfSections(keys: string[]): Promise<{ sections: AstroSection[]; locked: boolean }> {
  if (!keys.length) return { sections: [], locked: false };
  if (!bookAccessAllowed()) return { sections: [], locked: true };
  try {
    const all = await loadAll();
    return { sections: keys.map((k) => all[k]).filter(Boolean), locked: false };
  } catch (err) {
    console.error("Kaynak PDF bölümü okunamadı:", err);
    return { sections: [], locked: false };
  }
}
