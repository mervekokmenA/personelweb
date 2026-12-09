/**
 * Ders metnini "anlatıcı" üslubuyla seslendirilecek parçalara çevirir (saf, istemci-güvenli, bağımlılıksız).
 * Metni düz okumak yerine: bölümleri tanıtır, listeleri "birincisi, ikincisi…" diye sıralar,
 * kodu ekrana yönlendirir (yalnızca kod içindeki notları okur), soruyu sorup düşünme payı bırakır ve cevabı söyler.
 */
import { parseExercise, parseQuiz, parseReveal, parseSqlLab } from "./blocks";

export interface SpeechChunk {
  text: string;
  /** Bu parça bittikten sonra beklenecek süre (ms). */
  pause: number;
}

const ORDINALS = ["Birincisi", "İkincisi", "Üçüncüsü", "Dördüncüsü", "Beşincisi", "Altıncısı", "Yedincisi", "Sekizincisi", "Dokuzuncusu", "Onuncusu"];
const STEP_WORDS = ["Önce", "Sonra", "Ardından", "Daha sonra", "Bunun ardından", "Sonra da"];
const TRANSITIONS = ["Şimdi sırada", "Devam edelim. Sıradaki konu", "Sıradaki bölüm", "Şimdi şuna geçelim:", "Hadi şimdi şuna bakalım:"];

const MAX_CHUNK = 200;
/** Cümleyi bölmeyen kısaltmalar. */
const ABBR = /\b(vb|vs|ör|bkz|yy|sn|dk|no|Dr|Prof)\.(?=\s)/gi;

/** Sesli okunması anlamsız simgeleri okunabilir söze çevirir. */
export function verbalize(text: string): string {
  let t = text;
  t = t.replace(/O\(\s*1\s*\)/g, "O bir").replace(/O\(\s*log\s*n\s*\)/gi, "O log n").replace(/O\(\s*n\s*log\s*n\s*\)/gi, "O n log n");
  t = t.replace(/O\(\s*n\^2\s*\)/g, "O n kare").replace(/O\(\s*n\s*\)/g, "O n").replace(/O\(([^)]+)\)/g, "O $1");
  t = t.replace(/\bn\^2\b/g, "n kare");
  t = t.replace(/!==/g, " eşit değildir ").replace(/===/g, " kesin eşittir ").replace(/==/g, " eşittir ");
  t = t.replace(/=>/g, " ok fonksiyonu ").replace(/&&/g, " ve ").replace(/\|\|/g, " veya ").replace(/\?\?/g, " boşsa ");
  t = t.replace(/\.\.\./g, " yayma operatörü ").replace(/->|→/g, " ile ").replace(/←/g, " ");
  t = t.replace(/%(\d+)/g, "yüzde $1");
  t = t.replace(/\(\)/g, "").replace(/\[\]/g, " dizi ").replace(/\{\}/g, " nesne ");
  t = t.replace(/<([A-Za-z][\w, ]*)>/g, " $1 ");
  t = t.replace(/\s=\s/g, " eşittir ");
  t = t.replace(/[✓✔✗✘★☆•·▸▶►]/g, " ");
  t = t.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, " ");
  return t.replace(/\s+/g, " ").trim();
}

/** Satır içi Markdown'ı temizler ve okunur hale getirir. */
export function plain(text: string): string {
  const t = text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, "$1$2")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/[~#>|_\\]/g, " ");
  return verbalize(t);
}

/** Metni cümlelere böler; uzun cümleleri virgül / boşlukta keser (konuşma motorları uzun metinde takılır). */
export function splitSentences(text: string): string[] {
  const t = text.replace(ABBR, (m) => m.replace(".", "\u0001"));
  const raw = t.split(/(?<=[.!?…])\s+/).map((s) => s.replace(/\u0001/g, ".").trim()).filter(Boolean);
  const out: string[] = [];
  for (const s of raw) {
    if (s.length <= MAX_CHUNK) { out.push(s); continue; }
    let rest = s;
    while (rest.length > MAX_CHUNK) {
      let cut = rest.lastIndexOf(", ", MAX_CHUNK);
      if (cut < 60) cut = rest.lastIndexOf(" ", MAX_CHUNK);
      if (cut < 1) cut = MAX_CHUNK;
      out.push(rest.slice(0, cut + 1).trim());
      rest = rest.slice(cut + 1).trim();
    }
    if (rest) out.push(rest);
  }
  return out;
}

function say(text: string, pause = 250): SpeechChunk[] {
  const sentences = splitSentences(plain(text));
  return sentences.map((s, i) => ({ text: s, pause: i === sentences.length - 1 ? pause : 120 }));
}

/** Koddaki yorum satırlarını (// … veya # …) alır; kodun kendisi okunmaz. */
function codeComments(code: string): string[] {
  const out: string[] = [];
  for (const line of code.split("\n")) {
    const m = /(?:^|\s)(?:\/\/|#|--)\s+(.{12,})$/.exec(line.trim());
    if (m && !/[{};=]\s*$/.test(m[1])) out.push(m[1]);
  }
  return out.slice(0, 4);
}

function listIntro(n: number, ordered: boolean): string {
  if (ordered) return n > 1 ? "Bunu adım adım anlatayım." : "";
  return n === 2 ? "Burada iki nokta var." : n > 2 ? `Burada ${n <= 10 ? ["", "", "", "üç", "dört", "beş", "altı", "yedi", "sekiz", "dokuz", "on"][n] : n} nokta var.` : "";
}

function narrateBlock(lang: string, info: string, code: string): SpeechChunk[] {
  if (lang === "quiz") {
    const q = parseQuiz(code);
    if (!q) return [];
    const out: SpeechChunk[] = [...say("Şimdi seni küçük bir soruyla deneyelim.", 400), ...say(q.question, 500)];
    q.options.forEach((o, i) => out.push(...say(`${String.fromCharCode(65 + i)} şıkkı: ${o}`, 350)));
    out.push({ text: "Bir düşün…", pause: 4500 });
    out.push(...say(`Doğru cevap ${String.fromCharCode(65 + q.answer)} şıkkı: ${q.options[q.answer]}`, 350));
    if (q.explain) out.push(...say(q.explain, 600));
    return out;
  }
  if (lang === "reveal") {
    const r = parseReveal(code);
    if (!r) return [];
    return [...say("Şimdi bir düşünme sorusu.", 400), ...say(r.question, 400), { text: "Cevabı bir düşün…", pause: 4500 }, ...say("Cevap:", 200), ...narrateText(r.answer)];
  }
  if (lang === "exercise") {
    const e = parseExercise(info, code);
    return say(`Burada bir kod alıştırması var: ${e?.title ?? "Alıştırma"}. Bunu ekranda kendin çözmeni öneririm.`, 600);
  }
  if (lang === "sqllab") {
    const s = parseSqlLab(info, code);
    return say(`Burada bir SQL alıştırması var: ${s?.title ?? "SQL alıştırması"}. Ekranda deneyerek çöz.`, 600);
  }
  if (lang === "mermaid") return say(`Burada konuyu özetleyen bir diyagram var${info ? `: ${info}` : ""}. Ekrandan bakabilirsin.`, 500);
  if (lang === "svg") return say(`Burada bir çizim var${info ? `: ${info}` : ""}. Ekrandan bakabilirsin.`, 500);
  if (lang === "demo") return say(`Burada denenebilir bir örnek var${info ? `: ${info.replace(/^h=\d+\s*/, "")}` : ""}. Ekranda kurcalayarak görebilirsin.`, 500);
  // Kod bloğu: okumak yerine yönlendir, yalnızca içindeki notları söyle.
  const out = say("Şimdi ekrandaki kod örneğine bakalım.", 300);
  const notes = codeComments(code);
  if (notes.length) {
    out.push(...say("Kodun içinde şu notlar var:", 200));
    for (const n of notes) out.push(...say(n, 350));
  }
  return out;
}

/** Bir Markdown parçasını anlatı olarak seslendirilecek parçalara çevirir. */
export function narrateText(source: string): SpeechChunk[] {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const out: SpeechChunk[] = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    if (line.startsWith("```")) {
      const info = /^```\s*([\w-]*)\s*(.*)$/.exec(line);
      const code: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
      i++;
      out.push(...narrateBlock((info?.[1] ?? "").toLowerCase(), (info?.[2] ?? "").trim(), code.join("\n")));
      continue;
    }
    const h = /^(#{1,4})\s+(.*)$/.exec(line);
    if (h) { out.push(...say(h[2], 500)); i++; continue; }
    if (/^---+$/.test(line.trim())) { i++; continue; }
    if (/^!\[/.test(line.trim())) {
      const alt = /^!\[([^\]]*)\]/.exec(line.trim())?.[1];
      out.push(...say(alt ? `Burada bir görsel var: ${alt}.` : "Burada bir görsel var.", 400));
      i++;
      continue;
    }
    if (line.startsWith(">")) {
      const q: string[] = [];
      while (i < lines.length && lines[i].startsWith(">")) q.push(lines[i++].replace(/^>\s?/, ""));
      out.push(...say("Önemli bir not:", 200), ...say(q.join(" "), 500));
      continue;
    }
    if (line.includes("|") && i + 1 < lines.length && /^\s*\|?\s*:?-{2,}/.test(lines[i + 1])) {
      const split = (l: string) => l.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
      const head = split(line);
      i += 2;
      const rows: string[][] = [];
      while (i < lines.length && lines[i].includes("|") && lines[i].trim()) rows.push(split(lines[i++]));
      out.push(...say("Burada kısa bir karşılaştırma tablosu var.", 300));
      for (const r of rows.slice(0, 12)) {
        out.push(...say(r.map((c, j) => (j === 0 ? c : `${head[j] ?? ""}: ${c}`)).join(". "), 350));
      }
      continue;
    }
    if (/^\s*[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*[-*]\s+/, ""));
      const intro = listIntro(items.length, false);
      if (intro) out.push(...say(intro, 300));
      items.forEach((t, j) => {
        const lead = items.length === 1 ? "" : j < ORDINALS.length ? (j === items.length - 1 && j > 1 ? "Sonuncusu" : ORDINALS[j]) : "Bir de";
        out.push(...say(lead ? `${lead}: ${t}` : t, 350));
      });
      continue;
    }
    if (/^\s*\d+[.)]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*\d+[.)]\s+/, ""));
      const intro = listIntro(items.length, true);
      if (intro) out.push(...say(intro, 300));
      items.forEach((t, j) => {
        const lead = j === items.length - 1 && j > 0 ? "Son olarak" : STEP_WORDS[Math.min(j, STEP_WORDS.length - 1)];
        out.push(...say(`${lead}, ${t}`, 350));
      });
      continue;
    }
    const para: string[] = [lines[i++]];
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|!\[|>|---+$|\s*[-*]\s+|\s*\d+[.)]\s+)/.test(lines[i])) para.push(lines[i++]);
    out.push(...say(para.join(" "), 450));
  }
  return out;
}

export interface NarrateStepOptions {
  lessonTitle?: string;
  stepTitle: string;
  source: string;
  index: number;
  total: number;
}

/** Bir ders adımını baştan sona anlatıcı gibi seslendirir: tanıtım → içerik → geçiş. */
export function narrateStep({ lessonTitle, stepTitle, source, index, total }: NarrateStepOptions): SpeechChunk[] {
  const out: SpeechChunk[] = [];
  if (index === 0 && lessonTitle) {
    out.push(...say(`Merhaba! Bu derste ${lessonTitle} konusunu anlatacağım. Hazırsan başlayalım.`, 600));
  }
  if (stepTitle && stepTitle !== "Giriş" && stepTitle !== "Ders") {
    const t = TRANSITIONS[index % TRANSITIONS.length];
    out.push(...say(index === 0 && lessonTitle ? `İlk bölüm: ${stepTitle}.` : `${t} ${stepTitle}.`.replace(/:\s*\./, ":"), 700));
  }
  out.push(...narrateText(source));
  if (index === total - 1) out.push(...say("Dersin sonuna geldik. Özet bölümünde kendini sınadıklarını gözden geçirebilirsin.", 400));
  else out.push(...say("Bu bölümü burada bitirelim.", 300));
  return out.filter((c) => c.text.length > 0);
}

/** Tüm dersi (klasik görünüm) baştan sona anlatır. */
export function narrateLesson(lessonTitle: string | undefined, steps: { title: string; source: string }[]): SpeechChunk[] {
  return steps.flatMap((s, i) => narrateStep({ lessonTitle, stepTitle: s.title, source: s.source, index: i, total: steps.length }));
}

/** Türkçe sesleri kalite tahminine göre sıralar (doğal/ağ sesleri önde). */
export function rankVoices<T extends { name: string; lang: string; localService?: boolean }>(voices: T[]): T[] {
  const tr = voices.filter((v) => /^tr([-_]|$)/i.test(v.lang));
  const score = (v: T) =>
    (/natural|neural|online/i.test(v.name) ? 4 : 0) + (/google/i.test(v.name) ? 2 : 0) + (/yelda|filiz|emel|cem|tolga|ahmet/i.test(v.name) ? 1 : 0);
  return [...tr].sort((a, b) => score(b) - score(a));
}

export interface NarratedQuestion { q: string; a: string; tip?: string }

/** Mülakat sorusunu "soru → düşünme payı → cevap → ipucu" biçiminde anlatır. */
export function narrateQuestion(it: NarratedQuestion, number?: number): SpeechChunk[] {
  const out: SpeechChunk[] = [];
  out.push(...say(number ? `Soru ${number}.` : "Soru.", 250));
  out.push(...say(it.q, 700));
  if (it.a.trim()) {
    out.push({ text: "Cevabı bir düşün…", pause: 2500 });
    out.push(...say("Cevap:", 250), ...narrateText(it.a));
  } else {
    out.push(...say("Bu soru için henüz cevap yazılmamış.", 400));
  }
  if (it.tip) out.push(...say(`Mülakat ipucu: ${it.tip}`, 500));
  return out.filter((c) => c.text.length > 0);
}

/** Soru listesini arka arkaya anlatır (sorular arasında kısa ara). */
export function narrateQuestions(items: NarratedQuestion[]): SpeechChunk[] {
  return items.flatMap((it, i) => {
    const c = narrateQuestion(it, i + 1);
    if (c.length) c[c.length - 1] = { ...c[c.length - 1], pause: Math.max(c[c.length - 1].pause, 1200) };
    return c;
  });
}
