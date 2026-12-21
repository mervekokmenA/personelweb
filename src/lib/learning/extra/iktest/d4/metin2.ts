import { fm, metin, ornekle } from "./ortak";
import { tekCozum, kuralMetin, type Bulmaca } from "./metin";
import type { QuizQuestion } from "../../../types";

/* Değerlendirme 5 (orta düzey): çok adımlı, iki aşamalı sorular. Cevaplar kodla hesaplanır. */

/* ===================== 1. Yaş (10) ===================== */
function yas(): QuizQuestion[] {
  const out: QuizQuestion[] = [];
  // İki çocuğun yaşları toplamı
  const a1: { S: number; a: number; b: number; y: number; P: number }[] = [];
  for (let a = 3; a <= 6; a++) for (let b = 2; b < a; b++) for (let y = 2; y <= 12; y++) {
    const S = (y * (2 * b - 1)) / (a - b);
    if (Number.isInteger(S) && S >= 8 && S <= 22 && a * S <= 56) a1.push({ S, a, b, y, P: a * S });
  }
  for (const { S, a, b, y, P } of ornekle(a1, 3)) {
    out.push(metin(
      `Bir babanın yaşı, iki çocuğunun yaşları toplamının ${a} katıdır. ${y} yıl sonra babanın yaşı, çocukların o günkü yaşları toplamının ${b} katı olacaktır. Baba şimdi kaç yaşındadır?`,
      String(P), [String(P + y), String(S), String(a * (S + y)), String(P - y)],
      `1) Çocukların şimdiki yaşları toplamı S: baba ${a}S.
2) ${y} yıl sonra iki çocuğun da yaşı ${y} artar, toplam S + ${2 * y} olur; baba ${a}S + ${y}.
3) ${a}S + ${y} = ${b}(S + ${2 * y}) → ${a}S + ${y} = ${b}S + ${2 * b * y} → ${a - b}S = ${2 * b * y - y} → S = ${S}.
4) Baba = ${a} × ${S} = ${P}. Kontrol: ${P + y} = ${b} × ${S + 2 * y} ✓
✗ ${P + y} → ${y} yıl sonraki yaş. ✗ ${S} → çocukların toplamı. Önemli: iki çocuk olduğu için toplam ${2 * y} artar, ${y} değil.`));
  }
  // Anne + baba toplamı
  const a2: { C: number; k: number; y: number; m: number }[] = [];
  for (let C = 8; C <= 16; C++) for (let k = 4; k <= 8; k++) for (let y = 2; y < C; y++) {
    const m = (k * C - 2 * y) / (C - y);
    if (Number.isInteger(m) && m > k && m <= 12 && k * C <= 100) a2.push({ C, k, y, m });
  }
  for (const { C, k, y, m } of ornekle(a2, 2)) {
    out.push(metin(
      `Anne ile babanın yaşları toplamı, çocuklarının yaşının ${k} katıdır. ${y} yıl önce anne ile babanın yaşları toplamı, çocuğun o günkü yaşının ${m} katıydı. Çocuk şimdi kaç yaşındadır?`,
      String(C), [String(C - y), String(C + y), String(k * C), String(y)],
      `1) Çocuk x yaşında: anne + baba = ${k}x.
2) ${y} yıl önce anne ve babanın her ikisi de ${y} yaş küçük: toplam ${k}x − ${2 * y}; çocuk x − ${y}.
3) ${k}x − ${2 * y} = ${m}(x − ${y}) → ${k}x − ${2 * y} = ${m}x − ${m * y} → ${m - k}x = ${y * (m - 2)} → x = ${C}.
4) Kontrol: ${k * C - 2 * y} = ${m} × ${C - y} ✓
✗ ${C - y} → ${y} yıl önceki yaş. ✗ ${k * C} → anne-baba toplamı. Önemli: iki kişi olduğu için toplam ${2 * y} azalır.`));
  }
  // İkizler + ağabey
  for (const [d, y] of [[9, 4], [11, 6]]) {
    const x = d - y, T = 3 * x + d;
    out.push(metin(
      `Bir ağabey, ikiz kardeşlerinden ${d} yaş büyüktür. ${y} yıl sonra ağabeyin yaşı, ikizlerin o günkü yaşları toplamına eşit olacaktır. Üç kardeşin şimdiki yaşları toplamı kaçtır?`,
      String(T), [String(T + y), String(T - d), String(3 * x), String(2 * x + d + y)],
      `1) Her ikiz x yaşında: ağabey x + ${d}.
2) ${y} yıl sonra: ağabey x + ${d + y}; ikizler (x + ${y}) + (x + ${y}) = 2x + ${2 * y}.
3) x + ${d + y} = 2x + ${2 * y} → x = ${d + y - 2 * y} = ${x}.
4) Ağabey ${x + d}; toplam = ${x} + ${x} + ${x + d} = ${T}.
✗ ${T + y} → ${y} yıl sonraki toplam sanmak. ✗ ${3 * x} → ağabeyin farkını katmamak.`));
  }
  // Baba–oğul: P+y = k(C+y) + e
  for (const [C, k, d, y] of [[10, 3, 26, 2], [12, 3, 24, 4]]) {
    const P = C + d, e = P + y - k * (C + y);
    const ifade = e >= 0 ? `${k} katının ${e} fazlası` : `${k} katının ${-e} eksiği`;
    out.push(metin(
      `Bir baba, oğlundan ${d} yaş büyüktür. ${y} yıl sonra babanın yaşı, oğlunun o günkü yaşının ${ifade} olacaktır. Baba şimdi kaç yaşındadır?`,
      String(P), [String(C), String(P + y), String(k * C + e), String(P - y)],
      `1) Oğul x yaşında: baba x + ${d}. ${y} yıl sonra baba x + ${d + y}, oğul x + ${y}.
2) x + ${d + y} = ${k}(x + ${y}) ${e >= 0 ? "+" : "−"} ${Math.abs(e)} → x + ${d + y} = ${k}x + ${k * y + e}.
3) ${k - 1}x = ${d + y - k * y - e} → x = ${C}. Baba = ${C} + ${d} = ${P}.
4) Kontrol: ${P + y} = ${k} × ${C + y} ${e >= 0 ? "+" : "−"} ${Math.abs(e)} ✓
✗ ${C} → oğulun yaşı. ✗ ${P + y} → ${y} yıl sonraki yaş.`));
  }
  // Anne ikizleri g yaşında doğurdu; şimdi anne = m × toplam + e
  {
    const g = 29, m = 2, e = 2, c = (g - e) / (2 * m - 1), M = g + c;
    out.push(metin(
      `Bir anne ikiz çocuklarını ${g} yaşında doğurmuştur. Şimdi annenin yaşı, ikizlerin yaşları toplamının ${m} katının ${e} fazlasıdır. İkizlerden her biri şimdi kaç yaşındadır?`,
      String(c), [String(M), String(2 * c), String(g - e), String(c + e)],
      `1) Her ikiz x yaşında: anne ${g} + x.
2) Anne = ${m} × 2x + ${e} → ${g} + x = ${2 * m}x + ${e}.
3) ${2 * m - 1}x = ${g - e} → x = ${c}. Anne ${M}.
4) Kontrol: ${m} × ${2 * c} + ${e} = ${M} ✓
✗ ${M} → annenin yaşı. ✗ ${2 * c} → ikizlerin toplamı.`));
  }
  return out;
}

/* ===================== 2. Zam (10) ===================== */
function zam(): QuizQuestion[] {
  const out: QuizQuestion[] = [];
  for (const [a, b, p] of [[20, 10, 800], [30, 20, 500], [25, 40, 400]]) {
    const f = (1 + a / 100) * (1 - b / 100), D = p * (f - 1);
    out.push(metin(
      `Bir ürüne önce %${a} zam yapılıyor, ardından yeni fiyat üzerinden %${b} indirim uygulanıyor. Son fiyat ilk fiyattan ${fm(Math.abs(D))} TL ${D > 0 ? "fazla" : "eksik"} olduğuna göre ilk fiyat kaç TL'dir?`,
      `${p} TL`, [`${fm(Math.abs(D) * 10)} TL`, `${fm(p * f)} TL`, `${fm(Math.abs(D) * 4)} TL`, `${fm(p + Math.abs(D))} TL`],
      `1) Toplam çarpan: ${fm(1 + a / 100)} × ${fm(1 - b / 100)} = ${fm(f)}.
2) Fiyat değişimi: ${fm(f)} − 1 = ${fm(f - 1)} (ilk fiyatın ${fm((f - 1) * 100)}%'i).
3) ${fm(Math.abs(f - 1))} × ilk fiyat = ${fm(Math.abs(D))} → ilk fiyat = ${fm(Math.abs(D))} ÷ ${fm(Math.abs(f - 1))} = ${p} TL.
✗ ${fm(Math.abs(D) * 10)} TL → fiyat farkını doğrudan ilk fiyat sanmak.`));
  }
  for (const [x, y, z, P] of [[20, 10, 25, 1000], [30, 10, 35, 2000]]) {
    const A = P * (1 - x / 100) * (1 - y / 100), B = P * (1 - z / 100), fark = B - A;
    out.push(metin(
      `Ürünün etiket fiyatı ${P} TL'dir. A mağazası önce %${x}, sonra indirimli fiyat üzerinden ek %${y} indirim yapıyor. B mağazası ise tek seferde %${z} indirim yapıyor. Hangi mağaza kaç TL daha ucuzdur?`,
      `A mağazası ${fm(fark)} TL daha ucuz`, [`B mağazası ${fm(fark)} TL daha ucuz`, `A mağazası ${fm(fark * 2)} TL daha ucuz`, `İki mağaza eşit`, `A mağazası ${fm(P * 0.01)} TL daha ucuz`],
      `1) A: ${P} × ${fm(1 - x / 100)} × ${fm(1 - y / 100)} = ${fm(A)} TL (toplam %${fm((1 - (1 - x / 100) * (1 - y / 100)) * 100)} indirim).
2) B: ${P} × ${fm(1 - z / 100)} = ${fm(B)} TL.
3) Fark: ${fm(B)} − ${fm(A)} = ${fm(fark)} TL; A daha ucuz.
✗ B mağazası → %${x + y} toplam indirimi ${z}'den küçük sanmak ya da tersini düşünmek. İndirimler toplanmaz, çarpılır.`));
  }
  for (const [a, b] of [[20, 10], [50, 40]]) {
    const f = (1 + a / 100) * (1 - b / 100), d = (f - 1) * 100;
    const cevap = d > 0 ? `%${fm(d)} artar` : d < 0 ? `%${fm(-d)} azalır` : "değişmez";
    out.push(metin(
      `Bir ürünün fiyatı %${a} zamlanınca satış adedi %${b} azalıyor. Ürünün toplam satış geliri (fiyat × adet) yüzde kaç değişir?`,
      cevap, [`%${a - b} ${a - b > 0 ? "artar" : "azalır"}`, `%${fm(Math.abs(d) + 4)} ${d > 0 ? "azalır" : "artar"}`, "değişmez", `%${fm(Math.abs(d) + 3)} ${d > 0 ? "artar" : "azalır"}`],
      `1) Gelir = fiyat × adet. Fiyat ${fm(1 + a / 100)} katına, adet ${fm(1 - b / 100)} katına çıkıyor.
2) Gelir çarpanı = ${fm(1 + a / 100)} × ${fm(1 - b / 100)} = ${fm(f)}.
3) ${fm(f)} → gelir ${cevap}.
✗ %${a - b} → yüzdeleri toplamak/çıkarmak; çarpan kullanılmalı.`));
  }
  {
    const f = 1.25 * 0.8;
    out.push(metin(
      `Bir ürün, maliyetinin %25 fazlasına etiketlenmiş; satışta etiket fiyatı üzerinden %20 indirim yapılmıştır. Satıştan elde edilen kâr ya da zarar yüzde kaçtır?`,
      "Kâr da zarar da olmaz", ["%5 kâr", "%5 zarar", "%20 kâr", "%25 kâr"],
      `1) Maliyet 100 olsun: etiket 125.
2) İndirimli fiyat = 125 × 0,80 = ${fm(125 * f / 1.25)}. (çarpan ${fm(f)})
3) Satış fiyatı 100 = maliyet → kâr ve zarar yok.
✗ %5 kâr → %25 − %20 diye çıkarmak.`));
  }
  for (const [pct, z] of [[44, 20], [69, 30]]) {
    out.push(metin(
      `Bir ürüne ardışık iki kez aynı yüzdeyle zam yapılıyor ve toplam artış %${pct} oluyor. Her bir zam yüzde kaçtır?`,
      `%${z}`, [`%${fm(pct / 2)}`, `%${z - 2}`, `%${z + 4}`, `%${pct}`],
      `1) Zam oranı z olsun: (1 + z)² = ${fm(1 + pct / 100)}.
2) 1 + z = √${fm(1 + pct / 100)} = ${fm(1 + z / 100)} → z = %${z}.
3) Kontrol: ${fm(1 + z / 100)} × ${fm(1 + z / 100)} = ${fm(1 + pct / 100)} ✓
✗ %${fm(pct / 2)} → toplamı ikiye bölmek (zamlar toplanmaz, çarpılır).`));
  }
  return out;
}

/* ===================== 3. Kardeş sıralaması (10) ===================== */
function kardes(): QuizQuestion[] {
  const out: QuizQuestion[] = [];
  const B: Bulmaca[] = [
    { isimler: ["Ada", "Barış", "Cem", "Defne", "Emre"], kurallar: [{ tip: ">", a: "Ada", b: "Cem" }, { tip: ">", a: "Cem", b: "Emre" }, { tip: "arasında", a: "Defne", b: "Ada", c: "Cem" }, { tip: ">", a: "Emre", b: "Barış" }], soru: "nci", hedef: "", n: 3 },
    { isimler: ["Ali", "Bora", "Ceren", "Deniz", "Ece", "Fuat"], kurallar: [{ tip: ">", a: "Ece", b: "Ali" }, { tip: ">", a: "Ali", b: "Bora" }, { tip: ">", a: "Bora", b: "Ceren" }, { tip: "hemen", a: "Deniz", b: "Ceren" }, { tip: ">", a: "Ceren", b: "Fuat" }], soru: "nci", hedef: "", n: 4 },
    { isimler: ["Gül", "Hakan", "İpek", "Kaan", "Lale", "Mert"], kurallar: [{ tip: "hemen", a: "Gül", b: "Hakan" }, { tip: ">", a: "Hakan", b: "İpek" }, { tip: ">", a: "Kaan", b: "Gül" }, { tip: "hemen", a: "Lale", b: "Mert" }, { tip: ">", a: "İpek", b: "Lale" }], soru: "kacinci", hedef: "İpek" },
    { isimler: ["Nur", "Oya", "Pelin", "Rıza", "Selin", "Tuna"], kurallar: [{ tip: ">", a: "Nur", b: "Oya" }, { tip: "hemen", a: "Oya", b: "Pelin" }, { tip: "arasında", a: "Rıza", b: "Nur", c: "Oya" }, { tip: ">", a: "Pelin", b: "Selin" }, { tip: "hemen", a: "Selin", b: "Tuna" }], soru: "kacinci", hedef: "Selin" },
    { isimler: ["Umut", "Vera", "Yağmur", "Zeynep", "Alp"], kurallar: [{ tip: "hemen", a: "Umut", b: "Vera" }, { tip: ">", a: "Zeynep", b: "Umut" }, { tip: "arasında", a: "Yağmur", b: "Vera", c: "Alp" }, { tip: ">", a: "Vera", b: "Alp" }], soru: "nci", hedef: "", n: 5 },
    { isimler: ["Baki", "Cana", "Duru", "Efe", "Füsun", "Gökay"], kurallar: [{ tip: ">", a: "Baki", b: "Cana" }, { tip: "hemen", a: "Cana", b: "Duru" }, { tip: "arasında", a: "Efe", b: "Baki", c: "Cana" }, { tip: ">", a: "Duru", b: "Füsun" }, { tip: "hemen", a: "Füsun", b: "Gökay" }], soru: "nci", hedef: "", n: 2 },
  ];
  for (const b of B) {
    const sira = tekCozum(b);
    const adlar = `${b.isimler.length} kardeş: ${b.isimler.join(", ")}`;
    const kural = b.kurallar.map(kuralMetin).join("; ");
    if (b.soru === "kacinci") {
      const kk = sira.indexOf(b.hedef) + 1;
      out.push(metin(`${adlar}. ${kural}. Buna göre ${b.hedef} yaşça büyükten küçüğe kaçıncıdır?`, `${kk}.`,
        Array.from({ length: b.isimler.length }, (_, i) => `${i + 1}.`).filter((x) => x !== `${kk}.`).slice(0, 4).concat(["Belirlenemez"]),
        `1) "Hemen büyük" ifadesi iki kardeşin arasında kimse olmadığını söyler; bunları bir blok say.
2) Bütün ifadeleri tek sırada birleştir: ${sira.join(" > ")}.
3) ${b.hedef} ${kk}. sıradadır.
✗ Diğer sıralar → "hemen" ve "arasında" ifadeleri birlikte sıralamayı tek biçimde belirler.`));
    } else {
      const kisi = sira[b.n! - 1];
      out.push(metin(`${adlar}. ${kural}. Buna göre yaşça büyükten küçüğe ${b.n}. sırada kim vardır?`, kisi,
        sira.filter((x) => x !== kisi).slice(0, 3).concat(["Belirlenemez"]),
        `1) "Hemen büyük" ifadesi iki kardeşin arasında kimse olmadığını söyler; bunları bir blok say.
2) Bütün ifadeleri tek sırada birleştir: ${sira.join(" > ")}.
3) ${b.n}. sırada ${kisi} var.
✗ Diğer isimler → başka sıralarda.`));
    }
  }
  for (const [x, f, p, q] of [[6, 3, 10, 14], [4, 4, 8, 12], [7, 2, 11, 12], [5, 3, 11, 17]]) {
    const toplam = x + f * x + p + q, ort = toplam / 4, en = f * x;
    out.push(metin(
      `Dört kardeşin yaşları ortalaması ${ort}'dir. En büyük kardeş, en küçük kardeşin yaşının ${f} katıdır; diğer iki kardeşin yaşları ${p} ve ${q}'dir. En büyük kardeş kaç yaşındadır?`,
      String(en), [String(x), String(ort), String(en + p - q), String(toplam - p - q - x)].map((v, i) => (i === 3 && Number(v) === en ? String(en + 2) : v)),
      `1) Toplam yaş = ortalama × kişi = ${ort} × 4 = ${toplam}.
2) En küçük x, en büyük ${f}x: x + ${f}x + ${p} + ${q} = ${toplam}.
3) ${1 + f}x = ${toplam - p - q} → x = ${x}. En büyük = ${f} × ${x} = ${en}.
✗ ${x} → en küçük kardeş. ✗ ${ort} → ortalama.`));
  }
  return out;
}

/* ===================== 4. Oran (10) ===================== */
function oran(): QuizQuestion[] {
  const out: QuizQuestion[] = [];
  for (const [a1, b1, b2, c2, T] of [[2, 3, 4, 5, 70], [3, 4, 2, 3, 104], [1, 2, 3, 4, 85]]) {
    const A = a1 * b2, Bb = b1 * b2, C = b1 * c2, S = A + Bb + C, u = T / S;
    out.push(metin(
      `A:B = ${a1}:${b1} ve B:C = ${b2}:${c2}'dir. A + B + C = ${T} olduğuna göre C kaçtır?`,
      fm(C * u), [fm(Bb * u), fm(A * u), String(Math.round(T / 3)), fm(C * u + 4)],
      `1) B'yi ortak yap: A:B = ${A}:${Bb}, B:C = ${Bb}:${C} → A:B:C = ${A}:${Bb}:${C}.
2) Toplam parça: ${A} + ${Bb} + ${C} = ${S}; bir parça = ${T} ÷ ${S} = ${fm(u)}.
3) C = ${C} × ${fm(u)} = ${fm(C * u)}.
✗ ${fm(Bb * u)} → B'nin değeri. ✗ ${fm(A * u)} → A'nın değeri.`));
  }
  for (const [p, q, n, r, s] of [[3, 7, 10, 1, 2], [2, 5, 6, 1, 2]]) {
    const k = (n * (r - s)) / (s * p - r * q), toplam = q * k, kiz = p * k;
    out.push(metin(
      `Bir sınıfta kızların sayısı, sınıf mevcudunun ${p}/${q}'sidir. Sınıfa ${n} kız öğrenci daha katılınca kızlar sınıfın ${r}/${s}'si oluyor. Sınıfın ilk mevcudu kaçtır?`,
      String(toplam), [String(toplam + n), String(kiz), String(toplam - n), String(2 * toplam)],
      `1) İlk mevcut ${q}k, kız ${p}k. ${n} kız katılınca mevcut ${q}k + ${n}, kız ${p}k + ${n}.
2) (${p}k + ${n}) ÷ (${q}k + ${n}) = ${r}/${s} → ${s}(${p}k + ${n}) = ${r}(${q}k + ${n}).
3) ${s * p}k + ${s * n} = ${r * q}k + ${r * n} → ${s * p - r * q}k = ${r * n - s * n} → k = ${k}.
4) Mevcut = ${q} × ${k} = ${toplam}. Kontrol: (${kiz} + ${n}) ÷ (${toplam} + ${n}) = ${r}/${s} ✓
✗ ${toplam + n} → katılımdan sonraki mevcut. ✗ ${kiz} → kız sayısı.`));
  }
  for (const [i1, g1, y1, i2] of [[12, 10, 2, 6], [8, 9, 3, 12]]) {
    const wd = i1 * g1 * y1, kalanWd = wd * (y1 - 1), gun = kalanWd / i2;
    const kes = y1 === 2 ? "yarısını" : `${y1 === 3 ? "1/3" : "1/" + y1}'ünü`;
    out.push(metin(
      `${i1} işçi bir işin ${kes} ${g1} günde yapıyor. Kalan işi ${i2} işçi kaç günde bitirir?`,
      `${gun} gün`, [`${g1 * (y1 - 1)} gün`, `${gun - 2} gün`, `${(i1 * g1) / i2} gün`, `${gun + 4} gün`],
      `1) İşin ${kes} için ${i1} × ${g1} = ${i1 * g1} işçi-gün; tüm iş ${i1 * g1 * y1} işçi-gün.
2) Kalan iş: ${i1 * g1 * y1} − ${i1 * g1} = ${kalanWd} işçi-gün.
3) Gün = ${kalanWd} ÷ ${i2} = ${gun}.
✗ ${(i1 * g1) / i2} gün → yalnız ilk kısmı hesaplamak (kalan işi ${y1 - 1} kat unutmak).`));
  }
  for (const [a, b, C, ask] of [[3 / 4, 4 / 5, 60, "T"], [2 / 3, 3 / 4, 48, "A"], [4 / 5, 5 / 8, 64, "B"]] as [number, number, number, string][]) {
    const B = b * C, A = a * B, T = A + B + C;
    const aT = a === 3 / 4 ? "3/4" : a === 2 / 3 ? "2/3" : "4/5";
    const bT = b === 4 / 5 ? "%80" : b === 3 / 4 ? "3/4" : "5/8";
    const sor = ask === "T" ? `C kaçtır?` : ask === "A" ? `A kaçtır?` : `B kaçtır?`;
    const cevap = ask === "T" ? C : ask === "A" ? A : B;
    out.push(metin(
      `A sayısı B'nin ${aT}'ü, B sayısı C'nin ${bT}'sidir. A + B + C = ${fm(T)} olduğuna göre ${sor}`,
      fm(cevap), [String(Math.round(T / 3)), fm(cevap + 6), fm(cevap - 4), fm(Math.round(cevap * 1.5))],
      `1) C'yi bütün al: B = ${fm(b)}C, A = ${fm(a)} × ${fm(b)}C = ${fm(a * b)}C.
2) Toplam: ${fm(a * b)}C + ${fm(b)}C + C = ${fm(a * b + b + 1)}C = ${fm(T)} → C = ${fm(C)}.
3) B = ${fm(B)}, A = ${fm(A)}. İstenen: ${fm(cevap)}.
✗ ${fm(T / 3)} → üç sayının ortalaması.`));
  }
  return out;
}

/* ===================== 5. Sıvı (10) ===================== */
function sivi(): QuizQuestion[] {
  const out: QuizQuestion[] = [];
  for (const [V, a, b, q] of [[30, 20, 50, 40], [40, 10, 40, 25], [60, 15, 45, 30]]) {
    const x = (V * (b - q)) / (b - a), y = V - x;
    out.push(metin(
      `%${a}'lik ve %${b}'lik tuzlu sular karıştırılarak ${V} litre %${q}'lik tuzlu su elde edilecektir. %${a}'lik sudan kaç litre kullanılmalıdır?`,
      `${fm(x)} L`, [`${fm(y)} L`, `${fm(V / 2)} L`, `${fm(x + 5)} L`, `${fm(x - 4)} L`],
      `1) %${a}'lik sudan x L, %${b}'likten ${V} − x L alınır.
2) Tuz: ${fm(a / 100)}x + ${fm(b / 100)}(${V} − x) = ${fm(q / 100)} × ${V} = ${fm((q * V) / 100)}.
3) ${fm(b * V / 100)} − ${fm((b - a) / 100)}x = ${fm((q * V) / 100)} → x = ${fm(x)} L.
4) %${b}'likten ${fm(y)} L. Kontrol: ${fm((a * x) / 100)} + ${fm((b * y) / 100)} = ${fm((q * V) / 100)} ✓
✗ ${fm(y)} L → %${b}'lik sudan gereken miktar.`));
  }
  for (const [V, a, e, b] of [[20, 10, 5, 50], [30, 20, 10, 50]]) {
    const son = ((V - e) * (a / 100) + e * (b / 100)) / V * 100;
    out.push(metin(
      `Bir kapta ${V} L %${a}'lik tuzlu su vardır. Kaptan ${e} L alınıp yerine ${e} L %${b}'lik tuzlu su konuyor. Son karışımın tuz oranı yüzde kaç olur?`,
      `%${fm(son)}`, [`%${fm((a + b) / 2)}`, `%${a}`, `%${fm(son + 5)}`, `%${fm(son - 5)}`],
      `1) Kalan ${V - e} L'deki tuz: ${V - e} × ${fm(a / 100)} = ${fm(((V - e) * a) / 100)} L.
2) Eklenen ${e} L'deki tuz: ${e} × ${fm(b / 100)} = ${fm((e * b) / 100)} L.
3) Toplam tuz ${fm(((V - e) * a + e * b) / 100)} L; hacim ${V} L → %${fm(son)}.
✗ %${fm((a + b) / 2)} → oranların ortalaması (hacimleri hesaba katmamak).`));
  }
  for (const [W, p, q] of [[20, 10, 25], [30, 20, 40]]) {
    const tuz = (W * p) / 100, t = (q / 100 * W - tuz) / (1 - q / 100);
    out.push(metin(
      `${W} kg %${p}'lik tuzlu suya kaç kg saf tuz eklenirse karışım %${q}'lik olur?`,
      `${fm(t)} kg`, [`${fm(((q - p) / 100) * W)} kg`, `${fm(t + 2)} kg`, `${fm(t / 2)} kg`, `${fm(W * q / 100)} kg`],
      `1) Başlangıç tuzu: ${W} × ${fm(p / 100)} = ${fm(tuz)} kg.
2) t kg tuz eklenirse hem tuz hem toplam kütle t artar: (${fm(tuz)} + t) ÷ (${W} + t) = ${fm(q / 100)}.
3) ${fm(tuz)} + t = ${fm(q / 100)}(${W} + t) → ${fm(1 - q / 100)}t = ${fm((q / 100) * W - tuz)} → t = ${fm(t)} kg.
✗ ${fm(((q - p) / 100) * W)} kg → yalnız oran farkı × kütle; toplam kütlenin de artacağı unutulmuş.`));
  }
  for (const [V, r, p] of [[20, 4, 50], [30, 10, 45]]) {
    const son = p * ((V - r) / V) ** 2;
    out.push(metin(
      `Bir kapta ${V} L %${p}'lik tuzlu su vardır. Kaptan ${r} L karışım alınıp yerine ${r} L saf su konuyor; bu işlem bir kez daha tekrarlanıyor. Son karışımın tuz oranı yüzde kaç olur?`,
      `%${fm(son)}`, [`%${fm(p - 2 * r)}`, `%${fm(p * (V - r) / V)}`, `%${fm(son + 6)}`, `%${fm(p - r)}`],
      `1) Her işlemde tuz oranı (${V} − ${r}) ÷ ${V} = ${fm((V - r) / V)} katına iner.
2) İki işlem: ${p} × ${fm((V - r) / V)} × ${fm((V - r) / V)} = ${fm(son)}.
3) Son oran %${fm(son)}.
✗ %${fm(p * (V - r) / V)} → yalnız bir işlem. ✗ %${fm(p - 2 * r)} → litreyi yüzdeden çıkarmak.`));
  }
  {
    const tuzB = 20 * 0.6, tuzA = 5 * 0.3, oran = ((tuzB + tuzA) / 25) * 100;
    out.push(metin(
      `A kabında 10 L %30'luk, B kabında 20 L %60'lık tuzlu su vardır. A kabından 5 L alınıp B kabına boşaltılıyor ve karıştırılıyor. B kabındaki karışımın tuz oranı yüzde kaç olur?`,
      `%${fm(oran)}`, [`%45`, `%${fm((30 + 60) / 2 + 3)}`, `%${fm(oran - 4)}`, `%${fm(oran + 5)}`],
      `1) B'deki tuz: 20 × 0,60 = ${fm(tuzB)} L; A'dan alınan 5 L'deki tuz: 5 × 0,30 = ${fm(tuzA)} L.
2) Yeni tuz ${fm(tuzB + tuzA)} L, yeni hacim 25 L.
3) Oran = ${fm(tuzB + tuzA)} ÷ 25 = %${fm(oran)}.
✗ %45 → iki oranın ortalaması.`));
  }
  return out;
}

/* ===================== 6. Hız (10) ===================== */
function hiz(): QuizQuestion[] {
  const out: QuizQuestion[] = [];
  for (const [L, v1, v2, ters] of [[600, 5, 7, false], [800, 6, 10, false], [900, 4, 5, true]] as [number, number, number, boolean][]) {
    const t = ters ? L / (v1 + v2) : L / (v2 - v1);
    out.push(metin(
      `${L} m uzunluğundaki dairesel bir pistte iki koşucu aynı noktadan ${ters ? "zıt yönlere" : "aynı yöne"} koşmaya başlıyor; hızları ${v1} m/sn ve ${v2} m/sn'dir. ${ters ? "Birbirleriyle ilk kez" : "Hızlı koşucu yavaş koşucuyu ilk kez"} ${ters ? "karşılaşmaları" : "yakalaması"} kaç saniye sürer?`,
      `${fm(t)} sn`, [`${fm(Math.round(L / (ters ? v2 - v1 : v1 + v2)))} sn`, `${fm(Math.round(L / v2))} sn`, `${fm(Math.round(L / v1))} sn`, `${fm(t + 20)} sn`],
      `1) ${ters ? "Zıt yönde koşarken hızlar toplanır" : "Aynı yönde koşarken hızlar çıkarılır"}: ${ters ? `${v1} + ${v2} = ${v1 + v2}` : `${v2} − ${v1} = ${v2 - v1}`} m/sn.
2) ${ters ? "Karşılaşmak" : "Yakalamak"} için aradaki fark ${L} m (bir tam tur).
3) Süre = ${L} ÷ ${ters ? v1 + v2 : v2 - v1} = ${fm(t)} sn.
✗ ${fm(L / (ters ? v2 - v1 : v1 + v2))} sn → hızları ters işlemle birleştirmek.`));
  }
  for (const [kes, vA, vB, adimlar] of [[1 / 4, 30, 60, "(1/4) ÷ 30 + (3/4) ÷ 60 = 1/120 + 1/80 = 5/240 = 1/48"], [1 / 3, 40, 80, "(1/3) ÷ 40 + (2/3) ÷ 80 = 1/120 + 1/120 = 1/60"]] as [number, number, number, string][]) {
    const ort = 1 / (kes / vA + (1 - kes) / vB);
    const kt = kes === 1 / 4 ? "1/4'ünü" : "1/3'ünü", kk = kes === 1 / 4 ? "kalan 3/4'ünü" : "kalan 2/3'ünü";
    out.push(metin(
      `Bir araç yolun ${kt} ${vA} km/sa, ${kk} ${vB} km/sa hızla alıyor. Bütün yoldaki ortalama hızı kaç km/sa'tir?`,
      fm(ort), [fm((vA + vB) / 2), fm(kes * vA + (1 - kes) * vB), fm(ort + 4), fm(ort - 6)],
      `1) Toplam yol d olsun. Süre = (${kes === 1 / 4 ? "d/4" : "d/3"}) ÷ ${vA} + (${kes === 1 / 4 ? "3d/4" : "2d/3"}) ÷ ${vB}.
2) Birim yol başına süre: ${adimlar}.
3) Ortalama hız = d ÷ süre = ${fm(ort)} km/sa.
✗ ${fm((vA + vB) / 2)} → hızların ortalaması. ✗ ${fm(kes * vA + (1 - kes) * vB)} → yol oranlarına göre ortalama (süreye göre alınmalı).`));
  }
  for (const [L1, L2, v1, v2, ters] of [[150, 100, 54, 36, true], [200, 160, 72, 36, true], [180, 120, 72, 54, false]] as [number, number, number, number, boolean][]) {
    const rel = (ters ? v1 + v2 : v1 - v2) / 3.6, t = (L1 + L2) / rel;
    out.push(metin(
      `${L1} m ve ${L2} m uzunluğundaki iki tren ${ters ? "paralel raylarda birbirine doğru" : "paralel raylarda aynı yönde"} saatte ${v1} km ve ${v2} km hızla gidiyor. ${ters ? "Trenlerin ön uçları karşılaştıktan sonra tamamen birbirinden geçmeleri" : "Arkadaki trenin öndeki treni tamamen geçmesi"} (iki trenin birbirine göre boyları kadar yol) kaç saniye sürer?`,
      `${fm(t)} sn`, [`${fm((L1 + L2) / ((ters ? v1 - v2 : v1 + v2) / 3.6))} sn`, `${fm(L1 / rel)} sn`, `${fm(t * 2)} sn`, `${fm(t + 5)} sn`],
      `1) Bağıl hız: ${ters ? `zıt yönde toplanır: ${v1} + ${v2} = ${v1 + v2}` : `aynı yönde çıkarılır: ${v1} − ${v2} = ${v1 - v2}`} km/sa = ${fm(rel)} m/sn.
2) Gerekli yol = ${L1} + ${L2} = ${L1 + L2} m.
3) Süre = ${L1 + L2} ÷ ${fm(rel)} = ${fm(t)} sn.
✗ ${fm((L1 + L2) / ((ters ? v1 - v2 : v1 + v2) / 3.6))} sn → bağıl hızı ters kurmak.`));
  }
  for (const [d, tu, td] of [[12, 3, 1.5], [20, 5, 2]]) {
    const vu = d / tu, vd = d / td, motor = (vu + vd) / 2, akinti = (vd - vu) / 2;
    out.push(metin(
      `Bir sandal ${d} km'lik yolu akıntıya karşı ${fm(tu)} saatte, akıntı yönünde ${fm(td)} saatte alıyor. Sandalın durgun sudaki hızı kaç km/sa'tir?`,
      fm(motor), [fm(akinti), fm(vd), fm(vd - vu), fm(motor + 2)],
      `1) Akıntıya karşı hız: ${d} ÷ ${fm(tu)} = ${fm(vu)} km/sa; akıntı yönünde: ${d} ÷ ${fm(td)} = ${fm(vd)} km/sa.
2) Sandal hızı m, akıntı a: m − a = ${fm(vu)}, m + a = ${fm(vd)}.
3) İki hızın ortalaması durgun su hızıdır: (${fm(vu)} + ${fm(vd)}) ÷ 2 = ${fm(motor)} km/sa. (akıntı ${fm(akinti)} km/sa)
✗ ${fm(akinti)} → akıntının hızı. ✗ ${fm(vd)} → yalnız akıntı yönündeki hız.`));
  }
  return out;
}

export const D5_METIN = { yas: yas(), zam: zam(), kardes: kardes(), oran: oran(), sivi: sivi(), hiz: hiz() };
