import { Q, type InterviewTopic } from "./types";

export const davranissal: InterviewTopic = {
  id: "davranissal",
  group: "Mendix ve analistlik",
  title: "Kendini Tanıt ve Davranışsal",
  description: "Kendini tanıtma, STAR yöntemi, 'bilmiyorum' denince ne yapılır, mülakatçıya sorulacaklar. Kendi cümlelerinle doldur.",
  categories: [
    {
      id: "tanitim",
      title: "Kendini tanıtma ve motivasyon",
      questions: [
        Q("tanitim-1", 1, "Kendinizden bahsedin. (60-90 sn)",
`**Yapı: Şimdi → Geçmiş → Neden bu rol.**
1. **Şimdi**: Kim olduğun, mevcut rol/uzmanlık (1-2 cümle).
2. **Geçmiş**: 2-3 öne çıkan deneyim/proje ve **somut sonuç**.
3. **Neden bu rol**: Mendix/analistlik ilgini ve katkını bağla.
**Örnek iskelet (kendi bilginle doldur):**
'Ben [ad]. [Süre] yıldır [alan]. Son olarak [proje] içinde [sorumluluk] aldım ve [sonuç/sayı] sağladım. Gereksinim toplama ve sonra hızlı çözüm üretme yönümü low-code ile birleştirmek istiyorum; bu nedenle Mendix ve analistlik rolü bana çok uygun.'`,
"Ezber okuma gibi olmasın; 3 anahtar kelime ezberle. 90 saniyeyi geçme."),
        Q("tanitim-2", 1, "Neden Mendix / low-code?",
`- **Hızlı değer üretimi**: fikirden çalışan uygulamaya kısa yol.
- **İş ve BT birlikte çalışır**: görsel model herkesin anlayacağı ortak dil.
- **Analiz ile geliştirme arası mesafe kısalır**: domain model ve süreçler doğrudan modele dönüşür.
- Kendi motivasyonunu ekle: 'Öğrenmeyi seviyorum, [şu şeyi] denedim.'`),
        Q("tanitim-3", 1, "Neden bu şirket / bu pozisyon?",
`Önceden **şirketi araştır**: ne yapıyorlar, sektör, ürünler, Mendix kullanımı/projeleri.
Formül: **(1) şirketin/ürünün sana çekici gelen yönü + (2) pozisyonun gerektirdiği yetkinlikler + (3) senin katkın**.
Maaş/yan hak odaklı konuşma; **öğrenme, etki, ekip** vurgusu yap.`),
        Q("tanitim-4", 2, "Güçlü ve zayıf yönleriniz?",
`- **Güçlü yön**: Role uygun 2-3 özellik + **kanıt** (örn. 'Detaylara dikkat: UAT'te X hatayı önceden yakaladım').
- **Zayıf yön**: **Gerçek ama ölümcül olmayan** bir alan + **geliştirme adımı** (örn. 'Mendix'te ileri düzey Java aksiyonlarında deneyimim az; bu yüzden [kurs/proje] ile çalışıyorum').
'Mükemmeliyetçiyim' gibi klişelerden kaçın.`),
        Q("tanitim-5", 2, "5 yıl sonra kendinizi nerede görüyorsunuz?",
`Uzmanlık ve sorumluluğun **büyümesi**: 'Analiz ve low-code alanında derinleşmiş, karmaşık projeleri yönlendiren; ekibine bilgi aktaran biri.' Role ve şirkete **bağlı** bir vizyon göster, kesin unvan söyleme.`),
      ],
    },
    {
      id: "star",
      title: "STAR ve davranışsal sorular",
      questions: [
        Q("star-1", 2, "STAR yöntemi nedir? Nasıl uygulanır?",
`**S**ituation (Durum) → **T**ask (Görev) → **A**ction (Eylem) → **R**esult (Sonuç).
- **S/T**: 2 cümle bağlam ve **senin görevin**.
- **A**: **'Ben' ne yaptım?** (en uzun kısım)
- **R**: **Ölçülebilir sonuç** + ne öğrendin.
Örnek bir hikâyeyi önceden **3-4 farklı soruya** uyarlanabilir şekilde hazırla (zorluk, çatışma, hata, başarı).`),
        Q("star-2", 2, "Bir paydaşla anlaşmazlık yaşadığınız durumu anlatın.",
`**Çerçeve:** Çatışmanın nedeni (farklı öncelik/yanlış beklenti) → **dinledim** ve ihtiyacın altındaki amacı anladım → **veriyle/örnekle** seçenekleri sundum → ortak karar, kayıt altına aldım → sonuç ve ilişkiye etkisi.
**Kaçın:** Karşı tarafı suçlamak. **Vurgula:** empati, netlik, ortak hedef.`),
        Q("star-3", 2, "Yaptığınız bir hatayı ve öğrendiğiniz dersi anlatın.",
`Gerçek, küçük-orta ölçekli bir hata seç. **Sahiplen** (bahane yok), **düzeltmek için ne yaptın**, **bir daha olmaması için süreç değiştirdin mi** (kontrol listesi, review). Dürüstlük ve öğrenme göstermek hedef.`),
        Q("star-4", 2, "Sıkışık teslim tarihi ve çok iş olduğunda nasıl önceliklendirirsiniz?",
`**Etki × aciliyet** ile sırala; **gereksiz** işi sorgula; paydaşlarla **gerçekçi beklenti** kur (neyi, ne zamana yetiştirebileceğini söyle); gerekirse **kapsamı küçült** (MoSCoW); engelleri erken yükselt. Somut örnek ver.`),
        Q("star-5", 2, "Teknik olarak bilmediğiniz bir şeyi sorarlarsa ne yaparsınız?",
`**Dürüst ol, uydurma.** Kalıp: 'Bunu doğrudan [X] projesinde yapmadım, ama [benzer şey]'i biliyorum; yaklaşımım şöyle olurdu: … Doğrulamak için [dokümantasyon/örnek] bakardım.'
Mantığını **sesli** düşün; mülakatçı çoğu zaman **düşünme biçimini** ölçer.`,
"Sessiz kalmak yerine sesli düşün. 'Bilmiyorum, ama şöyle öğrenirim' güçlü bir cevaptır."),
        Q("star-6", 2, "Belirsiz ve değişen gereksinimlerle nasıl çalışırsınız?",
`**Varsayımları yazılı** hale getir, **kısa iterasyonlarla** (prototip/demo) doğrula, değişiklikleri **kayıt altına al ve etki analizi** yap, paydaşla **düzenli senkron** kur. Belirsizlik normal; **görünür** olması önemli.`),
      ],
    },
    {
      id: "sorular",
      title: "Mülakatçıya sorulacak sorular ve mülakat günü",
      questions: [
        Q("sorular-1", 1, "Size sormak istediğiniz sorular var mı? (hazırlık)",
`İyi sorular (2-3 tane seç):
- Ekip yapısı nasıl? Analist/geliştirici/PO işbirliği nasıl yürüyor?
- Mevcut Mendix projeleri hangi sektörde/ölçekte? Hangi sürüm/LTS kullanıyorsunuz?
- İlk 3 ayda başarı nasıl ölçülür? Öğrenme/eğitim/sertifikasyon desteği var mı?
- Çalışma modeli (Agile/Scrum), sprint süresi, demo/geri bildirim nasıl?
**Sormayın:** Sadece maaş/izin; internetten hemen bulunacak sorular.`),
        Q("sorular-2", 1, "Mülakattan önce son kontrol listesi",
`- **Şirketi ve ilanı** tekrar oku; 3 anahtar yetkinliği not et.
- **Kendini tanıtma** (60-90 sn) ve **2 STAR hikâyesi** hazır.
- Mendix: **microflow/nanoflow farkı**, **domain model**, **güvenlik**, **performans** ve 1 **senaryo** (sipariş modeli) çalışıldı.
- Analist: **user story + kabul kriteri**, **MoSCoW**, **BPMN**, **UAT**.
- Teknik cihaz/bağlantı (online ise), sakin bir yer, su, not defteri.
- Erken hazır ol; **sakin ve net** konuş, bilmediğini dürüstçe söyle.`),
        Q("sorular-3", 2, "Maaş beklentiniz nedir?",
`Önce **piyasa araştırması** (benzer pozisyon aralığı). Yanıt: 'Pozisyonun kapsamı ve sorumluluklarıyla ilgili daha fazla bilgi edinmek isterim; piyasa aralığı ve deneyimime göre [aralık] düşünüyorum, paketin tamamını konuşmaya açığım.'
Rakam verirsen **aralık** ver; **esnek ve gerekçeli** ol.`),
      ],
    },
    {
      id: "sik",
      title: "İnternette sık sorulanlar (çok kaynakta geçenler)",
      questions: [
        Q("sik-1", 2, "Teslim tarihini kaçırdığınız bir durumu anlatın.",
`Dürüst ve sorumlu ol: **ne oldu** (neden), **ne zaman fark ettin**, **paydaşı ne zaman ve nasıl bilgilendirdin**, **telafi planı** (kapsam kısma, ek efor, yeni tarih), **ders** (daha iyi tahmin, risk takibi). 'Hiç kaçırmadım' deme; **sahiplenme** göster.`),
        Q("sik-2", 2, "Müşteri/paydaşla çatışma yaşadığınızda ne yaparsınız?",
`**Dinle**, ihtiyacın **altındaki amacı** anla, **veriyle/örnekle** seçenekleri sun, **ortak çözüm** ara, kararı **yazılı** doğrula, gerekirse **yöneticiyi/PO'yu** dahil et. Kişisel değil, **konu** üzerinden konuş.`),
        Q("sik-3", 2, "Stresle nasıl başa çıkarsınız?",
`İşi **önceliklendir ve parçala**, net **iletişim** kur (destek iste), düzenli **mola/uyku/hareket**, **öğrenilen derslerle** süreç iyileştir. Somut bir alışkanlık söyle (örn. günlük plan yapma).`),
        Q("sik-4", 2, "Ekibe/projeye ne katarsınız? Listede olmayan hangi yetenekleriniz var?",
`Role uygun **2-3 yetkinliği** somut kanıtla anlat (analiz + hızlı prototipleme, iletişim, öğrenme hızı) ve **ilana yazılmamış** bir artı (örn. kendi kendine geliştirdiğin proje, veri/UX bakışı, belgeleme disiplini).`),
        Q("sik-5", 1, "İdeal çalışma ortamınız nasıl?",
`**Açık iletişim, öğrenmeye değer veren, net hedefli, iş birlikçi** bir ekip. Şirketin kültürünü önceden araştır ve cevabını **ona bağla**. 'Hiç yönetici istemem' gibi uç cevaplardan kaçın.`),
        Q("sik-6", 2, "Müşteri gizliliğini ve veri güvenliğini nasıl korursunuz?",
`**Erişim yetkisi** (gerektiği kadar), **gizlilik sözleşmeleri**, kişisel veriyi **maskeleme/anonimleştirme**, güvenli paylaşım kanalları, **log'a ve e-postaya hassas veri yazmama**, KVKK/GDPR farkındalığı, şüpheli durumu **bildirme**.`),
        Q("sik-7", 2, "Agile deneyiminizi anlatın.",
`Hangi **roller/etkinlikler** (planlama, daily, review, retro), **backlog yönetimi**, story yazma ve kabul kriteri, **iterasyon sonu demo** ve geri bildirimle yaptığın **somut iyileştirme**. Kendi deneyimin sınırlıysa **çalıştığın ekip yapısını** ve **öğrenmeye hazır** olduğunu söyle.`),
      ],
    },
  ],
};
