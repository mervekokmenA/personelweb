import { md } from "../mulakat/kit";
import { blk, cozumle, it } from "./soru";
import { COZUM_ING } from "./cozum-ing";

export const GENEL = {
  g1: it("Bir soruyu ayırdığın süre içinde çözemedin. Ne yapmalısın?", "En olası şıkkı işaretleyip soruyu işaretlemek ve ilerlemek", ["Çözene kadar beklemek", "Boş bırakıp bir daha dönmemek", "Süreyi kontrol etmeden düşünmeyi sürdürmek"], "x"),
  g2: it("Değerlendirme testinde hesap makinesi kullanıp kullanamayacağını nereden öğrenirsin?", "Sınavın başlangıç ekranındaki talimattan; yazmıyorsa varsaymadan", ["Her testte kullanılabilir", "Hiçbir testte kullanılamaz", "Davetteki genel kurallarda yazar"], "x"),
  g3: it("Sınav sırasında başka bir sekmeye geçmenin olası sonucu nedir?", "Kayıt altına alınır ve sınav geçersiz sayılabilir", ["Hiçbir sonucu olmaz", "Süre otomatik uzar", "Soru otomatik doğru sayılır"], "x"),
};
cozumle("GENEL", GENEL, COZUM_ING);

export const genelDers = md(`
İşe alım süreçlerinde **değerlendirme (ölçme) testleri**, adayların aynı koşullarda ve aynı ölçüte göre karşılaştırılması için kullanılır. HRPeak gibi platformlarda bir süreç genellikle şunlardan oluşur: **genel yetenek testi**, **dil testi** ve **kişilik envanteri**; ayrıca video mülakat, durumsal yargı, teknik test veya vaka çalışması eklenebilir. Hangi testlerin olduğunu **kurum belirler**.

## Platformun kendi sayfalarında geçen test türleri
- **Genel yetenek testi:** sayısal, sözel, soyut kavrama (örüntü) ve **tablo–grafik okuma**. Zorluk ve soru sayısı kuruma göre değişir.
- **Dil testi:** kelime bilgisi, dil bilgisi, okuduğunu anlama, dinleme; sonuç **CEFR** düzeyi olarak raporlanır.
- **Kişilik envanteri:** kişilik faktörleri, tutarlılık, pozisyona uygunluk gibi boyutlar; sorular "doğru/yanlış" değil **tercih** sorularıdır.
- Ayrıca durumsal yargı, teknik test, video mülakat ve vaka çalışması gibi uygulamalar da olabilir.

> Gerçek test soruları gizlidir ve paylaşılmaz. Bu bölümdeki sorular, aynı **tür ve zorlukta özgün alıştırmalardır**; gerçek sorular değildir.

## Sınav kuralları (davetteki bilgilere göre)
- **Sekme veya ekran değiştirme** kayıt altına alınır ve sınavın geçersiz sayılmasına yol açabilir. Başka uygulama ya da pencere açma.
- **Reklam engelleyiciyi kapat:** görselli sorular ve "Sınavı başlat" düğmesi görünmeyebilir.
- **Kamera:** kurum isterse fotoğraf/video alınır; kamerayı kullanan başka uygulamaları kapat, kamera engelleyici yazılım kullanma.
- **Bağlantı koparsa:** Role Play ve Case Study dışındaki testlerde süre ve ilerleme kaldığı yerden devam eder; ara vermek zorunda kalırsan kurumla iletişime geç.
- **Yavaşlama olursa** önce sayfayı yenile; bilgisayarda başka indirme çalışmadığından emin ol.
- **Cihaz:** Android tüm cihazlar ve iOS 16+ desteklenir. Mümkünse **bilgisayar**, sabit internet ve şarj kullan.
- **Zamanlama:** sınava son güne bırakma; **süre dolmadan, en geç sürenin yarısına kadar başla**.

## Genel taktikler
1. **Sakin başla:** ilk 2–3 soruyu rahatça yap, tempoya gir.
2. **Zamanı bölün:** toplam süre ÷ soru sayısı = soru başına bütçen. Bütçeyi aşan soruyu işaretleyip geç (geri dönüş serbestse).
3. **Boş bırakma:** yanlış cevaba ceza olup olmadığı yazılı değilse tahmin et; seçenekleri eleyerek tahmin şansını yükselt.
4. **Önce kolayları topla**, sonra zorlara dön.
5. **Hazırlık:** gün içinde hafif bir deneme çöz, sınav öncesi iyi uyu, su ve atıştırmalık hazır olsun.

${blk(GENEL.g1)}

${blk(GENEL.g2)}

${blk(GENEL.g3)}
`);
