import { md } from "../mulakat/kit";
import { blk, fmt, it } from "./soru";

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

const orn = (k: keyof typeof TABLO) => blk(TABLO[k]);

export const tabloDers = md(`
Tablo ve grafik sorularında beceri **veriyi doğru okumak** ve **doğru satır/sütunu** seçmektir. Hesap genellikle basittir (toplam, ortalama, yüzde değişim, pay). En sık hata: yanlış seri, yanlış çeyrek ya da yüzde değişimde yanlış payda.

## Okuma adımları
1. **Başlığa ve birime bak** (adet mi, TL mi, bin TL mi, yüzde mi?).
2. **Eksenleri ve açıklamayı (legend) oku**: hangi renk hangi seri?
3. **Soruyu bitirmeden hesaba girme**; hangi iki değer lazım, onları işaretle.
4. **Yüzde değişimde** payda = ESKİ değer. **Pay (oran)** için payda = toplam.
5. Grafikte tahmin gerekiyorsa **seçenekleri karşılaştır**; çoğu zaman tam hesap gerekmez.

## Örnek veri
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

## Sorular (yukarıdaki tablo ve grafiğe göre)

${orn("yil")}

${orn("degisim")}

${orn("enYuksek")}

${orn("artis")}

${orn("ortalama")}

${orn("pay")}

## Özet
- Yüzde değişim: (yeni − eski) ÷ **eski**. Pay: parça ÷ **toplam**.
- Birimleri kontrol et; "bin", "milyon" gibi ölçek ifadeleri sık tuzaktır.
- Seçeneklerden biri çoğunlukla "yanlış payda" hatasının sonucudur; eleyerek kontrol et.
`);
