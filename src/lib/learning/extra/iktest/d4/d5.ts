import { md } from "../../mulakat/kit";
import { blk } from "../soru";
import type { QuizQuestion } from "../../../types";
import { D5_METIN } from "./metin2";
import { katlama2, oruntu2 } from "./gorsel2";

/* Değerlendirme 5 (orta düzey): sekiz konu × 10 özgün, çok adımlı soru (80 soru). */

export const D5_KATLAMA = katlama2();
export const D5_ORUNTU = oruntu2();

interface Konu { id: string; baslik: string; ozet: string; yontem: string; sorular: QuizQuestion[] }

const KONULAR: Konu[] = [
  {
    id: "ik-d5-yas", baslik: "Yaş problemleri (orta düzey)", ozet: "İki çocuk, anne–baba toplamı, ikiz ve ağabey, fazlası/eksiği.", sorular: D5_METIN.yas,
    yontem: `- **Birden çok kişi** olduğunda "y yıl sonra/önce" ifadesi toplamı **kişi sayısı × y** kadar değiştirir (iki çocuk → 2y, anne + baba → 2y).
- Önce **şimdiki** yaşları x ile yaz, sonra zamanı kaydır; eşitliği kur ve x'i bul.
- "Katının fazlası/eksiği" → k(x + y) ± e biçiminde yaz.
- Bulduktan sonra **mutlaka kontrol et**.`,
  },
  {
    id: "ik-d5-zam", baslik: "Zam–indirim (orta düzey)", ozet: "TL farkından ilk fiyat, iki mağaza, gelir, kâr, eşit ardışık zam.", sorular: D5_METIN.zam,
    yontem: `- Ardışık değişimler **çarpılır**: toplam çarpan = (1 + z)(1 − i).
- TL farkı verilirse: ilk fiyat × (çarpan − 1) = fark.
- Gelir = fiyat × adet; iki çarpanı çarp.
- Eşit ardışık zam: (1 + z)² = toplam çarpan → karekök.`,
  },
  {
    id: "ik-d5-kardes", baslik: "Kardeşler arası sıralama (orta düzey)", ozet: "Hemen büyük, arasında; 6 kardeş; ortalama ve kat ilişkisi.", sorular: D5_METIN.kardes,
    yontem: `- "A, B'den **hemen** büyük": A ile B **yan yana** bir blok oluşturur.
- "X, A ile B **arasında**": X iki ucun içine girer; ucları ayrı ayrı sıralamaya yerleştir.
- Önce zincirleri (>) kur, sonra blokları ve "arasında" ifadelerini yerleştir.
- Ortalama sorularında **toplam = ortalama × kişi sayısı**; bilinmeyeni x ile yaz.`,
  },
  {
    id: "ik-d5-oran", baslik: "Oran (orta düzey)", ozet: "Zincir oran, eklemeyle değişen oran, iki aşamalı iş, kesirli ilişkiler.", sorular: D5_METIN.oran,
    yontem: `- **Zincir oran:** ortak terimi (B) eşitle: A:B = 2:3 ve B:C = 4:5 → A:B:C = 8:12:15.
- **Eklemeyle değişen oran:** başlangıcı ak/bk yaz, eklemeden sonrasını aynı k ile yaz; eşitlikten k'yı bul.
- **İş problemi:** iş = işçi × gün; kısmi işi bütüne çevir, kalanını bul.
- Kesirli ilişkilerde en son terimi (C) bütün al, ötekileri onun katı yaz.`,
  },
  {
    id: "ik-d5-sivi", baslik: "Sıvı karışımları (orta düzey)", ozet: "Hedef orana karıştırma, değiştirme, tuz ekleme, tekrarlı değiştirme.", sorular: D5_METIN.sivi,
    yontem: `- **Karışım:** a·x + b·(V − x) = q·V (tuz denklemi).
- **Değiştirme:** kalan sıvıdaki + eklenen sıvıdaki madde ÷ toplam hacim.
- **Tuz eklenirse hem tuz hem toplam artar:** (tuz + t) ÷ (toplam + t) = hedef oran.
- **Tekrarlı değiştirme:** her seferinde çarpan (V − r) ÷ V; iki kez ise karesi.`,
  },
  {
    id: "ik-d5-hiz", baslik: "Hız–yol (orta düzey)", ozet: "Dairesel pist, kesirli yollarda ortalama hız, tren karşılaşması, sandal.", sorular: D5_METIN.hiz,
    yontem: `- **Dairesel pist:** aynı yön → hızlar çıkar, yol = 1 tur; zıt yön → hızlar toplanır.
- **Kesirli yol ortalaması:** toplam yol ÷ toplam süre; süre = (yol payı ÷ hız) toplamı.
- **Trenler:** yol = iki boyun toplamı; bağıl hız zıt yönde toplanır, aynı yönde çıkar (km/sa ÷ 3,6 = m/sn).
- **Sandal:** durgun su hızı = (akıntı yönü + akıntıya karşı) ÷ 2.`,
  },
  {
    id: "ik-d5-katlama", baslik: "Kâğıt katlama (orta ve zor, görsel)", ozet: "3–4 katlama, iki çapraz katlama (düz ve ters çapraz) ve birden çok delik/kesik; son 10 soru zordur.", sorular: D5_KATLAMA,
    yontem: `- **Kırmızı kesik çizgi** katlama çizgisi, **mavi ok** katlanan kısmın gideceği yöndür; altındaki yazı yönü söyler ("sağ kısım sola", "alt kısım üste", "sol alt üçgen sağ üste", "sağ alt köşe sol üste").
- **Kırmızı kesik çizgi** katlama çizgisi, **mavi ok** katlanan kısmın gideceği yöndür; altındaki yazı yönü söyler ("sağ kısım sola", "alt kısım üste", "sol alt üçgen sağ üste", "sağ alt köşe sol üste").
- **Ters sırayla aç:** her açılışta bütün şekiller o katlama çizgisine göre aynalanır.
- Çapraz katlamada ayna çizgisi **köşegen**dir; şeklin yönü de çaprazlamasına yer değiştirir.
- Şekil sayısı: her katlama şekil sayısını **iki katına** çıkarır.
- Üçgen kesiklerde **dik açı hangi köşede** ise ayna görüntüsünde de ona göre yer değiştirir.`,
  },
  {
    id: "ik-d5-oruntu", baslik: "Şekil örüntüleri (orta düzey, görsel)", ozet: "Artan dönüş adımı, üç farklı döngü, nokta tabloları, ok matrisleri.", sorular: D5_ORUNTU,
    yontem: `- Her özelliği **ayrı** izle ve her birinin döngü uzunluğunu bul (şekil 4, renk 3 gibi).
- Dönüş adımı artıyorsa farkların farkına bak (45, 90, 135, ...).
- Nokta tablolarında satırdaki **iki işlem** olabilir: toplam, çarpım, a + 2b.
- Matriste satır ve sütun kurallarını ayrı ayrı bul; eksik hücreyi iki yönden de kontrol et.`,
  },
];

const bolum = (q: QuizQuestion): string => (q.figure ? `\`\`\`svg Soru şekli\n${q.figure}\n\`\`\`\n\n` : "") + blk(q);

function ders(k: Konu): string {
  const parca = Array.from({ length: Math.ceil(k.sorular.length / 5) }, (_, i) => {
    const l = k.sorular.slice(i * 5, i * 5 + 5);
    return `## Sorular ${i * 5 + 1}–${i * 5 + l.length}\n\n${l.map(bolum).join("\n\n")}`;
  });
  return md(`**${k.baslik}.** Bu derste ${k.sorular.length} özgün, **orta düzey ve üzeri** (çok adımlı) çözümlü soru var. Takıldığında önce yöntemi oku.

## Yöntem
${k.yontem}

${parca.join("\n\n")}

## Özet
${k.yontem}
`);
}

export const D5_DERSLER = KONULAR.map((k) => ({ id: k.id, title: k.baslik, summary: k.ozet, minutes: 30, body: ders(k) }));
export const quizD5: QuizQuestion[] = KONULAR.flatMap((k) => k.sorular);
export const D5_SORU_KUMELERI: Record<string, QuizQuestion[]> = Object.fromEntries(KONULAR.map((k) => [k.id, k.sorular]));
