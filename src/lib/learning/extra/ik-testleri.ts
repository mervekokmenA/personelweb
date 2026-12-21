import { extraModule } from "./builder";
import { web } from "../helpers";
import { md } from "../content/md";
import { genelDers } from "./iktest/genel";
import { sayisalDers } from "./iktest/sayisal";
import { tabloDers } from "./iktest/tablo";
import { sozelDers } from "./iktest/sozel";
import { soyutDers } from "./iktest/soyut";
import { ingilizceDers } from "./iktest/ingilizce";
import { kisilikDers } from "./iktest/kisilik-ders";
import { sinav1Ders, sinav2Ders } from "./iktest/ornek-sinavlar";
import { sinav3Ders } from "./iktest/ornek-sinav3";
import { D4_DERSLER, quizD4 } from "./iktest/d4";
import { D5_DERSLER, quizD5 } from "./iktest/d4/d5";
import { ekIngDers } from "./iktest/ek-ing";
import { ekTiplerDers } from "./iktest/ek-tipler";
import { quizEk, quizEkIng, quizSinav1, quizSinav2, quizSinav3, quizGenel, quizIng, quizKisilik, quizOrnekTest, quizSayisal, quizSozel, quizSoyut, quizTablo } from "./iktest/quizzes";

const dogrulama = md(
  "Bu ders, HRPeak'in herkese açık sayfalarındaki test türü tanımlarına (genel yetenek: sayısal, sözel, soyut, tablo-grafik; dil testi; kişilik envanteri) ve genel olarak bilinen yetenek-testi yöntemlerine dayanır. " +
    "Gerçek test soruları paylaşılmaz; buradaki sorular özgün alıştırmalardır ve gerçek testin zorluğunu birebir yansıtmayabilir. Kuruma özel kural ve süreler (süre, geri dönüş, hesap makinesi) sınav ekranında yazar.",
);

export const ikTestleriModule = extraModule({
  id: "ek-ik-testleri",
  title: "İK Değerlendirme Testleri: Yetenek, İngilizce, Kişilik",
  tagline: "Genel yetenek (sayısal, sözel, soyut, tablo-grafik), İngilizce ve kişilik envanteri: çalışma + örnek test",
  description:
    "İşe alım süreçlerindeki değerlendirme testlerine hazırlık: her alan için kısa yöntem, çözümlü örnekler ve konu denemeleri. En sonda 32 soruluk karma örnek değerlendirme testi var; süreli (ör. 30 dakika) çözebilirsin. Kişilik envanteri için ayrıca bu sitede etkileşimli bir deneme sayfası bulunur.",
  source: {
    file: "HRPeak herkese açık test tanıtım sayfaları ve genel yetenek-testi yöntemleri (kitap yüklemesi yok)",
    author: "Derleme",
    language: "Türkçe",
    readNote: "Test türleri ve kurallar HRPeak'in herkese açık sayfalarından; sorular ve anlatım özgün yazıldı. Gerçek test soruları kullanılmadı.",
  },
  resources: [
    web("HRPeak — Genel yetenek testleri", "https://www.hrpeak.com/genel-yetenek-testleri/"),
    web("HRPeak — Dil testleri", "https://www.hrpeak.com/dil-testleri/"),
    web("HRPeak — Kişilik envanteri", "https://www.hrpeak.com/kisilik-envanteri/"),
    web("HRPeak — Sınav bilgilendirme (kurallar)", "https://www.hrpeak.com/sinav-bilgilendirme/"),
    web("JobCannon — Ücretsiz bilişsel yetenek denemesi (Türkçe)", "https://jobcannon.io/tr/tests/cognitive-aptitude"),
    web("AhaSlides — Mülakat için yetenek testi (Türkçe makale)", "https://ahaslides.com/tr/blog/aptitude-test-for-interview/"),
    web("EF SET — ücretsiz İngilizce düzey testi", "https://www.efset.org/"),
    web("BBC Learning English — dinleme ve gramer", "https://www.bbc.co.uk/learningenglish"),
    web("IPIP — kişilik maddeleri (kamuya açık)", "https://ipip.ori.org/"),
  ],
  units: [
    {
      id: "k1",
      title: "1. Test süreci ve genel taktikler",
      description: "Hangi testler var, sınav kuralları, zaman yönetimi, tahmin ve hazırlık.",
      lessons: [{ id: "ik-genel", title: "Değerlendirme süreci, kurallar ve taktikler", summary: "Test türleri, sınav kuralları (sekme, kamera, bağlantı), zaman yönetimi.", minutes: 15, body: genelDers, verification: dogrulama }],
      quiz: quizGenel,
    },
    {
      id: "k2",
      title: "2. Sayısal akıl yürütme",
      description: "Yüzde, oran, ortalama, hız-yol, iş-işçi, faiz, yaş ve sayı dizileri.",
      lessons: [{ id: "ik-sayisal", title: "Sayısal akıl yürütme", summary: "Yüzde/indirim, oran-orantı, hız-yol, iş-işçi, faiz, yaş ve sayı dizileri; kısayollar.", minutes: 60, body: sayisalDers, verification: dogrulama }],
      quiz: quizSayisal,
    },
    {
      id: "k3",
      title: "3. Tablo ve grafik okuma",
      description: "Veriyi doğru okumak: toplam, ortalama, yüzde değişim ve pay.",
      lessons: [{ id: "ik-tablo", title: "Tablo ve grafik okuma", summary: "Eksen/birim okuma, yüzde değişim ve pay, çubuk grafik soruları.", minutes: 40, body: tabloDers, verification: dogrulama }],
      quiz: quizTablo,
    },
    {
      id: "k4",
      title: "4. Sözel akıl yürütme",
      description: "Paragraf, doğru/yanlış/verilemez, analoji, anlam ve cümle tamamlama.",
      lessons: [{ id: "ik-sozel", title: "Sözel akıl yürütme", summary: "Doğru/yanlış/verilemez yöntemi, analoji, anlam bilgisi, ana düşünce.", minutes: 45, body: sozelDers, verification: dogrulama }],
      quiz: quizSozel,
    },
    {
      id: "k5",
      title: "5. Soyut kavrama ve mantık",
      description: "Şekil örüntüleri, sıralama, önermeler, kod çözme ve matrisler.",
      lessons: [{ id: "ik-soyut", title: "Soyut kavrama ve mantık", summary: "Örüntü kontrol listesi, şekil dizileri (SVG), silojizm ve koşul cümleleri.", minutes: 50, body: soyutDers, verification: dogrulama }],
      quiz: quizSoyut,
    },
    {
      id: "k6",
      title: "6. İngilizce testi",
      description: "Dil bilgisi, kelime bilgisi, iş İngilizcesi ve okuduğunu anlama (CEFR B1–B2).",
      lessons: [{ id: "ik-ingilizce", title: "İngilizce testi: gramer, kelime, okuma", summary: "Sık çıkan gramer konuları, kolokasyon/phrasal verb, e-posta kalıpları, okuma yöntemi.", minutes: 70, body: ingilizceDers, verification: dogrulama }],
      quiz: quizIng,
    },
    {
      id: "k7",
      title: "7. Kişilik envanteri",
      description: "Envanter nasıl çalışır, Big Five, tutarlılık ve yaklaşım.",
      lessons: [{ id: "ik-kisilik", title: "Kişilik envanteri", summary: "Sorular nasıl çalışır, beş faktör, tutarlılık ve dürüst yaklaşım. Etkileşimli deneme ayrı sayfada.", minutes: 20, body: kisilikDers, verification: dogrulama }],
      quiz: quizKisilik,
    },
    {
      id: "k8",
      title: "8. Örnek Değerlendirme Testi (karma, süreli)",
      description: "Sayısal, tablo, sözel, soyut ve İngilizce alanlarından karışık 32 soru; süreli çözmen önerilir.",
      lessons: [{ id: "ik-ornek", title: "Örnek test: nasıl çözülür?", summary: "Karma örnek test öncesi hatırlatma ve çözüm sonrası değerlendirme adımları.", minutes: 10, body: md(`
Bu ünitedeki **karma örnek test**, gerçek testteki gibi **tüm alanlardan karışık sorular** içerir (32 soru). Gerçek sınavın süresi ve soru sayısı kuruma göre değişir; alıştırma için **30 dakika** önerilir.

## Nasıl çözülür?
1. Sayfanın üstündeki **Süreli çöz** düğmelerinden **30 dk**'yı seç (ya da süresiz çalış).
2. Soruları sırayla çöz; takıldığında **en olası şıkkı işaretle** ve ilerle (süreli modda tüm sorular cevaplanmadan da kontrol edebilirsin).
3. Süre dolunca test otomatik kontrol edilir; boş bıraktıkların yanlış sayılır.
4. Sonuçta yanlışlarını **alan alan** incele: hangi alanda zorlandın?

## Sonrası için
- **Sayısal** zayıfsa: yüzde ve hız-yol derslerini tekrar çöz.
- **Sözel** zayıfsa: doğru/yanlış/verilemez yöntemini uygula, metne sadık kal.
- **Soyut** zayıfsa: örüntü kontrol listesini kullan.
- **İngilizce** zayıfsa: gramer ve kolokasyon sorularını tekrar çöz.
- Yanlışlar otomatik **"Yanlışlarım"** ve tekrar kartlarına eklenir.
`), verification: dogrulama }],
      quiz: quizOrnekTest,
    },
    {
      id: "k9",
      title: "9. Ek soru tipleri: mekanik, durum yargı, eleştirel düşünme",
      description: "İşe alım test yayıncılarının sık kullandığı ek tipler: mekanik/uzamsal, durum yargı (SJT), eleştirel düşünme, kayıt karşılaştırma, ek sayısal ve mantık.",
      lessons: [{ id: "ik-ek-tipler", title: "Ek soru tipleri (çözümlü)", summary: "Dişli-kaldıraç-boyalı küp, durum yargı kuralları, eleştirel düşünme, kayıt kontrolü ve ek sayısal/mantık soruları.", minutes: 80, body: ekTiplerDers, verification: dogrulama }],
      quiz: quizEk,
    },
    {
      id: "k10",
      title: "10. İngilizce: ek alıştırmalar",
      description: "Boşluk doldurma, hata bulma, iş yazışması ve kısa okuma; işverenlerin kullandığı CEFR düzeyli testlerin soru tiplerinde.",
      lessons: [{ id: "ik-ek-ing", title: "İngilizce ek alıştırmalar (çözümlü)", summary: "3. tip koşul, wish, modal tahmin, hata bulma, resmî e-posta ve kısa okuma.", minutes: 40, body: ekIngDers, verification: dogrulama }],
      quiz: quizEkIng,
    },
    {
      id: "k11",
      title: "11. Örnek Sınav 1: Yetenek testi",
      description: "Yeni tiplerden (EKOK/EBOB, olasılık, kombinasyon, elektrik, mantık bulmacaları, planlama) 21 soruluk örnek sınav; süreli çözülebilir.",
      lessons: [{ id: "ik-sinav-1", title: "Örnek Sınav 1: nasıl çözülür?", summary: "Süreli çözüm adımları ve sonuç değerlendirme.", minutes: 25, body: sinav1Ders, verification: dogrulama }],
      quiz: quizSinav1,
    },
    {
      id: "k12",
      title: "12. Örnek Sınav 2: Analitik akıl yürütme",
      description: "Permütasyon-kombinasyon, olasılık, geometri, olumsuzlama, mantık yanılgıları ve veri yorumlama sorularından 26 soruluk örnek sınav; süreli çözülebilir.",
      lessons: [{ id: "ik-sinav-2", title: "Örnek Sınav 2: nasıl çözülür?", summary: "Süreli çözüm adımları ve sonuç değerlendirme.", minutes: 30, body: sinav2Ders, verification: dogrulama }],
      quiz: quizSinav2,
    },
    {
      id: "k13",
      title: "13. Örnek Sınav 3: Genel yetenek (matematik ve tablo yorumu)",
      description: "Karışım, zam–adet, denklem, dizi, yol, dolum ve tablo yorumu sorularından 20 soruluk özgün örnek sınav; formül ve yöntem özetiyle, süreli çözülebilir.",
      lessons: [{ id: "ik-sinav-3", title: "Örnek Sınav 3: formül ve yöntemler", summary: "Karışım, zam–adet, hız, dolum ve tablo formülleri; süreli çözüm adımları.", minutes: 25, body: sinav3Ders, verification: dogrulama }],
      quiz: quizSinav3,
    },
    {
      id: "k14",
      title: "14. Değerlendirme 4: Genel yetenek (8 konu, 125 soru)",
      description: "Baba–çocuk yaş, zam, kardeşler arası sıralama, oran, sıvı karışımları, hız–yol, kâğıt katlama ve şekil örüntüleri: toplam 125 özgün, çözümlü soru; ünite sonunda tümünü süreli çözebilirsin.",
      lessons: D4_DERSLER.map((d) => ({ ...d, verification: dogrulama })),
      quiz: quizD4,
    },
    {
      id: "k15",
      title: "15. Değerlendirme 5: Orta düzey (8 konu, 90 soru)",
      description: "Daha zor, çok adımlı sorular: iki çocuklu yaş problemleri, zincir oran, iki aşamalı karışım, dairesel pist, tren karşılaşması, 4 katlamalı kâğıt ve çift kurallı örüntüler. Kâğıt katlama konusunda ek 10 zor soru dahil toplam 90 özgün, çözümlü soru; ünite sonunda süreli çözülebilir.",
      lessons: D5_DERSLER.map((d) => ({ ...d, verification: dogrulama })),
      quiz: quizD5,
    },
  ],
  notIncluded: "Gerçek test soruları, dinleme (ses) soruları ve kuruma özel testler (video mülakat, role play, vaka çalışması) bu modülde yoktur.",
});
