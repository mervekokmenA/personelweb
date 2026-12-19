import { md, reveal } from "../mulakat/kit";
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

const cizgiler = (n: number) => Array.from({ length: n }, (_, k) => `<line x1="${10 + k * 6}" y1="16" x2="${10 + k * 6}" y2="48" stroke="#222" stroke-width="2"/>`).join("");
const SEKIL = {
  ok45: svg(4, [0, 45, 90].map((d, i) => box(i, arrow(d))).join("") + q(3)),
  cizgi: svg(4, [2, 4, 6].map((n, i) => box(i, cizgiler(n))).join("") + q(3)),
  farkli: svg(4, (["ucgen", "ucgen", "kare", "ucgen"] as const).map((k, i) => box(i, shape(k, false))).join("")),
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
  ok45: it("Ok her adımda saat yönünde 45° dönüyor (yukarı, sağ-yukarı çapraz, sağ, …). Soru işaretli kutuda ok nereyi göstermelidir?", "Sağ-aşağı çapraz", ["Aşağı", "Sağ-yukarı çapraz", "Sol-aşağı çapraz"], "Her adım +45°: yukarı (0°), sağ-yukarı (45°), sağ (90°), sağ-aşağı (135°)."),
  cizgi: it("Kutulardaki çizgi sayısı 2, 4, 6 olarak artıyor. Soru işaretli kutuda kaç çizgi olmalıdır?", "8 çizgi", ["7 çizgi", "9 çizgi", "10 çizgi"], "Her adımda 2 çizgi eklenir: 2, 4, 6, 8."),
  farkli: it("Dört şekilden üçü boş üçgen, biri boş karedir (sırasıyla üçgen, üçgen, kare, üçgen). Hangi sıradaki şekil diğerlerinden farklıdır?", "3. şekil", ["1. şekil", "2. şekil", "4. şekil"], "Üç şekil üçgen; 3. şekil karedir. Önce ortak özelliği bul, sonra uymayanı seç."),
  sirala2: it("A, B'den büyüktür. C, A'dan küçük ama B'den büyüktür. Üçünün en küçüğü hangisidir?", "B", ["A", "C", "Hepsi eşit"], "A > C > B. En küçük B'dir."),
  kutu: it("Kırmızı kutu mavi kutunun solundadır; yeşil kutu bu ikisinin arasındadır. Soldan sağa sıralama nasıldır?", "Kırmızı, yeşil, mavi", ["Yeşil, kırmızı, mavi", "Mavi, yeşil, kırmızı", "Kırmızı, mavi, yeşil"], "Kırmızı solda, mavi sağda, yeşil ortada: kırmızı – yeşil – mavi."),
  takvim2: it("15 Mart Pazartesi ise 30 Mart hangi gündür?", "Salı", ["Pazartesi", "Çarşamba", "Pazar"], "30 − 15 = 15 gün; 15 = 2 × 7 + 1 → Pazartesi + 1 = Salı."),
  saat: it("Saat tam 3:00 iken akrep ile yelkovan arasındaki küçük açı kaç derecedir?", "90°", ["60°", "120°", "180°"], "Saat 12'den 3'e 3 dilim; her dilim 30° → 3 × 30 = 90°."),
  silo3: it("Hiçbir A, B değildir. Tüm C, A'dır. Buna göre 'Hiçbir C, B değildir' ifadesi için ne söylenebilir?", "Kesinlikle doğrudur", ["Kesinlikle yanlıştır", "Doğru olabilir ama kesin değildir"], "Her C bir A'dır; hiçbir A B olmadığına göre hiçbir C de B olamaz."),
  kosul2: it("'Eğer P ise Q.' Q doğrudur. P hakkında ne söylenebilir?", "Kesin bir şey söylenemez", ["P doğrudur", "P yanlıştır"], "Q başka nedenlerle de doğru olabilir; 'Q doğru' bilgisinden P çıkarılamaz (yalnızca Q yanlışsa P yanlış olurdu)."),
  sira2: it("Bir sırada Ece baştan 7., sondan 12. sıradadır. Sırada toplam kaç kişi vardır?", "18", ["19", "17", "20"], "7 + 12 − 1 = 18 (Ece iki sayımda da sayıldığı için bir çıkarılır)."),
  yas2: it("Ali, Veli'den 2 yaş büyüktür; Veli, Can'dan 3 yaş büyüktür. Ali 20 yaşında ise Can kaç yaşındadır?", "15", ["13", "17", "18"], "Ali 20 → Veli 18 → Can 15."),
  venn: it("30 kişilik bir sınıfta 18 kişi İngilizce, 15 kişi Almanca biliyor; 5 kişi ikisini de bilmiyor. İkisini de bilen kaç kişidir?", "8", ["5", "10", "12"], "En az bir dil bilen = 30 − 5 = 25. Kesişim = 18 + 15 − 25 = 8."),
  kod2: it("Bir kodda 3 → 7, 5 → 11, 8 → 17 olarak yazılıyor. Aynı kodda 10 sayısı nasıl yazılır?", "21", ["20", "22", "23"], "Kural x → 2x + 1: 3→7, 5→11, 8→17. 10 → 21."),
  aykiriSayi: it("4, 9, 16, 25, 30, 36 — Hangi sayı dizinin kuralının dışındadır?", "30", ["25", "16", "36"], "Diğerleri tam karedir (2², 3², 4², 5², 6²); 30 tam kare değildir."),
  ucgenSayi: it("1, 3, 6, 10, 15, ? — Sıradaki sayı hangisidir?", "21", ["20", "22", "25"], "Farklar 2, 3, 4, 5 → sonraki fark 6 → 15 + 6 = 21 (üçgen sayılar)."),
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

## Daha fazla şekil örüntüsü
~~~svg 45° dönüş
${SEKIL.ok45}
~~~

${orn("ok45")}

~~~svg Çizgi sayısı artıyor
${SEKIL.cizgi}
~~~

${orn("cizgi")}

~~~svg Farklı olanı bul
${SEKIL.farkli}
~~~

${orn("farkli")}

${reveal("**Çözümlü örnek:** Sayı dizisi: 2, 4, 3, 6, 4, 8, ? Sıradaki sayı nedir?", "İki dizi iç içe. Tek sıradakiler: 2, 3, 4 (+1) → 5. Çift sıradakiler: 4, 6, 8 (+2). 7. terim tek sıradadır → **5**. İpucu: bir dizide terimler 'zikzak' yapıyorsa tek-çift sıraları ayır.")}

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

## Ek mantık ve sıralama alıştırmaları
${orn("sirala2")}

${orn("kutu")}

${orn("sira2")}

${orn("yas2")}

${orn("venn")}

${orn("silo3")}

${orn("kosul2")}

## Ek sayı, takvim ve kod alıştırmaları
${orn("kod2")}

${orn("takvim2")}

${orn("saat")}

${orn("aykiriSayi")}

${orn("ucgenSayi")}

${reveal("**Çözümlü örnek (silojizm, daire yöntemi):** 'Tüm kediler hayvandır. Bazı hayvanlar evcildir.' → 'Bazı kediler evcildir' kesin mi?", "Kedileri hayvanlar kümesinin **içine** çiz. Evcil olan hayvanlar kümesi hayvanlar kümesinin bir parçasıdır; kedilerle kesişmesi gerekmez, kesişebilir de. Bu yüzden ifade **kesin değildir** ('doğru olabilir ama kesin değil'). Kural: 'bazı' + 'bazı' → kesinlik yok; 'tüm' + 'tüm' → kesin sonuç çıkar.")}

## Özet
- Önce **neyi ölçtüğünü** adlandır: sayı, konum, renk, kural?
- Seçenekleri tek tek elemek, doğrudan doğruyu aramaktan çoğu zaman daha hızlıdır.
- Emin olamadığında bir kuralı **tüm adımlarda** doğrula; yalnızca ilk iki adıma uyan kural tuzak olabilir.
`);
