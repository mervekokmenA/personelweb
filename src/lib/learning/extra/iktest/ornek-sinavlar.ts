import { md } from "../mulakat/kit";
import { cozumle, fmt, it } from "./soru";

/* Örnek sınavlar: herkese açık, ücretsiz yetenek testi sayfalarındaki soruların UYARLAMASI.
   Soru cümleleri ve çözümler bu site için yeniden yazılmıştır; derste kaynak bağlantısı verilmez.
   Tablo, şekil ya da eksik yönerge gerektiren sorular alınmamıştır. */

/* ===== Örnek Sınav 1: AhaSlides "Mülakat için yetenek testi" + Kenexa ücretsiz örnek ===== */
const k1 = { eski: 20, yeni: 30 };
const lap = 360;
const lapIlk = lap / 0.8;
const ortSon = 14 * 4, ort5 = 15 * 5;
const kar = 7200;
const buyukPay = (kar / 9) * 4;
const minibusSaat = (150 / (150 / 2.5)) ;
const yol210 = 210 / (150 / 2.5);

export const SINAV1 = {
  a1: it(`Bir bölgedeki kar kalınlığı ${k1.eski} cm'den ${k1.yeni} cm'ye çıkmıştır. Kalınlık yüzde kaç artmıştır?`, `%${fmt(((k1.yeni - k1.eski) / k1.eski) * 100)}`, ["%30", "%40", "%60"], "x"),
  a2: it(`Bir dizüstü bilgisayar %20 indirimle ${lap} £'a satılıyor. İndirimsiz fiyatı kaç £'tır?`, `${fmt(lapIlk)} £`, ["432 £", "480 £", "500 £"], "x"),
  a3: it("Dört satış temsilcisinin ortalama anlaşma sayısı 14'tür. Beşinci temsilci eklenince ortalama 15 oluyor. Beşinci temsilci kaç anlaşma yapmıştır?", String(ort5 - ortSon), ["15", "17", "21"], "x"),
  a4: it(`${kar} £'lık kâr, üç ortak arasında 2:3:4 oranında paylaşılıyor. En büyük pay kaç £'tır?`, `${fmt(buyukPay)} £`, ["2.400 £", "2.800 £", "3.600 £"], "x"),
  a5: it("Bir minibüs 150 km'yi 2 saat 30 dakikada alıyor. Aynı hızla 210 km'yi kaç saatte alır?", `${fmt(yol210)} saat (3 sa 30 dk)`, ["3 saat", "3 saat 45 dk", "4 saat"], "x"),
  a6: it("\"Nüfuz\" sözcüğünün anlamca en yakın karşılığı hangisidir?", "Prestij (etki gücü)", ["Topak", "Blok", "Grup"], "x"),
  a7: it("Termometre : sıcaklık = cetvel : ?", "uzunluk", ["ağırlık", "hız", "zaman"], "x"),
  a8: it("2, 6, 18, 54, ? dizisinde soru işareti yerine hangi sayı gelmelidir?", "162", ["108", "148", "216"], "x"),
  a9: it("A, C, F, J, O, ? dizisinde (26 harfli İngiliz alfabesine göre) soru işareti yerine hangi harf gelmelidir?", "U", ["T", "V", "W"], "x"),
  a10: it("Önerme (A): James Watt'ın ayrı kondansatörlü buhar makinesi Newcomen makinesinden daha verimliydi. Gerekçe (R): Newcomen makinesi her strokta silindiri soğutup yeniden ısıttığı için ısı israf ediyordu. Hangisi doğrudur?", "A ve R doğrudur; R, A'yı açıklar", ["A ve R doğrudur; ancak R, A'yı açıklamaz", "A doğru, R yanlıştır", "A ve R yanlıştır"], "x"),
  a11: it("Tüm denetçiler muhasebecidir. Bazı muhasebeciler İspanyolca konuşur. Aşağıdakilerden hangisi kesinlikle doğrudur?", "Verilenlerden hiçbiri kesin olarak çıkarılamaz", ["Bazı denetçiler İspanyolca konuşur", "İspanyolca konuşan herkes muhasebecidir", "Tüm denetçiler İspanyolca konuşur"], "x"),
  a12: it("Ofiste herkese yeni sandalye verilirken sana verilmedi. Aşağıdaki davranışlardan hangisi en etkilidir?", "Yöneticine sandalyenin neden verilmediğini sormak", ["Meslektaşlarına yüksek sesle şikâyet etmek", "Bir meslektaşının sandalyesini alıp kullanmak", "Hiçbir şey söylemeden ayakta çalışmak"], "x"),
  a13: it("Bir meslektaşının raporunda tasarruf miktarını abartan bir hesap hatası fark ettin; rapor bir saat içinde müşteriye gidecek. En etkili davranış hangisidir?", "Meslektaşına hemen haber verip düzeltmesini sağlamak", ["Hiçbir şey söylememek", "Raporu kendin düzeltip haber vermemek", "Müşteriye hatadan haberdar eden ayrı bir e-posta yazmak"], "x"),
  a14: it("İki farklı yöneticin aynı gün teslim edilecek iki acil iş istedi; ikisini birden yetiştirmen mümkün değil. En etkili davranış hangisidir?", "İki yöneticiye çakışmayı bildirip önceliği belirlemelerini istemek", ["Önce istenen işi yapıp ötekini söylememek", "İkisine de acele edip umut etmek", "Daha kolay olanı seçmek"], "x"),
  a15: it("A dişlisinin 40 dişi vardır ve saniyede 10 devir yapar. Ona geçmeli 20 dişli B dişlisi saniyede kaç devir yapar?", "20", ["5", "10", "40"], "x"),
  a16: it("Bir kaldıracın dayanak noktasından 0,5 m uzağa 120 N'luk yük asılmıştır. Öbür tarafta dayanak noktasından 1,5 m uzaktan hangi kuvvet dengeyi sağlar?", "40 N", ["20 N", "60 N", "360 N"], "x"),
  a17: it("3×3×3 boyutlu, dışı kırmızıya boyalı bir küp 27 eş küçük küpe kesiliyor. Tam iki yüzü kırmızı olan kaç küçük küp vardır?", "12", ["8", "16", "24"], "x"),
  a18: it("Kayıt 1: KR-4829-T | 17 Mill Lane — Kayıt 2: KR-4892-T | 17 Mill Lone (isim aynıdır). İki kayıt kaç alanda farklıdır?", "2", ["0", "1", "3"], "x"),
  k1: it("Bir şirket 32.000 litre yakıtı bir yerden, 21.500 litreyi başka bir yerden aldı. Yakıtın yoğunluğu 0,80 kg/litre ise toplam kütle kaç tondur?", "42,8 ton", ["47,1 ton", "53,5 ton", "66,9 ton"], "x"),
  k2: it("795 dakika kaç saat eder?", "13,25 saat (13 saat 15 dakika)", ["7,95 saat", "13,15 saat", "13,20 saat"], "x"),
  k3: it("Bir destek hizmetinde ilk 500 bilet 9 £'dan, sonraki biletler 6 £'dan ücretlendirilir. 1.300 bilet toplam kaç £'tır?", "9.300 £", ["10.200 £", "11.700 £", "12.300 £"], "x"),
};

export const COZUM1: Record<string, string> = {
  "SINAV1.a1": `1) Değişim = ${k1.yeni} − ${k1.eski} = ${k1.yeni - k1.eski} cm.
2) Yüzde değişim = değişim ÷ ESKİ = ${k1.yeni - k1.eski} ÷ ${k1.eski} = 0,5.
3) %50.
✗ %30 → yeni değer 30 diye yüzdeyi sayıyla karıştırmak. ✗ %60 → payda olarak yeni değer yerine bir başka değer kullanmak.`,
  "SINAV1.a2": `1) İndirimli fiyat, ilk fiyatın %80'idir (%100 − %20).
2) İlk fiyat × 0,8 = ${lap} → ilk fiyat = ${lap} ÷ 0,8 = ${fmt(lapIlk)}.
3) Kontrol: ${fmt(lapIlk)} × 0,8 = ${lap} ✓
✗ 432 → ${lap} × 1,2 (indirimi indirimli fiyata eklemek). ✗ 480 ve 500 → yaklaşık tahminler, hesapla uyuşmaz.`,
  "SINAV1.a3": `1) İlk dördün toplamı: 14 × 4 = ${ortSon}.
2) Beş kişinin toplamı: 15 × 5 = ${ort5}.
3) Beşinci = ${ort5} − ${ortSon} = ${ort5 - ortSon}.
4) Kontrol: (${ortSon} + ${ort5 - ortSon}) ÷ 5 = 15 ✓
✗ 15 → yeni ortalamayı beşincinin değeri sanmak.`,
  "SINAV1.a4": `1) 2 + 3 + 4 = 9 parça; bir parça = ${kar} ÷ 9 = ${kar / 9}.
2) En büyük pay = 4 × ${kar / 9} = ${fmt(buyukPay)} £.
✗ 2.400 £ → en küçük pay (2 parça değil 3 ile karıştırmak). ✗ 3.600 £ → toplam parçayı 8 sanmak.`,
  "SINAV1.a5": `1) Hız = 150 ÷ 2,5 = 60 km/sa.
2) Süre = 210 ÷ 60 = ${fmt(yol210)} saat.
3) 3,5 saat = 3 saat 30 dakika.
✗ 3 saat → 180 km. ✗ 3 saat 45 dk → hızı 56 km/sa almak. ✗ 4 saat → 240 km.`,
  "SINAV1.a6": `1) Nüfuz: bir kişinin ya da kurumun başkaları üzerindeki etkisi, saygınlığı.
2) En yakın anlam: prestij / etki gücü.
✗ Topak, blok, grup → anlamca ilgisizdir.`,
  "SINAV1.a7": `1) Termometre sıcaklığı ölçer (araç : ölçtüğü büyüklük).
2) Aynı ilişki: cetvel uzunluğu ölçer.
✗ Ağırlık, hız, zaman → cetvelin ölçtüğü şeyler değil.`,
  "SINAV1.a8": `1) Oran: 6÷2 = 3, 18÷6 = 3, 54÷18 = 3 → her terim 3 ile çarpılıyor (geometrik dizi).
2) Sıradaki: 54 × 3 = 162.
✗ 108 → 2 ile çarpmak. ✗ 216 → 4 ile çarpmak.`,
  "SINAV1.a9": `1) Harflerin sırası (A=1): 1, 3, 6, 10, 15.
2) Farklar: +2, +3, +4, +5 → sıradaki fark +6.
3) 15 + 6 = 21 → 21. harf U.
✗ T (20) → fark +5. ✗ V (22) → fark +7. ✗ W (23) → fark +8.`,
  "SINAV1.a10": `1) A doğru mu? Evet, ayrı kondansatör Watt'ın temel yeniliğidir.
2) R doğru mu? Evet, Newcomen'de silindir sürekli soğutulup ısıtıldığı için enerji harcanıyordu.
3) Isı israfı verimsizliğin nedenidir; yani R, A'yı açıklar.
✗ "Açıklamaz" → nedensellik doğrudan. ✗ Diğerleri → ikisi de doğrudur.`,
  "SINAV1.a11": `1) Tüm denetçiler ⊂ muhasebeciler.
2) Bazı muhasebeciler İspanyolca konuşur; bu grubun denetçilerle kesişmesi bilinmiyor.
3) Üç sonuç da kesin değildir; hiçbiri kesin çıkarılamaz.
✗ "Bazı denetçiler..." → o bazıları denetçi olmayabilir. ✗ "İspanyolca konuşan herkes..." → ters çıkarım. ✗ "Tüm denetçiler..." → yalnızca bazıları kesin.`,
  "SINAV1.a12": `1) Sorun bir eksiklik; çözüm kararı veren kişiye doğrudan sormaktır.
2) Yönetici sandalyenin neden verilmediğini bilir ve çözebilir.
✗ Yüksek sesle şikâyet → ortam bozar. ✗ Başkasının sandalyesini almak → sorun yaratır. ✗ Hiçbir şey söylememek → sorun çözülmez.`,
  "SINAV1.a13": `1) Hata bir saat içinde müşteriye ulaşacak; zaman kısıtlı.
2) Raporun sahibine hemen söylemek hem hızlıdır hem sorumluluğu sahibinde bırakır.
✗ Hiçbir şey söylememek → hata müşteriye gider. ✗ Sessizce düzeltmek → sahibi öğrenmez. ✗ Müşteriye ayrı e-posta → gereksiz güven kaybı; önce düzeltme denenmeli.`,
  "SINAV1.a14": `1) Öncelik kararı iki yöneticinin işidir; seçim sana ait olmamalı.
2) Çakışmayı birlikte bildirmek şeffaflık sağlar.
✗ Birini söylememek → güven sorunu. ✗ Acele etmek → kalite düşer. ✗ Kolay olanı seçmek → önceliği iş değeri belirlemeli.`,
  "SINAV1.a15": `1) Dişlilerde diş × devir sabittir: 40 × 10 = 400.
2) B için 20 × v = 400 → v = 20 devir/sn.
✗ 10 → dişliler farklıyken devrin aynı kalması. ✗ 5 → oranı ters kurmak.`,
  "SINAV1.a16": `1) Denge: yük × yük kolu = kuvvet × kuvvet kolu.
2) 120 × 0,5 = 60.
3) Kuvvet = 60 ÷ 1,5 = 40 N.
✗ 60 N → kuvvet koluna bölmeyi unutmak. ✗ 360 N → kolları ters çarpmak.`,
  "SINAV1.a17": `1) İki yüzü boyalı küçük küpler 3×3×3 küpün kenarlarının ortasındadır (köşe değil).
2) 12 kenarın her birinde 3 − 2 = 1 küp var.
3) 12 × 1 = 12.
4) Kontrol: köşe 8 + kenar 12 + yüz merkezi 6 + iç 1 = 27 ✓
✗ 8 → köşe küpleri (üç yüzü boyalı). ✗ 24 → her kenara 2 küp saymak.`,
  "SINAV1.a18": `1) Alanlar: kod ve adres (isim aynı).
2) Kod: KR-4829-T ≠ KR-4892-T (29 ↔ 92) → farklı.
3) Adres: Mill Lane ≠ Mill Lone → farklı.
4) Farklı alan: 2.
✗ 1 → ikisini birden görememek.`,
  "SINAV1.k1": `1) Toplam litre: 32.000 + 21.500 = 53.500 L.
2) Kütle = 53.500 × 0,80 = 42.800 kg.
3) 1 ton = 1.000 kg → 42,8 ton.
✗ 53,5 ton → yoğunluğu hiç kullanmamak. ✗ 66,9 ton → yoğunluğa bölmek.`,
  "SINAV1.k2": `1) 795 ÷ 60 = 13 tam saat ve kalan 795 − 780 = 15 dakika.
2) 15 dakika = 0,25 saat → 13,25 saat.
✗ 13,15 → dakikayı yüzlük sistemle yazmak. ✗ 7,95 → ondalık kaydırma.`,
  "SINAV1.k3": `1) İlk 500 bilet: 500 × 9 = 4.500 £.
2) Kalan: 1.300 − 500 = 800 bilet × 6 = 4.800 £.
3) Toplam: 4.500 + 4.800 = 9.300 £.
✗ 11.700 £ → 1.300 × 9 (tümüne ilk fiyat). ✗ 10.200 £ ve 12.300 £ → kademeleri yanlış uygulamak.`,
};
cozumle("SINAV1", SINAV1, COZUM1);

/* ===== Örnek Sınav 2: AhaSlides "Analitik akıl yürütme" ===== */
const sinif = 12 + 19 - 1;
const harfSayi = [..."REASON"].reduce((s, c) => s + (c.charCodeAt(0) - 64), 0);
const q4 = [120, 150, 165, 231];
const artis = q4.slice(1).map((v, i) => ((v - q4[i]) / q4[i]) * 100);
const butce = 240000;
const fark = butce * 0.3;

export const SINAV2 = {
  b1: it("2, 5, 10, 17, 26, ? dizisinde soru işareti yerine hangi sayı gelmelidir?", "37", ["35", "36", "38"], "x"),
  b2: it("5, 10, 8, 16, 14, 28, ? dizisinde soru işareti yerine hangi sayı gelmelidir?", "26", ["24", "30", "56"], "x"),
  b3: it("7, 3, 11, 6, 15, 12, 19, ? dizisinde soru işareti yerine hangi sayı gelmelidir?", "24", ["18", "21", "30"], "x"),
  b4: it("3, 8, 15, 24, 34, 48 dizisinde bir terim kurala uymamaktadır. Hangisidir?", "34", ["8", "24", "48"], "x"),
  b5: it("Kalem : yazar = neşter : ?", "cerrah", ["hemşire", "hastane", "ameliyat"], "x"),
  b6: it("Bölüm : kitap = sahne : ?", "oyun", ["aktör", "kuşak", "ara"], "x"),
  b7: it("7 : 49 = 12 : ?", "144", ["84", "96", "169"], "x"),
  b8: it("Kilometre, Kilogram, Milimetre, Mil sözcüklerinden hangisi diğerlerinden farklı gruba aittir?", "Kilogram", ["Kilometre", "Milimetre", "Mil"], "x"),
  b9: it("27, 64, 125, 150, 216 sayılarından hangisi diğerlerinden farklı gruba aittir?", "150", ["27", "125", "216"], "x"),
  b10: it("Tüm doktorlar mezundur. Bazı mezunlar sporcudur. (1) Bazı doktorlar sporcudur. (2) Bazı sporcular mezundur. Hangisi kesinlikle doğrudur?", "Yalnız 2", ["Yalnız 1", "1 ve 2", "Hiçbiri"], "x"),
  b11: it("Hiçbir kedi köpek değildir. Tüm köpekler evcildir. (1) Hiçbir kedi evcil değildir. (2) Bazı evcil hayvanlar kedi değildir. Hangisi kesinlikle doğrudur?", "Yalnız 2", ["Yalnız 1", "1 ve 2", "Hiçbiri"], "x"),
  b12: it("Bazı tabletler telefondur. Tüm telefonlar cihazdır. (1) Bazı cihazlar tablettir. (2) Tüm tabletler cihazdır. Hangisi kesinlikle doğrudur?", "Yalnız 1", ["Yalnız 2", "1 ve 2", "Hiçbiri"], "x"),
  b13: it("Yağmur yağarsa maç iptal edilir. Maç iptal edilmedi. Buradan ne çıkar?", "Yağmur yağmadı", ["Yağmur yağdı", "Yağmur yağmış olabilir", "Maç yağmurda oynandı"], "x"),
  b14: it("Yalnızca yöneticilerin anahtarı vardır. Tom yönetici değildir. (1) Tom'un anahtarı yoktur. (2) Her yöneticinin anahtarı vardır. Hangisi kesinlikle doğrudur?", "Yalnız 1", ["Yalnız 2", "1 ve 2", "Hiçbiri"], "x"),
  b15: it("Beş kişi tek sıra hâlinde duruyor. Asha sıranın bir ucunda, Dina onun hemen yanında. Eli, Dina'nın yanında değil. Ben, Eli ile Chen'in tam ortasında duruyor. Sıranın tam ortasında kim durur?", "Chen", ["Ben", "Eli", "Dina"], "x"),
  b16: it("Meera sınıfta en üstten 12., en alttan 19. sıradadır. Sınıfta kaç kişi vardır?", String(sinif), ["29", "31", "32"], "x"),
  b17: it("Bir kodlamada MANGO sözcüğü NBOHP olarak yazılıyor. Aynı kurala göre APPLE nasıl yazılır?", "BQQMF", ["BPPLE", "CQQNG", "ZOOKD"], "x"),
  b18: it("Bir dilde \"limon armut erik\" = \"ka mo ti\", \"armut üzüm\" = \"mo lu\", \"erik üzüm incir\" = \"lu ti ba\" olarak kodlanmıştır. \"Limon\" sözcüğünün kodu nedir?", "ka", ["mo", "ti", "ba"], "x"),
  b19: it("A = 1, B = 2, … Z = 26 (İngiliz alfabesi) ise REASON sözcüğünün harf değerleri toplamı kaçtır?", String(harfSayi), ["67", "70", "75"], "x"),
  b20: it("Asha, bir kişi için \"O, annemin tek erkek kardeşinin oğludur\" diyor. Bu kişi Asha'nın nesidir?", "Kuzeni (dayısının oğlu)", ["Kardeşi", "Amcası", "Yeğeni"], "x"),
  b21: it("A, B'nin kız kardeşidir. C, B'nin annesidir. D, C'nin babasıdır. E ise D'nin annesidir. E, A'nın nesidir?", "Büyük büyükannesi", ["Büyükannesi", "Annesi", "Teyzesi"], "x"),
  b22: it("Bir şirketin çeyreklik satışları sırasıyla 120, 150, 165 ve 231 birimdir. Hangi çeyrekte önceki çeyreğe göre yüzde artış en yüksektir?", "4. çeyrek", ["2. çeyrek", "3. çeyrek", "Hepsi eşittir"], "x"),
  b23: it("240.000 TL'lik bütçenin %45'i personele, %15'i pazarlamaya ayrılmıştır. Personel ile pazarlama harcamaları arasındaki fark kaç TL'dir?", `${fark.toLocaleString("tr-TR")} TL`, ["60.000 TL", "80.000 TL", "108.000 TL"], "x"),
  b24: it("Bir kurye başlangıç noktasından 9 km kuzeye, sonra 12 km doğuya gidiyor. Başlangıç noktasına düz çizgi uzaklığı kaç km'dir?", "15 km", ["17 km", "19 km", "21 km"], "x"),
  b25: it("Bir şirket yeni uygulamayı kullanıma açtıktan sonra destek taleplerinin %30 azaldığını belirtiyor ve bunu uygulamanın başarısına bağlıyor. Aşağıdakilerden hangisi bu iddiayı en çok zayıflatır?", "Geri ödeme taleplerinin ayrı bir forma taşınması ve artık destek talebi olarak sayılmaması", ["Uygulamanın mağaza puanının 4,6 olması", "Bazı müşterilerin uygulamayı hiç yüklememiş olması", "Destek personelinin uygulamayı kolay bulması"], "x"),
  b26: it("\"Şimdiye kadar gördüğüm tüm kuğular beyazdı; dolayısıyla bütün kuğular beyazdır.\" Bu çıkarım nasıl nitelendirilir?", "Tümevarımsal; sonuç yalnızca olasıdır", ["Tümdengelimsel; sonuç kesindir", "Tümdengelimsel; sonuç yalnızca olasıdır", "Tümevarımsal; sonuç kesindir"], "x"),
};

export const COZUM2: Record<string, string> = {
  "SINAV2.b1": `1) Terimleri kareyle karşılaştır: 2 = 1²+1, 5 = 2²+1, 10 = 3²+1, 17 = 4²+1, 26 = 5²+1.
2) Sıradaki: 6² + 1 = 37.
✗ 35, 36, 38 → kareli kuralla uyuşmaz.`,
  "SINAV2.b2": `1) İşlemler sırayla: ×2, −2, ×2, −2…: 5→10 (×2), 10→8 (−2), 8→16 (×2), 16→14 (−2), 14→28 (×2).
2) Sıradaki işlem −2: 28 − 2 = 26.
✗ 56 → ×2 devam ettirmek. ✗ 24, 30 → kurala uymaz.`,
  "SINAV2.b3": `1) İki iç içe dizi: tek sıradakiler 7, 11, 15, 19 (+4); çift sıradakiler 3, 6, 12, ? (×2).
2) Sıradaki terim çift sırada: 12 × 2 = 24.
✗ 18, 21, 30 → kurallardan biri uygulanmamış.`,
  "SINAV2.b4": `1) Terimler n² − 1: 2²−1 = 3, 3²−1 = 8, 4²−1 = 15, 5²−1 = 24, 6²−1 = 35, 7²−1 = 48.
2) Beşinci terim 35 olmalıydı; 34 yazılmış.
✗ Diğerleri kurala uyar.`,
  "SINAV2.b5": `1) Kalem yazarın aracıdır; ilişki: araç : kullanan meslek.
2) Neşter cerrahın aracıdır.
✗ Hemşire, hastane, ameliyat → neşterin birincil kullanıcısı cerrahtır.`,
  "SINAV2.b6": `1) Bölüm, kitabın parçasıdır; sahne de oyunun (tiyatro) parçasıdır.
2) İlişki: parça : bütün → sahne : oyun.
✗ Aktör, kuşak, ara → parça–bütün ilişkisi değil.`,
  "SINAV2.b7": `1) 7 → 49: sayının karesi (7² = 49).
2) 12 → 12² = 144.
✗ 84, 96, 169 → karesi değil.`,
  "SINAV2.b8": `1) Kilometre, milimetre ve mil uzunluk birimidir.
2) Kilogram kütle birimidir → farklıdır.
✗ Diğerleri uzunluk birimi.`,
  "SINAV2.b9": `1) 27 = 3³, 64 = 4³, 125 = 5³, 216 = 6³ → mükemmel küpler.
2) 150 küp değildir.
✗ Diğerleri tam küptür.`,
  "SINAV2.b10": `1) Doktorlar ⊂ mezunlar; bazı mezunlar sporcu.
2) (1) bazı doktorlar sporcu → o "bazı mezun" doktor olmayabilir, kesin değil.
3) (2) bazı sporcular mezun → "bazı mezunlar sporcudur" cümlesinin yönü ters çevrilmiş hâli, kesin doğru.
✗ 1 → kesin değil.`,
  "SINAV2.b11": `1) Kedi ∩ köpek = ∅; köpekler ⊂ evcil.
2) (1) kediler evcil değil → kedinin evcil olup olmadığı bilinmiyor, kesin değil.
3) (2) bazı evcil hayvanlar kedi değil → köpekler evcil ve kedi değil; kesin doğru.
✗ 1 → kesin değil.`,
  "SINAV2.b12": `1) Bazı tabletler telefon; tüm telefonlar cihaz.
2) (1) Telefon olan tabletler cihazdır; yani bazı cihazlar tablettir → doğru.
3) (2) Tüm tabletlerin cihaz olduğu bilinmiyor (yalnızca telefon olanları biliniyor) → kesin değil.
✗ 2 → genelleme.`,
  "SINAV2.b13": `1) Kural: yağmur → iptal.
2) İptal olmadı → yağmur olmamıştır (kontrapozitif).
✗ Yağmur yağdı → kuralla çelişir. ✗ Yağmış olabilir → kuralı bozar.`,
  "SINAV2.b14": `1) Kural: anahtarı olan → yönetici.
2) Tom yönetici değil → anahtarı yoktur (1 doğru).
3) (2) "her yöneticinin anahtarı var" → kuralın tersi, kesin değil.
✗ 2 → tersine çevirmek.`,
  "SINAV2.b15": `1) Asha 1. sırada, Dina 2. sırada (Asha'nın yanında).
2) Kalan sıralar 3, 4, 5. Ben, Eli ile Chen'in tam ortasında → Ben 4. sırada, Eli ve Chen 3 ve 5. sıralarda.
3) Eli Dina'nın yanında olamaz (3. sıra Dina'ya komşu) → Eli 5., Chen 3.
4) Ortadaki (3.) Chen.
✗ Ben → 4. sıra. ✗ Eli → 5. sıra. ✗ Dina → 2. sıra.`,
  "SINAV2.b16": `1) Meera üstten 12., alttan 19. → kendisi iki sayımda da var.
2) Toplam = 12 + 19 − 1 = ${sinif}.
✗ 31 → kendisini iki kez saymak.`,
  "SINAV2.b17": `1) Her harf alfabede bir sonraki harfe kayıyor: M→N, A→B, N→O, G→H, O→P.
2) APPLE: A→B, P→Q, P→Q, L→M, E→F = BQQMF.
✗ Diğerleri kurala uymuyor.`,
  "SINAV2.b18": `1) "armut" ilk iki cümlede ortak, kodlarda "mo" ortak → armut = mo.
2) "erik" birinci ve üçüncüde ortak, kodlarda "ti" ortak → erik = ti.
3) "üzüm" ikinci ve üçüncüde ortak, kodlarda "lu" ortak → üzüm = lu.
4) Birinci cümlede kalan sözcük "limon", kalan kod "ka" → limon = ka.
✗ mo → armut. ✗ ti → erik. ✗ ba → incir.`,
  "SINAV2.b19": `1) R=18, E=5, A=1, S=19, O=15, N=14.
2) Toplam: 18 + 5 + 1 + 19 + 15 + 14 = ${harfSayi}.
✗ 67, 70, 75 → toplama hatası.`,
  "SINAV2.b20": `1) Annenin tek erkek kardeşi = dayı.
2) Dayının oğlu = dayı oğlu = kuzen.
✗ Kardeşi → aynı anne babadan olurdu. ✗ Amcası → babanın erkek kardeşi. ✗ Yeğeni → kardeşinin çocuğu.`,
  "SINAV2.b21": `1) A'nın annesi C (A, B'nin kız kardeşi, C B'nin annesi).
2) D, C'nin babası → A'nın dedesi.
3) E, D'nin annesi → A'nın dedesinin annesi = büyük büyükannesi.
✗ Büyükannesi → C'nin annesi olurdu. ✗ Annesi → C. ✗ Teyzesi → annenin kız kardeşi.`,
  "SINAV2.b22": `1) 2. çeyrek: (150 − 120) ÷ 120 = %${fmt(artis[0])}.
2) 3. çeyrek: (165 − 150) ÷ 150 = %${fmt(artis[1])}.
3) 4. çeyrek: (231 − 165) ÷ 165 = %${fmt(artis[2])}.
4) En yüksek: 4. çeyrek.
✗ 2. çeyrek → %25. ✗ 3. çeyrek → %10 (mutlak artış küçük).`,
  "SINAV2.b23": `1) Personel − pazarlama = %45 − %15 = %30.
2) 240.000 × 0,30 = ${fark.toLocaleString("tr-TR")} TL.
✗ 60.000 TL → %25'ini almak. ✗ 108.000 TL → yalnızca personelin %45'i.`,
  "SINAV2.b24": `1) Kuzey ve doğu dik yönlerdir; Pisagor: uzaklık² = 9² + 12² = 81 + 144 = 225.
2) Uzaklık = 15 km.
✗ 17, 19, 21 → toplam 21 olurdu (9 + 12), düz çizgi daha kısa.`,
  "SINAV2.b25": `1) İddia: destek talebi azalması uygulamanın başarısından kaynaklanıyor.
2) Zayıflatmak için azalmayı başka nedenle açıklayan bilgi aranır: bazı taleplerin artık sayılmaması rakamı yapay olarak düşürür.
✗ Mağaza puanı, yüklememiş müşteri, personelin görüşü → azalmayı açıklamaz ya da iddiayı destekler.`,
  "SINAV2.b26": `1) Gözlenen örneklerden tüm kuğulara geçiliyor → tümevarım.
2) Gözlem sayısı ne kadar çok olursa olsun siyah bir kuğu çıkabilir; sonuç olasıdır.
✗ Tümdengelimsel → genel kuraldan özele gidilmiyor. ✗ "Kesindir" → gelecek örnekler garanti edilmez.`,
};
cozumle("SINAV2", SINAV2, COZUM2);

const KAYNAK1 = `Bu sınavdaki sorular, herkese açık ücretsiz yetenek testlerindeki soru tiplerinden **bu site için yeniden yazılmış uyarlamalardır**; soru cümleleri ve çözümler bize aittir. Tablo ya da şekle bağlı sorular alınmamıştır.`;
const KAYNAK2 = `Bu sınavdaki sorular, herkese açık ücretsiz analitik akıl yürütme testlerindeki soru tiplerinden **bu site için yeniden yazılmış uyarlamalardır**; soru cümleleri ve çözümler bize aittir. Şekil, tablo ya da eksik ipucu gerektiren sorular alınmamıştır.`;

const NASIL = `
## Nasıl çözülür?
1. Sayfanın üstündeki **Süreli çöz** düğmelerinden süreyi seç (öneri: soru başına yaklaşık 1 dakika) ya da süresiz çalış.
2. Takıldığın soruyu işaretleyip geç; süre dolunca test otomatik kontrol edilir.
3. Sonuçta yanlışlarını incele; her sorunun adım adım çözümü vardır.
4. İstediğin zaman **Bu denemeyi sıfırla** ile baştan başlayabilirsin.`;

export const sinav1Ders = md(`
**Örnek Sınav 1: Yetenek testi (sayısal, sözel, mantık, durum yargı, mekanik; 21 soru).**

${KAYNAK1}
${NASIL}
`);

export const sinav2Ders = md(`
**Örnek Sınav 2: Analitik akıl yürütme (diziler, analoji, mantık, sıralama, kodlama, veri; 26 soru).**

${KAYNAK2}
${NASIL}
`);
