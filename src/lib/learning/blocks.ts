/**
 * Ders metnindeki etkileşimli blokların (quiz, exercise, reveal, sqllab) ve adımların saf (istemci-güvenli) ayrıştırıcısı.
 * Biçimler:
 *
 *  ```quiz
 *  Soru metni?
 *  - Yanlış seçenek
 *  + Doğru seçenek
 *  > Açıklama (isteğe bağlı)
 *  ```
 *
 *  ```exercise js Başlık      (js | ts)
 *  --- başlangıç
 *  function topla(a, b) {}
 *  --- test
 *  test("2+3", () => assert.equal(topla(2, 3), 5));
 *  --- ipucu
 *  ...
 *  --- çözüm
 *  ...
 *  ```
 *
 *  ```reveal
 *  Soru / düşün
 *  --- cevap
 *  Cevap metni (Markdown)
 *  ```
 */

export function hashText(s: string): string {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

export type InteractiveKind = "quiz" | "exercise" | "reveal" | "sqllab";
const INTERACTIVE: InteractiveKind[] = ["quiz", "exercise", "reveal", "sqllab"];

export interface Step {
  title: string;
  source: string;
}

function fenceLang(line: string): string | null {
  const m = /^```\s*([\w-]*)/.exec(line);
  return m ? m[1].toLowerCase() : null;
}

/** Gövdeyi ## başlıklarına göre adımlara böler (kod bloğu içindeki ## yok sayılır). */
export function splitSteps(body: string): Step[] {
  const lines = body.replace(/\r\n/g, "\n").split("\n");
  const steps: Step[] = [];
  let cur: Step = { title: "Giriş", source: "" };
  let inFence = false;
  for (const line of lines) {
    if (line.startsWith("```")) inFence = !inFence;
    const h = !inFence ? /^##\s+(.*)$/.exec(line) : null;
    if (h) {
      if (cur.source.trim()) steps.push(cur);
      cur = { title: h[1].replace(/`/g, "").trim(), source: "" };
      continue;
    }
    cur.source += line + "\n";
  }
  if (cur.source.trim()) steps.push(cur);
  // Çok kısa giriş (tek paragraf) bir sonraki adıma katılır.
  if (steps.length > 1 && steps[0].title === "Giriş" && steps[0].source.trim().split("\n").length <= 3) {
    steps[1] = { title: steps[1].title, source: steps[0].source + "\n" + steps[1].source };
    steps.shift();
  }
  return steps.length ? steps : [{ title: "Ders", source: body }];
}

export interface ItemRef {
  id: string;
  kind: InteractiveKind;
}

/** Metindeki etkileşimli blokları sırayla bulur; kimlik = tür + içerik özeti. */
export function scanItems(source: string): ItemRef[] {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const out: ItemRef[] = [];
  let i = 0;
  while (i < lines.length) {
    const lang = lines[i].startsWith("```") ? fenceLang(lines[i]) : null;
    if (lang !== null) {
      const code: string[] = [];
      const head = lines[i];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
      i++;
      if ((INTERACTIVE as string[]).includes(lang)) out.push({ id: itemId(lang as InteractiveKind, head + "\n" + code.join("\n")), kind: lang as InteractiveKind });
      continue;
    }
    i++;
  }
  return out;
}

export interface ItemFence extends ItemRef {
  /** Bloğun kendi Markdown metni (açılış ve kapanış çitleri dahil) */
  text: string;
}

/** scanItems ile aynı kimlikleri verir; ek olarak her bloğun kaynak metnini döndürür. */
export function scanItemFences(source: string): ItemFence[] {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const out: ItemFence[] = [];
  let i = 0;
  while (i < lines.length) {
    const lang = lines[i].startsWith("```") ? fenceLang(lines[i]) : null;
    if (lang !== null) {
      const code: string[] = [];
      const head = lines[i];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
      i++;
      if ((INTERACTIVE as string[]).includes(lang)) {
        out.push({ id: itemId(lang as InteractiveKind, head + "\n" + code.join("\n")), kind: lang as InteractiveKind, text: [head, ...code, "```"].join("\n") });
      }
      continue;
    }
    i++;
  }
  return out;
}

export function itemId(kind: InteractiveKind, text: string): string {
  return `${kind}-${hashText(text)}`;
}

export interface QuizData {
  question: string;
  options: string[];
  answer: number;
  explain?: string;
}

export function parseQuiz(text: string): QuizData | null {
  const q: string[] = [];
  const options: string[] = [];
  const explain: string[] = [];
  let answer = -1;
  for (const raw of text.split("\n")) {
    const line = raw.trimEnd();
    if (/^[-+]\s+/.test(line)) {
      if (line.startsWith("+")) answer = options.length;
      options.push(line.replace(/^[-+]\s+/, ""));
    } else if (line.startsWith(">")) explain.push(line.replace(/^>\s?/, ""));
    else if (line.trim() && options.length === 0) q.push(line.trim());
  }
  if (!q.length || options.length < 2 || answer < 0) return null;
  return { question: q.join(" "), options, answer, explain: explain.join("\n") || undefined };
}

export interface ExerciseData {
  lang: "js" | "ts";
  title: string;
  starter: string;
  tests: string;
  hint?: string;
  solution?: string;
}

const norm = (s: string) =>
  s.toLowerCase().replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i").replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u").trim();

function sections(text: string): Record<string, string> {
  const out: Record<string, string[]> = { _: [] };
  let cur = "_";
  for (const line of text.split("\n")) {
    const m = /^---\s*(.+?)\s*$/.exec(line);
    if (m) {
      cur = norm(m[1]);
      out[cur] = out[cur] ?? [];
      continue;
    }
    out[cur].push(line);
  }
  return Object.fromEntries(Object.entries(out).map(([k, v]) => [k, v.join("\n").replace(/^\n+|\n+$/g, "")]));
}

export function parseExercise(info: string, text: string): ExerciseData | null {
  const m = /^(js|ts)\b\s*(.*)$/i.exec(info.trim());
  if (!m) return null;
  const s = sections(text);
  const tests = s["test"] ?? s["testler"];
  if (!tests) return null;
  return {
    lang: m[1].toLowerCase() as "js" | "ts",
    title: m[2] || "Alıştırma",
    starter: s["baslangic"] ?? s["_"] ?? "",
    tests,
    hint: s["ipucu"],
    solution: s["cozum"],
  };
}

export interface RevealData {
  question: string;
  answer: string;
}

export function parseReveal(text: string): RevealData | null {
  const s = sections(text);
  const answer = s["cevap"];
  if (!answer || !s["_"]) return null;
  return { question: s["_"], answer };
}

export interface SqlLabData {
  title: string;
  setup: string;
  task: string;
  solution: string;
  hint?: string;
  ordered: boolean;
}

/** ```sqllab Başlık [sirali] — bölümler: şema, görev, çözüm, ipucu */
export function parseSqlLab(info: string, text: string): SqlLabData | null {
  const s = sections(text);
  const setup = s["sema"] ?? s["kurulum"];
  const solution = s["cozum"];
  if (!setup || !solution) return null;
  const ordered = /\bsirali\b/i.test(norm(info));
  return {
    title: info.replace(/\bsirali\b/i, "").trim() || "SQL alıştırması",
    setup,
    task: s["gorev"] ?? s["_"] ?? "",
    solution,
    hint: s["ipucu"],
    ordered,
  };
}
