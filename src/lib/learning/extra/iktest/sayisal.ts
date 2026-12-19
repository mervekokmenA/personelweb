import { md, reveal } from "../mulakat/kit";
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

// ---- Ek alıştırmalar (cevaplar yine kodla hesaplanır) ----
const sinif = 18 / 0.6; // erkekler %60
const ilkFiyat2 = 220 / 1.1;
const ardisikIndirim = 500 * 0.8 * 0.9;
const burak = (360 / 9) * 5;
const harita = 7.5 * 5;
const besinci = 5 * 75 - 4 * 70;
const trenDk = (150 / 90) * 60;
const yetisme = 120 / (90 - 60);
const havuz = 1 / (1 / 10 - 1 / 15);
const usta = (3 * 8) / 4;
const sutFiyat = (10 * 12 + 5 * 18) / 15;
const bilesik = 5000 * 1.08 ** 2;
const maliyet = 240 / 1.2;
const sayi30 = 45 / 0.3;
const perm = 5 * 4 * 3 * 2 * 1;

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
  yuzdeSayi: it("Bir sayının %30'u 45'tir. Bu sayı kaçtır?", fmt(sayi30), ["13,5", "135", "75"], `%30'u 45 ise %100'ü: 45 ÷ 0,3 = ${fmt(sayi30)}.`),
  sinif: it("Bir sınıfın %40'ı kızdır. Sınıftaki erkek öğrenci sayısı 18 ise sınıf mevcudu kaçtır?", fmt(sinif), ["24", "36", "45"], `Erkekler %60'tır. 18 ÷ 0,6 = ${fmt(sinif)}. (Kız sayısı 12, toplam 12 + 18 = ${fmt(sinif)}.)`),
  zam: it("Bir ürüne %10 zam yapılınca fiyatı 220 TL olmuştur. Zamdan önceki fiyatı kaç TL'dir?", fmt(ilkFiyat2), ["198", "242", "210"], `Yeni fiyat eskinin %110'udur: 220 ÷ 1,1 = ${fmt(ilkFiyat2)}. (220 − %10 = 198 yanlış çıkar: %10 yeni fiyattan değil, eski fiyattan alınmıştır.)`),
  ardisik: it("500 TL'lik bir ürüne önce %20, sonra bu fiyat üzerinden ek %10 indirim yapılıyor. Son fiyat kaç TL'dir?", fmt(ardisikIndirim), ["350", "400", "370"], `500 × 0,80 × 0,90 = ${fmt(ardisikIndirim)}. İki indirim toplanıp %30 yapılsaydı 350 çıkardı; ardışık indirimler çarpılır.`),
  oran2: it("Ayşe ile Burak'ın paraları 4:5 oranındadır ve toplamları 360 TL'dir. Burak'ın parası kaç TL'dir?", fmt(burak), ["160", "180", "240"], `Toplam 4 + 5 = 9 parça; 1 parça = 360 ÷ 9 = 40; Burak 5 parça = ${fmt(burak)}.`),
  harita: it("Bir haritada 1 cm gerçekte 5 km'yi gösteriyor. Haritada 7,5 cm olan mesafe gerçekte kaç km'dir?", fmt(harita), ["35", "40", "12,5"], `Doğru orantı: 7,5 × 5 = ${fmt(harita)} km.`),
  ort2: it("Bir öğrencinin 4 sınav ortalaması 70'tir. Beşinci sınavdan kaç alırsa 5 sınavın ortalaması 75 olur?", fmt(besinci), ["85", "90", "100"], `5 sınavın toplamı 5 × 75 = 375; ilk 4'ün toplamı 4 × 70 = 280; beşinci = 375 − 280 = ${fmt(besinci)}.`),
  tren: it("Bir tren 90 km/s hızla 150 km'lik yolu kaç dakikada alır?", `${fmt(trenDk)} dakika`, ["90 dakika", "110 dakika", "120 dakika"], `Süre = yol ÷ hız = 150 ÷ 90 = ${fmt(150 / 90)} saat = ${fmt(trenDk)} dakika. Saati dakikaya çevirmeyi (× 60) unutma.`),
  yetisme: it("A aracı 60 km/s hızla yola çıkmış ve 120 km öndedir. Aynı yönde 90 km/s hızla giden B aracı A'ya kaç saatte yetişir?", `${fmt(yetisme)} saat`, ["2 saat", "3 saat", "6 saat"], `Aynı yönde hızlar çıkarılır: 90 − 60 = 30 km/s kapanma hızı; 120 ÷ 30 = ${fmt(yetisme)} saat.`),
  havuz: it("Bir havuzu A musluğu tek başına 10 saatte doldurur. Havuzun tahliye borusu dolu havuzu 15 saatte boşaltır. İkisi aynı anda açıksa havuz kaç saatte dolar?", `${fmt(havuz)} saat`, ["5 saat", "25 saat", "12 saat"], `Dolduran (1/10) eksi boşaltan (1/15): 3/30 − 2/30 = 1/30. Havuz ${fmt(havuz)} saatte dolar. Boşaltan iş çıkarılır, toplanmaz.`),
  usta: it("3 usta bir duvarı 8 günde örüyor. Aynı duvarı 4 usta kaç günde örer?", `${fmt(usta)} gün`, ["5 gün", "7 gün", "10,5 gün"], `Ters orantı: 3 × 8 = 4 × x → x = ${fmt(usta)}.`),
  sut: it("Litresi 12 TL olan 10 litre süt ile litresi 18 TL olan 5 litre süt karıştırılıyor. Karışımın litre fiyatı kaç TL'dir?", fmt(sutFiyat), ["15", "13", "16"], `Toplam tutar 10 × 12 + 5 × 18 = 210 TL; toplam hacim 15 L; 210 ÷ 15 = ${fmt(sutFiyat)}. Fiyatların aritmetik ortalaması (15) yanlıştır: miktarlar farklı.`),
  bilesik: it("5.000 TL yıllık %8 bileşik faizle 2 yıl işletiliyor. Sonunda toplam para kaç TL olur?", "5.832", ["5.800", "5.864", "5.640"], `5.000 × 1,08 × 1,08 = ${fmt(bilesik)} → 5.832. İkinci yıl faiz, birinci yılın faizi dahil tutar üzerinden işler (basit faizde 5.800 olurdu).`),
  maliyet: it("Bir ürün 240 TL'ye satılınca maliyet üzerinden %20 kâr ediliyor. Ürünün maliyeti kaç TL'dir?", fmt(maliyet), ["192", "205", "220"], `Satış = maliyet × 1,20 → maliyet = 240 ÷ 1,2 = ${fmt(maliyet)}. (240 − %20 = 192 yanlıştır: kâr maliyetin %20'sidir, satışın değil.)`),
  dizi4: it("5, 8, 13, 20, 29, ? — Sıradaki sayı hangisidir?", "40", ["38", "41", "37"], "Farklar 3, 5, 7, 9 şeklinde 2'şer artıyor; sonraki fark 11 → 29 + 11 = 40."),
  dizi5: it("2, 3, 5, 7, 11, 13, ? — Sıradaki sayı hangisidir?", "17", ["15", "16", "19"], "Asal sayılar dizisi: 2, 3, 5, 7, 11, 13, 17."),
  dizi6: it("1, 4, 9, 16, 25, ? — Sıradaki sayı hangisidir?", "36", ["30", "35", "49"], "Tam kareler: 1², 2², 3², 4², 5² → 6² = 36."),
  dizi7: it("3, 10, 6, 20, 9, 30, ? — Sıradaki sayı hangisidir?", "12", ["40", "15", "13"], "İki dizi iç içe: tek sıradakiler 3, 6, 9 (+3) → 12; çift sıradakiler 10, 20, 30 (+10). 7. terim tek sıradadır: 12."),
  olasilik: it("Bir torbada 3 kırmızı ve 5 mavi bilye var. Rastgele çekilen bir bilyenin kırmızı olma olasılığı nedir?", "3/8", ["3/5", "5/8", "1/3"], "Olasılık = istenen durum ÷ tüm durumlar = 3 ÷ (3 + 5) = 3/8."),
  perm: it("5 kişi bir sırada kaç farklı biçimde dizilebilir?", String(perm), ["25", "60", "24"], `Sıralama = 5! = 5 × 4 × 3 × 2 × 1 = ${perm}.`),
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

## Çözümlü örnekler (önce kendin dene, sonra cevaba bak)

${reveal("**Örnek 1 — yüzde:** Bir mağazada tişört 150 TL'dir. Önce %20 indirim, sonra kasada ek %10 indirim yapılıyor. Kaç TL ödersin? İndirim toplam yüzde kaçtır?", "1) 150 × 0,80 = **120**. 2) 120 × 0,90 = **108 TL**. 3) Toplam indirim = (150 − 108) ÷ 150 = **%28** (%30 değil).")}

${reveal("**Örnek 2 — oran ve ortalama:** Bir ekipte erkek:kadın = 3:2 ve ekip 40 kişi. Erkeklerin ortalama maaşı 30.000, kadınların ortalama maaşı 35.000 TL. Ekibin ortalama maaşı kaçtır?", "1) Parçalar 3 + 2 = 5; 1 parça = 8 kişi → 24 erkek, 16 kadın. 2) Toplam maaş = 24 × 30.000 + 16 × 35.000 = 720.000 + 560.000 = 1.280.000. 3) Ortalama = 1.280.000 ÷ 40 = **32.000 TL**. (İki ortalamayı toplayıp ikiye bölmek yanlış çıkar: grupların büyüklüğü farklı.)")}

${reveal("**Örnek 3 — hız:** A kenti ile B kenti arası 300 km. Bir araç 100 km/s ile 2 saat gidip 30 dakika dinleniyor, kalan yolu 50 km/s ile gidiyor. Toplam yolculuk kaç saat sürer?", "1) İlk 2 saatte 200 km. 2) Kalan 100 km. 3) 100 ÷ 50 = 2 saat. 4) Toplam = 2 + 0,5 (mola) + 2 = **4,5 saat**. Mola süresini toplama eklemeyi unutma.")}

${reveal("**Örnek 4 — iş:** A tek başına bir işi 20 günde, B 30 günde bitiriyor. İkisi 6 gün birlikte çalıştıktan sonra B ayrılıyor; kalan işi A tek başına kaç günde bitirir?", "1) Günlük iş: 1/20 + 1/30 = 5/60 = 1/12. 2) 6 günde yapılan: 6/12 = 1/2. 3) Kalan 1/2 iş; A günde 1/20 yapar → (1/2) ÷ (1/20) = **10 gün**.")}

${reveal("**Örnek 5 — karışım:** Litresi 40 TL olan 6 L zeytinyağı ile litresi 25 TL olan ayçiçek yağı karıştırılıp karışımın litresi 30 TL'ye çıkarılıyor. Kaç litre ayçiçek yağı katılmıştır?", "Tutar eşitliği: 6 × 40 + x × 25 = (6 + x) × 30 → 240 + 25x = 180 + 30x → 60 = 5x → x = **12 litre**. Kontrol: (240 + 300) ÷ 18 = 30 ✓.")}

## Ek alıştırmalar

### Yüzde
${orn("yuzdeSayi")}

${orn("sinif")}

${orn("zam")}

${orn("ardisik")}

### Oran-orantı ve ortalama
${orn("oran2")}

${orn("harita")}

${orn("ort2")}

${orn("sut")}

### Hız ve iş
${orn("tren")}

${orn("yetisme")}

${orn("havuz")}

${orn("usta")}

### Faiz ve kâr
${orn("bilesik")}

${orn("maliyet")}

### Sayı dizileri ve sayma
${orn("dizi4")}

${orn("dizi5")}

${orn("dizi6")}

${orn("dizi7")}

${orn("olasilik")}

${orn("perm")}

## Özet ve sınav taktiği
- Soruyu okumadan hesaba girme: **ne soruluyor?** (ilk fiyat mı, son fiyat mı, kaç gün mü?)
- Seçeneklere bakıp **uç değerleri ele** (mantıksız büyük/küçük olanı çizerek).
- Takıldığın soruya fazla süre verme; işaretleyip geç (testte geri dönüş serbest mi, başlangıç ekranından kontrol et).
- Kâğıt-kalem ya da hesap makinesi izni **sınav ekranında yazar**; yoksa zihinden yaklaşık hesapla ve seçenekleri karşılaştır.
`);
