import { md } from "../../mulakat/kit";
import { blk } from "../soru";
import type { QuizQuestion } from "../../../types";
import { D4_METIN } from "./metin";
import { katlama, oruntu } from "./gorsel";

/* Değerlendirme 4: sekiz konu × 15 özgün soru (120 soru). Sayısal cevaplar kodla hesaplanır;
   görsel sorulardaki şekiller de kodla çizilir. Hiçbir sınavın sorusu kopyalanmamıştır. */

export const D4_KATLAMA = katlama();
export const D4_ORUNTU = oruntu();

interface Konu { id: string; baslik: string; ozet: string; yontem: string; sorular: QuizQuestion[] }

const KONULAR: Konu[] = [
  {
    id: "ik-d4-yas", baslik: "Baba–çocuk yaş problemleri", ozet: "Denklem kurma ile yaş problemleri: katlar, yıl sonra/önce, toplam.", sorular: D4_METIN.yas,
    yontem: `- Çocuğun yaşına **x** de; babanın yaşını x cinsinden yaz.
- **Yaş farkı hep sabit** kalır; "y yıl sonra/önce" derse **iki kişiye de y ekle/çıkar**.
- "k katı" → eşitliği kur: baba + y = k × (oğul + y). Sonra x'i bul ve **kontrol et**.
- Üç kişi varsa en küçüğe x de, diğerlerini farklar üzerinden yaz.
- **İkiz** çocuk: ikisine de aynı x de; yaşları toplamı **2x**. Annenin doğum yaşı = annenin yaşı − çocuğun yaşı.`,
  },
  {
    id: "ik-d4-zam", baslik: "Zam ve indirim", ozet: "Ardışık zam–indirim, ilk fiyat, adet–fiyat ilişkisi.", sorular: D4_METIN.zam,
    yontem: `- Zam: **× (1 + z)**, indirim: **× (1 − i)**. Ardışık değişimler **çarpılır**, toplanmaz.
- İlk fiyatı bulmak için son fiyatı **toplam çarpana böl**.
- Eski fiyata dönmek için gereken indirim = z ÷ (1 + z) (yeni fiyata göre).
- Aynı parayla alınan **adet × fiyat sabittir**: fiyat k katına çıkarsa adet 1/k katına iner.`,
  },
  {
    id: "ik-d4-kardes", baslik: "Kardeşler arasındaki sıralama", ozet: "Yaş sıralaması bulmacaları, yaş farkları ve ardışık yaşlar.", sorular: D4_METIN.kardes,
    yontem: `- Her ifadeyi **tek bir çizgide** birleştir (A > B > C); "arasında" ifadesi iki ucun arasına yerleştirir.
- Sıralama bulunca sorulan konumu (kaçıncı, kimin) oradan oku.
- Yaş farkı sorularında **bir kişiyi 0 al**, diğerlerini ona göre yaz; en büyük − en küçük farkı bul.
- Ardışık yaşlar: n x + (farkların toplamı) = toplam.`,
  },
  {
    id: "ik-d4-oran", baslik: "Oran ve orantı", ozet: "Paylaşım, oran + fark, oran değişimi, ters orantı, bileşik oran.", sorular: D4_METIN.oran,
    yontem: `- a:b:c oranında paylaşım: toplam parça = a + b + c; **bir parça = toplam ÷ parça sayısı**.
- Oran + fark: sayılar ak ve bk; (b − a)k = fark.
- Oran değişimi: k ile kur, yeni oran eşitliğinden k'yi bul.
- **Ters orantı**: işçi × gün = sabit. Bileşik oran: oranları zincir gibi çarp.`,
  },
  {
    id: "ik-d4-sivi", baslik: "Sıvı karışımları", ozet: "Su ekleme, iki karışımı birleştirme, buharlaşma, çekip su koyma.", sorular: D4_METIN.sivi,
    yontem: `- **Madde (tuz) miktarı = toplam × oran.** Saf su eklenince veya buharlaşınca tuz **sabit** kalır.
- Yeni oran = tuz ÷ **yeni toplam**.
- İki karışım: tuzları topla, hacimleri topla, böl (oranların ortalaması değil).
- Çekip yerine su koyma: kalan sıvıdaki tuz ÷ ilk hacim.`,
  },
  {
    id: "ik-d4-hiz", baslik: "Hız–yol–zaman", ozet: "Karşılıklı hareket, yetişme, ortalama hız, tren–köprü, akıntı.", sorular: D4_METIN.hiz,
    yontem: `- **yol = hız × zaman.** Karşılıklı: hızlar **toplanır**; aynı yönde: **çıkarılır**.
- Gidiş-dönüş ortalama hız = **toplam yol ÷ toplam süre** = 2v₁v₂ ÷ (v₁ + v₂).
- Tren köprüyü geçerken yol = **tren boyu + köprü boyu**; km/sa ÷ 3,6 = m/sn.
- Akıntı: (motor + akıntı) ve (motor − akıntı) hızlarını yaz; farkın yarısı akıntı.`,
  },
  {
    id: "ik-d4-katlama", baslik: "Kâğıt katlama, delme ve kesme (görsel)", ozet: "Katlanmış kâğıttaki delik/kesik açılınca nasıl görünür?", sorular: D4_KATLAMA,
    yontem: `- Şekilde **kırmızı kesik çizgi** katlama çizgisidir; **mavi ok** hangi kısmın hangi yöne katlandığını, altındaki yazı ise yönü gösterir (örn. "sağ kısım sola").
- Kâğıdı **ters sırayla aç**: son katlama önce açılır.
- Her açılışta şekil **katlama çizgisine göre aynalanır** (kaydırılmaz, döndürülmez).
- Delik/kesik **çizgiye değiyorsa** yansımasıyla birleşir; çapraz katlamada şekil çizgiye göre çaprazlamasına yansır.
- Sonunda şekil sayısı = 2 ^ (katlama sayısı) olur (çizgiye değmeyen şekiller için). Seçenekleri sayı ve yön bakımından ele.`,
  },
  {
    id: "ik-d4-oruntu", baslik: "Şekil örüntüleri (görsel)", ozet: "Dönme, şekil/renk döngüsü, nokta sayıları ve 3×3 tablo.", sorular: D4_ORUNTU,
    yontem: `- Her özelliği **ayrı** izle: şekil, renk, yön (dönme), sayı.
- Dönme sabit adımsa sıradaki konum = son konum + adım.
- Farklı özelliklerin **döngü uzunlukları farklı** olabilir (örn. şekil 3, renk 2).
- Sayı dizilerinde farkları ve oranları dene; 3×3 tabloda **her satır ve sütunda her şekil/renk bir kez** geçer.`,
  },
];

const bolum = (q: QuizQuestion): string => {
  const sv = q.figure ? `\`\`\`svg Soru şekli\n${q.figure}\n\`\`\`\n\n` : "";
  return sv + blk(q);
};

function ders(k: Konu): string {
  const parca = Array.from({ length: Math.ceil(k.sorular.length / 5) }, (_, i) => {
    const l = k.sorular.slice(i * 5, i * 5 + 5);
    return `## Sorular ${i * 5 + 1}–${i * 5 + l.length}\n\n${l.map(bolum).join("\n\n")}`;
  });
  return md(`**${k.baslik}.** Bu derste ${k.sorular.length} özgün, çözümlü soru var. Takıldığında önce yöntemi oku, sonra çöz; yanlış şıkların neden yanlış olduğu çözümde yazar.

## Yöntem
${k.yontem}

${parca.join("\n\n")}

## Özet
${k.yontem}
`);
}

export const D4_DERSLER = KONULAR.map((k) => ({ id: k.id, title: k.baslik, summary: k.ozet, minutes: 25, body: ders(k) }));
export const quizD4: QuizQuestion[] = KONULAR.flatMap((k) => k.sorular);
export const D4_SORU_KUMELERI: Record<string, QuizQuestion[]> = Object.fromEntries(KONULAR.map((k) => [k.id, k.sorular]));
