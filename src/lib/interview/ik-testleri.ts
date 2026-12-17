import { Q, type InterviewTopic } from "./types";

/**
 * İK değerlendirme testleri (yetenek, İngilizce, kişilik) için hızlı soru-cevap çalışması.
 * Gerçek test soruları paylaşılmaz; burada strateji, yöntem ve sık sorulan sorular özgün cümlelerle yazıldı.
 * Pratik soru çözümü için ders sistemindeki "İK Değerlendirme Testleri" modülüne bak.
 */
export const ikTestleri: InterviewTopic = {
  id: "ik-testleri",
  group: "İK değerlendirme testleri",
  title: "İK Değerlendirme Testleri",
  description: "Genel yetenek (sayısal, sözel, soyut, tablo-grafik), İngilizce ve kişilik envanteri: süreç, yöntem, kısa formüller ve sık sorulanlar. Pratik için ders modülündeki testleri çöz.",
  categories: [
    {
      id: "surec",
      title: "Süreç ve kurallar",
      questions: [
        Q("surec-1", 1, "Değerlendirme (ölçme) testi nedir, işverenler neden kullanır?",
`Adayları **aynı koşulda ve aynı ölçütle** karşılaştırmak için kullanılan standart testlerdir: **genel yetenek**, **dil**, **kişilik envanteri**; ayrıca durumsal yargı, teknik test, video mülakat, vaka çalışması olabilir. Amaç, mülakattan önce **geniş bir aday havuzunu** nesnel ölçütle elemek ve role uygunluğu tahmin etmektir. Hangi testlerin yapılacağını **kurum belirler**.`),
        Q("surec-2", 1, "Genel yetenek testi hangi alanları ölçer?",
`HRPeak gibi platformlarda genel yetenek testi genellikle **sayısal akıl yürütme**, **sözel akıl yürütme**, **soyut kavrama (örüntü)** ve **tablo-grafik okuma** alanlarından oluşur; bazı sürümlerde görsel bellek ve temel kavrama da bulunur. Soru sayısı, süre ve zorluk **kuruma göre** değişir.`),
        Q("surec-3", 1, "Sınav sırasında nelere dikkat etmeliyim? (davetteki kurallar)",
`- **Sekme/ekran değiştirme** kayıt altına alınır, sınavı geçersiz kılabilir.
- **Reklam engelleyiciyi kapat** (görseller ve "Sınavı başlat" düğmesi görünmeyebilir).
- **Kamera** kuruma bağlıdır; kamerayı kullanan diğer uygulamaları kapat.
- **Bağlantı koparsa** çoğu testte süre/ilerleme kaldığı yerden devam eder (Role Play ve Case Study hariç).
- Mümkünse **bilgisayar**, sabit internet, şarj; sürenin **yarısına kadar** başla, son güne bırakma.`),
        Q("surec-4", 2, "Sınavın ortasında bağlantım kopar ya da sayfa yavaşlarsa ne yaparım?",
`Önce **sayfayı yenile**; düzelmezse bilgisayarda başka indirme çalışmadığından emin ol. Çoğu testte süre ve ilerleme kaldığı yerden devam eder; **Role Play ve Case Study** uygulamalarında süre işlemeye devam eder, ara vermek zorunda kalırsan **kurumla iletişime geç**.`),
      ],
    },
    {
      id: "yetenek",
      title: "Genel yetenek: strateji ve formüller",
      questions: [
        Q("yetenek-1", 1, "Süre yetmiyorsa nasıl bir strateji izlerim?",
`**Soru başına bütçe** belirle (toplam süre ÷ soru sayısı). **Kolayları önce topla**, zor soruyu **işaretleyip geç** (geri dönüş serbestse). Takıldığında **seçenekleri ele** ve en olası şıkkı işaretle; boş bırakma (yanlış cevaba ceza yazmıyorsa). Bir soruya 1–2 dakikadan fazla harcama.`),
        Q("yetenek-2", 1, "Yüzde değişim ve ardışık yüzde nasıl hesaplanır?",
`**Yüzde değişim = (yeni − eski) ÷ eski × 100**; payda her zaman ESKİ değerdir. **Ardışık** artış/indirim yüzdeleri toplanmaz, **çarpılır** (örn. %25 zam sonra %20 indirim: ×1,25 × 0,80 = ×1,00, yani değişmez). İndirimli fiyattan ilk fiyatı bulmak için **bölersin** (240 ÷ 0,8 = 300).`),
        Q("yetenek-3", 2, "Hız-yol-zaman ve iş-işçi soruları için kısa formüller?",
`**yol = hız × zaman**. **Karşılıklı** gidişte hızlar toplanır, **aynı yönde** çıkarılır. Gidiş-dönüş **ortalama hız** = toplam yol ÷ toplam süre (hızların ortalaması değildir). **İşçi–gün ters orantılıdır** (5 işçi × 12 gün = 8 işçi × x). **Birlikte çalışma:** günlük işleri topla (1/12 + 1/6 = 1/4 → 4 gün).`),
        Q("yetenek-4", 2, "Sayı dizilerinde hangi sırayla denemeliyim?",
`(1) **Sabit fark** (aritmetik), (2) **sabit çarpan** (geometrik), (3) **farkların farkı** (kare/çarpım dizileri: 2, 6, 12, 20, 30 → farklar 4, 6, 8, 10), (4) **Fibonacci** (önceki ikinin toplamı), (5) **iki dizi iç içe** (tek ve çift sıradakiler ayrı kuralda).`),
        Q("yetenek-5", 1, "Sözelde 'Doğru / Yanlış / Verilemez' soruları nasıl çözülür?",
`Cevap **kendi bilgine değil metne** dayanır. İfadeyi okuyup anahtar sözcüklere (sayı, "çoğu", "her", "yalnızca") bak; paragrafta ilgili cümleyi bul. **Doğru:** metin açıkça destekliyor. **Yanlış:** metin tersini söylüyor. **Verilemez:** metin konuya değinmiyor ya da kesin bir şey söylemiyor. "Doğru gibi ama metinde yok" → **Verilemez**.`),
        Q("yetenek-6", 2, "Soyut kavrama (örüntü) sorularında kontrol listem ne olmalı?",
`**Sayı** (artan/azalan öğe), **konum/dönüş** (45°/90° saat yönü, yansıma), **renk** (dolu-boş sırası), **birden çok kural** (her özelliği ayrı takip et), **iç içe diziler** (tek-çift sıra). Seçenekleri tek tek eleyerek ilerle; yalnızca ilk iki adıma uyan kural tuzak olabilir.`),
        Q("yetenek-7", 2, "Tablo ve grafik sorularında en sık hatalar nelerdir?",
`**Yanlış seri/sütun** okumak, **birim/ölçek** (bin, milyon, %) atlamak, **yüzde değişimde yanlış payda** (yeni değere bölmek) ve **pay** hesabında toplam yerine başka değere bölmek. Önce başlık, eksen ve açıklamayı oku; sonra hangi iki değerin gerektiğini işaretle.`),
        Q("yetenek-8", 2, "'Bazı' ve 'tüm' ifadeleri içeren mantık sorularında neye dikkat ederim?",
`**"Bazı" kesin sonuç vermez:** "Tüm A, B'dir; bazı B, C'dir" ise "bazı A, C'dir" kesin değildir. **"Hiçbir"** ile **"bazıları değil"** farklıdır. Koşul cümlesinde ("eğer P ise Q") **Q olmadıysa P de olmamıştır**; Q olduysa P için kesin bir şey söylenemez.`),
      ],
    },
    {
      id: "ingilizce",
      title: "İngilizce testi",
      questions: [
        Q("ingilizce-1", 1, "İK dil testi (ör. HRPeak) neleri ölçer, sonuç nasıl raporlanır?",
`**Kelime bilgisi, dil bilgisi, okuduğunu anlama ve dinleme**. Sonuç **CEFR** düzeyi (A1–C2) olarak raporlanır; kurum kendi test setini de oluşturabilir. İş başvurularında genelde **B1–B2** ve üstü beklenir.`),
        Q("ingilizce-2", 1, "Sık çıkan gramer konuları hangileridir?",
`**Zamanlar** (present perfect, past perfect), **koşul cümleleri** (0, 1, 2, 3), **edilgen çatı**, **dolaylı anlatım**, **gerund/infinitive** (suggest + V-ing, look forward to + V-ing), **edatlar** (in/on/at, good at), **karşılaştırma** ve **artikeller** (a/an/the).`),
        Q("ingilizce-3", 2, "Koşul cümlelerinin dört tipi nasıl ayırt edilir?",
`**0:** genel doğrular (If you heat ice, it melts). **1:** gerçekçi gelecek (If it rains, we will stay). **2:** hayalî şimdiki (If I had more time, I would learn…). **3:** geçmişte gerçekleşmeyen (If she had seen the email, she would have replied).`),
        Q("ingilizce-4", 1, "Okuduğunu anlama sorularına nasıl yaklaşmalıyım?",
`**Önce soruları oku**, sonra metinde anahtar sözcüğü ara. Seçeneği **metindeki ifadeyle** doğrula; sayılar ve **all / some / only** gibi kapsam sözcüklerine dikkat et. Metinde olmayan bir bilgiyi doğru sanma.`),
        Q("ingilizce-5", 2, "İş İngilizcesinde sık kalıplar nelerdir?",
`**I am writing to apply for…**, **Please find the report attached.**, **I look forward to hearing from you.**, **Could you please confirm…?**, **Kind regards**. Kolokasyonlar: make a decision, meet a deadline, run a meeting, do a favour. Phrasal verb: call off, carry out, follow up, look into.`),
      ],
    },
    {
      id: "kisilik",
      title: "Kişilik envanteri",
      questions: [
        Q("kisilik-1", 1, "Kişilik envanteri nedir, doğru-yanlış cevabı var mı?",
`Doğru/yanlış cevabı yoktur; **tipik davranış ve tercihlerini** ölçen bir ankettir (HRPeak PiT: kişilik faktörleri, kişisel algı, değerler, potansiyel yetkinlik, pozisyona uygunluk, **tutarlılık**; yaklaşık 80 soru, 20 dk, kuruma göre değişir). Sonuç kurumun belirlediği **profile** göre yorumlanır.`),
        Q("kisilik-2", 1, "Envantere nasıl yaklaşmalıyım?",
`**Dürüst, tutarlı ve iş bağlamında** yanıtla ("işte genellikle nasıl davranırım?"). "İdeal profili" tahmin etmeye çalışma: aynı konu farklı cümlelerle tekrar sorulur ve tutarsızlık/abartı **işaretlenir**. Uç şıkları hep ya da hiç seçme; orta şıka da sığınma. Hızlı ve içgüdüsel yanıtla.`),
        Q("kisilik-3", 2, "Büyük Beşli (Big Five) faktörleri nelerdir?",
`**Dışadönüklük** (sosyal enerji), **Uyumluluk** (işbirliği, empati), **Sorumluluk** (düzen, planlama, güvenilirlik), **Duygusal dengesizlik/nörotizm** (stres ve kaygıyı yoğun yaşama), **Deneyime açıklık** (merak, yaratıcılık). Hiçbir uç kendi başına iyi ya da kötü değildir; roller farklı profillere uygundur.`),
        Q("kisilik-4", 2, "Zorunlu seçimde (iki ifadeden biri) ikisi de bana uymuyorsa ne yaparım?",
`Mükemmel şık yoktur; **iş ortamında seni daha çok tanımlayan** ifadeyi seç, çok düşünme. Envanter, **hangisine eğilimin olduğuna** bakar.`),
        Q("kisilik-5", 2, "'Kendini olduğundan iyi gösterme' neden risklidir?",
`Tutarlılık/sosyal beğenirlik göstergeleri bunu yakalar; üstelik profilin role fazlaca uymuş görünürse **mülakatta çelişkiler** ortaya çıkar. Gerçek profilini bilip **güçlü yönlerini** mülakatta somut örneklerle anlatmak daha güvenilirdir.`),
      ],
    },
  ],
};
