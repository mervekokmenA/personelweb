import type { QuizQuestion } from "../../../types";
import {
  c, p, katlamaSorusu, serisoru, matrisSvg, farkli, nedenYanlis, yerlestir, gorselSoru, mod, HARF, DOLGU_AD, SEK_AD,
  katlamaKontrol, type KatlamaOrnek, type Hucre, type Dolgu,
} from "./gorsel";

/* ===================== Orta düzey kâğıt katlama (3–4 katlama, birden çok şekil) ===================== */
const X = (c: number) => ({ eksen: "x" as const, c });
const Y = (c: number) => ({ eksen: "y" as const, c });
const Dg = { eksen: "d" as const, c: 0 };
const An = (c: number) => ({ eksen: "a" as const, c });

const KAT2: KatlamaOrnek[] = [
  { katlar: [X(0.5), Y(0.5), X(0.25)], sekiller: [c(0.1, 0.15), p([0.15, 0.3], [0.2, 0.3], [0.2, 0.42])], kesme: true },
  { katlar: [X(0.5), Y(0.5), Dg], sekiller: [p([0.28, 0.05], [0.45, 0.05], [0.45, 0.22]), c(0.4, 0.3)], kesme: true },
  { katlar: [X(0.5), X(0.25), Y(0.5)], sekiller: [c(0.08, 0.1), c(0.18, 0.4)], kesme: false },
  { katlar: [Y(0.5), Y(0.25), X(0.5)], sekiller: [p([0.1, 0.05], [0.35, 0.05], [0.1, 0.2]), c(0.4, 0.15)], kesme: true },
  { katlar: [X(0.5), Y(0.5), Dg], sekiller: [p([0.3, 0.08], [0.4, 0.08], [0.4, 0.18], [0.3, 0.18]), p([0.2, 0.02], [0.28, 0.02], [0.28, 0.1])], kesme: true },
  { katlar: [X(0.5), X(0.25), Y(0.5), Y(0.25)], sekiller: [c(0.07, 0.18), p([0.12, 0.05], [0.22, 0.05], [0.22, 0.15])], kesme: true },
  { katlar: [X(0.5), Y(0.5), X(0.25)], sekiller: [p([0, 0], [0.12, 0], [0, 0.12]), c(0.2, 0.35)], kesme: true },
  { katlar: [Dg], sekiller: [c(0.7, 0.2), c(0.85, 0.5)], kesme: false },
  { katlar: [Y(0.5), X(0.5), Dg], sekiller: [c(0.45, 0.12), p([0.3, 0.1], [0.4, 0.1], [0.4, 0.2])], kesme: true },
  { katlar: [X(0.5), Y(0.5), Dg], sekiller: [p([0.15, 0.02], [0.3, 0.02], [0.3, 0.17]), c(0.42, 0.3), c(0.2, 0.12)], kesme: true },
];
/* Zor set: 4 katlama, iki çapraz katlama (düz + ters çapraz), 2–3 farklı şekil. */
const KAT3: KatlamaOrnek[] = [
  { katlar: [X(0.5), Y(0.5), Dg, An(0.5)], sekiller: [c(0.2, 0.05), p([0.3, 0.02], [0.4, 0.02], [0.3, 0.1])], kesme: true },
  { katlar: [Dg, An(1)], sekiller: [c(0.6, 0.1), p([0.2, 0.04], [0.4, 0.04], [0.4, 0.2])], kesme: true },
  { katlar: [X(0.5), X(0.25), Y(0.5), Y(0.25)], sekiller: [p([0.02, 0.03], [0.12, 0.03], [0.02, 0.13]), p([0.15, 0.15], [0.23, 0.15], [0.23, 0.23])], kesme: true },
  { katlar: [Y(0.5), X(0.5), Dg], sekiller: [c(0.42, 0.08), p([0.25, 0.05], [0.32, 0.05], [0.32, 0.12], [0.25, 0.12])], kesme: true },
  { katlar: [X(0.5), Y(0.5), Dg], sekiller: [p([0.1, 0.01], [0.2, 0.01], [0.2, 0.11]), c(0.4, 0.2), c(0.3, 0.05)], kesme: false },
  { katlar: [Y(0.5), Y(0.25), X(0.5), X(0.25)], sekiller: [c(0.18, 0.07), p([0.05, 0.15], [0.1, 0.1], [0.15, 0.15], [0.1, 0.2])], kesme: true },
  { katlar: [X(0.5), Y(0.5), X(0.25), Y(0.25)], sekiller: [p([0.03, 0.03], [0.13, 0.03], [0.03, 0.13]), c(0.2, 0.2, 0.03)], kesme: true },
  { katlar: [X(0.5), Y(0.5), Dg, An(0.5)], sekiller: [p([0.2, 0.02], [0.3, 0.02], [0.3, 0.12])], kesme: true },
  { katlar: [Y(0.5), X(0.5), Dg, An(0.5)], sekiller: [c(0.3, 0.08), c(0.12, 0.03)], kesme: false },
  { katlar: [X(0.5), Y(0.5), Dg], sekiller: [p([0.22, 0.05], [0.36, 0.05], [0.36, 0.16], [0.3, 0.16]), c(0.42, 0.28), c(0.15, 0.04, 0.03)], kesme: true },
];

const orta = (l: QuizQuestion[]): QuizQuestion[] => l.map((q) => ({ ...q, q: q.q.replace(/^(Kâğıt Katlama|Örüntü) /, "$1 (orta düzey) ") }));
export const katlama2 = (): QuizQuestion[] => {
  [...KAT2, ...KAT3].forEach((o, i) => katlamaKontrol(o, `Katlama ${i + 1}`));
  return orta([...KAT2.map((o, i) => katlamaSorusu(i + 1, o)), ...KAT3.map((o, i) => katlamaSorusu(i + 11, o))]);
};

/* ===================== Orta düzey örüntüler ===================== */
type SekilHucre = Extract<Hucre, { dolgu: Dolgu }>;
const S = "Soru işareti yerine hangi seçenek gelmelidir?";
const baskaDolgu = (a: Dolgu, ...disla: Dolgu[]) => (["k", "w", "g"] as Dolgu[]).find((x) => x !== a && !disla.includes(x))!;

export function oruntu2(): QuizQuestion[] {
  const out: QuizQuestion[] = [];
  let no = 0;

  // 1–2: artan dönüş adımı
  for (const { r0, adimlar, renk } of [{ r0: 0, adimlar: [45, 90, 135, 180], renk: false }, { r0: 0, adimlar: [30, 60, 90, 120], renk: true }]) {
    no++;
    const rot: number[] = [r0];
    adimlar.forEach((a) => rot.push(rot[rot.length - 1] + a));
    const mk = (i: number): SekilHucre => ({ t: "ok", dolgu: renk ? (i % 2 ? "k" : "w") : "g", rot: rot[i] });
    const d = mk(4);
    const yan: Hucre[] = [
      { ...d, rot: rot[3] + adimlar[2] },
      { ...d, rot: rot[3] + adimlar[3] + 30 },
      renk ? { ...d, dolgu: baskaDolgu(d.dolgu, "g") } : { ...d, rot: rot[4] + 90 },
    ];
    out.push(serisoru(no, [0, 1, 2, 3].map(mk), d, yan,
      [`1) Dönüş miktarları: ${rot.slice(1, 4).map((r, i) => r - rot[i]).join("°, ")}° — her adımda dönüş ${adimlar[1] - adimlar[0]}° artıyor.`,
        `2) Sıradaki dönüş ${adimlar[3]}°; ok ${mod(rot[3], 360)}° → ${mod(rot[4], 360)}° konumuna gelir${renk ? ", rengi de değişir (beyaz ↔ siyah)" : ""}.`], S));
  }

  // 3–4: üç özelliğin farklı uzunlukta döngüsü
  for (const { sek, dolgu, adim } of [
    { sek: ["daire", "kare", "ucgen", "baklava"], dolgu: ["k", "w", "g"] as Dolgu[], adim: 90 },
    { sek: ["kare", "ucgen", "besgen"], dolgu: ["k", "w"] as Dolgu[], adim: 45 },
  ]) {
    no++;
    const h = (i: number): SekilHucre => ({ t: sek[i % sek.length], dolgu: dolgu[i % dolgu.length], rot: adim * i }) as SekilHucre;
    const d = h(4);
    const yan: Hucre[] = [
      { ...d, dolgu: baskaDolgu(d.dolgu) },
      { ...h(3), dolgu: d.dolgu, rot: d.rot },
      { ...h(5), dolgu: d.dolgu, rot: d.rot + adim },
    ];
    out.push(serisoru(no, [0, 1, 2, 3].map(h), d, yan,
      [`1) Şekil döngüsü ${sek.length} uzunluğunda: ${sek.map((x) => SEK_AD[x]).join(" → ")}.`,
        `2) Renk döngüsü ${dolgu.length} uzunluğunda: ${dolgu.map((x) => DOLGU_AD[x]).join(" → ")}; döngüler farklı uzunlukta olduğu için ayrı izlenir.`,
        `3) Her adımda ${adim}° dönüş vardır. 5. adım: ${SEK_AD[d.t]}, ${DOLGU_AD[d.dolgu]}, ${mod(d.rot, 360)}°.`], S));
  }

  // 5–6: nokta dizileri
  for (const { s, kural } of [{ s: [1, 3, 6, 10, 15], kural: "üçgen sayılar: +2, +3, +4, +5" }, { s: [1, 2, 4, 8, 16], kural: "her adımda 2 ile çarpılır" }]) {
    no++;
    const dogru: Hucre = { t: "nokta", n: s[4] };
    out.push(serisoru(no, s.slice(0, 4).map((n) => ({ t: "nokta", n }) as Hucre), dogru, [s[4] - 1, s[4] + 2, s[4] - 3].map((n) => ({ t: "nokta", n }) as Hucre),
      [`1) Nokta sayıları ${s.slice(0, 4).join(", ")}, ?: ${kural}.`, `2) Sıradaki sayı ${s[4]}.`], S));
  }

  // 7–8: 3×3 nokta tablosu (satır kuralı)
  for (const { satirlar, kural, f } of [
    { satirlar: [[2, 3], [3, 1], [4, 2]], kural: "üçüncü hücre = birinci + 2 × ikinci", f: (a: number, b: number) => a + 2 * b },
    { satirlar: [[2, 3], [1, 5], [3, 4]], kural: "üçüncü hücre = birinci × ikinci", f: (a: number, b: number) => a * b },
  ]) {
    no++;
    const tablo: Hucre[][] = satirlar.map(([a, b]) => [{ t: "nokta", n: a }, { t: "nokta", n: b }, { t: "nokta", n: f(a, b) }] as Hucre[]);
    const dogru = (tablo[2][2] as { n: number }).n;
    const yan: Hucre[] = [dogru - 1, dogru + 2, dogru + 4].map((n) => ({ t: "nokta", n }) as Hucre);
    const konum = (no * 3 + 2) % 4;
    const sirali = yerlestir<Hucre>({ t: "nokta", n: dogru }, yan, konum);
    const lines = [
      `1) Satırları incele: ${satirlar.slice(0, 2).map(([a, b]) => `(${a}, ${b}, ${f(a, b)})`).join(", ")} → ${kural}.`,
      `2) Son satır: ${satirlar[2][0]} ve ${satirlar[2][1]} → ${dogru}.`,
      `3) Doğru seçenek ${HARF[konum]}.`,
      ...yan.map((h, j) => `✗ ${HARF.filter((_, ix) => ix !== konum)[j]} → ${(h as { n: number }).n} nokta; kurala göre ${dogru} olmalı.`),
    ];
    out.push(gorselSoru(`Örüntü ${no}. 3×3 tabloda her satırdaki kural aynıdır. Soru işareti yerine hangi seçenek gelmelidir?`, konum, lines.join("\n"), matrisSvg(tablo, 2, 2, sirali)));
  }

  // 9–10: ok/şekil matrisleri
  const mats: { ad: string; h: (i: number, j: number) => Hucre; mi: number; mj: number; kural: string }[] = [
    { ad: "ok", mi: 2, mj: 2, kural: "ok her sütunda 90° döner, her satır başında 45° ilerler; renk her satırda ve sütunda bir kez tekrarlanır", h: (i, j) => ({ t: "ok", dolgu: (["k", "w", "g"] as Dolgu[])[(i + 2 * j) % 3], rot: 45 * i + 90 * j }) },
    { ad: "şekil", mi: 1, mj: 2, kural: "şekil her satır ve sütunda bir kez geçer; ok/üçgen yönü (i+j) × 90° döner; renk sütuna göre sabittir", h: (i, j) => ({ t: (["ucgen", "kare", "baklava"] as const)[(i + j) % 3], dolgu: (["k", "w", "g"] as Dolgu[])[j], rot: ((i + j) % 3) * 90 }) },
  ];
  for (const { h, mi, mj, kural } of mats) {
    no++;
    const t: Hucre[][] = [0, 1, 2].map((i) => [0, 1, 2].map((j) => h(i, j)));
    const d = t[mi][mj] as SekilHucre;
    const yan: Hucre[] = [
      { ...d, rot: d.rot + 90 },
      { ...d, dolgu: baskaDolgu(d.dolgu) },
      { ...d, rot: d.rot + 180, dolgu: baskaDolgu(d.dolgu, "g") },
    ];
    if (!farkli([d, ...yan])) throw new Error(`Örüntü ${no}: seçenekler farklı değil`);
    const konum = (no * 3 + 2) % 4;
    const sirali = yerlestir<Hucre>(d, yan, konum);
    const lines = [
      `1) Kural: ${kural}.`,
      `2) Eksik hücre (${mi + 1}. satır, ${mj + 1}. sütun): ${SEK_AD[d.t]}, ${DOLGU_AD[d.dolgu]}, ${mod(d.rot, 360)}° dönmüş.`,
      `3) Doğru seçenek ${HARF[konum]}.`,
      ...yan.map((x, j) => `✗ ${HARF.filter((_, ix) => ix !== konum)[j]} → ${nedenYanlis(d, x)}.`),
    ];
    out.push(gorselSoru(`Örüntü ${no}. 3×3 tabloda şekillerin yönü ve rengi bir kurala göre değişir. Soru işareti yerine hangi seçenek gelmelidir?`, konum, lines.join("\n"), matrisSvg(t, mi, mj, sirali)));
  }
  return orta(out);
}
