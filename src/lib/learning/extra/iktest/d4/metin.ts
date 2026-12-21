import { fm, gcd, metin, ornekle } from "./ortak";
import type { QuizQuestion } from "../../../types";

/* ===================== 1. Baba–çocuk yaş problemleri (15) ===================== */
function yas(): QuizQuestion[] {
  const out: QuizQuestion[] = [];
  // Tip 1: P = aC; y yıl sonra b katı → baba şimdi kaç yaşında?
  const t1: { C: number; a: number; y: number; b: number; P: number }[] = [];
  for (let C = 6; C <= 16; C++) for (let a = 3; a <= 5; a++) {
    const P = a * C;
    if (P > 58 || P < 30) continue;
    for (let y = 2; y <= 12; y++) { const b = (P + y) / (C + y); if (Number.isInteger(b) && b >= 2 && b < a) t1.push({ C, a, y, b, P }); }
  }
  for (const { C, a, y, b, P } of ornekle(t1, 4)) {
    out.push(metin(
      `Bir babanın yaşı oğlunun yaşının ${a} katıdır. ${y} yıl sonra babanın yaşı oğlunun yaşının ${b} katı olacaktır. Baba şimdi kaç yaşındadır?`,
      String(P), [String(P + y), String(C), String(a * (C + y)), String(P - y)],
      `1) Oğul şimdi x yaşında, baba ${a}x yaşında.
2) ${y} yıl sonra: ${a}x + ${y} = ${b}(x + ${y}).
3) ${a}x + ${y} = ${b}x + ${b * y} → ${a - b}x = ${y * (b - 1)} → x = ${C}.
4) Baba = ${a} × ${C} = ${P}.
5) Kontrol: ${P + y} = ${b} × ${C + y} ✓
✗ ${P + y} → ${y} yıl sonraki yaşı yazmak. ✗ ${C} → oğulun yaşı sorulmamış.`));
  }
  // Tip 2: y yıl önce b katıydı, şimdi a katı → oğul kaç yaşında?
  const t2: { C: number; a: number; y: number; b: number; P: number }[] = [];
  for (let C = 8; C <= 18; C++) for (let a = 3; a <= 5; a++) {
    const P = a * C;
    if (P > 60) continue;
    for (let y = 2; y < C; y++) { const b = (P - y) / (C - y); if (Number.isInteger(b) && b > a && b <= 7) t2.push({ C, a, y, b, P }); }
  }
  for (const { C, a, y, b, P } of ornekle(t2, 3)) {
    out.push(metin(
      `${y} yıl önce bir babanın yaşı oğlunun yaşının ${b} katıydı. Şu an babanın yaşı oğlunun yaşının ${a} katı olduğuna göre oğul kaç yaşındadır?`,
      String(C), [String(C - y), String(C + y), String(P), String(y)],
      `1) Oğul şimdi x yaşında, baba ${a}x yaşında.
2) ${y} yıl önce: ${a}x − ${y} = ${b}(x − ${y}).
3) ${a}x − ${y} = ${b}x − ${b * y} → ${b - a}x = ${y * (b - 1)} → x = ${C}.
4) Kontrol: baba ${P}; ${y} yıl önce ${P - y} = ${b} × ${C - y} ✓
✗ ${C - y} → ${y} yıl önceki yaşı yazmak. ✗ ${P} → babanın yaşı.`));
  }
  // Tip 3: toplam + y yıl sonra b katı → oğul
  const t3: { P: number; C: number; y: number; b: number }[] = [];
  for (let P = 30; P <= 58; P++) for (let C = 5; C <= 16; C++) for (let y = 2; y <= 10; y++) {
    const b = (P + y) / (C + y);
    if (Number.isInteger(b) && b >= 2 && b <= 5 && P > C * 2.2) t3.push({ P, C, y, b });
  }
  for (const { P, C, y, b } of ornekle(t3, 3)) {
    const S = P + C;
    out.push(metin(
      `Bir baba ile oğlunun yaşları toplamı ${S} olup ${y} yıl sonra babanın yaşı oğlunun yaşının ${b} katı olacaktır. Oğul şimdi kaç yaşındadır?`,
      String(C), [String(P), String(C + y), String(S - y), String(C - y)],
      `1) Oğul x yaşında → baba ${S} − x.
2) ${y} yıl sonra: ${S} − x + ${y} = ${b}(x + ${y}).
3) ${S + y} − x = ${b}x + ${b * y} → ${b + 1}x = ${S + y - b * y} → x = ${C}.
4) Baba = ${S} − ${C} = ${P}. Kontrol: ${P + y} = ${b} × ${C + y} ✓
✗ ${P} → babanın yaşı. ✗ ${C + y} → ${y} yıl sonraki oğul yaşı.`));
  }
  // Tip 4: üç kişi (anne, baba, çocuk) toplamı
  for (const [c, d1, d2] of [[8, 26, 3], [11, 28, 4], [13, 25, 2]]) {
    const anne = c + d1, baba = anne + d2, T = c + anne + baba;
    out.push(metin(
      `Anne, babadan ${d2} yaş küçüktür; çocuk ise anneden ${d1} yaş küçüktür. Üçünün yaşları toplamı ${T} olduğuna göre baba kaç yaşındadır?`,
      String(baba), [String(anne), String(c), String(baba + d2), String(T - c - d1)],
      `1) Çocuk c yaşında: anne c + ${d1}, baba c + ${d1} + ${d2} = c + ${d1 + d2}.
2) Toplam: c + (c + ${d1}) + (c + ${d1 + d2}) = ${T} → 3c + ${2 * d1 + d2} = ${T}.
3) 3c = ${T - 2 * d1 - d2} → c = ${c}.
4) Baba = ${c} + ${d1 + d2} = ${baba}. Kontrol: ${c} + ${anne} + ${baba} = ${T} ✓
✗ ${anne} → annenin yaşı. ✗ ${c} → çocuğun yaşı.`));
  }
  // Tip 5: P = C + d ve P = kC + e
  for (const [C, k, d] of [[15, 3, 27], [12, 3, 26]]) {
    const P = C + d, e = P - k * C;
    const ifade = e < 0 ? `${k} katının ${-e} eksiği` : `${k} katının ${e} fazlası`;
    out.push(metin(
      `Bir baba, oğlundan ${d} yaş büyüktür. Babanın yaşı, oğlunun yaşının ${ifade} olduğuna göre baba kaç yaşındadır?`,
      String(P), [String(C), String(P + 2), String(k * C), String(P - 3)],
      `1) Oğul x yaşında: baba x + ${d} ve aynı zamanda ${k}x ${e < 0 ? "−" : "+"} ${Math.abs(e)}.
2) x + ${d} = ${k}x ${e < 0 ? "−" : "+"} ${Math.abs(e)} → ${k - 1}x = ${d - e} → x = ${C}.
3) Baba = ${C} + ${d} = ${P}. Kontrol: ${k} × ${C} ${e < 0 ? "−" : "+"} ${Math.abs(e)} = ${P} ✓
✗ ${C} → oğulun yaşı. ✗ ${k * C} → k katını yaş sanmak.`));
  }
  // Tip 6: anne ve ikiz çocuklar — "anne ikizleri kaç yaşında doğurdu?"
  for (const [c, y, m] of [[1, 7, 3], [4, 7, 2]]) {
    const ikizSonra = 2 * (c + y), M = m * ikizSonra - y, dogum = M - c;
    out.push(metin(
      `Bir annenin ${c} yaşında ikiz çocukları vardır. ${y} yıl sonra annenin yaşı, ikizlerin yaşları toplamının ${m} katı olacaktır. Anne bu ikizleri kaç yaşında doğurmuştur?`,
      String(dogum), [String(M), String(M + y), String(dogum + y), String(dogum - c)],
      `1) ${y} yıl sonra her ikiz ${c + y} yaşında olur; ikizlerin yaşları toplamı 2 × ${c + y} = ${ikizSonra}.
2) O zaman anne ${m} × ${ikizSonra} = ${m * ikizSonra} yaşındadır; şimdi anne ${m * ikizSonra} − ${y} = ${M}.
3) İkizler şimdi ${c} yaşında; anne onları doğururken ${M} − ${c} = ${dogum} yaşındaydı.
4) Kontrol: ${dogum} + ${c} = ${M}; ${y} yıl sonra ${M + y} = ${m} × ${ikizSonra} ✓
✗ ${M} → annenin şimdiki yaşı (doğum yaşı sorulmuş). ✗ ${m * ikizSonra} → ${y} yıl sonraki yaş.`));
  }
  const ik: { c: number; k: number; y: number; m: number; M: number }[] = [];
  for (let c = 3; c <= 9; c++) for (let k = 3; k <= 8; k++) {
    const M = 2 * k * c;
    if (M < 28 || M > 52) continue;
    for (let y = 2; y <= 10; y++) for (let m = 2; m <= 4; m++) if (M + y === m * (2 * c + 2 * y) && m < k && M - c <= 40) ik.push({ c, k, y, m, M });
  }
  for (const { c, k, y, m, M } of ornekle(ik, 2)) {
    const dogum = M - c;
    out.push(metin(
      `Bir annenin ikiz çocukları vardır. Şu an annenin yaşı, ikizlerin yaşları toplamının ${k} katıdır. ${y} yıl sonra annenin yaşı, ikizlerin yaşları toplamının ${m} katı olacaktır. Anne bu ikizleri kaç yaşında doğurmuştur?`,
      String(dogum), [String(M), String(c), String(dogum + y), String(M - 2 * c)],
      `1) Her ikiz şimdi x yaşında: ikizlerin toplamı 2x, anne ${k} × 2x = ${2 * k}x.
2) ${y} yıl sonra: ${2 * k}x + ${y} = ${m}(2x + ${2 * y}) → ${2 * k}x + ${y} = ${2 * m}x + ${2 * m * y}.
3) ${2 * (k - m)}x = ${y * (2 * m - 1)} → x = ${c}. Anne şimdi ${2 * k} × ${c} = ${M}.
4) Doğum yaşı = ${M} − ${c} = ${dogum}. Kontrol: ${M + y} = ${m} × ${2 * (c + y)} ✓
✗ ${M} → annenin şimdiki yaşı. ✗ ${c} → ikizlerin yaşı.`));
  }
  const ic: { c: number; k: number; y: number; m: number; M: number }[] = [];
  for (let c = 5; c <= 12; c++) for (let k = 3; k <= 6; k++) {
    const M = 2 * k * c;
    if (M < 28 || M > 52) continue;
    for (let y = 2; y < c; y++) { const m = (M - y) / (2 * c - 2 * y); if (Number.isInteger(m) && m > k && m <= 9 && M - c <= 40) ic.push({ c, k, y, m, M }); }
  }
  for (const { c, k, y, m, M } of ornekle(ic, 1)) {
    const dogum = M - c;
    out.push(metin(
      `Bir annenin ikiz çocukları vardır. ${y} yıl önce annenin yaşı ikizlerin yaşları toplamının ${m} katıydı; şimdi ise ${k} katıdır. Anne bu ikizleri kaç yaşında doğurmuştur?`,
      String(dogum), [String(M), String(c), String(dogum - y), String(M - y)],
      `1) Her ikiz şimdi x yaşında: toplam 2x, anne ${2 * k}x.
2) ${y} yıl önce: ${2 * k}x − ${y} = ${m}(2x − ${2 * y}) → ${2 * k}x − ${y} = ${2 * m}x − ${2 * m * y}.
3) ${2 * (m - k)}x = ${y * (2 * m - 1)} → x = ${c}. Anne şimdi ${M}.
4) Doğum yaşı = ${M} − ${c} = ${dogum}. Kontrol: ${y} yıl önce ${M - y} = ${m} × ${2 * (c - y)} ✓
✗ ${M} → annenin şimdiki yaşı. ✗ ${M - y} → ${y} yıl önceki yaşı.`));
  }
  return out;
}

/* ===================== 2. Zam–indirim problemleri (15) ===================== */
function zam(): QuizQuestion[] {
  const out: QuizQuestion[] = [];
  for (const [p, a, b] of [[400, 25, 20], [800, 30, 10], [500, 20, 25]]) {
    const son = p * (1 + a / 100) * (1 - b / 100);
    out.push(metin(
      `${p} TL olan bir ürüne önce %${a} zam yapılıyor, sonra yeni fiyat üzerinden %${b} indirim uygulanıyor. Son fiyat kaç TL olur?`,
      `${fm(son)} TL`, [`${fm(p * (1 + (a - b) / 100))} TL`, `${p} TL`, `${fm(p * (1 + a / 100))} TL`, `${fm(p * (1 - b / 100))} TL`],
      `1) Zamlı fiyat: ${p} × ${fm(1 + a / 100)} = ${fm(p * (1 + a / 100))} TL.
2) İndirimli fiyat: ${fm(p * (1 + a / 100))} × ${fm(1 - b / 100)} = ${fm(son)} TL.
3) Çarpan: ${fm(1 + a / 100)} × ${fm(1 - b / 100)} = ${fm((1 + a / 100) * (1 - b / 100))}; yüzdeler toplanmaz, çarpılır.
✗ ${fm(p * (1 + (a - b) / 100))} TL → %${a} − %${b} = %${a - b} diye toplamak.`));
  }
  for (const [p, a, b] of [[250, 20, 25], [600, 50, 20], [320, 25, 30]]) {
    const F = p * (1 + a / 100) * (1 - b / 100);
    out.push(metin(
      `Bir ürüne %${a} zam yapılıp ardından yeni fiyat üzerinden %${b} indirim uygulandığında fiyat ${fm(F)} TL oluyor. Ürünün ilk fiyatı kaç TL'dir?`,
      `${p} TL`, [`${fm(F / (1 + (a - b) / 100))} TL`, `${fm(F)} TL`, `${fm(F * (1 + a / 100))} TL`, `${fm(F / (1 - b / 100))} TL`],
      `1) Toplam çarpan: ${fm(1 + a / 100)} × ${fm(1 - b / 100)} = ${fm((1 + a / 100) * (1 - b / 100))}.
2) İlk fiyat × ${fm((1 + a / 100) * (1 - b / 100))} = ${fm(F)} → ilk fiyat = ${fm(F)} ÷ ${fm((1 + a / 100) * (1 - b / 100))} = ${p} TL.
3) Kontrol: ${p} × ${fm(1 + a / 100)} = ${fm(p * (1 + a / 100))}; × ${fm(1 - b / 100)} = ${fm(F)} ✓
✗ ${fm(F / (1 + (a - b) / 100))} TL → yüzdeleri toplayıp bölmek.`));
  }
  for (const [x, y] of [[20, 30], [10, 50], [25, 20]]) {
    const t = ((1 + x / 100) * (1 + y / 100) - 1) * 100;
    out.push(metin(
      `Bir maaşa önce %${x}, birkaç ay sonra yeni maaş üzerinden %${y} zam yapılıyor. İlk maaşa göre toplam artış yüzde kaçtır?`,
      `%${fm(t)}`, [`%${x + y}`, `%${fm(t + 2)}`, `%${fm(t - 3)}`, `%${fm((x + y) / 2)}`],
      `1) İlk maaş 100 olsun: ${100 + x} (%${x} zam).
2) İkinci zam: ${100 + x} × ${fm(1 + y / 100)} = ${fm((100 + x) * (1 + y / 100))}.
3) Toplam artış = ${fm((100 + x) * (1 + y / 100))} − 100 = %${fm(t)}.
✗ %${x + y} → yüzdeleri toplamak. ✗ %${fm((x + y) / 2)} → ortalamasını almak.`));
  }
  for (const a of [25, 100, 150]) {
    const d = (1 - 1 / (1 + a / 100)) * 100;
    out.push(metin(
      `Bir ürünün fiyatı %${a} zamlandı. Fiyatın zamdan önceki değerine dönmesi için yeni fiyata yüzde kaç indirim yapılmalıdır?`,
      `%${fm(d)}`, [`%${a}`, `%${fm(d + 5)}`, `%${fm(d - 5)}`, `%${fm(d + 12)}`, `%${fm(a / 2 + 7)}`],
      `1) İlk fiyat 100 olsun; zamlı fiyat ${100 + a}.
2) Geri dönmek için ${a} TL düşmeli: indirim = ${a} ÷ ${100 + a} (yeni fiyata oranla).
3) ${a} ÷ ${100 + a} = ${fm(a / (100 + a))} → %${fm(d)}.
✗ %${a} → indirimi ilk fiyata göre hesaplamak; indirim yeni fiyat üzerinden yapılır.`));
  }
  for (const [z, d] of [[25, 5], [20, 4], [50, 6]]) {
    const n = Math.round(((d * (1 + z / 100)) / (z / 100)) * 1000) / 1000;
    const g = gcd(z, 100 + z), pay = z / g, payda = (100 + z) / g; // adet azalışı = pay/payda
    const yeniOran = `${100 / g}/${(100 + z) / g}`;
    out.push(metin(
      `Bir ürünün fiyatı %${z} zamlanınca aynı parayla ${d} adet eksik ürün alınabiliyor. Zamdan önce bu parayla kaç adet ürün alınabiliyordu?`,
      String(n), [String(n - d), String(n + d), String(d * z), String(n * 2)],
      `1) Harcanan para değişmiyor. Fiyat ${fm(1 + z / 100)} katına çıktığı için alınabilen adet ${fm(1 + z / 100)}'e bölünür; yani önceki adedin 1 ÷ ${fm(1 + z / 100)} = ${yeniOran} kadarı kalır.
2) Azalan kısım: 1 − ${yeniOran} = ${pay}/${payda} (önceki adedin ${pay}/${payda}'${payda === 5 ? "i" : payda === 6 ? "sı" : "ü"} kadar azaldı).
3) Bu azalma ${d} adet olduğuna göre önceki adedin ${pay}/${payda}'${payda === 5 ? "i" : payda === 6 ? "sı" : "ü"} = ${d}. Önceki adet = ${d} × ${payda}${pay === 1 ? "" : " ÷ " + pay} = ${n}.
4) Kontrol: zamdan sonra ${n} − ${d} = ${n - d} adet alınır; ${n - d} × ${fm(1 + z / 100)} = ${fm((n - d) * (1 + z / 100))} = ${n} × 1 ✓ (harcanan para aynı).
✗ ${n - d} → zamdan sonraki adet (soru zamdan önceyi soruyor). ✗ ${n + d} → azalan adedi çıkarmak yerine eklemek.`));
  }
  return out;
}

/* ===================== 3. Kardeşler arasındaki sıralama (15) ===================== */
export interface Kural { tip: ">" | "arasında" | "hemen"; a: string; b: string; c?: string }
export interface Bulmaca { isimler: string[]; kurallar: Kural[]; soru: "kacinci" | "nci"; hedef: string; n?: number }

export function uygun(sira: string[], k: Kural[]): boolean {
  const idx = (s: string) => sira.indexOf(s); // 0 = en büyük
  return k.every((r) => (r.tip === ">" ? idx(r.a) < idx(r.b) : r.tip === "hemen" ? idx(r.a) + 1 === idx(r.b) : idx(r.a) > Math.min(idx(r.b), idx(r.c!)) && idx(r.a) < Math.max(idx(r.b), idx(r.c!))));
}
export function permutasyon<T>(a: T[]): T[][] {
  if (a.length <= 1) return [a];
  return a.flatMap((x, i) => permutasyon([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p]));
}
export function tekCozum(b: Bulmaca): string[] {
  const hepsi = permutasyon(b.isimler).filter((p) => uygun(p, b.kurallar));
  if (hepsi.length !== 1) throw new Error(`Sıralama bulmacası tek çözümlü değil: ${hepsi.length}`);
  return hepsi[0];
}
export const ayrilma = (ad: string): string => {
  const harfler = [...ad.toLowerCase()];
  const ses = harfler.filter((c) => "aeıioöuü".includes(c)).pop() ?? "a";
  const sert = "çfhkpsşt".includes(harfler[harfler.length - 1]);
  return `${ad}'${sert ? "t" : "d"}${"aıou".includes(ses) ? "a" : "e"}n`;
};
export const kuralMetin = (r: Kural) => (r.tip === ">" ? `${r.a}, ${ayrilma(r.b)} büyüktür` : r.tip === "hemen" ? `${r.a}, ${ayrilma(r.b)} yaşça hemen büyüktür (aralarında başka kardeş yoktur)` : `${r.a}, ${r.b} ile ${r.c} arasındadır (yaşça)`);

function kardes(): QuizQuestion[] {
  const out: QuizQuestion[] = [];
  const bulmacalar: Bulmaca[] = [
    { isimler: ["Ali", "Bora", "Ceren", "Deniz", "Ela"], kurallar: [{ tip: ">", a: "Ali", b: "Bora" }, { tip: ">", a: "Bora", b: "Ceren" }, { tip: ">", a: "Deniz", b: "Ali" }, { tip: "arasında", a: "Ela", b: "Deniz", c: "Ali" }], soru: "kacinci", hedef: "Bora" },
    { isimler: ["Ece", "Fatih", "Gül", "Hakan", "İpek"], kurallar: [{ tip: ">", a: "Ece", b: "Gül" }, { tip: ">", a: "Gül", b: "Fatih" }, { tip: "arasında", a: "Hakan", b: "Ece", c: "Gül" }, { tip: ">", a: "İpek", b: "Ece" }], soru: "nci", hedef: "", n: 3 },
    { isimler: ["Ahmet", "Berk", "Can", "Dilek", "Esra"], kurallar: [{ tip: ">", a: "Berk", b: "Can" }, { tip: ">", a: "Can", b: "Dilek" }, { tip: ">", a: "Dilek", b: "Ahmet" }, { tip: "arasında", a: "Esra", b: "Berk", c: "Can" }], soru: "kacinci", hedef: "Dilek" },
    { isimler: ["Mert", "Nur", "Okan", "Pelin", "Rıza"], kurallar: [{ tip: ">", a: "Nur", b: "Okan" }, { tip: ">", a: "Okan", b: "Mert" }, { tip: ">", a: "Pelin", b: "Nur" }, { tip: "arasında", a: "Rıza", b: "Okan", c: "Mert" }], soru: "kacinci", hedef: "Rıza" },
    { isimler: ["Tuna", "Umut", "Vera", "Yağmur", "Zeynep"], kurallar: [{ tip: ">", a: "Zeynep", b: "Tuna" }, { tip: ">", a: "Tuna", b: "Umut" }, { tip: "arasında", a: "Vera", b: "Tuna", c: "Umut" }, { tip: ">", a: "Umut", b: "Yağmur" }], soru: "kacinci", hedef: "Vera" },
    { isimler: ["Lale", "Murat", "Nihal", "Oya", "Polat"], kurallar: [{ tip: ">", a: "Lale", b: "Murat" }, { tip: ">", a: "Murat", b: "Nihal" }, { tip: ">", a: "Nihal", b: "Oya" }, { tip: "arasında", a: "Polat", b: "Lale", c: "Murat" }], soru: "nci", hedef: "", n: 3 },
  ];
  for (const b of bulmacalar) {
    const sira = tekCozum(b);
    const adlar = `${b.isimler.length} kardeş: ${b.isimler.join(", ")}`;
    const kural = b.kurallar.map(kuralMetin).join("; ");
    if (b.soru === "kacinci") {
      const kk = sira.indexOf(b.hedef) + 1;
      out.push(metin(`${adlar}. ${kural}. Buna göre ${b.hedef} yaşça büyükten küçüğe kaçıncıdır?`,
        `${kk}.`, [1, 2, 3, 4, 5].filter((x) => x !== kk && x <= b.isimler.length).map((x) => `${x}.`).concat(["Belirlenemez"]),
        `1) İfadeleri büyükten küçüğe tek bir sırada birleştir.
2) Sıra: ${sira.join(" > ")}.
3) ${b.hedef} ${kk}. sıradadır.
✗ Diğer sıralar → ilişkilerden biri atlanırsa çıkar; her şart sırayı tek biçimde belirler.`));
    } else {
      const nth = b.n!;
      const kisi = sira[nth - 1];
      out.push(metin(`${adlar}. ${kural}. Buna göre yaşça büyükten küçüğe ${nth}. sırada kim vardır?`,
        kisi, sira.filter((x) => x !== kisi).slice(0, 3).concat(["Belirlenemez"]),
        `1) İfadeleri tek bir büyükten küçüğe sırada birleştir.
2) Sıra: ${sira.join(" > ")}.
3) ${nth}. sırada ${kisi} var.
✗ Diğer isimler → başka sıralarda.`));
    }
  }
  // Sayısal fark
  for (const [d1, d2, d3, ask] of [[3, 5, 2, "uç"], [4, 6, 3, "uç"], [2, 7, 5, "uç"], [5, 3, 4, "uç"], [6, 2, 1, "uç"]] as [number, number, number, string][]) {
    const yas = { Ali: d1, Bora: 0, Ceren: -d2, Deniz: d1 - d3 };
    const v = Object.values(yas);
    const fark = Math.max(...v) - Math.min(...v);
    const enB = Object.entries(yas).sort((x, y) => y[1] - x[1])[0][0];
    const enK = Object.entries(yas).sort((x, y) => x[1] - y[1])[0][0];
    out.push(metin(
      `Ali, Bora'dan ${d1} yaş büyüktür. Ceren, Bora'dan ${d2} yaş küçüktür. Deniz ise Ali'den ${d3} yaş küçüktür. Bu dört kardeşin en büyüğü ile en küçüğü arasındaki yaş farkı kaçtır?`,
      String(fark), [String(d1 + d2), String(fark + 1), String(Math.abs(d1 - d2)), String(fark - 1 > 0 ? fark - 1 : fark + 2)],
      `1) Bora'yı 0 al: Ali +${d1}, Ceren −${d2}, Deniz +${d1} − ${d3} = ${d1 - d3}.
2) En büyük: ${enB} (${yas[enB as keyof typeof yas]}), en küçük: ${enK} (${yas[enK as keyof typeof yas]}).
3) Fark: ${Math.max(...v)} − (${Math.min(...v)}) = ${fark}.
✗ ${d1 + d2} → yalnız Ali ile Ceren'in farkını almak. ✗ ${Math.abs(d1 - d2)} → iki farkı çıkarmak.`));
  }
  // Ardışık yaşlar
  for (const [n, d, x] of [[4, 3, 10], [3, 4, 8], [5, 2, 9], [4, 5, 6]]) {
    const yaslar = Array.from({ length: n }, (_, i) => x + i * d);
    const T = yaslar.reduce((a, b) => a + b, 0);
    const en = yaslar[n - 1];
    out.push(metin(
      `${n} kardeşin yaşları birbirinden ${d}'${d === 3 ? "er" : d === 4 ? "er" : d === 5 ? "er" : "şer"} yıl farklı ve ardışıktır. Yaşları toplamı ${T} ise en büyük kardeş kaç yaşındadır?`,
      String(en), [String(x), String(en + d), fm(T / n), String(en - d)],
      `1) En küçük x: yaşlar ${yaslar.map((_, i) => (i === 0 ? "x" : `x + ${i * d}`)).join(", ")}.
2) Toplam: ${n}x + ${yaslar.reduce((a, _, i) => a + i * d, 0)} = ${T} → x = ${x}.
3) En büyük: ${x} + ${(n - 1) * d} = ${en}.
✗ ${x} → en küçük kardeş. ✗ ${fm(T / n)} → ortalama (ortanca yaş).`));
  }
  return out;
}

/* ===================== 4. Oran (15) ===================== */
function oran(): QuizQuestion[] {
  const out: QuizQuestion[] = [];
  for (const [T, a, b, c] of [[2400, 2, 3, 5], [1800, 1, 3, 5], [3500, 3, 4, 7]]) {
    const u = T / (a + b + c);
    const fark = (c - a) * u;
    out.push(metin(
      `${T} TL, üç kişi arasında ${a}:${b}:${c} oranında paylaştırılıyor. En çok alan kişi ile en az alan kişi arasındaki fark kaç TL'dir?`,
      `${fm(fark)} TL`, [`${fm(c * u)} TL`, `${fm(a * u)} TL`, `${fm((c - b) * u)} TL`, `${fm(T / 3)} TL`],
      `1) Toplam parça: ${a} + ${b} + ${c} = ${a + b + c}; bir parça = ${T} ÷ ${a + b + c} = ${fm(u)} TL.
2) En çok: ${c} × ${fm(u)} = ${fm(c * u)}; en az: ${a} × ${fm(u)} = ${fm(a * u)}.
3) Fark = ${fm(c * u)} − ${fm(a * u)} = ${fm(fark)} TL.
✗ ${fm(c * u)} TL → yalnız en büyük pay.`));
  }
  for (const [a, b, d] of [[3, 7, 48], [5, 8, 33], [4, 9, 65]]) {
    const u = d / (b - a);
    out.push(metin(
      `İki sayının oranı ${a}:${b} ve aralarındaki fark ${d} olduğuna göre büyük sayı kaçtır?`,
      fm(b * u), [fm(a * u), fm((a + b) * u), fm(b * u + d), fm(d * b)],
      `1) Sayılar ${a}k ve ${b}k; fark = (${b} − ${a})k = ${b - a}k.
2) ${b - a}k = ${d} → k = ${fm(u)}.
3) Büyük sayı = ${b} × ${fm(u)} = ${fm(b * u)}.
✗ ${fm(a * u)} → küçük sayı. ✗ ${fm((a + b) * u)} → toplam.`));
  }
  // Oran + değişim: k·a kız, k·b erkek, x erkek ayrılınca eşit/yeni oran
  for (const [a, b, k, x] of [[3, 5, 4, 12], [2, 3, 6, 6], [4, 7, 3, 9]]) {
    const kiz = a * k, erkek = b * k, yeniE = erkek - x;
    const g = gcd(kiz, yeniE);
    const yeniOran = kiz === yeniE ? "eşit (1:1)" : `${kiz / g}:${yeniE / g}`;
    const toplam = kiz + erkek;
    out.push(metin(
      `Bir sınıfta kız ve erkek öğrencilerin oranı ${a}:${b}'tir. ${x} erkek öğrenci sınıftan ayrılınca kız:erkek oranı ${yeniOran === "eşit (1:1)" ? "1:1" : yeniOran} oluyor. Sınıfın ilk mevcudu kaçtır?`,
      String(toplam), [String(toplam - x), String(kiz + yeniE), String(erkek), String(toplam + x)],
      `1) Kız ${a}k, erkek ${b}k. ${x} erkek ayrılınca erkek ${b}k − ${x}.
2) Yeni oran: ${a}k : (${b}k − ${x}) = ${yeniOran === "eşit (1:1)" ? "1:1" : yeniOran} → k = ${k}.
3) Kız = ${kiz}, erkek = ${erkek}; ilk mevcut = ${kiz} + ${erkek} = ${toplam}.
4) Kontrol: ${kiz} : ${yeniE} = ${yeniOran === "eşit (1:1)" ? "1:1" : yeniOran} ✓
✗ ${toplam - x} → ayrıldıktan sonraki mevcut.`));
  }
  // Ters orantı (işçi–gün)
  for (const [i1, g1, g2] of [[6, 15, 10], [8, 18, 12], [10, 21, 14]]) {
    const i2 = (i1 * g1) / g2;
    out.push(metin(
      `${i1} işçi bir işi ${g1} günde bitiriyor. Aynı işi ${g2} günde bitirmek için kaç işçi gerekir?`,
      String(i2), [String(i1 + 1), String(i1 * 2), String(i2 + 3), String((i1 * g2) / g1)],
      `1) İşçi × gün sabit: ${i1} × ${g1} = ${i1 * g1} işçi-gün.
2) ${g2} günde: işçi = ${i1 * g1} ÷ ${g2} = ${i2}.
3) Gün azalacağı için işçi artmalı: ${i1} → ${i2} ✓
✗ ${fm((i1 * g2) / g1)} → oranı ters kurmak.`));
  }
  // Bileşik oran
  for (const [a1, b1, b2, c2, C] of [[2, 3, 4, 5, 45], [3, 4, 2, 3, 36], [1, 2, 3, 4, 40]]) {
    // A/B = a1/b1 ; B/C = b2/c2 ; C verilmiş → A = C * (b2/c2) * (a1/b1)
    const B = (C * b2) / c2;
    const A = (B * a1) / b1;
    out.push(metin(
      `A'nın B'ye oranı ${a1}/${b1}, B'nin C'ye oranı ${b2}/${c2} olduğuna göre C = ${C} iken A kaçtır?`,
      fm(A), [fm(B), fm((C * a1) / b1), fm(A + B), fm((C * a1 * b2) / (b1 * c2) + 3)],
      `1) B = C × ${b2}/${c2} = ${C} × ${b2}/${c2} = ${fm(B)}.
2) A = B × ${a1}/${b1} = ${fm(B)} × ${a1}/${b1} = ${fm(A)}.
3) Oran: A:C = ${fm(A)}:${C}.
✗ ${fm(B)} → B'nin değeri.`));
  }
  return out;
}

/* ===================== 5. Sıvı karışımları (15) ===================== */
function sivi(): QuizQuestion[] {
  const out: QuizQuestion[] = [];
  for (const [V, p, w] of [[8, 30, 4], [10, 24, 5], [12, 15, 6]]) {
    const tuz = (V * p) / 100, yeni = (tuz / (V + w)) * 100;
    out.push(metin(
      `${V} L %${p} tuzlu suya ${w} L saf su ekleniyor. Yeni karışımda tuz oranı yüzde kaç olur?`,
      `%${fm(yeni)}`, [`%${p}`, `%${fm(p / 2)}`, `%${fm(((tuz + w) / (V + w)) * 100)}`, `%${fm(yeni + 5)}`],
      `1) Tuz: ${V} × ${fm(p / 100)} = ${fm(tuz)} L (saf su eklenince tuz miktarı değişmez).
2) Yeni toplam: ${V} + ${w} = ${V + w} L.
3) Oran = ${fm(tuz)} ÷ ${V + w} = ${fm(tuz / (V + w))} → %${fm(yeni)}.
✗ %${p} → oranın değişmediğini sanmak.`));
  }
  for (const [V1, p1, V2, p2] of [[20, 30, 30, 50], [40, 20, 10, 70], [15, 12, 25, 20]]) {
    const top = (V1 * p1 + V2 * p2) / (V1 + V2);
    out.push(metin(
      `${V1} L %${p1}'lik ve ${V2} L %${p2}'lik iki tuzlu su karıştırılıyor. Karışımın tuz oranı yüzde kaç olur?`,
      `%${fm(top)}`, [`%${fm((p1 + p2) / 2)}`, `%${p1 + p2}`, `%${fm(top + 4)}`, `%${fm(top - 3)}`],
      `1) Tuz miktarları: ${V1} × ${fm(p1 / 100)} = ${fm((V1 * p1) / 100)} L ve ${V2} × ${fm(p2 / 100)} = ${fm((V2 * p2) / 100)} L.
2) Toplam tuz: ${fm((V1 * p1 + V2 * p2) / 100)} L; toplam karışım: ${V1 + V2} L.
3) Oran = ${fm((V1 * p1 + V2 * p2) / 100)} ÷ ${V1 + V2} = %${fm(top)}.
✗ %${fm((p1 + p2) / 2)} → iki oranın ortalaması (hacimleri hesaba katmamak).`));
  }
  for (const [V, p, q] of [[12, 30, 20], [20, 15, 10], [18, 40, 24]]) {
    const tuz = (V * p) / 100, toplam = tuz / (q / 100), su = toplam - V;
    out.push(metin(
      `${V} L %${p} tuzlu suya kaç litre saf su eklenirse karışım %${q} tuzlu olur?`,
      `${fm(su)} L`, [`${fm(toplam)} L`, `${fm(V * (p - q) / 100)} L`, `${fm(su + 2)} L`, `${fm(su / 2)} L`],
      `1) Tuz sabit: ${V} × ${fm(p / 100)} = ${fm(tuz)} L.
2) Yeni toplam T: ${fm(tuz)} ÷ T = ${fm(q / 100)} → T = ${fm(toplam)} L.
3) Eklenen su = ${fm(toplam)} − ${V} = ${fm(su)} L.
✗ ${fm(toplam)} L → yeni toplamı eklenen su sanmak.`));
  }
  for (const [V, p, e] of [[20, 12, 4], [30, 10, 10], [24, 25, 12]]) {
    const tuz = (V * p) / 100, yeni = (tuz / (V - e)) * 100;
    out.push(metin(
      `${V} L %${p} tuzlu suyun ${e} L suyu buharlaşıyor (tuz buharlaşmıyor). Kalan karışımın tuz oranı yüzde kaç olur?`,
      `%${fm(yeni)}`, [`%${p}`, `%${fm(yeni - 3)}`, `%${fm(p + e)}`, `%${fm(tuz / V * 100 + 5)}`],
      `1) Tuz: ${V} × ${fm(p / 100)} = ${fm(tuz)} L (buharlaşınca değişmez).
2) Kalan karışım: ${V} − ${e} = ${V - e} L.
3) Oran = ${fm(tuz)} ÷ ${V - e} = %${fm(yeni)}.
✗ %${p} → buharlaşınca oranın değişmediğini sanmak.`));
  }
  for (const [V, p, r] of [[20, 40, 5], [30, 24, 10], [24, 50, 12]]) {
    const son = (p * (V - r)) / V;
    out.push(metin(
      `Bir kapta ${V} L %${p}'lik tuzlu su vardır. Kaptan ${r} L karışım alınıp yerine ${r} L saf su konuyor. Son karışımın tuz oranı yüzde kaç olur?`,
      `%${fm(son)}`, [`%${p}`, `%${fm(p - r)}`, `%${fm((p * r) / V)}`, `%${fm(son + 5)}`],
      `1) Alınan ${r} L'de tuz oranı yine %${p}; geriye kalan ${V - r} L'de tuz = ${V - r} × ${fm(p / 100)} = ${fm(((V - r) * p) / 100)} L.
2) Saf su ekleyince toplam yine ${V} L.
3) Oran = ${fm(((V - r) * p) / 100)} ÷ ${V} = %${fm(son)}.
✗ %${fm(p - r)} → ${r}'yi yüzdeden çıkarmak (litre ile yüzdeyi karıştırmak).`));
  }
  return out;
}

/* ===================== 6. Hız–yol (15) ===================== */
function hiz(): QuizQuestion[] {
  const out: QuizQuestion[] = [];
  for (const [D, v1, v2] of [[420, 60, 80], [330, 45, 65], [450, 70, 80]]) {
    const t = D / (v1 + v2), x = v1 * t;
    out.push(metin(
      `A ve B şehirleri arası ${D} km'dir. A'dan ${v1} km/sa, B'den ${v2} km/sa hızla iki araç aynı anda karşılıklı yola çıkıyor. Buluştukları nokta A'ya kaç km uzaklıktadır?`,
      `${fm(x)} km`, [`${fm(D - x)} km`, `${fm(D / 2)} km`, `${fm(x + 20)} km`, `${fm(v2 * t + 15)} km`],
      `1) Karşılıklı harekette hızlar toplanır: ${v1} + ${v2} = ${v1 + v2} km/sa.
2) Buluşma süresi: ${D} ÷ ${v1 + v2} = ${fm(t)} saat.
3) A'dan giden: ${v1} × ${fm(t)} = ${fm(x)} km.
4) Kontrol: ${fm(x)} + ${fm(v2 * t)} = ${D} ✓
✗ ${fm(D - x)} km → B'den giden aracın yolu.`));
  }
  for (const [g, vA, vB] of [[60, 50, 80], [90, 40, 70], [45, 55, 70]]) {
    const t = g / (vB - vA), yol = vB * t;
    out.push(metin(
      `Aynı yönde giden iki araçtan A, ${vA} km/sa hızla B'nin ${g} km önündedir. Arkadaki B aracı ${vB} km/sa hızla gidiyor. B, A'ya kaç saat sonra yetişir?`,
      `${fm(t)} saat`, [`${fm(g / (vA + vB))} saat`, `${fm(g / vB)} saat`, `${fm(t + 1)} saat`, `${fm(yol / vA)} saat`],
      `1) Aynı yönde hareketlerde hızlar çıkarılır: ${vB} − ${vA} = ${vB - vA} km/sa (yaklaşma hızı).
2) Süre = ${g} ÷ ${vB - vA} = ${fm(t)} saat.
3) Kontrol: B ${fm(vB * t)} km, A ${fm(vA * t + g)} km gider ✓
✗ ${fm(g / (vA + vB))} saat → hızları toplamak (karşılıklı hareket sanmak).`));
  }
  for (const [v1, v2] of [[40, 60], [60, 90], [30, 70]]) {
    const o = (2 * v1 * v2) / (v1 + v2);
    out.push(metin(
      `Bir araç iki şehir arasında gidişte ${v1} km/sa, dönüşte aynı yoldan ${v2} km/sa hızla gidiyor. Gidiş-dönüş ortalama hızı kaç km/sa'tir?`,
      fm(o), [fm((v1 + v2) / 2), fm(o + 3), fm(Math.sqrt(v1 * v2) + 6), fm(v2 - 5)],
      `1) Yol d olsun: toplam yol 2d. Süreler d/${v1} ve d/${v2}.
2) Ortalama hız = toplam yol ÷ toplam süre = 2 ÷ (1/${v1} + 1/${v2}) = 2·${v1}·${v2} ÷ (${v1} + ${v2}).
3) = ${2 * v1 * v2} ÷ ${v1 + v2} = ${fm(o)} km/sa.
✗ ${fm((v1 + v2) / 2)} → hızların ortalaması; süreler eşit olmadığı için yanlıştır.`));
  }
  for (const [L, v, Br] of [[150, 72, 250], [120, 54, 330], [200, 90, 300]]) {
    const ms = v / 3.6, t = (L + Br) / ms;
    out.push(metin(
      `${L} m uzunluğundaki bir tren saatte ${v} km hızla ${Br} m uzunluğundaki bir köprüyü tamamen geçmektedir. Trenin köprüyü tamamen geçmesi kaç saniye sürer?`,
      `${fm(t)} sn`, [`${fm(Br / ms)} sn`, `${fm(L / ms)} sn`, `${fm((Br - L) / ms)} sn`, `${fm(t + 5)} sn`],
      `1) Hız: ${v} km/sa ÷ 3,6 = ${fm(ms)} m/sn.
2) Tamamen geçmek için yol = tren boyu + köprü boyu = ${L} + ${Br} = ${L + Br} m.
3) Süre = ${L + Br} ÷ ${fm(ms)} = ${fm(t)} sn.
✗ ${fm(Br / ms)} sn → yalnız köprü boyunu saymak.`));
  }
  for (const [d, t1, t2] of [[60, 3, 5], [90, 3, 6], [48, 2, 4]]) {
    const vd = d / t1, vu = d / t2, akinti = (vd - vu) / 2, motor = (vd + vu) / 2;
    out.push(metin(
      `Bir motor iki iskele arasındaki ${d} km'lik yolu akıntı yönünde ${t1} saatte, akıntıya karşı ${t2} saatte alıyor. Akıntının hızı kaç km/sa'tir?`,
      fm(akinti), [fm(motor), fm(vd - vu), fm(vd), fm(akinti + 2)],
      `1) Akıntı yönünde hız: ${d} ÷ ${t1} = ${fm(vd)} km/sa; karşı yönde: ${d} ÷ ${t2} = ${fm(vu)} km/sa.
2) Motor hızı m, akıntı a: m + a = ${fm(vd)}, m − a = ${fm(vu)}.
3) İkisinin farkı 2a = ${fm(vd - vu)} → a = ${fm(akinti)} km/sa (m = ${fm(motor)}).
✗ ${fm(motor)} → motorun hızı. ✗ ${fm(vd - vu)} → farkı ikiye bölmeyi unutmak.`));
  }
  return out;
}

export const D4_METIN = {
  yas: yas(),
  zam: zam(),
  kardes: kardes(),
  oran: oran(),
  sivi: sivi(),
  hiz: hiz(),
};
