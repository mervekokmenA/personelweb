import type { QuizQuestion } from "../../../types";
import { cozumBicimi } from "../soru";

/* ===================== Ortak çizim araçları ===================== */
export type Pt = [number, number];
export const HARF = ["A", "B", "C", "D"];
const INK = "#2b2b2b";
const KAGIT = "#f1e3b5";

const sv = (w: number, h: number, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="sans-serif">${body}</svg>`;
export const r2 = (n: number) => Math.round(n * 1000) / 1000;

/** Şekil dizisini karıştırmadan, doğru cevabı (i) konumuna koyar; öteki yanlışlar sırayla doldurulur. */
export function yerlestir<T>(dogru: T, yanlis: T[], konum: number): T[] {
  const out: T[] = [];
  let yi = 0;
  for (let i = 0; i < 4; i++) out.push(i === konum ? dogru : yanlis[yi++]);
  return out;
}

export function gorselSoru(q: string, konum: number, aciklama: string, figure: string): QuizQuestion {
  const qq: QuizQuestion = { q, options: HARF, answer: konum, figure };
  qq.explain = cozumBicimi(qq, aciklama);
  return qq;
}

/* ===================== 7. Kâğıt katlama ve delme/kesme ===================== */
export interface Sekil { tip: "c" | "p"; c?: Pt; r?: number; pts?: Pt[] }
export interface Kat { eksen: "x" | "y" | "d" | "a"; c: number }

const yansit = (p: Pt, f: Kat): Pt => (f.eksen === "x" ? [2 * f.c - p[0], p[1]] : f.eksen === "y" ? [p[0], 2 * f.c - p[1]] : f.eksen === "d" ? [p[1], p[0]] : [f.c - p[1], f.c - p[0]]);
const sekilYansit = (s: Sekil, f: Kat): Sekil => (s.tip === "c" ? { ...s, c: yansit(s.c!, f) } : { ...s, pts: s.pts!.map((p) => yansit(p, f)) });
const ac = (sekiller: Sekil[], katlar: Kat[]): Sekil[] => {
  let cur = sekiller;
  for (let i = katlar.length - 1; i >= 0; i--) cur = [...cur, ...cur.map((s) => sekilYansit(s, katlar[i]))];
  return cur;
};
const oz = (s: Sekil): string =>
  s.tip === "c" ? `c${r2(s.c![0])},${r2(s.c![1])}` : "p" + s.pts!.map((p) => `${r2(p[0])},${r2(p[1])}`).sort().join(";");
const kume = (l: Sekil[]): string => [...new Set(l.map(oz))].sort().join("|");

function sekilSvg(s: Sekil, ox: number, oy: number, k: number): string {
  if (s.tip === "c") return `<circle cx="${r2(ox + s.c![0] * k)}" cy="${r2(oy + s.c![1] * k)}" r="${r2((s.r ?? 0.045) * k)}" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`;
  return `<polygon points="${s.pts!.map((p) => `${r2(ox + p[0] * k)},${r2(oy + p[1] * k)}`).join(" ")}" fill="#fff" stroke="${INK}" stroke-width="1.2"/>`;
}

type Poly = Pt[];
const KARE: Poly = [[0, 0], [1, 0], [1, 1], [0, 1]];
/** Katlamada kâğıdın kalan tarafını belirleyen doğrusal işlev: g ≤ 0 kalan taraftır. */
const gk = (f: Kat, p: Pt): number => (f.eksen === "x" ? p[0] - f.c : f.eksen === "y" ? p[1] - f.c : f.eksen === "d" ? p[1] - p[0] : p[0] + p[1] - f.c);

function kirp(poly: Poly, f: Kat, isaret: 1 | -1): Poly {
  const out: Poly = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const ga = isaret * gk(f, a), gb = isaret * gk(f, b);
    if (ga <= 1e-9) out.push(a);
    if ((ga < -1e-9 && gb > 1e-9) || (ga > 1e-9 && gb < -1e-9)) {
      const t = ga / (ga - gb);
      out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]);
    }
  }
  return out;
}
const sonrakiBolge = (b: Poly, f: Kat): Poly => kirp(b, f, 1);
const merkez = (poly: Poly): Pt => [poly.reduce((s, q) => s + q[0], 0) / poly.length, poly.reduce((s, q) => s + q[1], 0) / poly.length];
const alan2 = (poly: Poly) => poly.reduce((s, q, i) => s + q[0] * poly[(i + 1) % poly.length][1] - poly[(i + 1) % poly.length][0] * q[1], 0);

/** Doğru parçasını dışbükey çokgene kırpar (Cyrus–Beck). */
function kirpSegment(p0: Pt, p1: Pt, poly: Poly): [Pt, Pt] | null {
  const sgn = alan2(poly) >= 0 ? 1 : -1;
  let t0 = 0, t1 = 1;
  const d: Pt = [p1[0] - p0[0], p1[1] - p0[1]];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const nx = -(b[1] - a[1]) * sgn, ny = (b[0] - a[0]) * sgn; // içeri bakan normal
    const num = nx * (p0[0] - a[0]) + ny * (p0[1] - a[1]);
    const den = nx * d[0] + ny * d[1];
    if (Math.abs(den) < 1e-12) { if (num < -1e-9) return null; continue; }
    const t = -num / den;
    if (den > 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t);
    if (t0 > t1) return null;
  }
  return [[p0[0] + t0 * d[0], p0[1] + t0 * d[1]], [p0[0] + t1 * d[0], p0[1] + t1 * d[1]]];
}

function icinde(poly: Poly, q: Pt): boolean {
  const sgn = alan2(poly) >= 0 ? 1 : -1;
  return poly.every((a, i) => {
    const b = poly[(i + 1) % poly.length];
    return sgn * ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0])) >= -1e-9;
  });
}

const YON: Record<Kat["eksen"], string> = { x: "sağ kısım sola", y: "alt kısım üste", d: "sol alt üçgen sağ üste", a: "sağ alt köşe sol üste" };

function bolgeSvg(b: Poly, ox: number, oy: number, k: number, kat: Kat | null): string {
  const pt = (q: Pt) => `${r2(ox + q[0] * k)},${r2(oy + q[1] * k)}`;
  let s = `<polygon points="${b.map(pt).join(" ")}" fill="${KAGIT}" stroke="${INK}" stroke-width="1.5"/>`;
  if (kat) {
    const xs = b.map((q) => q[0]), ys = b.map((q) => q[1]);
    const [xa, xb, ya, yb] = [Math.min(...xs) - 1, Math.max(...xs) + 1, Math.min(...ys) - 1, Math.max(...ys) + 1];
    const uc: [Pt, Pt] = kat.eksen === "x" ? [[kat.c, ya], [kat.c, yb]] : kat.eksen === "y" ? [[xa, kat.c], [xb, kat.c]] : kat.eksen === "d" ? [[xa, xa], [xb, xb]] : [[kat.c - ya, ya], [kat.c - yb, yb]];
    const seg = kirpSegment(uc[0], uc[1], b);
    if (seg) {
      const [a, c2] = seg;
      const dx = c2[0] - a[0], dy = c2[1] - a[1], L = Math.hypot(dx, dy) || 1;
      const e = 5 / k;
      const A: Pt = [a[0] - (dx / L) * e, a[1] - (dy / L) * e], B: Pt = [c2[0] + (dx / L) * e, c2[1] + (dy / L) * e];
      s += `<line x1="${r2(ox + A[0] * k)}" y1="${r2(oy + A[1] * k)}" x2="${r2(ox + B[0] * k)}" y2="${r2(oy + B[1] * k)}" stroke="#c0392b" stroke-width="1.6" stroke-dasharray="5 3"/>`;
    }
    // Katlanan kısım: ok, o kısmın ağırlık merkezinden katlandığı yere doğru çizilir.
    const kalkan = kirp(b, kat, -1);
    if (kalkan.length >= 3) {
      const m = merkez(kalkan), h = yansit(m, kat);
      s += `<line x1="${r2(ox + m[0] * k)}" y1="${r2(oy + m[1] * k)}" x2="${r2(ox + h[0] * k)}" y2="${r2(oy + h[1] * k)}" stroke="#1f5fbf" stroke-width="2.2" marker-end="url(#ok)"/>`;
    }
    s += `<text x="${r2(ox + k / 2)}" y="${r2(oy + k + 14)}" font-size="9.5" text-anchor="middle" fill="#1f5fbf">${YON[kat.eksen]}</text>`;
  }
  return s;
}

function yanlislar(sekiller: Sekil[], katlar: Kat[]): { aday: Sekil[]; neden: string }[] {
  const L: { aday: Sekil[]; neden: string }[] = [];
  // 1) Son açılan katlamanın yansıması unutulmuş
  L.push({ aday: ac(sekiller, katlar.slice(1)), neden: "ilk katlamanın yansıması (en son açılan kat) unutulmuş" });
  // 2) İlk açılan katlamanın yansıması unutulmuş
  L.push({ aday: ac(sekiller, katlar.slice(0, -1)), neden: "son katlamanın yansıması (ilk açılan kat) unutulmuş" });
  // 3) Yansıma yerine kaydırma (öteleme)
  const oteleme = (s: Sekil, d: Pt): Sekil => (s.tip === "c" ? { ...s, c: [s.c![0] + d[0], s.c![1] + d[1]] as Pt } : { ...s, pts: s.pts!.map((p) => [p[0] + d[0], p[1] + d[1]] as Pt) });
  const son = katlar[katlar.length - 1];
  const d: Pt = son.eksen === "x" ? [son.c, 0] : son.eksen === "y" ? [0, son.c] : [0.2, 0.2];
  L.push({ aday: [...ac(sekiller, katlar.slice(0, -1)), ...ac(sekiller, katlar.slice(0, -1)).map((s) => oteleme(s, d))], neden: "yansıma yerine şekil kaydırılmış (ayna görüntüsü alınmamış)" });
  // 4) Eksen karıştırılmış (x ↔ y)
  const sw = (f: Kat): Kat => (f.eksen === "x" ? { eksen: "y", c: f.c } : f.eksen === "y" ? { eksen: "x", c: f.c } : f);
  L.push({ aday: ac(sekiller, katlar.map(sw)), neden: "katlama çizgilerinin yönü karıştırılmış (dikey ↔ yatay)" });
  // 5) Merkeze göre 180° döndürme
  const don = (s: Sekil): Sekil => (s.tip === "c" ? { ...s, c: [1 - s.c![0], 1 - s.c![1]] as Pt } : { ...s, pts: s.pts!.map((p) => [1 - p[0], 1 - p[1]] as Pt) });
  const base = ac(sekiller, katlar);
  L.push({ aday: [...sekiller, ...base.filter((_, i) => i % 2 === 1).map(don)], neden: "yansıma yerine döndürme uygulanmış" });
  // 5b) Katlama çizgisi yanlış yerde alınmış
  L.push({ aday: ac(sekiller, katlar.map((f) => (f.eksen === "d" ? f : { ...f, c: f.c * 0.7 }))), neden: "yansıma çizgisi kâğıdın ortasında değil, yanlış bir yerde alınmış" });
  // 5c) Bir yöndeki katlama yok sayılmış
  L.push({ aday: ac(sekiller, katlar.filter((f) => f.eksen !== "y")), neden: "yatay katlamanın yansıması yok sayılmış" });
  L.push({ aday: ac(sekiller, katlar.filter((f) => f.eksen !== "x")), neden: "dikey katlamanın yansıması yok sayılmış" });
  // 5d) Katlama türü karıştırılmış: ayna ekseni olarak ortadaki dikey/yatay çizgi alınmış
  L.push({ aday: [...sekiller, ...sekiller.map((sh) => sekilYansit(sh, { eksen: "x", c: 0.5 }))], neden: "yansıma, katlama çizgisi yerine kâğıdın ortasındaki dikey çizgiye göre alınmış" });
  L.push({ aday: [...sekiller, ...sekiller.map((sh) => sekilYansit(sh, { eksen: "y", c: 0.5 }))], neden: "yansıma, katlama çizgisi yerine kâğıdın ortasındaki yatay çizgiye göre alınmış" });
  // 6) Fazladan merkez deliği
  L.push({ aday: [...base, { tip: "c", c: [0.5, 0.5], r: 0.045 }], neden: "olmayan bir şekil eklenmiş" });
  return L;
}

export interface KatlamaOrnek { katlar: Kat[]; sekiller: Sekil[]; kesme: boolean }

export function katlamaSorusu(i: number, o: KatlamaOrnek): QuizQuestion {
  const dogru = ac(o.sekiller, o.katlar);
  const dKey = kume(dogru);
  const ayri: { aday: Sekil[]; neden: string }[] = [];
  const goruldu = new Set([dKey]);
  const icinde = (l: Sekil[]) => l.every((sh) => (sh.tip === "c" ? [sh.c!] : sh.pts!).every(([x, y]) => x >= -0.001 && x <= 1.001 && y >= -0.001 && y <= 1.001));
  for (const y of yanlislar(o.sekiller, o.katlar)) {
    if (!icinde(y.aday)) continue;
    const k = kume(y.aday);
    if (!goruldu.has(k)) { goruldu.add(k); ayri.push(y); }
  }
  if (ayri.length < 3) throw new Error(`Kâğıt katlama ${i}: yeterli farklı yanlış seçenek yok (${ayri.length})`);
  const konum = (i * 3 + 1) % 4;
  const yan = ayri.slice(0, 3);
  const siralama: ({ aday: Sekil[]; neden: string } | null)[] = yerlestir<{ aday: Sekil[]; neden: string } | null>(null, yan, konum);

  // Üst şerit: katlama aşamaları
  const K = 78, gap = 34, px = 14, py0 = 30;
  let b: Poly = KARE;
  let s = "";
  const adim = o.katlar.length + 1;
  for (let a = 0; a < adim; a++) {
    const ox = px + a * (K + gap), oy = py0;
    const kat = a < o.katlar.length ? o.katlar[a] : null;
    s += bolgeSvg(b, ox, oy, K, kat);
    s += `<text x="${ox + K / 2}" y="${py0 - 12}" font-size="11" text-anchor="middle" fill="#444">${a < o.katlar.length ? `${a + 1}. katlama` : o.kesme ? "Kesme" : "Delme"}</text>`;
    if (a === o.katlar.length) o.sekiller.forEach((sh) => (s += sekilSvg(sh, ox, oy, K)));
    if (a < o.katlar.length) {
      s += `<text x="${ox + K + gap / 2}" y="${py0 + K / 2 + 5}" font-size="18" text-anchor="middle" fill="#555">→</text>`;
      b = sonrakiBolge(b, o.katlar[a]);
    }
  }
  const W = Math.max(px * 2 + adim * K + (adim - 1) * gap, 4 * 96 + 20);
  // Alt şerit: seçenekler
  const C = 78, cy = py0 + K + 40;
  const cx0 = (W - (4 * C + 3 * 18)) / 2;
  siralama.forEach((sec, j) => {
    const ox = cx0 + j * (C + 18);
    s += `<rect x="${ox}" y="${cy}" width="${C}" height="${C}" fill="${KAGIT}" stroke="${INK}" stroke-width="1.5"/>`;
    (sec ? sec.aday : dogru).forEach((sh) => (s += sekilSvg(sh, ox, cy, C)));
    s += `<text x="${ox + C / 2}" y="${cy + C + 16}" font-size="13" font-weight="700" text-anchor="middle" fill="#222">${HARF[j]}</text>`;
  });
  const H = cy + C + 26;

  const ad = o.kesme ? "kesiliyor" : "deliniyor";
  const q = `Kâğıt Katlama ${i}. Kare şeklinde bir kâğıt şekildeki gibi katlanıp ${ad} (kırmızı kesik çizgi katlama çizgisi, mavi ok katlanan kısmın gideceği yöndür). Kâğıt tamamen açıldığında hangi seçenek elde edilir?`;

  // Açıklama
  const adlar = o.katlar.map((f) => (f.eksen === "x" ? "dikey" : f.eksen === "y" ? "yatay" : f.eksen === "d" ? "çapraz" : "ters çapraz"));
  const lines: string[] = [];
  lines.push(`1) Kâğıdı ters sırayla aç: önce ${o.katlar.length}. katlamayı, en son 1. katlamayı. Her açılışta şekil katlama çizgisine göre aynalanır (yansıması eklenir).`);
  let cur = o.sekiller;
  for (let t = o.katlar.length - 1; t >= 0; t--) {
    cur = [...cur, ...cur.map((sh) => sekilYansit(sh, o.katlar[t]))];
    lines.push(`${o.katlar.length - t + 1}) ${t + 1}. katlama (${adlar[t]}) açılınca ${cur.length} şekil olur.`);
  }
  lines.push(`${o.katlar.length + 2}) Sonuç: toplam ${dogru.length} ${o.kesme ? "kesik" : "delik"}; doğru görünüm ${HARF[konum]} seçeneğidir.`);
  yan.forEach((y, j) => {
    const harf = HARF.filter((_, ix) => ix !== konum)[j];
    lines.push(`✗ ${harf} → ${y.neden}.`);
  });
  return gorselSoru(q, konum, lines.join("\n"), sv(W, H, `<defs><marker id="ok" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#1f5fbf"/></marker></defs>` + s));
}

const D = 0.045;
export const c = (x: number, y: number, r = D): Sekil => ({ tip: "c", c: [x, y], r });
export const p = (...pts: Pt[]): Sekil => ({ tip: "p", pts });

const KATLAMA: KatlamaOrnek[] = [
  { katlar: [{ eksen: "x", c: 0.5 }], sekiller: [c(0.2, 0.35)], kesme: false },
  { katlar: [{ eksen: "y", c: 0.5 }], sekiller: [p([0.55, 0.1], [0.8, 0.1], [0.8, 0.3])], kesme: true },
  { katlar: [{ eksen: "x", c: 0.5 }, { eksen: "y", c: 0.5 }], sekiller: [c(0.15, 0.32)], kesme: false },
  { katlar: [{ eksen: "x", c: 0.5 }, { eksen: "y", c: 0.5 }], sekiller: [p([0.5, 0.5], [0.5, 0.28], [0.28, 0.5])], kesme: true },
  { katlar: [{ eksen: "x", c: 0.5 }, { eksen: "y", c: 0.5 }], sekiller: [c(0.12, 0.12), c(0.36, 0.3)], kesme: false },
  { katlar: [{ eksen: "x", c: 0.5 }, { eksen: "x", c: 0.25 }], sekiller: [c(0.1, 0.4)], kesme: false },
  { katlar: [{ eksen: "x", c: 0.5 }, { eksen: "y", c: 0.5 }, { eksen: "d", c: 0 }], sekiller: [c(0.38, 0.14)], kesme: false },
  { katlar: [{ eksen: "y", c: 0.5 }, { eksen: "x", c: 0.5 }], sekiller: [p([0.1, 0.08], [0.3, 0.08], [0.1, 0.28])], kesme: true },
  { katlar: [{ eksen: "x", c: 0.5 }, { eksen: "y", c: 0.5 }, { eksen: "d", c: 0 }], sekiller: [p([0.2, 0.05], [0.42, 0.05], [0.42, 0.27])], kesme: true },
  { katlar: [{ eksen: "y", c: 0.5 }, { eksen: "y", c: 0.25 }], sekiller: [c(0.7, 0.1)], kesme: false },
  { katlar: [{ eksen: "x", c: 0.5 }, { eksen: "y", c: 0.5 }], sekiller: [p([0.15, 0.15], [0.3, 0.15], [0.3, 0.3], [0.15, 0.3]), c(0.4, 0.08)], kesme: true },
  { katlar: [{ eksen: "d", c: 0 }], sekiller: [p([0.6, 0.1], [0.9, 0.1], [0.9, 0.4])], kesme: true },
  { katlar: [{ eksen: "y", c: 0.5 }, { eksen: "x", c: 0.5 }, { eksen: "x", c: 0.25 }], sekiller: [c(0.08, 0.3, 0.04)], kesme: false },
  { katlar: [{ eksen: "x", c: 0.5 }, { eksen: "y", c: 0.5 }, { eksen: "d", c: 0 }], sekiller: [c(0.4, 0.1), p([0.25, 0.12], [0.32, 0.12], [0.32, 0.2])], kesme: true },
  { katlar: [{ eksen: "x", c: 0.5 }, { eksen: "y", c: 0.5 }], sekiller: [p([0.05, 0.05], [0.25, 0.05], [0.05, 0.25]), c(0.33, 0.33)], kesme: true },
];

/** Şekillerin son (katlanmış) bölgenin içinde kaldığını doğrular. */
export function katlamaKontrol(o: KatlamaOrnek, ad: string): void {
  let b: Poly = KARE;
  for (const f of o.katlar) b = sonrakiBolge(b, f);
  for (const sh of o.sekiller) for (const q of sh.tip === "c" ? [sh.c!] : sh.pts!) if (!icinde(b, q)) throw new Error(`${ad}: şekil katlanmış bölgenin dışında`);
}

export function katlama(): QuizQuestion[] {
  // Her örnek: şekiller son (katlanmış) bölgede ve katlama çizgilerini aşmaz.
  KATLAMA.forEach((o, i) => {
    let b: Poly = KARE;
    for (const f of o.katlar) b = sonrakiBolge(b, f);
    for (const sh of o.sekiller) for (const q of sh.tip === "c" ? [sh.c!] : sh.pts!) if (!icinde(b, q)) throw new Error(`Katlama ${i + 1}: şekil katlanmış bölgenin dışında`);
  });
  return KATLAMA.map((o, i) => katlamaSorusu(i + 1, o));
}

/* ===================== 8. Şekil örüntüleri ===================== */
export type Dolgu = "k" | "w" | "g";
export type Hucre =
  | { t: "ok" | "ucgen" | "kare" | "daire" | "baklava" | "besgen"; dolgu: Dolgu; rot: number }
  | { t: "nokta"; n: number };

const DOLGU: Record<Dolgu, string> = { k: "#2b2b2b", w: "#ffffff", g: "#b5b5b5" };

export function hucreSvg(h: Hucre, ox: number, oy: number, B: number): string {
  const cx = ox + B / 2, cy = oy + B / 2;
  let s = `<rect x="${ox}" y="${oy}" width="${B}" height="${B}" fill="#fff" stroke="#999" stroke-width="1"/>`;
  if (h.t === "nokta") {
    for (let i = 0; i < h.n; i++) {
      const gx = i % 4, gy = Math.floor(i / 4);
      s += `<circle cx="${r2(ox + 12 + gx * ((B - 24) / 3))}" cy="${r2(oy + 12 + gy * ((B - 24) / 3))}" r="5" fill="${INK}"/>`;
    }
    return s;
  }
  const k = B / 80;
  const T = `transform="rotate(${h.rot} ${cx} ${cy})"`;
  const f = `fill="${DOLGU[h.dolgu]}" stroke="${INK}" stroke-width="1.6"`;
  const pt = (pts: Pt[]) => pts.map(([x, y]) => `${r2(ox + x * k)},${r2(oy + y * k)}`).join(" ");
  if (h.t === "ok") s += `<polygon points="${pt([[40, 10], [60, 38], [48, 38], [48, 70], [32, 70], [32, 38], [20, 38]])}" ${f} ${T}/>`;
  else if (h.t === "ucgen") s += `<polygon points="${pt([[40, 12], [66, 62], [14, 62]])}" ${f} ${T}/>`;
  else if (h.t === "kare") s += `<rect x="${r2(ox + 18 * k)}" y="${r2(oy + 18 * k)}" width="${r2(44 * k)}" height="${r2(44 * k)}" ${f} ${T}/>`;
  else if (h.t === "daire") s += `<circle cx="${cx}" cy="${cy}" r="${r2(24 * k)}" ${f}/>`;
  else if (h.t === "baklava") s += `<polygon points="${pt([[40, 12], [66, 40], [40, 68], [14, 40]])}" ${f} ${T}/>`;
  else s += `<polygon points="${pt([[40, 12], [66, 31], [56, 62], [24, 62], [14, 31]])}" ${f} ${T}/>`;
  return s;
}
const hOz = (h: Hucre): string => (h.t === "nokta" ? `n${h.n}` : `${h.t}|${h.dolgu}|${((h.rot % 360) + 360) % 360}|`);
export const farkli = (a: Hucre[]) => new Set(a.map(hOz)).size === a.length;

const Bk = 74;
export function seriSvg(goster: Hucre[], aday: Hucre[], konum: number): string {
  const n = goster.length + 1;
  const gx = 12, top = 28, gap = 8;
  const W = Math.max(gx * 2 + n * Bk + (n - 1) * gap, 4 * 92 + 40);
  let s = `<text x="${gx}" y="18" font-size="11" fill="#444">Örüntü:</text>`;
  goster.forEach((h, i) => (s += hucreSvg(h, gx + i * (Bk + gap), top, Bk)));
  const qx = gx + goster.length * (Bk + gap);
  s += `<rect x="${qx}" y="${top}" width="${Bk}" height="${Bk}" fill="#f6f6f6" stroke="#999" stroke-dasharray="4 3"/><text x="${qx + Bk / 2}" y="${top + Bk / 2 + 10}" font-size="30" text-anchor="middle" fill="#555">?</text>`;
  const cy = top + Bk + 36;
  const cx0 = (W - (4 * Bk + 3 * 18)) / 2;
  s += `<text x="${gx}" y="${cy - 8}" font-size="11" fill="#444">Seçenekler:</text>`;
  aday.forEach((h, j) => {
    const ox = cx0 + j * (Bk + 18);
    s += hucreSvg(h, ox, cy, Bk) + `<text x="${ox + Bk / 2}" y="${cy + Bk + 16}" font-size="13" font-weight="700" text-anchor="middle" fill="#222">${HARF[j]}</text>`;
  });
  return sv(W, cy + Bk + 26, s);
}

export function matrisSvg(hucreler: Hucre[][], mi: number, mj: number, aday: Hucre[]): string {
  const gx = 20, top = 26, gap = 6;
  const W = 4 * 92 + 40;
  let s = `<text x="${gx}" y="18" font-size="11" fill="#444">3×3 tablo:</text>`;
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const ox = gx + j * (Bk + gap), oy = top + i * (Bk + gap);
    if (i === mi && j === mj) s += `<rect x="${ox}" y="${oy}" width="${Bk}" height="${Bk}" fill="#f6f6f6" stroke="#999" stroke-dasharray="4 3"/><text x="${ox + Bk / 2}" y="${oy + Bk / 2 + 10}" font-size="30" text-anchor="middle" fill="#555">?</text>`;
    else s += hucreSvg(hucreler[i][j], ox, oy, Bk);
  }
  const cy = top + 3 * (Bk + gap) + 24;
  const cx0 = (W - (4 * Bk + 3 * 18)) / 2;
  s += `<text x="${gx}" y="${cy - 8}" font-size="11" fill="#444">Seçenekler:</text>`;
  aday.forEach((h, j) => {
    const ox = cx0 + j * (Bk + 18);
    s += hucreSvg(h, ox, cy, Bk) + `<text x="${ox + Bk / 2}" y="${cy + Bk + 16}" font-size="13" font-weight="700" text-anchor="middle" fill="#222">${HARF[j]}</text>`;
  });
  return sv(W, cy + Bk + 26, s);
}

export const DOLGU_AD: Record<Dolgu, string> = { k: "siyah", w: "beyaz", g: "gri" };
export const SEK_AD: Record<string, string> = { ok: "ok", ucgen: "üçgen", kare: "kare", daire: "daire", baklava: "baklava", besgen: "beşgen" };

export function serisoru(i: number, goster: Hucre[], dogru: Hucre, yan: Hucre[], aciklama: string[], sorumetni: string): QuizQuestion {
  const aday = [dogru, ...yan];
  if (!farkli(aday)) throw new Error(`Örüntü ${i}: seçenekler birbirinden farklı değil`);
  const konum = (i * 3 + 2) % 4;
  const sirali = yerlestir<Hucre>(dogru, yan, konum);
  const letters = HARF.filter((_, ix) => ix !== konum);
  const lines = [...aciklama, `${aciklama.length + 1}) Doğru seçenek ${HARF[konum]}.`, ...yan.map((h, j) => `✗ ${letters[j]} → ${nedenYanlis(dogru, h)}.`)];
  return gorselSoru(`Örüntü ${i}. ${sorumetni}`, konum, lines.join("\n"), seriSvg(goster, sirali, konum));
}

export function nedenYanlis(d: Hucre, y: Hucre): string {
  if (d.t === "nokta" && y.t === "nokta") return `nokta sayısı ${y.n} (kurala göre ${d.n} olmalı)`;
  if (d.t !== "nokta" && y.t !== "nokta") {
    const n: string[] = [];
    if (d.t !== y.t) n.push(`şekil ${SEK_AD[y.t]} (olması gereken ${SEK_AD[d.t]})`);
    if (d.dolgu !== y.dolgu) n.push(`renk ${DOLGU_AD[y.dolgu]} (olması gereken ${DOLGU_AD[d.dolgu]})`);
    if (((d.rot % 360) + 360) % 360 !== ((y.rot % 360) + 360) % 360) n.push(`dönüş ${((y.rot % 360) + 360) % 360}° (olması gereken ${((d.rot % 360) + 360) % 360}°)`);
    return n.join(", ");
  }
  return "kurala uymuyor";
}

export const mod = (a: number, n: number) => ((a % n) + n) % n;

export function oruntu(): QuizQuestion[] {
  const out: QuizQuestion[] = [];
  const S = "Soru işareti yerine hangi seçenek gelmelidir?";
  let no = 0;

  // 1–4: dönen ok (bazılarında renk de değişir)
  const donen: { r0: number; adim: number; renk: boolean }[] = [
    { r0: 0, adim: 45, renk: false }, { r0: 90, adim: 90, renk: false }, { r0: 0, adim: 135, renk: true }, { r0: 270, adim: -45, renk: true },
  ];
  for (const { r0, adim, renk } of donen) {
    no++;
    const seq: Hucre[] = Array.from({ length: 5 }, (_, i) => ({ t: "ok", dolgu: renk && i % 2 ? "k" : renk ? "w" : "g", rot: r0 + i * adim }) as Hucre);
    const d = seq[4] as Extract<Hucre, { dolgu: Dolgu }>;
    const yan: Hucre[] = [
      { ...d, rot: r0 + 3 * adim }, { ...d, rot: r0 + 5 * adim }, renk ? { ...d, dolgu: d.dolgu === "w" ? "k" : "w" } : { ...d, rot: r0 + 4 * adim + 180 },
    ];
    if (!farkli([d, ...yan])) yan[2] = { ...d, rot: r0 + 4 * adim + 90 };
    out.push(serisoru(no, seq.slice(0, 4), d, yan,
      [`1) Her adımda ok ${Math.abs(adim)}° ${adim > 0 ? "saat yönünde" : "saat yönünün tersine"} döner.`,
        ...(renk ? ["2) Renk her adımda değişir: beyaz → siyah → beyaz …"] : []),
        `${renk ? 3 : 2}) 5. şekil: ${Math.abs(adim)}° daha döndür${renk ? " ve rengi değiştir" : ""} → ${mod(r0 + 4 * adim, 360)}° konumunda ${DOLGU_AD[d.dolgu]} ok.`], S));
  }

  // 5–8: şekil döngüsü + dolgu kuralı
  const dongu: { sek: Hucre["t"][]; dolgu: Dolgu[]; rot: number }[] = [
    { sek: ["daire", "kare", "ucgen"], dolgu: ["k", "w"], rot: 0 },
    { sek: ["ucgen", "baklava", "besgen"], dolgu: ["k", "g", "w"], rot: 0 },
    { sek: ["kare", "daire"], dolgu: ["w", "k", "g"], rot: 45 },
    { sek: ["daire", "ucgen", "kare", "baklava"], dolgu: ["k", "w", "g"], rot: 0 },
  ];
  for (const { sek, dolgu, rot } of dongu) {
    no++;
    const h = (i: number): Hucre => ({ t: sek[i % sek.length] as Exclude<Hucre["t"], "nokta">, dolgu: dolgu[i % dolgu.length], rot: rot * i } as Hucre);
    const seq = [0, 1, 2, 3, 4].map(h);
    const d = seq[4] as Extract<Hucre, { dolgu: Dolgu }>;
    const baska = (a: Dolgu) => (["k", "w", "g"] as Dolgu[]).find((x) => x !== a)!;
    const yan: Hucre[] = [
      { ...d, dolgu: baska(d.dolgu) },
      { ...(h(3) as Extract<Hucre, { dolgu: Dolgu }>), dolgu: d.dolgu, rot: d.rot },
      { ...(h(5) as Extract<Hucre, { dolgu: Dolgu }>), dolgu: baska(d.dolgu), rot: d.rot },
    ];
    out.push(serisoru(no, seq.slice(0, 4), d, yan,
      [`1) Şekiller ${sek.map((x) => SEK_AD[x]).join(" → ")} sırasıyla ${sek.length}'${sek.length === 3 ? "er" : sek.length === 2 ? "şer" : "er"} adımda tekrarlanır.`,
        `2) Renkler ${dolgu.map((x) => DOLGU_AD[x]).join(" → ")} döngüsünde tekrarlanır (şekilden bağımsız bir kural).`,
        ...(rot ? [`3) Her adımda ${rot}° dönüş vardır.`] : []),
        `${rot ? 4 : 3}) 5. adım: şekil ${SEK_AD[d.t]}, renk ${DOLGU_AD[d.dolgu]}${rot ? `, dönüş ${mod(rot * 4, 360)}°` : ""}.`], S));
  }

  // 9–11: nokta sayıları
  const sayac: { s: number[]; kural: string; yan: number[] }[] = [
    { s: [1, 3, 5, 7, 9], kural: "her adımda 2 artar", yan: [8, 10, 11] },
    { s: [2, 3, 5, 8, 13], kural: "Fibonacci: önceki iki terimin toplamı (2+3=5, 3+5=8, 5+8=13)", yan: [11, 12, 14] },
    { s: [1, 2, 4, 7, 11], kural: "artış 1, 2, 3, 4 diye büyür (+1, +2, +3, +4)", yan: [10, 12, 13] },
  ];
  for (const { s, kural, yan } of sayac) {
    no++;
    const d: Hucre = { t: "nokta", n: s[4] };
    out.push(serisoru(no, s.slice(0, 4).map((n) => ({ t: "nokta", n }) as Hucre), d, yan.map((n) => ({ t: "nokta", n }) as Hucre),
      [`1) Nokta sayıları: ${s.slice(0, 4).join(", ")}, ? ; kural: ${kural}.`, `2) Sıradaki sayı ${s[4]}.`], S));
  }

  // 12–15: 3×3 tablo (her satır ve sütunda her şekil ve her renk birer kez)
  const matris: { sek: Exclude<Hucre["t"], "nokta">[]; dolgu: Dolgu[]; mi: number; mj: number }[] = [
    { sek: ["daire", "kare", "ucgen"], dolgu: ["k", "w", "g"], mi: 2, mj: 2 },
    { sek: ["kare", "baklava", "daire"], dolgu: ["g", "k", "w"], mi: 1, mj: 2 },
    { sek: ["ucgen", "daire", "besgen"], dolgu: ["w", "g", "k"], mi: 2, mj: 0 },
    { sek: ["baklava", "ucgen", "kare"], dolgu: ["k", "g", "w"], mi: 0, mj: 1 },
  ];
  for (const { sek, dolgu, mi, mj } of matris) {
    no++;
    const hu = (i: number, j: number): Hucre => ({ t: sek[(i + j) % 3], dolgu: dolgu[(i + 2 * j) % 3], rot: 0 }) as Hucre;
    const t: Hucre[][] = [0, 1, 2].map((i) => [0, 1, 2].map((j) => hu(i, j)));
    const d = t[mi][mj] as Extract<Hucre, { dolgu: Dolgu }>;
    const digerSek = sek.find((x) => x !== d.t && x !== "ucgen" ? true : x !== d.t)!;
    const baskaSek = sek.filter((x) => x !== d.t)[0];
    const baskaDolgu = dolgu.filter((x) => x !== d.dolgu)[0];
    const baskaDolgu2 = dolgu.filter((x) => x !== d.dolgu)[1];
    const yan: Hucre[] = [
      { t: d.t, dolgu: baskaDolgu, rot: 0 } as Hucre,
      { t: baskaSek, dolgu: d.dolgu, rot: 0 } as Hucre,
      { t: sek.filter((x) => x !== d.t)[1], dolgu: baskaDolgu2, rot: 0 } as Hucre,
    ];
    void digerSek;
    const satirSek = [0, 1, 2].filter((j) => j !== mj).map((j) => SEK_AD[(t[mi][j] as Extract<Hucre, { dolgu: Dolgu }>).t]);
    const satirDol = [0, 1, 2].filter((j) => j !== mj).map((j) => DOLGU_AD[(t[mi][j] as Extract<Hucre, { dolgu: Dolgu }>).dolgu]);
    const sutunSek = [0, 1, 2].filter((r) => r !== mi).map((r) => SEK_AD[(t[r][mj] as Extract<Hucre, { dolgu: Dolgu }>).t]);
    const aday = [d, ...yan];
    if (!farkli(aday)) throw new Error(`Örüntü ${no}: seçenekler birbirinden farklı değil`);
    const konum = (no * 3 + 2) % 4;
    const sirali = yerlestir<Hucre>(d, yan, konum);
    const letters = HARF.filter((_, ix) => ix !== konum);
    const lines = [
      "1) Kural: her satırda ve her sütunda her şekil ve her renk bir kez bulunur.",
      `2) Eksik hücrenin satırında ${satirSek.join(" ve ")} şekilleri, ${satirDol.join(" ve ")} renkleri var → eksik: ${SEK_AD[d.t]}, ${DOLGU_AD[d.dolgu]}.`,
      `3) Sütundan kontrol: sütunda ${sutunSek.join(" ve ")} var, ${SEK_AD[d.t]} eksik ✓`,
      `4) Doğru seçenek ${HARF[konum]}.`,
      ...yan.map((h, j) => `✗ ${letters[j]} → ${nedenYanlis(d, h)}; satır/sütunda tekrar olur.`),
    ];
    out.push(gorselSoru(`Örüntü ${no}. 3×3 tabloda her satır ve her sütundaki şekil ve renk kuralı aynıdır. Soru işareti yerine hangi seçenek gelmelidir?`, konum, lines.join("\n"), matrisSvg(t, mi, mj, sirali)));
  }
  return out;
}
