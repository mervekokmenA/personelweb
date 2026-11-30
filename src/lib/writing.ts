/** Yazılarım: sayfa boyutları, sayım ve dışa aktarma yardımcıları (istemci/sunucu ortak, saf). */

export interface PageSize {
  id: string;
  label: string;
  /** mm */
  w: number;
  h: number;
  /** kenar boşluğu, mm */
  margin: number;
}

export const PAGE_SIZES: PageSize[] = [
  { id: "A4", label: "A4 (210 × 297 mm)", w: 210, h: 297, margin: 25 },
  { id: "A5", label: "A5 (148 × 210 mm)", w: 148, h: 210, margin: 20 },
  { id: "A6", label: "A6 (105 × 148 mm)", w: 105, h: 148, margin: 15 },
  { id: "B5", label: "B5 (176 × 250 mm)", w: 176, h: 250, margin: 20 },
  { id: "LETTER", label: "Letter (216 × 279 mm)", w: 216, h: 279, margin: 25 },
  { id: "LEGAL", label: "Legal (216 × 356 mm)", w: 216, h: 356, margin: 25 },
];

export const GOAL_TYPES = ["pages", "sentences", "words"];
export const GOAL_LABELS: Record<string, string> = { pages: "sayfa", sentences: "cümle", words: "kelime" };

export const pageSizeOf = (id: string): PageSize => PAGE_SIZES.find((p) => p.id === id) ?? PAGE_SIZES[0];

export const MM_PX = 96 / 25.4;

/** Yazı içeriği alanı (kenar boşlukları düşülmüş), CSS piksel. */
export function pageContentPx(size: PageSize) {
  return { width: (size.w - 2 * size.margin) * MM_PX, height: (size.h - 2 * size.margin) * MM_PX };
}

/** Kelime sayısı. */
export function countWords(text: string): number {
  // 3.5 veya 1.250,50 gibi sayılar tek kelime sayılır
  return (text.match(/\p{N}+(?:[.,]\p{N}+)*|\p{L}[\p{L}\p{N}'’-]*/gu) ?? []).length;
}

/**
 * Cümle sayısı: nokta (. ! ? …) ile biten parçalar; sondaki noktasız metin de bir cümle sayılır.
 * Ondalık sayılardaki noktalar (3.5) ve ardışık noktalar (...) tek ayraç sayılır.
 * Kısaltmalardaki noktalar (Dr., vb.) ayrı cümle sayılabilir.
 */
export function countSentences(text: string): number {
  const t = text.replace(/(\d)[.,](\d)/g, "$1$2");
  return t.split(/[.!?…]+/).filter((s) => /[\p{L}\p{N}]/u.test(s)).length;
}

export function htmlEntitiesDecode(s: string): string {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, "&");
}

/** Sunucuda (DOM yok) HTML'den düz metin: liste ekranındaki özet için. */
export function htmlToPlainText(html: string): string {
  return htmlEntitiesDecode(
    html
      .replace(/<\/(p|h[1-6]|li|blockquote|div)>/gi, "\n")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]*>/g, "")
  )
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function safeFileName(title: string): string {
  const base = (title || "yazi").trim().replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").slice(0, 80).trim();
  return base || "yazi";
}

const FONT = "'Times New Roman', Times, 'Liberation Serif', serif";

/** İndirme/yazdırma için tam HTML belgesi (seçili sayfa boyutu ve kenar boşluklarıyla). */
export function buildDocumentHtml(title: string, bodyHtml: string, size: PageSize, forWord = false): string {
  const css = `
@page { size: ${size.w}mm ${size.h}mm; margin: ${size.margin}mm; }
${forWord ? `@page WordSection1 { size: ${size.w}mm ${size.h}mm; margin: ${size.margin}mm; } div.WordSection1 { page: WordSection1; }` : ""}
body { font-family: ${FONT}; font-size: 12pt; line-height: 1.5; color: #000; }
p { margin: 0 0 8pt; } h1 { font-size: 20pt; } h2 { font-size: 16pt; } h3 { font-size: 13.5pt; }
h1,h2,h3 { line-height: 1.25; margin: 14pt 0 6pt; }
blockquote { margin: 8pt 0 8pt 12pt; padding-left: 10pt; border-left: 3pt solid #999; color: #333; }
ul, ol { margin: 0 0 8pt 18pt; padding: 0; } hr { border: 0; border-top: 1pt solid #999; margin: 12pt 0; }`;
  const head = forWord
    ? `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">`
    : `<html lang="tr">`;
  const safeTitle = title.replace(/</g, "&lt;");
  return `<!doctype html>${head}<head><meta charset="utf-8"><title>${safeTitle}</title><style>${css}</style></head><body>${forWord ? '<div class="WordSection1">' : ""}${bodyHtml}${forWord ? "</div>" : ""}</body></html>`;
}
