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

/** Bir yazının en fazla HTML uzunluğu (biçimlendirme etiketleri dahil). Sunucu eylemi tavanı next.config.ts'te 4 MB. */
export const MAX_CONTENT_CHARS = 3_000_000;
/** Bu orandan sonra uyarı gösterilir. */
export const CONTENT_WARN_RATIO = 0.9;

export const GOAL_TYPES = ["pages", "sentences", "words"];
export const GOAL_LABELS: Record<string, string> = { pages: "sayfa", sentences: "cümle", words: "kelime" };

export const pageSizeOf = (id: string): PageSize => PAGE_SIZES.find((p) => p.id === id) ?? PAGE_SIZES[0];

export const MM_PX = 96 / 25.4;

/** Yazı alanı (kenar boşlukları düşülmüş) mm². */
const contentAreaMm = (s: PageSize) => (s.w - 2 * s.margin) * (s.h - 2 * s.margin);

/** Seçili boyuttaki sayfa sayısını, aynı yazı tipiyle A4 sayfa karşılığına çevirir (yazı alanı oranıyla; kesirli döner). */
export function a4Equivalent(pages: number, sizeId: string): number {
  return (pages * contentAreaMm(pageSizeOf(sizeId))) / contentAreaMm(PAGE_SIZES[0]);
}

/** Yazı içeriği alanı (kenar boşlukları düşülmüş), CSS piksel. */
export function pageContentPx(size: PageSize) {
  return { width: (size.w - 2 * size.margin) * MM_PX, height: (size.h - 2 * size.margin) * MM_PX };
}

/** Kelime sayısı. */
export function countWords(text: string): number {
  // 3.5 veya 1.250,50 gibi sayılar tek kelime sayılır
  return (text.match(/\p{N}+(?:[.,]\p{N}+)*|\p{L}[\p{L}\p{N}'’-]*/gu) ?? []).length;
}

/** Kendinden sonra gelen büyük harfli kelimeyle birleşen kısaltmalar: "Dr. Ayşe", "Prof. Ali", "örn. Ankara". Asla cümle bitirmez. */
const PREFIX_ABBR = new Set([
  "dr", "prof", "doç", "yrd", "av", "sn", "sy", "bkz", "örn", "no", "nr", "st", "hz", "gen", "alb", "kd", "ord", "müh",
  "uzm", "op", "dt", "ecz", "vet", "mr", "mrs", "ms", "mt", "cad", "sok", "mah", "apt", "kat", "tel", "çev", "yay", "haz",
  "bs", "md", "ltd", "şti", "s", "ss", "krş",
]);
/** Cümlenin sonunda da gelebilen kısaltmalar: "elma, armut vb. gibi" (devam eder) / "elma, armut vb. Sonra…" (biter). */
const END_ABBR = new Set(["vb", "vs", "vd", "yy", "age"]);
const MONTHS = /^(ocak|şubat|mart|nisan|mayıs|haziran|temmuz|ağustos|eylül|ekim|kasım|aralık)/;

/**
 * Cümle sayısı: nokta (. ! ? …) ile biten parçalar; sondaki noktasız metin de bir cümle sayılır.
 * Cümle bitirmeyen noktalar sayılmaz:
 *  - ondalık/saat/tarih ve adres içi noktalar: 3.5, 10.30, 12.05.2024, site.com
 *  - sıra sayıları: "34. sırada", "5. Mayıs", "XIX. yüzyıl", satır başındaki "1. Madde" liste işareti
 *  - kısaltmalar: vb. vs. vd. Dr. Prof. örn. M.Ö. T.C. A.Ş. ve "A. Atatürk" gibi baş harfler
 *  - küçük harfle devam eden üç nokta: "şey... sonra"
 * Not: Bilinmeyen bir kısaltma yine ayrı cümle sayılabilir.
 */
export function splitSentences(text: string): string[] {
  const out: string[] = [];
  let start = 0;
  for (const m of text.matchAll(/[.!?…]+/g)) {
    const i = m.index ?? 0;
    if (!endsSentence(text, i, m[0])) continue;
    out.push(text.slice(start, i + m[0].length));
    start = i + m[0].length;
  }
  out.push(text.slice(start));
  return out.map((x) => x.trim()).filter((x) => /[\p{L}\p{N}]/u.test(x));
}

export function countSentences(text: string): number {
  return splitSentences(text).length;
}

function endsSentence(text: string, i: number, run: string): boolean {
  if (/[!?]/.test(run)) return true;
  const after = text.slice(i + run.length);
  const next = after.trimStart();
  const spaced = after.length > 0 && /^\s/.test(after); // noktadan sonra boşluk/satır sonu var mı
  const nextCh = next[0] ?? "";
  const nextLower = nextCh !== "" && nextCh === nextCh.toLocaleLowerCase("tr") && /\p{L}/u.test(nextCh);

  // Üç nokta / …: küçük harfle devam ediyorsa cümle bitmedi
  if (run.length > 1 || run === "…") return !(nextLower);
  // Noktanın hemen ardından harf/rakam: 3.5, site.com, M.Ö. içindeki iç noktalar.
  // İstisna: boşluk unutulmuş cümle sonu ("haber alabilir.Nihai noktada"): küçük harften sonra gelen büyük harf.
  if (after.length > 0 && !spaced && /[\p{L}\p{N}]/u.test(after[0])) {
    const prevCh = text[i - 1] ?? "";
    const missedSpace = /\p{Lu}/u.test(after[0]) && /\p{Ll}/u.test(prevCh);
    if (!missedSpace) return false;
  }

  const before = text.slice(0, i);
  const tok = /[\p{L}\p{N}.'’-]*$/u.exec(before)?.[0] ?? "";
  const lineStart = before.slice(0, before.length - tok.length).split("\n").pop()!.trim() === "";
  const low = tok.toLocaleLowerCase("tr");

  if (/^\p{N}+$/u.test(tok)) {
    if (lineStart) return false; // "1. Madde" liste işareti
    if (nextLower) return false; // "34. sırada"
    if (MONTHS.test(next.toLocaleLowerCase("tr"))) return false; // "5. Mayıs"
    return true;
  }
  if (/^[IVXLCDM]+$/.test(tok) && nextLower) return false; // "XIX. yüzyıl"
  if (/^\p{L}(?:\.\p{L})+$/u.test(tok)) return false; // M.Ö. T.C. A.Ş.
  if (/^\p{Lu}$/u.test(tok)) return !(/\p{Lu}/u.test(nextCh)); // "A. Atatürk" baş harfi
  if (PREFIX_ABBR.has(low)) return false;
  if (END_ABBR.has(low)) return nextCh === "" || !nextLower;
  return true;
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
