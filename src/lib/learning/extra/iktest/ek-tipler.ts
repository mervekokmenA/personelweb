import { md } from "../mulakat/kit";
import { blk, cozumle, fmt, it } from "./soru";
import type { QuizQuestion } from "../../types";

/* Bu bölüm, işe alım test yayıncılarının sık kullandığı soru TİPLERİNİN özgün alıştırmalarıdır.
   Sayılar ve cümleler bu site için yazılmıştır; hiçbir yayıncının sorusu kopyalanmamıştır. Sayısal cevaplar kodla hesaplanır. */

/* ---------- Mekanik ve uzamsal ---------- */
const dA = 30, vA = 12, dB = 18;
const vB = (dA * vA) / dB;
const yuk = 90, yukKol = 0.8, kuvKol = 2;
const kuvvet = (yuk * yukKol) / kuvKol;
const n = 4;
const iki = 12 * (n - 2);
const sifir = (n - 2) ** 3;
const trenL = 120, trenV = 20, tunelL = 280;
const tunelSure = (trenL + tunelL) / trenV;

export const MEK = {
  disli: it(`A dişlisi ${dA} dişlidir ve saniyede ${vA} devir yapar. A'ya doğrudan geçmeli ${dB} dişli B dişlisi saniyede kaç devir yapar?`, fmt(vB), [fmt((dB * vA) / dA), String(vA), String(dA)], "x"),
  kaldirac: it(`Bir kaldıracın dayanak noktasından ${fmt(yukKol)} m uzaktaki ucuna ${yuk} N'luk yük asılmıştır. Dengeyi, dayanak noktasından ${kuvKol} m uzaktan uygulanan kaç N'luk kuvvet sağlar?`, `${fmt(kuvvet)} N`, [`${fmt((yuk * kuvKol) / yukKol)} N`, `${fmt(yuk * yukKol)} N`, `${fmt(yuk / kuvKol)} N`], "x"),
  kup2: it(`${n}×${n}×${n} boyutlu bir küp, dış yüzeyi tamamen boyandıktan sonra 1×1×1'lik küçük küplere ayrılıyor. Tam iki yüzü boyalı kaç küçük küp vardır?`, String(iki), ["12", "16", "32"], "x"),
  kup0: it(`${n}×${n}×${n} boyutlu bir küp, dış yüzeyi tamamen boyandıktan sonra 1×1×1'lik küçük küplere ayrılıyor. Hiçbir yüzü boyalı olmayan kaç küçük küp vardır?`, String(sifir), ["16", "4", "12"], "x"),
  birim: it("Saatte 72 km hızla giden bir aracın hızı saniyede kaç metredir?", "20 m/sn", ["7,2 m/sn", "259,2 m/sn", "12 m/sn"], "x"),
  tunel: it(`${trenL} m uzunluğundaki bir tren ${trenV} m/sn sabit hızla ${tunelL} m'lik bir tünele giriyor. Trenin tünelden tamamen çıkması (ön ucun girişinden son ucun çıkışına kadar) kaç saniye sürer?`, `${fmt(tunelSure)} sn`, [`${fmt(tunelL / trenV)} sn`, `${fmt(trenL / trenV)} sn`, `${fmt((tunelL - trenL) / trenV)} sn`], "x"),
};

/* ---------- Durum yargı ---------- */
export const DURUM = {
  rapor: it("Bir iş arkadaşının hazırladığı raporda toplam formülünün yanlış hücreleri kapsadığını fark ettin; rapor yarın sabah müşteriye gidecek. En etkili davranış hangisidir?", "Arkadaşına hatayı örnek hücrelerle göstererek hemen haber vermek ve düzeltmesini birlikte kontrol etmek", ["Rapor onun sorumluluğunda olduğu için hiçbir şey söylememek", "Raporu sessizce kendin düzeltip dosyayı değiştirmek", "Müşteriye gitmeden önce yöneticiye, arkadaşını belirterek şikâyet etmek"], "x"),
  cakisma: it("İki farklı yöneticin senden aynı gün teslim edilmek üzere iki acil iş istedi; ikisini de yetiştirmen mümkün değil. En etkili davranış hangisidir?", "Çakışmayı iki yöneticiye birlikte bildirip önceliği onların belirlemesini istemek", ["Önce ilk isteyenin işini yapmak, ötekini söylemeden bırakmak", "İkisini de yarım yapıp gün sonunda göndermek", "Daha kolay olan işi seçip öbürünü ertelemek"], "x"),
  egitim: it("Ekibindeki herkes yeni bir yazılımın eğitimine çağrıldı, sen listede yoksun. En etkili davranış hangisidir?", "Eğitimi düzenleyen kişiye ya da yöneticine, katılmak istediğini ve nedenini nazikçe bildirmek", ["Listede olmadığın için eğitime hiç gitmemek", "Arkadaşlarından not isteyip yetinmek", "İK'ya ekibin seni dışladığını yazmak"], "x"),
  musteri: it("Öfkeli bir müşteri, sorunun senin ekibinden kaynaklanmadığını bilmene rağmen sana bağırıyor. En etkili davranış hangisidir?", "Sakin biçimde dinlemek, yaşadığı güçlüğü kabul edip sorunu doğru kişiye iletmek ve sonucu takip etmek", ["Sorunun sizden kaynaklanmadığını hemen ve net biçimde söylemek", "Müşteriyi bekletip konuyu başkasına devretmek", "Konuşmayı sonlandırıp kendisini tekrar aramasını söylemek"], "x"),
  toplanti: it("Bir ekip arkadaşın toplantılarda sürekli sözünü kesiyor. En etkili davranış hangisidir?", "Toplantıdan sonra birebir görüşüp somut bir örnek vererek bunun işini nasıl etkilediğini yapıcı biçimde anlatmak", ["Toplantıda herkesin önünde onu uyarmak", "Bir şey söylemeyip toplantılarda konuşmayı bırakmak", "Yöneticiye, onu başka bir ekibe aldırmasını söylemek"], "x"),
  gecikme: it("Önemli bir teslim tarihine üç gün kala, mevcut hızla işin yetişmeyeceğini fark ettin. En etkili davranış hangisidir?", "Yöneticini hemen, gecikmenin nedeni ve olası çözümlerle (ek kaynak, kapsam daraltma, yeni tarih) bilgilendirmek", ["Teslim günü gelene kadar beklemek, belki yetişir diye", "Kaliteyi düşürüp işi yarım hâlde yetiştirmek", "Sorumluluğu ekip arkadaşlarına paylaştırıp bilgi vermemek"], "x"),
  azEtkili: it("Rapordaki hatayı fark ettiğin hâlde bunu kimseye söylememenin en önemli sakıncası hangisidir?", "Hata müşteriye ulaşabilir ve hem kuruma hem sana olan güveni zedeler", ["Arkadaşın seni sevmeyebilir", "Toplantıda konuşma fırsatın azalır", "Daha az mesai yaparsın"], "x"),
  duzen: it("Yöneticin sana yeni bir iş verdi ama talimatın yeterince net olmadığını düşünüyorsun. En etkili davranış hangisidir?", "Başlamadan önce beklentiyi, teslim tarihini ve başarı ölçütünü kısa sorularla netleştirmek", ["Tahmin ederek işe başlayıp sonucu beklemek", "Net olmadığı için işi başka birine devretmek", "Aynı soruyu ekip arkadaşlarına sorup en yaygın cevabı uygulamak"], "x"),
};

/* ---------- Eleştirel düşünme ---------- */
export const ELESTIREL = {
  zayif: it("Bir mağaza zinciri, yeni reyon düzenine geçtikten sonra aylık satışlarının %12 arttığını ve bunun reyon düzeninin başarısı olduğunu söylüyor. Aşağıdakilerden hangisi bu iddiayı en çok zayıflatır?", "Aynı dönemde zincirin tüm ürünlerde indirim kampanyası yürütmüş olması", ["Reyon düzeni değişikliğinin iki haftada tamamlanmış olması", "Müşteri memnuniyet puanının 4,2'den 4,3'e çıkması", "Yeni düzen için yeni raflar satın alınmış olması"], "x"),
  tumevarim: it("\"Son altı yıldır her Aralık ayında kargo gecikmeleri arttı; bu yıl da artacaktır.\" Bu çıkarım nasıl nitelendirilir?", "Tümevarımsal; sonuç kesin değil, yalnızca olasıdır", ["Tümdengelimsel; sonuç kesindir", "Tümevarımsal; sonuç kesindir", "Tümdengelimsel; sonuç yalnızca olasıdır"], "x"),
  onerme1: it("Önerme (A): Yüksek rakımda su 100 °C'nin altında bir sıcaklıkta kaynar. Gerekçe (R): Yüksek rakımda hava basıncı düşüktür. Hangisi doğrudur?", "A ve R doğrudur; R, A'yı açıklar", ["A ve R doğrudur; ancak R, A'yı açıklamaz", "A doğru, R yanlıştır", "A yanlış, R doğrudur"], "x"),
  onerme2: it("Önerme (A): Her asal sayı tektir. Gerekçe (R): 2 bir asal sayıdır ve çifttir. Hangisi doğrudur?", "A yanlış, R doğrudur", ["A ve R doğrudur; R, A'yı açıklar", "A doğru, R yanlıştır", "A ve R yanlıştır"], "x"),
  veri1: it("Bir kutuda yalnızca kırmızı ve mavi bilyeler var. Kırmızı bilye kaç tanedir? I. Kutuda toplam 20 bilye vardır. II. Kırmızı bilyeler, mavi bilyelerin 3 katıdır.", "I ve II birlikte yeterlidir", ["Yalnız I yeterlidir", "Yalnız II yeterlidir", "I ve II birlikte de yetersizdir"], "x"),
  veri2: it("Aylin kaç yaşındadır? I. Aylin, Ahmet'ten 5 yaş büyüktür. II. Ahmet 12 yaşındadır.", "I ve II birlikte yeterlidir", ["Yalnız I yeterlidir", "Yalnız II yeterlidir", "I ve II birlikte de yetersizdir"], "x"),
  cikarim: it("Tüm yöneticiler toplantıya katıldı. Selin toplantıya katılmadı. Kesin olarak hangisi söylenebilir?", "Selin yönetici değildir", ["Selin yöneticidir", "Toplantıya katılan herkes yöneticidir", "Selin'in neden katılmadığı bellidir"], "x"),
  neden: it("\"Yaz aylarında dondurma satışları arttıkça boğulma olayları da artıyor; demek ki dondurma boğulmalara yol açıyor.\" Bu çıkarım için hangisi doğrudur?", "Sıcak hava gibi üçüncü bir etken ikisini birlikte artırıyor olabilir; neden-sonuç kanıtlanmış değildir", ["Birlikte artış, nedenselliğin kesin kanıtıdır", "Bu çıkarım yalnızca kışın geçerlidir", "Dondurma satışını azaltmak boğulmaları kesin azaltır"], "x"),
};

/* ---------- Kayıt karşılaştırma ---------- */
export const KAYIT = {
  kayit1: it("Kayıt 1: SİP-7204-K | Kemal Aksoy | 12.03.2025 — Kayıt 2: SİP-7240-K | Kemal Aksoy | 12.03.2025. İki kayıt kaç alanda farklıdır?", "1", ["0", "2", "3"], "x"),
  kayit2: it("Kayıt 1: 48-271-905 | Kerime Yılmaz | İzmir — Kayıt 2: 48-271-950 | Kerime Yilmaz | İzmir. İki kayıt kaç alanda farklıdır?", "2", ["0", "1", "3"], "x"),
  kayit3: it("Aşağıdaki kod çiftlerinden hangisi birebir aynıdır? A) QX-4417-ML / QX-4471-ML  B) RZ-9082-TN / RZ-9082-TN  C) PL-3305-AB / PL-3350-AB  D) WM-1620-OS / WN-1620-OS", "B çifti", ["A çifti", "C çifti", "D çifti"], "x"),
};

/* ---------- Ek sayısal ---------- */
const adet = 750, ilk = 200, f1 = 12, f2 = 8;
const tarife = ilk * f1 + (adet - ilk) * f2;
const yakit1 = 18000, yakit2 = 12400, yog = 0.75;
const tonYakit = ((yakit1 + yakit2) * yog) / 1000;
const ort4 = 22, ort5 = 24;
const besinci = ort5 * 5 - ort4 * 4;
const saat = 18, euroSaat = 40, kur = 35;
const odeme = saat * euroSaat * kur;
const butce = 9000, parca = butce / (2 + 3 + 4);
const sonPay = parca * 4, yeniPay = sonPay * 1.25;
const yeniButce = butce - sonPay + yeniPay;
const eski = 250, yeni = 320;
const artis = ((yeni - eski) / eski) * 100;
const h1 = 60, h2 = 80, t = 2.5;
const mesafe = (h1 + h2) * t;
const musA = 6, musB = 3, vanaC = 12;
const birlikteSaat = 1 / (1 / musA + 1 / musB - 1 / vanaC);

export const SAYI2 = {
  tarife: it(`Bir kargo firmasının tarifesi: ilk ${ilk} adet için adet başı ${f1} TL, sonraki adetler için adet başı ${f2} TL. ${adet} adet için toplam kaç TL ödenir?`, `${tarife.toLocaleString("tr-TR")} TL`, [`${(adet * f1).toLocaleString("tr-TR")} TL`, `${(adet * f2).toLocaleString("tr-TR")} TL`, `${(tarife - 400).toLocaleString("tr-TR")} TL`], "x"),
  yakit: it(`Yoğunluğu ${fmt(yog)} kg/litre olan yakıttan önce ${yakit1.toLocaleString("tr-TR")} litre, sonra ${yakit2.toLocaleString("tr-TR")} litre depoya dolduruluyor. Eklenen yakıtın toplam kütlesi kaç tondur?`, `${fmt(tonYakit)} ton`, [`${fmt(yakit1 / 1000 + yakit2 / 1000)} ton`, `${fmt(tonYakit * yog)} ton`, `${fmt(((yakit1 + yakit2) / yog) / 1000)} ton`], "x"),
  ortalama: it(`Beş satış temsilcisinden ilk dördünün satış ortalaması ${ort4} adettir. Beşinci temsilci de eklenince ortalama ${ort5} oluyor. Beşinci temsilci kaç adet satmıştır?`, String(besinci), [String(ort5), "28", "30"], "x"),
  doviz: it(`Bir danışman saatlik ${euroSaat} € üzerinden ${saat} saat çalıştı. 1 € = ${kur} TL ise ödenecek tutar kaç TL'dir?`, `${odeme.toLocaleString("tr-TR")} TL`, ["20.160 TL", "28.800 TL", "22.500 TL"], "x"),
  pay: it(`${butce.toLocaleString("tr-TR")} TL'lik bir bütçe 2:3:4 oranında üç bölüme ayrılıyor. En büyük bölümün tutarı %25 artırılırsa toplam bütçe kaç TL olur?`, `${yeniButce.toLocaleString("tr-TR")} TL`, ["11.250 TL", "9.250 TL", "5.000 TL"], "x"),
  yuzde: it(`Bir ürünün fiyatı ${eski} TL'den ${yeni} TL'ye çıkmıştır. Fiyat yüzde kaç artmıştır?`, `%${fmt(artis)}`, [`%${fmt(((yeni - eski) / yeni) * 100)}`, "%30", "%22"], "x"),
  zit: it(`İki araç aynı noktadan zıt yönlere, saatte ${h1} km ve ${h2} km hızla hareket ediyor. ${fmt(t)} saat sonra aralarındaki mesafe kaç km olur?`, `${fmt(mesafe)} km`, [`${fmt((h2 - h1) * t)} km`, `${fmt(mesafe / 2)} km`, `${fmt(mesafe * 0.8)} km`], "x"),
  havuz: it(`Bir havuzu A musluğu ${musA} saatte, B musluğu ${musB} saatte doldurur; C vanası dolu havuzu ${vanaC} saatte boşaltır. Boş havuzda üçü aynı anda açılırsa havuz kaç saatte dolar?`, `${fmt(birlikteSaat)} saat`, ["2 saat", "2,5 saat", "3 saat"], "x"),
};

/* ---------- Ek mantık ---------- */
export const MANTIK2 = {
  siralama: it("Beş koşucu yarışı bitirdi. Deniz, Ela'dan önce; Ela, Fırat'tan önce; Gül, Deniz'den önce; Fırat da Hakan'dan önce bitirdi. Üçüncü olan kimdir?", "Ela", ["Deniz", "Fırat", "Gül"], "x"),
  akraba: it("Mert, bir fotoğraftaki kişi için \"Bu, babamın kız kardeşinin oğlu\" diyor. Fotoğraftaki kişi Mert'in nesidir?", "Halasının oğlu (kuzeni)", ["Amcasının oğlu (kuzeni)", "Kardeşi", "Dayısı"], "x"),
  kod: it("Bir dilde \"mavi kedi uyur\" = \"pa ro zi\", \"mavi kuş uçar\" = \"pa lu ne\", \"kedi kuş\" = \"ro lu\" şeklinde kodlanmıştır. \"Uyur\" sözcüğünün kodu hangisidir?", "zi", ["ne", "lu", "ro"], "x"),
  takvim: it("Bugün Salı ise 45 gün sonra haftanın hangi günü olur?", "Cuma", ["Perşembe", "Cumartesi", "Çarşamba"], "x"),
  dizi: it("3, 4, 6, 9, 13, 18, ? dizisinde soru işareti yerine hangi sayı gelmelidir?", "24", ["23", "25", "26"], "x"),
  venn: it("40 kişilik bir grupta 25 kişi İngilizce, 18 kişi Almanca biliyor, 5 kişi hiçbirini bilmiyor. Her iki dili de bilen kaç kişi vardır?", "8", ["7", "13", "10"], "x"),
};

export const EK_COZUM: Record<string, string> = {
  "MEK.disli": `1) Birbirine geçen dişlilerde diş sayısı × devir sabittir (aynı sayıda diş geçer).
2) ${dA} × ${vA} = ${dA * vA} diş/sn.
3) B için ${dB} × v = ${dA * vA} → v = ${dA * vA} ÷ ${dB} = ${fmt(vB)}.
4) Kontrol: daha az dişli çark daha hızlı döner ✓
✗ ${fmt((dB * vA) / dA)} → oranı ters kurmak (${dB} × ${vA} ÷ ${dA}).
✗ ${vA} → dişliler farklıyken devrin aynı kaldığını varsaymak.`,
  "MEK.kaldirac": `1) Denge koşulu: yük × yük kolu = kuvvet × kuvvet kolu.
2) ${yuk} × ${fmt(yukKol)} = ${fmt(yuk * yukKol)}.
3) Kuvvet = ${fmt(yuk * yukKol)} ÷ ${kuvKol} = ${fmt(kuvvet)} N.
4) Kuvvet kolu daha uzun olduğundan gereken kuvvet yükten küçüktür ✓
✗ ${fmt((yuk * kuvKol) / yukKol)} N → kolları ters çarpmak.
✗ ${fmt(yuk * yukKol)} N → kuvvet koluna bölmeyi unutmak.`,
  "MEK.kup2": `1) Tam iki yüzü boyalı küçük küpler büyük küpün kenarlarındadır (köşeler hariç).
2) Küpün 12 kenarı vardır; her kenarda köşeler hariç ${n} − 2 = ${n - 2} küçük küp bulunur.
3) 12 × ${n - 2} = ${iki}.
4) Kontrol: köşe 8 + kenar ${iki} + yüz içi ${6 * (n - 2) ** 2} + iç ${sifir} = ${8 + iki + 6 * (n - 2) ** 2 + sifir} = ${n ** 3} ✓
✗ 12 → her kenarda yalnızca 1 küp varsaymak (n = 3 için doğru olurdu).
✗ 16 → köşe küplerini de kenara katmak.`,
  "MEK.kup0": `1) Hiç boyalı yüzü olmayan küpler, dış katman sökülünce kalan iç küptedir.
2) İç küp (${n} − 2) × (${n} − 2) × (${n} − 2) boyutundadır.
3) ${n - 2}³ = ${sifir}.
4) Kontrol: toplam ${n ** 3} = köşe 8 + kenar ${iki} + yüz içi ${6 * (n - 2) ** 2} + iç ${sifir} ✓
✗ 16 → yalnızca bir yüzün (${n}×${n}) orta kısmını saymak.
✗ 4 → ${n} − 2 = ${n - 2}'nin karesini ( ${n - 2}² ) alıp küpünü almamak.`,
  "MEK.birim": `1) 1 km = 1000 m ve 1 saat = 3600 sn; km/sa'ten m/sn'ye geçerken 3,6'ya bölünür.
2) 72 × 1000 = 72.000 m; 72.000 ÷ 3600 = 20.
3) Kısa yol: 72 ÷ 3,6 = 20 m/sn.
✗ 259,2 → 3,6 ile çarpmak (yön ters).
✗ 7,2 → ondalık kaydırma hatası (72 ÷ 10).`,
  "MEK.tunel": `1) Trenin tünelden tamamen çıkması için alacağı yol = tren boyu + tünel boyu.
2) ${trenL} + ${tunelL} = ${trenL + tunelL} m.
3) Süre = yol ÷ hız = ${trenL + tunelL} ÷ ${trenV} = ${fmt(tunelSure)} sn.
✗ ${fmt(tunelL / trenV)} sn → yalnızca tünel boyunu saymak (tren boyunu unutmak).
✗ ${fmt((tunelL - trenL) / trenV)} sn → tren boyunu eklemek yerine çıkarmak.`,
  "DURUM.rapor": `1) Hata müşteriye gitmeden önce düzeltilebilir; en hızlı ve en az zararlı yol sahibine doğrudan söylemektir.
2) Somut örnek göstermek suçlamadan ziyade çözüme odaklar ve sorumluluğu sahibinde bırakır.
3) Birlikte kontrol etmek hatanın düzeltildiğinden emin olmayı sağlar.
✗ Hiçbir şey söylememek → hata müşteriye ulaşır.
✗ Sessizce düzeltmek → sahibi öğrenmez; izin ve izlenebilirlik sorunu çıkar.
✗ Yöneticiye şikâyet → önce kişiyle konuşmak gerekir; ilişkiyi zedeler.`,
  "DURUM.cakisma": `1) Sorun öncelik kararı; bu karar sizin değil, işleri isteyen yöneticilerin vermesi gereken bir karardır.
2) İkisine birlikte bildirmek şeffaflık sağlar ve tek taraflı tercih sorununu çözer.
3) Böylece teslim tarihi ya da kapsam konusunda anlaşma yapılabilir.
✗ Birini söylemeden bırakmak → güven sorunu.
✗ İkisini yarım yapmak → ikisi de kullanılamaz.
✗ Kolay olanı seçmek → önceliği iş değeri değil kolaylık belirler.`,
  "DURUM.egitim": `1) Bir eksik fark ettiğinde ilk adım, kararı veren kişiye açık ve nazik biçimde bildirmektir.
2) Nedenini belirtmek (işinde bu yazılımı kullanıyorsun) talebi güçlendirir.
3) Yanlışlıkla atlanmış olması çok olasıdır; suçlayıcı olmadan sormak çözüm getirir.
✗ Hiç gitmemek → işin için gereken beceriyi edinmezsin.
✗ Notla yetinmek → uygulamalı eğitim yerini tutmaz.
✗ İK'ya dışlanma şikâyeti → kanıtsız ve orantısız bir tepki.`,
  "DURUM.musteri": `1) Hedef, müşterinin sorununun çözülmesidir; suçlu aramak ya da tartışmak çözüm getirmez.
2) Sakin dinlemek ve yaşadığı güçlüğü kabul etmek öfkeyi düşürür.
3) Sorunu doğru kişiye iletmek ve sonucu takip etmek, müşteriyi ortada bırakmaz.
✗ "Bizden değil" demek → savunmacı ve çözümsüz.
✗ Bekletip devretmek → müşteri ortada kalır.
✗ Konuşmayı bitirmek → müşteriyi kaybettirir.`,
  "DURUM.toplanti": `1) Sorun bir davranış; bunu çözmek için ilk adım kişiyle doğrudan ve yapıcı konuşmaktır.
2) Birebir görüşmek karşıdakini savunmaya itmez; somut örnek, kişisel suçlamadan kaçınmayı sağlar.
3) Davranışın işe etkisini anlatmak, değişim için ortak bir gerekçe oluşturur.
✗ Herkesin önünde uyarmak → utandırır, çatışma çıkarır.
✗ Sessiz kalmak → sorun sürer, katkı verme şansın azalır.
✗ Yöneticiye "ekibi değiştir" demek → orantısız, önce doğrudan görüşülmeliydi.`,
  "DURUM.gecikme": `1) Gecikme erken bildirildiğinde seçenekler (ek kaynak, kapsam daraltma, yeni tarih) hâlâ açıktır.
2) Nedeni ve çözüm önerilerini birlikte sunmak, sorunla değil çözümle gelmek demektir.
3) Teslim gününe kadar saklamak, yöneticinin önlem almasını imkânsız kılar.
✗ Beklemek → yetişmezse sürpriz olur.
✗ Kaliteyi düşürmek → kaliteyi tek başına sen feda edemezsin.
✗ Bilgi vermeden iş dağıtmak → sorumluluk ve iletişim eksikliği.`,
  "DURUM.azEtkili": `1) Hatayı bilip söylememek, hata zincirini durdurmak yerine sürdürmektir.
2) En ciddi sonuç, hatanın müşteriye ulaşması ve güven kaybıdır.
3) Diğer seçenekler (sevilme, konuşma fırsatı, mesai) iş açısından ikincil ya da ilgisizdir.
✗ Arkadaşın seni sevmemesi → kişisel, iş sonucu değil.
✗ Konuşma fırsatı → konu dışı.
✗ Mesai → konu dışı.`,
  "DURUM.duzen": `1) Belirsiz talimatla başlamak, yanlış işe zaman harcamak demektir.
2) Beklenti, teslim tarihi ve başarı ölçütünü başta netleştirmek en ucuz önlemdir.
3) Kısa ve somut sorular yöneticinin zamanını da korur.
✗ Tahminle başlamak → yanlış iş çıkma riski yüksek.
✗ Devretmek → sorumluluktan kaçmak, soruyu çözmez.
✗ Arkadaşlara sormak → yöneticinin beklentisini onlar bilmez.`,
  "ELESTIREL.zayif": `1) İddia: satış artışının nedeni yeni reyon düzenidir.
2) Bir iddiayı zayıflatmak için artışı açıklayan başka bir neden aranır.
3) "Aynı dönemde tüm ürünlerde indirim yapıldı" artışın indirimden gelmiş olabileceğini gösterir.
✗ Değişikliğin iki haftada bitmesi → artışın nedeni hakkında bilgi vermez.
✗ Memnuniyet puanı → satış artışını açıklamaz, hatta destekleyebilir.
✗ Yeni raflar → düzeni destekler, zayıflatmaz.`,
  "ELESTIREL.tumevarim": `1) Geçmiş gözlemlerden genel bir sonuca ya da geleceğe gitmek tümevarımdır.
2) Gözlemler (altı yıl) gelecek yıl için kesinlik vermez; sonuç yalnızca olasıdır.
3) Tümdengelimde sonuç, öncüllerden zorunlu olarak çıkar; burada böyle bir zorunluluk yoktur.
✗ Tümdengelimsel → genel kuraldan özele gidilmiyor.
✗ "Kesindir" → gözlem sayısı ne kadar çok olursa olsun gelecek garanti edilmez.`,
  "ELESTIREL.onerme1": `1) A doğru mu? Evet, yüksek rakımda su 100 °C'nin altında kaynar.
2) R doğru mu? Evet, rakım arttıkça hava basıncı azalır.
3) Suyun kaynama sıcaklığı dış basınca bağlıdır; basınç düşünce kaynama sıcaklığı düşer. Yani R, A'yı açıklar.
✗ "Açıklamaz" → kaynama noktası-basınç ilişkisi doğrudan nedendir.
✗ A doğru, R yanlış → R de doğrudur.`,
  "ELESTIREL.onerme2": `1) A doğru mu? Hayır; 2 asaldır ve çifttir. A yanlıştır.
2) R doğru mu? Evet; 2'nin yalnızca 1 ve kendisine bölünmesi asal yapar, 2 çifttir.
3) A yanlış, R doğrudur (üstelik R, A'yı çürütür).
✗ "Her ikisi doğru" → A'yı 2 çürütür.
✗ A doğru R yanlış → R doğrudur.`,
  "ELESTIREL.veri1": `1) Tek başına I: toplam 20; kırmızı kaç? Bilinmez.
2) Tek başına II: kırmızı mavinin 3 katı; sayılar bilinmez.
3) Birlikte: k = 3m ve k + m = 20 → 4m = 20 → m = 5, k = 15.
✗ Yalnız I → dağılım yok.
✗ Yalnız II → toplam yok.`,
  "ELESTIREL.veri2": `1) Tek başına I: Aylin Ahmet'ten 5 büyük; Ahmet'in yaşı yok.
2) Tek başına II: Ahmet 12; Aylin ile ilişkisi yok.
3) Birlikte: Aylin = 12 + 5 = 17.
✗ Yalnız I → Ahmet'in yaşı bilinmiyor.
✗ Yalnız II → Aylin'le ilişki yok.`,
  "ELESTIREL.cikarim": `1) Kural: yönetici ise → toplantıya katıldı.
2) Selin katılmadı. Katılmayan biri yönetici olsaydı kuralı bozardı.
3) Bu yüzden Selin yönetici olamaz (kontrapozitif: katılmadı → yönetici değil).
✗ Selin yöneticidir → kuralla çelişir.
✗ Katılan herkes yöneticidir → kuralın tersi, çıkmaz.
✗ Neden belli → metinde yok.`,
  "ELESTIREL.neden": `1) İki değişken birlikte artıyor (korelasyon).
2) Birlikte artış nedensellik kanıtlamaz; ortak bir üçüncü etken (sıcak hava, plaj kalabalığı) ikisini birden artırabilir.
3) Bu yüzden "dondurma boğulmaya yol açar" sonucu çıkmaz.
✗ Korelasyon = nedensellik değildir.
✗ "Yalnızca kışın" → konu dışı.
✗ "Satışı azaltmak kesin azaltır" → nedensellik kanıtlanmadan çıkarılamaz.`,
  "KAYIT.kayit1": `1) Alanları sırayla karşılaştır: kod, ad, tarih.
2) Kod: SİP-7204-K ≠ SİP-7240-K (04 ↔ 40 yer değiştirmiş) → farklı.
3) Ad: Kemal Aksoy = Kemal Aksoy; tarih: 12.03.2025 = 12.03.2025.
4) Farklı alan sayısı: 1.
✗ 0 → rakam yer değişimini görmemek.`,
  "KAYIT.kayit2": `1) Alanlar: numara, ad, şehir.
2) Numara: 48-271-905 ≠ 48-271-950 → farklı.
3) Ad: Yılmaz ≠ Yilmaz (ı ve i) → farklı.
4) Şehir: İzmir = İzmir. Farklı alan sayısı: 2.
✗ 1 → Türkçe harf farkını (ı/i) kaçırmak.`,
  "KAYIT.kayit3": `1) Her çifti karakter karakter karşılaştır.
2) A: 4417 ↔ 4471 farklı. C: 3305 ↔ 3350 farklı. D: WM ↔ WN farklı.
3) B: RZ-9082-TN ↔ RZ-9082-TN birebir aynı.
✗ A, C, D → birer karakter farkı var.`,
  "SAYI2.tarife": `1) İlk ${ilk} adet: ${ilk} × ${f1} = ${ilk * f1} TL.
2) Kalan adet: ${adet} − ${ilk} = ${adet - ilk}.
3) Kalanın tutarı: ${adet - ilk} × ${f2} = ${(adet - ilk) * f2} TL.
4) Toplam: ${ilk * f1} + ${(adet - ilk) * f2} = ${tarife.toLocaleString("tr-TR")} TL.
✗ ${(adet * f1).toLocaleString("tr-TR")} TL → tümüne ilk fiyatı uygulamak.
✗ ${(adet * f2).toLocaleString("tr-TR")} TL → tümüne ikinci fiyatı uygulamak.`,
  "SAYI2.yakit": `1) Toplam litre: ${yakit1} + ${yakit2} = ${yakit1 + yakit2} L.
2) Kütle = litre × yoğunluk = ${yakit1 + yakit2} × ${fmt(yog)} = ${(yakit1 + yakit2) * yog} kg.
3) 1 ton = 1000 kg → ${(yakit1 + yakit2) * yog} ÷ 1000 = ${fmt(tonYakit)} ton.
✗ 30,4 ton → litreyi ton gibi okumak; yoğunluğu hiç kullanmamak.
✗ ${fmt(tonYakit * yog)} ton → yoğunlukla iki kez çarpmak.`,
  "SAYI2.ortalama": `1) İlk dördün toplamı: ${ort4} × 4 = ${ort4 * 4}.
2) Beş kişinin toplamı: ${ort5} × 5 = ${ort5 * 5}.
3) Beşinci = ${ort5 * 5} − ${ort4 * 4} = ${besinci}.
4) Kontrol: (${ort4 * 4} + ${besinci}) ÷ 5 = ${ort5} ✓
✗ ${ort5} → yeni ortalamayı beşincinin değeri sanmak.`,
  "SAYI2.doviz": `1) Euro cinsinden ücret: ${euroSaat} × ${saat} = ${euroSaat * saat} €.
2) TL'ye çevir: ${euroSaat * saat} × ${kur} = ${odeme.toLocaleString("tr-TR")} TL.
✗ 20.160 TL → kuru 28 almak (${euroSaat * saat} × 28).
✗ 28.800 TL → saatlik ücreti TL gibi çarpmak (${euroSaat * saat} × 40).`,
  "SAYI2.pay": `1) Oran 2:3:4 → toplam 9 parça; bir parça = ${butce} ÷ 9 = ${parca} TL.
2) En büyük bölüm = 4 × ${parca} = ${sonPay} TL.
3) %25 artış: ${sonPay} × 1,25 = ${yeniPay} TL (artış ${yeniPay - sonPay} TL).
4) Yeni toplam: ${butce} + ${yeniPay - sonPay} = ${yeniButce.toLocaleString("tr-TR")} TL.
✗ 11.250 TL → tüm bütçeyi %25 artırmak (${butce} × 1,25).
✗ 9.250 TL → %25'i en büyük bölüme değil, tek bir parçaya uygulamak (${parca} × 0,25 = ${parca * 0.25}).
✗ 5.000 TL → toplam yerine yalnızca en büyük bölümün yeni değerini yazmak.`,
  "SAYI2.yuzde": `1) Değişim = yeni − eski = ${yeni} − ${eski} = ${yeni - eski} TL.
2) Yüzde değişim = değişim ÷ ESKİ = ${yeni - eski} ÷ ${eski} = ${fmt((yeni - eski) / eski)}.
3) %${fmt(artis)}.
4) Kontrol: ${eski} × ${fmt(1 + artis / 100)} = ${yeni} ✓
✗ %${fmt(((yeni - eski) / yeni) * 100)} → payda olarak yeni değeri kullanmak.`,
  "SAYI2.zit": `1) Zıt yönlerde hareket eden araçların mesafesi hızların toplamıyla büyür.
2) Birleşik hız: ${h1} + ${h2} = ${h1 + h2} km/sa.
3) Mesafe = ${h1 + h2} × ${fmt(t)} = ${fmt(mesafe)} km.
✗ ${fmt((h2 - h1) * t)} km → aynı yönde hareket gibi hızları çıkarmak.
✗ ${fmt(mesafe / 2)} km → yarıya bölmek.`,
  "SAYI2.havuz": `1) Saatlik iş: A = 1/${musA}, B = 1/${musB}, C = −1/${vanaC} (boşaltır).
2) Ortak saatlik iş: 1/${musA} + 1/${musB} − 1/${vanaC} = (2 + 4 − 1)/12 = 5/12.
3) Süre = 1 ÷ (5/12) = 12/5 = ${fmt(birlikteSaat)} saat (2 saat 24 dk).
✗ 2 saat → C'yi hiç hesaba katmamak ya da yuvarlamak.
✗ 3 saat → yalnız A ve B'nin yarısını almak.`,
  "MANTIK2.siralama": `1) İlişkileri tek çizgide birleştir: Gül < Deniz < Ela < Fırat < Hakan (soldaki önce).
2) Sıra: 1. Gül, 2. Deniz, 3. Ela, 4. Fırat, 5. Hakan.
3) Üçüncü Ela.
✗ Deniz → ikinci.
✗ Fırat → dördüncü.
✗ Gül → birinci.`,
  "MANTIK2.akraba": `1) Babamın kız kardeşi = hala.
2) Halanın oğlu = halamın oğlu (kuzen).
3) Amcanın oğlu olsaydı "babamın erkek kardeşinin oğlu" denirdi.
✗ Amcasının oğlu → babanın erkek kardeşinin çocuğu.
✗ Kardeşi → babasının kız kardeşinin çocuğu kardeşi olmaz.
✗ Dayısı → annesinin erkek kardeşi.`,
  "MANTIK2.kod": `1) Ortak sözcük "mavi" ilk iki cümlede ortak, kodda "pa" ortak → mavi = pa.
2) Birinci ve üçüncü cümlede "kedi" ortak, kodda "ro" ortak → kedi = ro.
3) İkinci ve üçüncü cümlede "kuş" ortak, kodda "lu" ortak → kuş = lu.
4) Birinci cümlede kalan sözcük "uyur", kalan kod "zi" → uyur = zi.
✗ ne → "uçar".
✗ lu → "kuş".
✗ ro → "kedi".`,
  "MANTIK2.takvim": `1) Hafta 7 gündür; 45 ÷ 7 = 6 hafta, kalan 3 gün.
2) Tam haftalar günü değiştirmez; yalnız kalan 3 gün eklenir.
3) Salı + 3 gün = Çarşamba, Perşembe, Cuma → Cuma.
✗ Perşembe → 2 gün eklemek.
✗ Cumartesi → 4 gün eklemek.
✗ Çarşamba → 1 gün eklemek.`,
  "MANTIK2.dizi": `1) Farklar: 4−3 = 1, 6−4 = 2, 9−6 = 3, 13−9 = 4, 18−13 = 5.
2) Farklar 1, 2, 3, 4, 5 diye artıyor; sıradaki fark 6.
3) 18 + 6 = 24.
✗ 23 → farkı 5 sanmak.
✗ 25 → farkı 7 almak.`,
  "MANTIK2.venn": `1) Hiçbirini bilmeyen 5 kişi; en az bir dil bilen: 40 − 5 = 35.
2) İki kümenin birleşimi: |İ| + |A| − |İ ∩ A| = 35.
3) 25 + 18 − x = 35 → x = 43 − 35 = 8.
4) Kontrol: yalnız İngilizce 17, yalnız Almanca 10, ikisi 8 → 35 ✓
✗ 7 → birleşimi 36 saymak.
✗ 13 → 43 − 30 hesabı (hiçbirini bilmeyen sayısını yanlış kullanmak).`,
};

cozumle("MEK", MEK, EK_COZUM);
cozumle("DURUM", DURUM, EK_COZUM);
cozumle("ELESTIREL", ELESTIREL, EK_COZUM);
cozumle("KAYIT", KAYIT, EK_COZUM);
cozumle("SAYI2", SAYI2, EK_COZUM);
cozumle("MANTIK2", MANTIK2, EK_COZUM);

const mk = (o: Record<string, QuizQuestion>, k: string) => blk(o[k]);

export const ekTiplerDers = md(`
Gerçek işe alım testlerini hazırlayan yayıncılar (SHL, Kenexa, Korn Ferry, Talent Q gibi) yalnızca sayısal ve sözel sorularla yetinmez; **mekanik/uzamsal**, **durum yargı (SJT)**, **eleştirel düşünme**, **kayıt karşılaştırma** gibi tipler de kullanır. Aşağıdakiler bu tiplerin **özgün alıştırmalarıdır**; hiçbir yayıncının sorusu değildir. Hepsi çözümlüdür.

## Mekanik ve uzamsal
- **Dişli:** birbirine geçen dişlilerde **diş sayısı × devir** sabittir; küçük dişli daha hızlı döner.
- **Kaldıraç:** denge için **yük × yük kolu = kuvvet × kuvvet kolu**.
- **Birim:** km/sa → m/sn için **3,6'ya böl**; m/sn → km/sa için **3,6 ile çarp**.
- **Tren-tünel:** yol = **tren boyu + tünel boyu**.
- **Boyalı küp (n×n×n):** 3 yüzü boyalı = 8 köşe; 2 yüzü boyalı = 12 × (n − 2); 1 yüzü boyalı = 6 × (n − 2)²; hiç boyası yok = (n − 2)³.

${mk(MEK, "disli")}

${mk(MEK, "kaldirac")}

${mk(MEK, "birim")}

${mk(MEK, "tunel")}

${mk(MEK, "kup2")}

${mk(MEK, "kup0")}

## Durum yargı (SJT)
Bu sorularda **tek bir doğru formül yoktur**; kurumun beklediği profil **şeffaf, çözüm odaklı, doğrudan ve saygılı** davranan kişidir. Çözüm kuralları:
1. **Sorunu sahibine doğrudan** ve **erken** bildir (şikâyet etmeden, çözüm önerisiyle).
2. **Karar yetkisi başkasındaysa** (öncelik, kapsam) onu bilgilendir ve ona bırak.
3. **Gizlemek, ertelemek, tek taraflı karar vermek** zayıf cevaplardır.
4. **Kişiyi değil davranışı** konuş; mümkünse birebir ve somut örnekle.

${mk(DURUM, "rapor")}

${mk(DURUM, "cakisma")}

${mk(DURUM, "egitim")}

${mk(DURUM, "musteri")}

${mk(DURUM, "toplanti")}

${mk(DURUM, "gecikme")}

${mk(DURUM, "duzen")}

${mk(DURUM, "azEtkili")}

## Eleştirel düşünme
- **Zayıflatma:** bir iddiayı zayıflatmak için **sonucu açıklayan başka bir neden** ara.
- **Tümevarım:** gözlemlerden genellemeye gider, sonuç **olasıdır**. **Tümdengelim:** öncüllerden **zorunlu** sonuç çıkar.
- **Korelasyon ≠ nedensellik.** İki şey birlikte artıyorsa üçüncü bir etken olabilir.
- **Önerme–gerekçe:** önce A'yı, sonra R'yi ayrı ayrı doğru/yanlış değerlendir; ikisi de doğruysa R'nin A'yı açıklayıp açıklamadığına bak.
- **Veri yeterliliği:** her bilgiyi **önce tek başına**, sonra **birlikte** dene.

${mk(ELESTIREL, "zayif")}

${mk(ELESTIREL, "tumevarim")}

${mk(ELESTIREL, "neden")}

${mk(ELESTIREL, "onerme1")}

${mk(ELESTIREL, "onerme2")}

${mk(ELESTIREL, "veri1")}

${mk(ELESTIREL, "veri2")}

${mk(ELESTIREL, "cikarim")}

## Kayıt karşılaştırma
Hız ve dikkat sorularıdır: iki kaydı **alan alan, soldan sağa** karşılaştır. Rakam **yer değişimi** (04 ↔ 40), benzer harfler (ı/i, O/0) ve eksik karakter en sık tuzaklardır. Parmağınla ya da imleçle her alanı işaretle.

${mk(KAYIT, "kayit1")}

${mk(KAYIT, "kayit2")}

${mk(KAYIT, "kayit3")}

## Ek sayısal sorular
Kademeli tarife, yoğunluk, ortalama ile eksik değer, döviz, oran ve yüzde, zıt yönlü hareket ve havuz problemleri.

${mk(SAYI2, "tarife")}

${mk(SAYI2, "yakit")}

${mk(SAYI2, "ortalama")}

${mk(SAYI2, "doviz")}

${mk(SAYI2, "pay")}

${mk(SAYI2, "yuzde")}

${mk(SAYI2, "zit")}

${mk(SAYI2, "havuz")}

## Ek mantık ve sıralama
${mk(MANTIK2, "siralama")}

${mk(MANTIK2, "akraba")}

${mk(MANTIK2, "kod")}

${mk(MANTIK2, "takvim")}

${mk(MANTIK2, "dizi")}

${mk(MANTIK2, "venn")}

## Özet
- Mekanik: dişli (diş × devir sabit), kaldıraç (yük × kol), km/sa ÷ 3,6 = m/sn, boyalı küp (n − 2) kuralı.
- Durum yargı: erken, doğrudan, şeffaf, çözüm önerisiyle; kararı yetkiliye bırak.
- Eleştirel: zayıflatma = başka neden; korelasyon ≠ nedensellik; veri yeterliliğinde önce tek tek, sonra birlikte.
- Kayıt: alan alan, rakam yer değişimi ve ı/i gibi benzer karakterlere dikkat.
`);
