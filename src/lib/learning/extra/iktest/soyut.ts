import { md } from "../mulakat/kit";
import { blk, it } from "./soru";

/* ---- SVG yardımcıları: şekiller koddan üretilir ---- */
const S = 64; // kutu boyu
const box = (i: number, inner: string) => `<g transform="translate(${10 + i * (S + 12)},10)"><rect width="${S}" height="${S}" rx="8" fill="#fff" stroke="#999"/>${inner}</g>`;
const q = (i: number) => box(i, `<text x="${S / 2}" y="${S / 2 + 10}" font-size="30" text-anchor="middle" fill="#c0392b">?</text>`);
const svg = (n: number, body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n * (S + 12) + 8} ${S + 20}" width="${n * (S + 12) + 8}" height="${S + 20}">${body}</svg>`;
const poly = (sides: number, r = 22, fill = "none") => {
  const pts = Array.from({ length: sides }, (_, k) => { const a = (-90 + (360 / sides) * k) * (Math.PI / 180); return `${(S / 2 + r * Math.cos(a)).toFixed(1)},${(S / 2 + r * Math.sin(a)).toFixed(1)}`; }).join(" ");
  return `<polygon points="${pts}" fill="${fill}" stroke="#222" stroke-width="2"/>`;
};
const dots = (n: number) => Array.from({ length: n }, (_, k) => `<circle cx="${16 + (k % 2) * 32}" cy="${16 + Math.floor(k / 2) * 32}" r="6" fill="#2f6d4f"/>`).join("");
const arrow = (deg: number) => `<g transform="rotate(${deg} ${S / 2} ${S / 2})"><line x1="${S / 2}" y1="48" x2="${S / 2}" y2="16" stroke="#222" stroke-width="3"/><polygon points="${S / 2},10 ${S / 2 - 8},22 ${S / 2 + 8},22" fill="#222"/></g>`;
const shape = (kind: "daire" | "kare" | "ucgen", filled: boolean) => {
  const f = filled ? "#2f6d4f" : "#fff";
  if (kind === "daire") return `<circle cx="${S / 2}" cy="${S / 2}" r="20" fill="${f}" stroke="#222" stroke-width="2"/>`;
  if (kind === "kare") return `<rect x="${S / 2 - 18}" y="${S / 2 - 18}" width="36" height="36" fill="${f}" stroke="#222" stroke-width="2"/>`;
  return `<polygon points="${S / 2},${S / 2 - 22} ${S / 2 + 22},${S / 2 + 18} ${S / 2 - 22},${S / 2 + 18}" fill="${f}" stroke="#222" stroke-width="2"/>`;
};

const SEKIL = {
  nokta: svg(4, [1, 2, 3].map((n, i) => box(i, dots(n))).join("") + q(3)),
  ok: svg(4, [0, 90, 180].map((d, i) => box(i, arrow(d))).join("") + q(3)),
  cokgen: svg(4, [3, 4, 5].map((n, i) => box(i, poly(n))).join("") + q(3)),
  desen: svg(6, (["daire", "kare", "ucgen", "daire", "kare"] as const).map((k, i) => box(i, shape(k, i % 2 === 0))).join("") + q(5)),
};

export const SOYUT = {
  nokta: it("Şekil dizisinde kutulardaki nokta sayısı 1, 2, 3 olarak artıyor. Soru işaretli kutuda kaç nokta olmalıdır?", "4 nokta", ["3 nokta", "5 nokta", "6 nokta"], "Her adımda bir nokta eklenir; 3'ten sonra 4."),
  ok: it("Ok her adımda saat yönünde aynı açıyla dönüyor (yukarı, sağa, aşağı, …). Soru işaretli kutuda ok nereyi göstermelidir?", "Sola", ["Yukarı", "Sağa", "Aşağı"], "Her adım 90° saat yönüdür: yukarı → sağ → aşağı → sol."),
  cokgen: it("Şekillerin kenar sayısı 3, 4, 5 olarak artıyor. Soru işaretli kutudaki şeklin kenar sayısı kaç olmalıdır?", "6 (altıgen)", ["4 (kare)", "5 (beşgen)", "7 (yedigen)"], "Kenar sayısı her adımda 1 artar: üçgen, kare, beşgen, altıgen."),
  desen: it("Şekil dizisinde iki kural birlikte işliyor: şekil türü (daire, kare, üçgen) üçerli döngüyle tekrarlanır; renk dolu ve boş olarak sırayla değişir. Soru işaretli yerde hangisi olmalıdır?", "Boş üçgen", ["Dolu üçgen", "Boş kare", "Dolu daire"], "Şekil: daire, kare, üçgen, daire, kare → 6. şekil üçgen. Renk: dolu, boş, dolu, boş, dolu → 6. boş. Cevap: boş üçgen. Birden çok kural varsa her kuralı AYRI AYRI takip et."),
  sira: it("Ali, Veli'den uzundur. Veli, Can'dan uzundur. Deniz, Ali'den uzundur. Buna göre en kısa kimdir?", "Can", ["Veli", "Ali", "Deniz"], "Sıralama: Deniz > Ali > Veli > Can. En kısa Can'dır. Karşılaştırmaları tek bir çizgide birleştir."),
  silojizm1: it("Tüm mühendisler analitik düşünür. Bazı analitik düşünenler yöneticidir. Buna göre 'Bazı mühendisler yöneticidir' ifadesi için ne söylenebilir?", "Doğru olabilir ama kesin değildir", ["Kesinlikle doğrudur", "Kesinlikle yanlıştır"], "İkinci önermedeki 'bazı analitik düşünenler' mühendis olmayabilir; bağlantı kesin değildir. 'Bazı' ifadeleri kesin sonuç vermez."),
  silojizm2: it("Hiçbir kedi köpek değildir. Bazı köpekler siyahtır. Buna göre 'Bazı siyah hayvanlar kedi değildir' ifadesi için ne söylenebilir?", "Kesinlikle doğrudur", ["Kesinlikle yanlıştır", "Doğru olabilir ama kesin değildir"], "Siyah olan bazı köpekler vardır; köpekler kedi olmadığı için bu siyah köpekler 'kedi olmayan siyah hayvanlardır'. İfade kesin doğrudur."),
  kosul: it("'Yağmur yağarsa maç ertelenir.' Maç ertelenmedi. Buna göre ne söylenebilir?", "Yağmur yağmamıştır", ["Yağmur yağmıştır", "Maç oynanmıştır; yağmur belirsizdir", "Hiçbir şey söylenemez"], "Koşul: yağmur → erteleme. Erteleme yoksa yağmur da yoktur (olumsuzlama kuralı)."),
  kod: it("Bir kodda her harf alfabede kendinden sonraki harfe dönüştürülüyor: ELMA → FMNB. Aynı kodda KALEM nasıl yazılır?", "LBMFN", ["LBNFM", "JZKDL", "LBMEN"], "K→L, A→B, L→M, E→F, M→N: LBMFN."),
  matris: it("Satırlarda aynı kural işliyor: (2, 3, 6), (4, 5, 20), (6, 7, ?). Soru işareti yerine ne gelmelidir?", "42", ["13", "30", "36"], "Üçüncü sayı ilk ikisinin çarpımıdır: 2×3=6, 4×5=20, 6×7=42."),
  takvim: it("Bugün Salı ise 100 gün sonra haftanın hangi günü olur?", "Perşembe", ["Çarşamba", "Cuma", "Salı"], "100 = 14 × 7 + 2; 14 tam hafta bir şey değiştirmez, kalan 2 gün: Salı + 2 = Perşembe."),
  aykiri: it("2, 4, 8, 16, 24, 32 — Hangi sayı dizinin kuralının dışındadır?", "24", ["8", "16", "32"], "Diğerleri 2'nin kuvvetidir (2, 4, 8, 16, 32); 24 değildir."),
};

const orn = (k: keyof typeof SOYUT) => blk(SOYUT[k]);

export const soyutDers = md(`
**Soyut kavrama** (soyut akıl yürütme), bilgiye değil **örüntü bulmaya** dayanır: şekiller, sayılar veya kurallar arasında gizli bir düzen aranır. Bu bölümde hız için sabit bir **kontrol listesi** kullan.

## Örüntü kontrol listesi
1. **Sayı mı artıyor?** (nokta, kenar, çizgi sayısı)
2. **Konum/dönüş mü var?** (saat yönü 45° / 90°, yansıma)
3. **Renk mi değişiyor?** (dolu–boş sırası)
4. **Birden çok kural olabilir:** her özelliği **ayrı ayrı** takip et, sonra birleştir.
5. **İki dizi iç içe** olabilir: tek sıradakiler bir kural, çift sıradakiler başka bir kuraldır.

## Şekil örüntüleri

~~~svg Nokta sayısı artıyor
${SEKIL.nokta}
~~~

${orn("nokta")}

~~~svg Ok dönüyor
${SEKIL.ok}
~~~

${orn("ok")}

~~~svg Çokgenin kenarları artıyor
${SEKIL.cokgen}
~~~

${orn("cokgen")}

~~~svg İki kuralı birlikte izle: şekil döngüsü ve dolu/boş renk
${SEKIL.desen}
~~~

${orn("desen")}

## Mantık ve sıralama
- **Sıralama:** karşılaştırmaları tek bir çizgide birleştir (A > B > C).
- **Önermeler:** "Tüm", "hiçbir", "bazı" kelimelerini ayrı değerlendir. **"Bazı"** kesin sonuç vermez.
- **Koşul (eğer … ise …):** "ise" kısmı olmadıysa "eğer" kısmı da olmamıştır (olumsuzlama); tersi (olduysa) kesin sonuç vermez.

${orn("sira")}

${orn("silojizm1")}

${orn("silojizm2")}

${orn("kosul")}

## Kod çözme, matris ve takvim
${orn("kod")}

${orn("matris")}

${orn("takvim")}

${orn("aykiri")}

## Özet
- Önce **neyi ölçtüğünü** adlandır: sayı, konum, renk, kural?
- Seçenekleri tek tek elemek, doğrudan doğruyu aramaktan çoğu zaman daha hızlıdır.
- Emin olamadığında bir kuralı **tüm adımlarda** doğrula; yalnızca ilk iki adıma uyan kural tuzak olabilir.
`);
