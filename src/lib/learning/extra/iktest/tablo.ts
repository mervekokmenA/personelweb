import { md } from "../mulakat/kit";
import { blk, fmt, it } from "./soru";
import { cozumle } from "./soru";
import { COZUM_SAYISAL } from "./cozum-sayisal";

/* Veri tek yerde: tablo, grafik ve cevaplar buradan üretilir. */
const A = [120, 150, 180, 210];
const B = [200, 180, 160, 220];
const sum = (a: number[]) => a.reduce((s, x) => s + x, 0);
const toplamQ = A.map((x, i) => x + B[i]);
const enYuksekQ = toplamQ.indexOf(Math.max(...toplamQ)) + 1;

const aYil = sum(A);
const bDegisim = ((B[1] - B[0]) / B[0]) * 100;
const aArtis = ((A[3] - A[0]) / A[0]) * 100;
const bOrt = sum(B) / 4;
const aPay = (A[2] / aYil) * 100;

const VERI = `Veri (adet) — A Ürünü: ${A.join(", ")}; B Ürünü: ${B.join(", ")} (1.–4. çeyrek). `;

export const TABLO = {
  yil: it(VERI + "A Ürünü'nün yıllık toplam satışı kaç adettir?", fmt(aYil), ["600", "630", "720"], `${A.join(" + ")} = ${fmt(aYil)}.`),
  degisim: it(VERI + "B Ürünü'nün satışı 2. çeyrekte 1. çeyreğe göre yüzde kaç değişmiştir?", `%${fmt(Math.abs(bDegisim))} azalmıştır`, [`%${fmt(Math.abs(bDegisim))} artmıştır`, "%20 azalmıştır", "%11 azalmıştır"], `(${B[1]} − ${B[0]}) ÷ ${B[0]} = ${fmt(bDegisim / 100)} → %${fmt(Math.abs(bDegisim))} azalma. Eski değer (1. çeyrek) paydadır; %11 hatası yeni değere bölmekten çıkar.`),
  enYuksek: it(VERI + "A ve B'nin birlikte toplam satışı hangi çeyrekte en yüksektir?", `${enYuksekQ}. çeyrek`, ["1. çeyrek", "2. çeyrek", "3. çeyrek"], `Çeyrek toplamları: ${toplamQ.map((x, i) => `${i + 1}. = ${x}`).join(", ")}. En yüksek ${enYuksekQ}. çeyrek (${Math.max(...toplamQ)}).`),
  artis: it(VERI + "A Ürünü'nün 4. çeyrek satışı, 1. çeyreğe göre yüzde kaç artmıştır?", `%${fmt(aArtis)}`, ["%43", "%60", "%90"], `(${A[3]} − ${A[0]}) ÷ ${A[0]} = ${fmt(aArtis / 100)} → %${fmt(aArtis)}.`),
  ortalama: it(VERI + "B Ürünü'nün çeyrek başına ortalama satışı kaç adettir?", fmt(bOrt), ["180", "200", "195"], `(${B.join(" + ")}) ÷ 4 = ${fmt(bOrt)}.`),
  pay: it(VERI + "A Ürünü'nün 3. çeyrek satışı, yıllık toplam satışının yaklaşık yüzde kaçıdır?", `%${Math.round(aPay)}`, ["%25", "%30", "%32"], `${A[2]} ÷ ${aYil} = ${fmt(A[2] / aYil)} ≈ %${Math.round(aPay)} (%${fmt(aPay)}).`),
};

/** Gruplanmış çubuk grafik (SVG): veri yukarıdaki dizilerden üretilir. */
function grafik(): string {
  const W = 520, H = 280, L = 48, Bt = 40, Tp = 20, plotH = H - Bt - Tp, max = 250;
  const y = (v: number) => Tp + plotH - (v / max) * plotH;
  const grid = [0, 50, 100, 150, 200, 250].map((v) => `<line x1="${L}" x2="${W - 10}" y1="${y(v)}" y2="${y(v)}" stroke="#e3e3dc"/><text x="${L - 6}" y="${y(v) + 4}" font-size="11" text-anchor="end" fill="#555">${v}</text>`).join("");
  const bars = A.map((a, i) => {
    const gx = L + 20 + i * 110;
    return `<rect x="${gx}" y="${y(a)}" width="34" height="${Tp + plotH - y(a)}" fill="#3f7d5b"/><text x="${gx + 17}" y="${y(a) - 4}" font-size="11" text-anchor="middle" fill="#222">${a}</text>` +
      `<rect x="${gx + 38}" y="${y(B[i])}" width="34" height="${Tp + plotH - y(B[i])}" fill="#c9893a"/><text x="${gx + 55}" y="${y(B[i]) - 4}" font-size="11" text-anchor="middle" fill="#222">${B[i]}</text>` +
      `<text x="${gx + 36}" y="${H - 18}" font-size="12" text-anchor="middle" fill="#333">${i + 1}. çeyrek</text>`;
  }).join("");
  const legend = `<rect x="${L + 20}" y="${H - 8}" width="10" height="8" fill="#3f7d5b"/><text x="${L + 34}" y="${H - 1}" font-size="11" fill="#333">A Ürünü</text><rect x="${L + 110}" y="${H - 8}" width="10" height="8" fill="#c9893a"/><text x="${L + 124}" y="${H - 1}" font-size="11" fill="#333">B Ürünü</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H + 6}" width="${W}" height="${H + 6}">${grid}${bars}${legend}</svg>`;
}


/* ---- 2. veri seti: aylık gider dağılımı (bin TL) ---- */
const G = { Kira: 40, Maaş: 120, Reklam: 30, Ulaşım: 10 } as const;
const gToplam = Object.values(G).reduce((a, b) => a + b, 0);
const VERI2 = `Veri (bin TL, aylık gider) — Kira: ${G.Kira}; Maaş: ${G.Maaş}; Reklam: ${G.Reklam}; Ulaşım: ${G.Ulaşım}. `;
const maasPay = (G.Maaş / gToplam) * 100;
const reklamYeni = G.Reklam * 1.5;
const yeniToplam = gToplam - G.Reklam + reklamYeni;
const kiraUlasim = ((G.Kira + G.Ulaşım) / G.Maaş) * 100;

/* ---- 3. veri seti: yıllık gelir (milyon TL) ---- */
const R = { 2021: 80, 2022: 100, 2023: 115, 2024: 138 } as const;
const yillar = [2021, 2022, 2023, 2024] as const;
const buyume = yillar.slice(1).map((y, i) => ({ y, p: ((R[y] - R[yillar[i]]) / R[yillar[i]]) * 100 }));
const enBuyuk = buyume.reduce((a, b) => (b.p > a.p ? b : a));
const VERI3 = `Veri (milyon TL, yıllık gelir) — 2021: ${R[2021]}; 2022: ${R[2022]}; 2023: ${R[2023]}; 2024: ${R[2024]}. `;
const ortGelir = (R[2021] + R[2022] + R[2023] + R[2024]) / 4;
const topArtis = ((R[2024] - R[2021]) / R[2021]) * 100;

export const TABLO2 = {
  toplam: it(VERI2 + "Aylık toplam gider kaç bin TL'dir?", fmt(gToplam), ["180", "210", "190"], `${Object.values(G).join(" + ")} = ${fmt(gToplam)}.`),
  maasPay: it(VERI2 + "Maaş giderleri toplam giderin yüzde kaçıdır?", `%${fmt(maasPay)}`, ["%50", "%55", "%65"], `${G.Maaş} ÷ ${gToplam} = ${fmt(maasPay / 100)} → %${fmt(maasPay)}. Pay hesabında payda TOPLAMDIR.`),
  katSayi: it(VERI2 + "Maaş gideri, kira giderinin kaç katıdır?", `${fmt(G.Maaş / G.Kira)} katı`, ["2 katı", "4 katı", "2,5 katı"], `${G.Maaş} ÷ ${G.Kira} = ${fmt(G.Maaş / G.Kira)}.`),
  oran: it(VERI2 + "Kira ve ulaşım giderlerinin toplamı, maaş giderinin yaklaşık yüzde kaçıdır?", `%${Math.round(kiraUlasim)}`, ["%25", "%50", "%33"], `(${G.Kira} + ${G.Ulaşım}) ÷ ${G.Maaş} = ${fmt(kiraUlasim / 100)} → %${fmt(kiraUlasim)} ≈ %${Math.round(kiraUlasim)}. Burada payda MAAŞ giderdir, toplam değil.`),
  reklamZam: it(VERI2 + "Reklam gideri %50 artarsa aylık toplam gider kaç bin TL olur?", fmt(yeniToplam), ["205", "210", "225"], `Reklam yeni değeri ${G.Reklam} × 1,5 = ${fmt(reklamYeni)}; diğerleri aynı. Yeni toplam = ${gToplam} − ${G.Reklam} + ${fmt(reklamYeni)} = ${fmt(yeniToplam)}.`),
  ornek: it(VERI2 + "Kira ve reklam giderlerinin toplamı, toplam giderin yüzde kaçıdır?", `%${fmt(((G.Kira + G.Reklam) / gToplam) * 100)}`, ["%30", "%25", "%40"], "x"),
  kiraPay: it(VERI2 + "Kira giderinin toplam giderdeki payı yüzde kaçtır?", `%${fmt((G.Kira / gToplam) * 100)}`, ["%25", "%15", "%30"], `${G.Kira} ÷ ${gToplam} = ${fmt(G.Kira / gToplam)} → %${fmt((G.Kira / gToplam) * 100)}.`),
};

export const TABLO3 = {
  enBuyuk: it(VERI3 + "Hangi yılda gelir, bir önceki yıla göre en yüksek yüzde artışı göstermiştir?", String(enBuyuk.y), buyume.filter((b) => b.y !== enBuyuk.y).map((b) => String(b.y)), `Yıllık artışlar: ${buyume.map((b) => `${b.y}: %${fmt(b.p)}`).join(", ")}. En yüksek ${enBuyuk.y}. Mutlak artışı değil, YÜZDE artışı karşılaştır.`),
  ortalama: it(VERI3 + "4 yılın ortalama geliri kaç milyon TL'dir?", fmt(ortGelir), ["104", "112", "115"], `(${R[2021]} + ${R[2022]} + ${R[2023]} + ${R[2024]}) ÷ 4 = ${fmt(ortGelir)}.`),
  toplamArtis: it(VERI3 + "2021'den 2024'e toplam gelir artışı yüzde kaçtır?", `%${fmt(topArtis)}`, ["%58", "%62", "%40"], `(${R[2024]} − ${R[2021]}) ÷ ${R[2021]} = ${fmt(topArtis / 100)} → %${fmt(topArtis)}. Yıllık yüzdeleri toplamak aynı sonucu vermez.`),
  ornek: it(VERI3 + "2023 geliri, 2022'ye göre yüzde kaç büyümüştür?", `%${fmt(((R[2023] - R[2022]) / R[2022]) * 100)}`, ["%13", "%20", "%25"], "x"),
  mutlak: it(VERI3 + "Hangi yılda gelirdeki MUTLAK artış (milyon TL) en büyüktür?", String(2024), ["2022", "2023", "Hepsi eşit"], `Mutlak artışlar: 2022: ${R[2022] - R[2021]}, 2023: ${R[2023] - R[2022]}, 2024: ${R[2024] - R[2023]}. En büyük 2024 (${R[2024] - R[2023]}); ama yüzde artışta en yüksek ${enBuyuk.y}'dir. Soru hangisini soruyor, oku.`),
};

cozumle("TABLO", TABLO, COZUM_SAYISAL);
cozumle("TABLO2", TABLO2, COZUM_SAYISAL);
cozumle("TABLO3", TABLO3, COZUM_SAYISAL);

const orn = (k: keyof typeof TABLO) => blk(TABLO[k]);
const orn2 = (k: keyof typeof TABLO2) => blk(TABLO2[k]);
const orn3 = (k: keyof typeof TABLO3) => blk(TABLO3[k]);

export const tabloDers = md(`
Tablo ve grafik sorularında beceri **veriyi doğru okumak** ve **doğru satır/sütunu** seçmektir. Hesap genellikle basittir (toplam, ortalama, yüzde değişim, pay). En sık hata: yanlış seri, yanlış çeyrek ya da yüzde değişimde yanlış payda.

## Okuma adımları
1. **Başlığa ve birime bak** (adet mi, TL mi, bin TL mi, yüzde mi?).
2. **Eksenleri ve açıklamayı (legend) oku**: hangi renk hangi seri?
3. **Soruyu bitirmeden hesaba girme**; hangi iki değer lazım, onları işaretle.
4. **Yüzde değişimde** payda = ESKİ değer. **Pay (oran)** için payda = toplam.
5. Grafikte tahmin gerekiyorsa **seçenekleri karşılaştır**; çoğu zaman tam hesap gerekmez.

## Örnek veri ve sorular
İki ürünün çeyrek satışları (adet):

| Çeyrek | A Ürünü | B Ürünü |
|---|---|---|
| 1. çeyrek | ${A[0]} | ${B[0]} |
| 2. çeyrek | ${A[1]} | ${B[1]} |
| 3. çeyrek | ${A[2]} | ${B[2]} |
| 4. çeyrek | ${A[3]} | ${B[3]} |

~~~svg Çeyreklere göre A ve B ürünü satışları (adet)
${grafik()}
~~~

Sorular yukarıdaki tablo ve grafiğe göredir:

${orn("yil")}

${orn("degisim")}

${orn("enYuksek")}

${orn("artis")}

${orn("ortalama")}

${orn("pay")}

## İkinci veri seti: gider dağılımı (pay hesabı)
| Kalem | Aylık gider (bin TL) |
|---|---|
| Kira | ${G.Kira} |
| Maaş | ${G.Maaş} |
| Reklam | ${G.Reklam} |
| Ulaşım | ${G.Ulaşım} |

${orn2("ornek")}

${orn2("toplam")}

${orn2("maasPay")}

${orn2("katSayi")}

${orn2("oran")}

${orn2("reklamZam")}

${orn2("kiraPay")}

## Üçüncü veri seti: yıllık gelir (artış karşılaştırması)
| Yıl | Gelir (milyon TL) |
|---|---|
| 2021 | ${R[2021]} |
| 2022 | ${R[2022]} |
| 2023 | ${R[2023]} |
| 2024 | ${R[2024]} |

${orn3("ornek")}

${orn3("enBuyuk")}

${orn3("ortalama")}

${orn3("toplamArtis")}

${orn3("mutlak")}

## Özet
- Yüzde değişim: (yeni − eski) ÷ **eski**. Pay: parça ÷ **toplam**.
- Birimleri kontrol et; "bin", "milyon" gibi ölçek ifadeleri sık tuzaktır.
- Seçeneklerden biri çoğunlukla "yanlış payda" hatasının sonucudur; eleyerek kontrol et.
`);
