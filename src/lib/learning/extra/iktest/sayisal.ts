import { md } from "../mulakat/kit";
import { blk, fmt, it } from "./soru";

/* ---- Doğru cevaplar kodla hesaplanır; açıklamalar aynı değerlerden üretilir ---- */

const ilkFiyat = 240 / 0.8; // %20 indirimle 240 TL
const zamIndirim = 400 * 1.25 * 0.8;
const artisYuzde = ((9.6 - 8) / 8) * 100;
const isciGun = (5 * 12) / 8;
const buyukPay = (45 / 5) * 3;
const cikan = 5 * 18 - 4 * 16;
const ortHiz = (2 * 180) / (180 / 60 + 180 / 90);
const bulusma = 240 / (50 + 70);
const birlikte = 1 / (1 / 12 + 1 / 6);
const yasX = 40 - 2 * 10; // 40 + x = 2(10 + x) -> x = 20
const kombinasyon = 4 * 3;
const kar = 200 * 1.3;

export const SAYISAL = {
  indirim: it("Bir ürün %20 indirimle 240 TL'ye satılıyor. İndirimsiz (ilk) fiyatı kaç TL'dir?", fmt(ilkFiyat), ["288", "260", "320"], `İndirimli fiyat ilk fiyatın %80'idir: 240 ÷ 0,8 = ${fmt(ilkFiyat)}.`),
  zamIndirim: it("Fiyatı 400 TL olan bir ürüne önce %25 zam, sonra %20 indirim yapılıyor. Son fiyat kaç TL olur?", fmt(zamIndirim), ["380", "420", "360"], `400 × 1,25 × 0,80 = ${fmt(zamIndirim)}. Aynı yüzdeyle artış-azalış ardışık olduğunda sonuç çarpımla bulunur; toplayıp çıkarma yapılmaz.`),
  artis: it("Bir şirketin geliri 8 milyon TL'den 9,6 milyon TL'ye çıkmıştır. Gelir yüzde kaç artmıştır?", `%${fmt(artisYuzde)}`, ["%16", "%18", "%24"], `Artış = (9,6 − 8) ÷ 8 = 0,20 → %${fmt(artisYuzde)}. Yüzde değişim her zaman ESKİ değere bölünür.`),
  isci: it("5 işçi bir işi 12 günde bitiriyor. Aynı işi 8 işçi kaç günde bitirir?", `${fmt(isciGun)} gün`, ["6 gün", "8 gün", "9,5 gün"], `İşçi sayısı ile gün ters orantılıdır: 5 × 12 = 8 × x → x = ${fmt(isciGun)}.`),
  oran: it("Bir karışımda A ile B'nin oranı 3:2'dir ve toplam 45 birimdir. A kaç birimdir?", fmt(buyukPay), ["18", "30", "25"], `Toplam 3 + 2 = 5 parça; 1 parça = 45 ÷ 5 = 9; A = 3 × 9 = ${fmt(buyukPay)}.`),
  ortalama: it("5 sayının ortalaması 18'dir. Bir sayı çıkarılınca kalan 4 sayının ortalaması 16 olmuştur. Çıkarılan sayı kaçtır?", fmt(cikan), ["22", "34", "20"], `Toplam 5 × 18 = 90, kalan toplam 4 × 16 = 64; çıkan = 90 − 64 = ${fmt(cikan)}.`),
  ortHiz: it("Bir araç gidişte 60 km/s, dönüşte aynı yolu 90 km/s hızla gidiyor. Tüm yolculuktaki ortalama hızı kaç km/s'tir?", fmt(ortHiz), ["75", "70", "80"], `Ortalama hız = toplam yol ÷ toplam süre. Yol 180 km alınırsa süre 3 + 2 = 5 saat; (2 × 180) ÷ 5 = ${fmt(ortHiz)}. Hızların aritmetik ortalaması (75) YANLIŞ cevaptır.`),
  bulusma: it("İki şehir arasındaki mesafe 240 km. Aynı anda karşılıklı yola çıkan iki araç 50 km/s ve 70 km/s ile gidiyor. Kaç saat sonra karşılaşırlar?", `${fmt(bulusma)} saat`, ["3 saat", "2,5 saat", "4 saat"], `Karşılıklı harekette hızlar toplanır: 50 + 70 = 120 km/s; 240 ÷ 120 = ${fmt(bulusma)}.`),
  birlikte: it("A bir işi tek başına 12 günde, B ise 6 günde bitirebiliyor. İkisi birlikte çalışırsa iş kaç günde biter?", `${fmt(birlikte)} gün`, ["9 gün", "3 gün", "6 gün"], `Günlük iş: 1/12 + 1/6 = 3/12 = 1/4. İş ${fmt(birlikte)} günde biter.`),
  faiz: it("10.000 TL, yıllık %12 basit faizle 2 yıl işletiliyor. Toplam faiz kaç TL'dir?", "2.400", ["1.200", "2.544", "3.600"], `Basit faiz = anapara × oran × yıl = 10.000 × 0,12 × 2 = 2.400. (Bileşik faizde 2.544 olurdu; soru basit faiz diyor.)`),
  yas: it("Baba 40, oğlu 10 yaşındadır. Kaç yıl sonra baba oğlunun yaşının 2 katı olur?", `${yasX} yıl`, ["10 yıl", "15 yıl", "25 yıl"], `40 + x = 2 × (10 + x) → 40 + x = 20 + 2x → x = ${yasX}.`),
  kombin: it("Bir kişinin 4 gömleği ve 3 pantolonu var. Kaç farklı gömlek-pantolon kombini yapabilir?", String(kombinasyon), ["7", "9", "6"], `Çarpma kuralı: 4 × 3 = ${kombinasyon}.`),
  kar: it("Maliyeti 200 TL olan bir ürün %30 kârla satılıyor. Satış fiyatı kaç TL'dir?", fmt(kar), ["230", "250", "240"], `Kâr maliyet üzerinden hesaplanır: 200 × 1,30 = ${fmt(kar)}.`),
  dizi1: it("2, 6, 12, 20, 30, ? — Sıradaki sayı hangisidir?", "42", ["40", "44", "36"], "Farklar 4, 6, 8, 10 şeklinde 2'şer artıyor; sonraki fark 12 → 30 + 12 = 42. (Terimler n × (n + 1) biçimindedir.)"),
  dizi2: it("3, 6, 12, 24, ? — Sıradaki sayı hangisidir?", "48", ["36", "30", "42"], "Her terim öncekinin 2 katıdır (geometrik dizi): 24 × 2 = 48."),
  dizi3: it("1, 1, 2, 3, 5, 8, ? — Sıradaki sayı hangisidir?", "13", ["11", "12", "15"], "Fibonacci: her terim önceki iki terimin toplamı; 5 + 8 = 13."),
};

const orn = (k: keyof typeof SAYISAL) => blk(SAYISAL[k]);

export const sayisalDers = md(`
Sayısal bölümde amaç **karmaşık matematik** değil, basit işlemleri **hızlı ve hatasız** yapmaktır. Genel yetenek testlerinde süre kısadır; çoğu soru ortaokul düzeyindedir. Bu derste en sık çıkan 7 soru tipini, kısayollarıyla ve çözümlü örneklerle çalışacaksın.

## Yüzde, indirim ve zam
- **Yüzde değişim** = (yeni − eski) ÷ **eski** × 100. Paydada her zaman eski değer vardır.
- **İndirimli fiyat** = ilk fiyat × (1 − indirim). İlk fiyatı bulmak için indirimli fiyatı bu çarpana **bölersin**.
- **Ardışık zam/indirim** yüzdeleri toplanmaz, **çarpılır**: %25 zam + %20 indirim ≠ %5 artış.
- Hızlı yüzdeler: %10 = ÷10 · %5 = %10'un yarısı · %25 = ÷4 · %12,5 = ÷8 · %50 = ÷2.

${orn("indirim")}

${orn("zamIndirim")}

${orn("artis")}

## Oran-orantı ve ortalama
- **Doğru orantı:** biri artınca öbürü de artar (fiyat–miktar). **Ters orantı:** biri artınca öbürü azalır (işçi–gün).
- **Oran 3:2** demek toplam 5 parça demektir; önce **1 parçayı** bul.
- **Ortalama** = toplam ÷ adet. Bir değer eklenip çıkarılınca **toplamla** düşün: ortalama × adet.

${orn("isci")}

${orn("oran")}

${orn("ortalama")}

## Hız – yol – zaman
- **yol = hız × zaman.** Tek yönlü sorularda süre = yol ÷ hız.
- **Karşılıklı** hareket: hızlar **toplanır**. **Aynı yönde** hareket: hızlar **çıkarılır**.
- **Gidiş-dönüş ortalama hızı** hızların ortalaması DEĞİLDİR; toplam yol ÷ toplam süredir.

${orn("ortHiz")}

${orn("bulusma")}

## İş-işçi, faiz ve sayma
- **Birlikte çalışma:** günlük işleri topla (1/12 + 1/6). Toplamın tersi süreyi verir.
- **Basit faiz** = anapara × oran × süre; **bileşik faiz** her dönem faizin üstüne işler (soru hangisini istediğini söyler).
- **Çarpma kuralı:** 4 seçenek × 3 seçenek = 12 durum.

${orn("birlikte")}

${orn("faiz")}

${orn("kombin")}

## Yaş ve kâr problemleri
- **Yaş:** iki kişinin yaş **farkı hep sabit** kalır; denklemi kuracağın yıl sayısına x de.
- **Kâr/zarar:** yüzde, aksi söylenmedikçe **maliyet** üzerinden hesaplanır.

${orn("yas")}

${orn("kar")}

## Sayı dizileri
Sırasıyla dene: **(1)** sabit fark (aritmetik) · **(2)** sabit çarpan (geometrik) · **(3)** farkların farkı (kare/çarpım dizileri) · **(4)** Fibonacci (önceki ikinin toplamı) · **(5)** iki dizi iç içe (tek ve çift sıradaki terimler ayrı kuraldadır).

${orn("dizi1")}

${orn("dizi2")}

${orn("dizi3")}

## Özet ve sınav taktiği
- Soruyu okumadan hesaba girme: **ne soruluyor?** (ilk fiyat mı, son fiyat mı, kaç gün mü?)
- Seçeneklere bakıp **uç değerleri ele** (mantıksız büyük/küçük olanı çizerek).
- Takıldığın soruya fazla süre verme; işaretleyip geç (testte geri dönüş serbest mi, başlangıç ekranından kontrol et).
- Kâğıt-kalem ya da hesap makinesi izni **sınav ekranında yazar**; yoksa zihinden yaklaşık hesapla ve seçenekleri karşılaştır.
`);
