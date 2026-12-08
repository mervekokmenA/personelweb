import { Q, type InterviewTopic } from "./types";

export const analist: InterviewTopic = {
  id: "analist",
  group: "Mendix ve analistlik",
  title: "İş Analisti",
  description: "Gereksinim yönetimi, süreç modelleme, user story, Agile/Scrum, test/UAT, paydaş yönetimi ve analistin Mendix projesindeki rolü.",
  categories: [
    {
      id: "temel",
      title: "Rol ve temel kavramlar",
      questions: [
        Q("temel-1", 1, "İş analisti (business analyst) ne yapar?",
`İş analisti, **iş ihtiyacı ile teknik çözüm arasında köprüdür**:
- İhtiyacı ve problemi **anlar** (paydaşlarla görüşme, süreç inceleme).
- **Gereksinimleri** toplar, analiz eder, **yazılı ve net** hale getirir.
- Çözüm seçeneklerini değerlendirir, **öncelik** belirler.
- Geliştirme ekibine **açık, test edilebilir** gereksinimler iletir; geliştirme sırasında sorulara cevap verir.
- **Test/UAT** sürecine katılır, kabul kriterlerini doğrular, değişiklik yönetimi yapar.`,
"Kendi deneyiminden bir örnekle bağla: 'Şu projede şu ihtiyacı şöyle analiz ettim.'"),
        Q("temel-2", 1, "Fonksiyonel ve fonksiyonel olmayan gereksinim nedir? Örnekler?",
`- **Fonksiyonel**: Sistemin **ne yaptığı**. Örn. 'Kullanıcı siparişi onaya gönderebilmeli', 'Sistem fatura PDF'i üretmeli'.
- **Fonksiyonel olmayan (NFR)**: Sistemin **nasıl** çalıştığı/kalitesi: **performans** (sayfa 3 sn'de açılsın), **güvenlik**, **kullanılabilirlik**, **ölçeklenebilirlik**, **erişilebilirlik**, **yedekleme/kurtarma**, uyumluluk (KVKK).
NFR'ler ölçülebilir yazılmalı ('hızlı olsun' değil, '95% istek < 2 sn').`),
        Q("temel-3", 1, "İş (business), kullanıcı (user) ve sistem gereksinimi farkı nedir?",
`- **İş gereksinimi**: Kuruluşun **neden** bir şey istediği; hedef/fayda (örn. sipariş işleme süresini %30 azaltmak).
- **Paydaş/kullanıcı gereksinimi**: Kullanıcıların **ne yapabilmesi** gerektiği.
- **Sistem (çözüm) gereksinimi**: Sistemin **ayrıntılı davranışı** (fonksiyonel + NFR).
Üstten alta **izlenebilirlik** (traceability) olmalı: her sistem gereksinimi bir iş ihtiyacına bağlanır.`),
        Q("temel-4", 2, "BRD, FRD ve SRS dokümanları arasındaki fark nedir?",
`- **BRD (Business Requirements Document)**: İş hedefleri, kapsam, yüksek seviye ihtiyaçlar; **iş tarafına** hitap eder.
- **FRD / FSD**: **Fonksiyonel** ayrıntı: ekranlar, kurallar, akışlar.
- **SRS (Software Requirements Specification)**: Yazılımın fonksiyonel + fonksiyonel olmayan **tam teknik şartnamesi**.
Agile ekiplerde ağır dokümanlar yerine **backlog + user story + kabul kriteri** ile hafif dokümantasyon tercih edilir.`),
        Q("temel-5", 2, "BABOK'un bilgi alanları (knowledge areas) nelerdir?",
`BABOK (IIBA) 6 alanı: **İş analizi planlama ve izleme**, **Elicitation ve iş birliği**, **Gereksinim yaşam döngüsü yönetimi**, **Strateji analizi**, **Gereksinim analizi ve tasarım tanımı**, **Çözüm değerlendirme**.
Mülakatta sıralamayı ezberlemek şart değil; **elicitation, analiz/modelleme, yaşam döngüsü yönetimi, doğrulama** mantığını anlat.`,
"Sertifikan yoksa 'BABOK yaklaşımını referans alıyorum' demek yeterli."),
      ],
    },
    {
      id: "gereksinim",
      title: "Gereksinim toplama ve yönetimi",
      questions: [
        Q("gereksinim-1", 1, "Gereksinimleri nasıl toplarsınız? (elicitation teknikleri)",
`- **Mülakat / görüşme** (bireysel, paydaş)
- **Atölye (workshop)**: farklı paydaşlarla birlikte
- **Gözlem** (kullanıcı işini nasıl yapıyor)
- **Doküman/mevcut sistem analizi**, raporlar
- **Anket**
- **Prototip / wireframe** ile geri bildirim
- **Kullanım senaryoları** (use case) üzerinden konuşma
Teknik seçimi **paydaşa, zamana ve belirsizliğe** göre yaparsın.`),
        Q("gereksinim-2", 1, "İyi bir gereksinimin özellikleri nelerdir?",
`**Net, ölçülebilir/test edilebilir, tutarlı, tam, ulaşılabilir, izlenebilir, belirsiz olmayan** ve **tek anlam** taşır.
Kötü örnek: 'Sistem hızlı olmalı.' İyi örnek: 'Sipariş listesi sayfası, 1000 kayıtta 2 saniye içinde açılmalı.'
**'Ve/veya' kullanımı** ve 'uygun', 'kullanıcı dostu' gibi muğlak kelimelerden kaçın.`),
        Q("gereksinim-3", 2, "User story nedir? INVEST ve kabul kriterleri?",
`**User story**: 'Bir **[rol]** olarak, **[amaç]** istiyorum, böylece **[fayda]**.'
**INVEST**: **I**ndependent (bağımsız), **N**egotiable (pazarlığa açık), **V**aluable (değerli), **E**stimable (tahmin edilebilir), **S**mall (küçük), **T**estable (test edilebilir).
**Kabul kriteri** (Given-When-Then):
¦¦¦
Given sipariş "Taslak" durumunda
When kullanıcı "Onaya gönder" der
Then sipariş "Onayda" durumuna geçer ve yöneticiye bildirim gider
¦¦¦`,
"Bir user story'yi tahtada kendin yazabilmen beklenir; 'Sipariş onayı', 'Parola sıfırlama' gibi örnekleri hazır tut."),
        Q("gereksinim-4", 2, "Use case ile user story farkı nedir?",
`- **Use case**: Aktör–sistem etkileşimini **adım adım** (ana akış + alternatif/istisna akışlar) anlatan **daha ayrıntılı** model.
- **User story**: **Hafif**, konuşmayı başlatan kısa ifade; ayrıntı konuşma + kabul kriteriyle netleşir.
Kurumsal/regüle projelerde use case; Agile ekiplerde user story ağırlıklıdır. İkisi birlikte de kullanılabilir.`),
        Q("gereksinim-5", 2, "Gereksinimleri nasıl önceliklendirirsiniz? (MoSCoW)",
`**MoSCoW**: **Must** (olmazsa olmaz), **Should** (önemli), **Could** (olsa iyi), **Won't** (bu sürümde yok).
Diğer yöntemler: **Değer/Efor matrisi**, **Kano modeli**, **WSJF**, **RICE**.
Önceliklendirmeyi **tek başıma değil**, iş sahibi (PO) ve paydaşlarla birlikte yaparım; kriter: iş değeri, risk, bağımlılık, efor.`),
        Q("gereksinim-6", 2, "Kapsam kayması (scope creep) ve değişiklik yönetimi?",
`**Scope creep**: Kontrolsüz, onaysız kapsam büyümesi.
Önlem: **net kapsam**, **kabul kriterleri**, **değişiklik talep süreci** (etki analizi: efor, maliyet, takvim, risk → onay), backlog yönetimi, 'Won't have' listesi.
Değişikliği **reddetmek** değil, **görünür kılıp bilinçli karar vermek** hedeftir.`),
        Q("gereksinim-7", 2, "İzlenebilirlik matrisi (traceability matrix) nedir?",
`Gereksinimleri **iş hedefi → gereksinim → tasarım → geliştirme → test senaryosu** arasında eşleyen tablodur.
Fayda: **kapsam doğrulama**, değişiklik etki analizi, hiçbir gereksinimin test edilmeden kalmaması.`),
        Q("gereksinim-8", 3, "Çelişen gereksinimleri veya çatışan paydaşları nasıl yönetirsiniz?",
`1. Çelişkiyi **somutlaştır**: iki talebi yan yana yaz, hedefleri ne?
2. İhtiyacın **altındaki gerçek amacı** sor ('neden?').
3. Etkiyi **verilerle** göster (maliyet, risk, süreç).
4. Karar yetkisi olan **sponsor/PO** ile **ortak toplantı**; karar ve gerekçeyi **kayıt altına al**.
Taraf tutmam; **ortak hedefe** odaklanırım.`),
      ],
    },
    {
      id: "model",
      title: "Süreç ve modelleme",
      questions: [
        Q("model-1", 1, "BPMN nedir? Temel öğeleri?",
`**BPMN (Business Process Model and Notation)**: İş süreçlerini standart gösterimle modelleme.
Temel öğeler: **Olay (event)** (başlangıç, ara, bitiş), **Görev (task)**, **Ağ geçidi (gateway)** (XOR/AND/OR karar-paralel), **Akış (sequence flow)**, **Havuz ve kulvar (pool/lane)** (rol/sorumlu).
Amaç: iş ve teknik ekibin **aynı resme** bakması.`),
        Q("model-2", 1, "As-Is ve To-Be süreç analizi nedir?",
`- **As-Is**: Mevcut süreç (adımlar, sorumlular, süre, sorunlar).
- **To-Be**: İyileştirilmiş hedef süreç.
Aradaki **gap analizi** (fark): darboğaz, manuel iş, tekrar, hata kaynakları → iyileştirme önerileri ve **fayda** ölçümü (süre, maliyet, hata oranı).`),
        Q("model-3", 2, "Hangi UML diyagramlarını bilirsiniz, ne zaman kullanırsınız?",
`- **Use case diyagramı**: aktörler ve sistem işlevleri (kapsam).
- **Activity (aktivite)**: süreç/akış (BPMN'e benzer).
- **Sequence (sıra)**: nesneler arası mesaj sırası (entegrasyon, API akışı).
- **Class/ER**: veri yapısı, ilişkiler.
- **State machine (durum)**: bir nesnenin yaşam döngüsü (örn. Sipariş: Taslak → Onayda → Onaylandı).
Analist olarak **hedef kitleye uygun** (iş: akış; geliştirici: sıra/ER) diyagram seçerim.`),
        Q("model-4", 2, "Veri modelleme/ER diyagramını analist neden bilmeli?",
`Analist, **veri yapısının** iş gereksinimiyle uyumlu olduğundan emin olmalı: varlıklar, nitelikler, ilişkiler (**1-1, 1-N, N-N**), zorunlu/opsiyonel alanlar.
Mendix'te bu doğrudan **domain model**'e dönüşür; analizle domain model arasındaki bağı kurmak **geliştirme hızını** artırır.`),
        Q("model-5", 2, "Wireframe/prototip neden kullanılır?",
`- Gereksinimi **görselleştirir**, yanlış anlamayı erken yakalar.
- **Ucuz değişiklik**: Kod yazmadan ekran akışı üzerinde fikir alışverişi.
- Düşük sadakat (Balsamiq, Figma, kâğıt) ile **hızlı geri bildirim**; Mendix'te sayfa şablonlarıyla hızlı **çalışan prototip** de çıkarılabilir.`),
        Q("model-6", 2, "Süreç iyileştirmede hangi yöntemleri kullanırsınız?",
`**SIPOC**, **5 Neden (Why)**, **Balık kılçığı**, **Pareto analizi**, **Lean** (israfı azaltma), **Six Sigma (DMAIC)**.
Önce **ölçülebilir problem** tanımı, sonra kök neden analizi, çözüm, ölçüm. Süreç otomasyonunda **önce süreci iyileştir, sonra otomatikleştir** (bozuk süreci otomatikleştirmek hatayı hızlandırır).`),
      ],
    },
    {
      id: "agile",
      title: "Agile, Scrum ve proje yönetimi",
      questions: [
        Q("agile-1", 1, "Waterfall ile Agile farkı nedir?",
`- **Waterfall**: Aşamalar sıralı (analiz → tasarım → geliştirme → test → yayın); kapsam baştan sabit; değişiklik zor.
- **Agile**: **Kısa iterasyonlar**, sürekli geri bildirim, değişime açık, her iterasyonda **çalışan yazılım**.
Waterfall: gereksinim net/regüle projeler. Agile: belirsizlik yüksek, hızlı değer. Pratikte **hibrit** yaklaşımlar da var.`),
        Q("agile-2", 1, "Scrum rolleri ve etkinlikleri nelerdir?",
`**Roller:** **Product Owner** (değeri/öncelikleri yönetir), **Scrum Master** (süreci kolaylaştırır), **Geliştirme ekibi**.
**Etkinlikler:** **Sprint**, **Sprint Planlama**, **Daily Scrum**, **Sprint Review** (demo), **Sprint Retrospektif**; **Backlog refinement** sürekli yapılır.
**Artefaktlar:** Product Backlog, Sprint Backlog, Increment.`),
        Q("agile-3", 2, "Agile'da iş analistinin rolü nedir?",
`- PO'ya **backlog hazırlama** ve **refinement**'ta destek: story yazma, kabul kriteri, parçalama.
- Ekip ile **gereksinimi netleştirme**, soruları hızlı yanıtlama.
- **Definition of Ready / Done**'ın uygulanmasına katkı.
- **UAT** ve kabul sürecini yönetme.
Agile'da analist **rol** bazlı değil **faaliyet** bazlı düşünülür; ekibe değer katan her işi yapar.`),
        Q("agile-4", 2, "Definition of Ready ve Definition of Done nedir?",
`- **DoR**: Bir story'nin sprint'e girmeye **hazır** olma kriterleri (net, kabul kriterli, tahmin edilmiş, bağımlılıkları çözülmüş).
- **DoD**: Bir işin **bitti** sayılma kriterleri (geliştirildi, test edildi, code review, doküman, UAT onayı).
Her ikisi de ekibin ortak anlaşmasıdır.`),
        Q("agile-5", 2, "Story point ve velocity nedir?",
`- **Story point**: İşin **göreli büyüklüğü** (efor + karmaşıklık + belirsizlik). Genelde Fibonacci.
- **Velocity**: Bir sprintte tamamlanan toplam story point; **planlamada kapasite** göstergesi.
Story point süre değildir; ekipler arası kıyaslanmaz.`),
        Q("agile-6", 2, "Kanban ile Scrum farkı nedir?",
`- **Scrum**: Sabit uzunlukta **sprint**'ler, roller, etkinlikler.
- **Kanban**: **Sürekli akış**, **WIP limiti**, görsel pano; sprint yok.
Bakım/destek işlerinde Kanban, ürün geliştirmede Scrum sık görülür.`),
        Q("agile-7", 2, "Risk ve bağımlılıkları nasıl yönetirsiniz?",
`**Risk kaydı:** risk, olasılık, etki, önlem, sahip.
Yaklaşım: **azalt, önle, aktar, kabul et**. Bağımlılıkları (başka ekip, entegrasyon, onay) **erken görünür kıl**, takvime işle, düzenli takip et.
Kritik riskler **paydaşlara** erken iletilir (sürpriz yapma).`),
      ],
    },
    {
      id: "test",
      title: "Test, UAT ve kalite",
      questions: [
        Q("test-1", 1, "Test türleri nelerdir?",
`**Birim**, **entegrasyon**, **sistem**, **kabul (UAT)**; ayrıca **regresyon**, **performans/yük**, **güvenlik**, **kullanılabilirlik** testleri.
Analist özellikle **sistem ve kabul testi** senaryolarının gereksinimle uyumuna odaklanır.`),
        Q("test-2", 1, "UAT nedir? Analistin rolü nedir?",
`**UAT (User Acceptance Testing)**: Son kullanıcı/iş sahibinin sistemi **gerçek iş senaryolarıyla** test edip kabul etmesi.
Analist: **UAT senaryolarını** gereksinim/kabul kriterlerine göre hazırlar, kullanıcılara destek olur, **hataları sınıflandırır** (hata mı, yeni talep mi), çıkış kriterlerini (exit criteria) takip eder.`),
        Q("test-3", 2, "Test senaryosu ile test case ve kabul kriteri ilişkisi?",
`- **Kabul kriteri**: Story'nin **başarı koşulu**.
- **Test senaryosu**: Neyin test edileceği (üst seviye).
- **Test case**: Adım adım, **girdi ve beklenen sonuç** içeren ayrıntı.
Her kabul kriteri en az bir test case'e **izlenebilir** olmalı.`),
        Q("test-4", 2, "Hata (bug) ile değişiklik talebi (change request) arasındaki fark?",
`- **Bug**: Sistem **onaylı gereksinime göre** çalışmıyor.
- **Change request**: Sistem gereksinime göre çalışıyor ama **ihtiyaç değişti/genişledi**.
Ayrım **kapsam, maliyet ve sorumluluk** için kritik; kayıtlar ve onay süreci buna göre ilerler.`),
        Q("test-5", 2, "Bir hata raporunda neler olmalıdır?",
`**Başlık, ortam/sürüm, adımlar (yeniden üretme), beklenen sonuç, gerçekleşen sonuç, ekran görüntüsü/log, önem (severity) ve öncelik (priority)**.
**Severity**: etkinin ciddiyeti. **Priority**: düzeltme sırası (iş açısından aciliyet).`),
      ],
    },
    {
      id: "mendix-analist",
      title: "Low-code / Mendix projesinde analist",
      questions: [
        Q("mendix-analist-1", 2, "Mendix gibi low-code projelerde analistin rolü nasıl değişir?",
`- **Hızlı prototip**: Gereksinimi çalışan ekranla doğrulamak mümkün; **geri bildirim döngüsü kısalır**.
- **Domain model ve süreçleri** analist de anlayıp tartışabilir (görsel modeller).
- Analizde **veri modeli, roller/yetkiler, durum geçişleri** daha net düşünülmeli (hepsi doğrudan modele döner).
- **Daha kısa iterasyonlar**, daha sık demo; gereksinimler **küçük parçalara** bölünür.
- Aşırı özelleştirme yerine **platformun standart özelliklerini** kullanan çözüm önerisi gerekir.`),
        Q("mendix-analist-2", 2, "Bir gereksinimi Mendix geliştiricisine nasıl iletirsiniz?",
`- **Kısa, net user story + kabul kriteri**.
- **Veri**: hangi bilgi tutulacak, zorunlu/opsiyonel, ilişkiler, örnek veri.
- **Süreç/durum akışı**: hangi roller, hangi durumlar, kim neyi onaylar.
- **Ekran taslağı** (wireframe) ve **iş kuralları** (örnek: 'Tutar 5000 TL üzeriyse müdür onayı').
- **Güvenlik**: hangi rol neyi görür/değiştirir.
- Geliştirici ile **birlikte gözden geçir (refinement)**.`),
        Q("mendix-analist-3", 3, "Standart Mendix özelliği mi, özel geliştirme mi? Nasıl karar verirsiniz?",
`- Önce **ihtiyacın değerini** ve **sıklığını** sor (Must mı, Could mı?).
- **Standart/Marketplace** çözüm ihtiyacı karşılıyorsa tercih et: **hızlı, bakımı kolay, güncellenebilir**.
- Özel geliştirme (Java/React): **gerçekten farklılaştırıcı** veya platformla karşılanamayan durumlarda; **maliyet, bakım, yükseltme riski** paydaşlara açıkça anlatılır.
- Karar **kayda geçer** (gerekçe).`),
        Q("mendix-analist-4", 2, "Düşük kod projelerinde 'citizen developer' ve yönetişim?",
`**Citizen developer**: Resmi yazılım eğitimi olmayan iş birimi çalışanının (düşük kodla) uygulama geliştirmesi.
Fayda: hız ve iş birimi sahipliği. Risk: standartsızlık, güvenlik, gölge BT.
**Yönetişim**: kullanım kuralları, şablonlar, **merkezi review**, güvenlik/veri kuralları, eğitim.`),
      ],
    },
    {
      id: "sik",
      title: "İnternette sık sorulanlar (çok kaynakta geçenler)",
      questions: [
        Q("sik-1", 1, "Neden sizi işe almalıyız? / Neden iş analisti olmak istiyorsunuz?",
`**2-3 önceliğe** odaklan: ilandaki beklentiyi seç, her biri için **somut örnek** ver (analiz yaptığın süreç, yazdığın gereksinim, çözdüğün sorun). Motivasyon: farklı sorunları çözmek, **iş ve teknik ekip arasında köprü** olmak, düşük kodla hızlı değer üretmek. Şirketin ihtiyacına bağla.`),
        Q("sik-2", 1, "İş analisti ile veri analisti arasındaki fark nedir?",
`- **İş analisti**: "**Neyi, neden değiştirmeliyiz?**" Süreç, gereksinim, paydaş ve çözüm odaklı.
- **Veri analisti**: "**Veri ne söylüyor?**" Veriyi temizler, sorgular, görselleştirir, içgörü çıkarır.
İş analisti de veriyi kullanır (SQL, raporlama), ama odak **ihtiyaç ve çözüm tasarımıdır**.`),
        Q("sik-3", 1, "Başarılı bir iş analistinin temel becerileri nelerdir?",
`**Analitik düşünme**, **iletişim ve dinleme**, **gereksinim yazma/modelleme**, **sektör ve teknik bilgi** (SQL, API, süreç), **paydaş yönetimi**, **problem çözme**, **müzakere** ve **detaylara dikkat**. Her birine tek cümlelik **örnek** hazırla.`),
        Q("sik-4", 1, "Bir projenin aşamaları nelerdir?",
`**Başlatma** (hedef, kapsam, paydaşlar) → **Planlama** (kapsam, takvim, bütçe, risk) → **Yürütme** → **İzleme ve kontrol** → **Kapanış** (teslim, dersler). Analist en çok **başlatma, planlama** ve **gereksinim/test** kısımlarında yer alır.`),
        Q("sik-5", 2, "Fizibilite çalışması nedir?",
`Fikrin yatırım yapmadan önce **uygulanabilir olup olmadığını** değerlendirme: **teknik** (yapılabilir mi), **ekonomik** (maliyet-fayda), **operasyonel** (kullanılır mı), **yasal**, **takvim** boyutları. Sonuç: **yap / yapma / değiştirerek yap** önerisi.`),
        Q("sik-6", 2, "Gap (boşluk) analizi nasıl yapılır?",
`**Mevcut durum (As-Is)** ile **hedef durumu (To-Be)** karşılaştırılır; **farklar** (süreç, sistem, beceri, veri) listelenir, her biri **etki/öncelik** ile sıralanır ve **kapatma aksiyonları** belirlenir.`),
        Q("sik-7", 2, "Kano analizi ve benchmarking nedir?",
`- **Kano**: Özellikleri müşteri memnuniyetine etkisine göre ayırır: **temel (olmazsa memnuniyetsiz)**, **performans (arttıkça memnuniyet artar)**, **heyecan verici (beklenmeyen artı)**.
- **Benchmarking**: Performans, süreç ve kuralları **sektördeki en iyi uygulamalarla** karşılaştırıp iyileştirme alanı bulma.`),
        Q("sik-8", 2, "İyi bir gereksinimi ve kullanılabilirlik/kalite ölçümünü nasıl değerlendirirsiniz?",
`Gereksinim: **net, ölçülebilir, test edilebilir, tutarlı, izlenebilir**. Kullanılabilirlik: **etkinlik** (görevi tamamlama), **verimlilik** (süre/adım), **memnuniyet**. Kalite: **hata oranı**, kabul kriterlerinin karşılanması, test otomasyonu kapsamı, hata çözüm süresi.`),
        Q("sik-9", 2, "BRD yazarken yapılan yaygın hatalar nelerdir?",
`**Belirsiz ifadeler**, **ihtiyaç ile çözümü karıştırmak** (nasıl yapılacağını dayatmak), **kabul kriteri yazmamak**, **izlenebilirlik olmaması**, kapsamı net çizmemek, paydaş onayını almamak, gereksinimleri **öncelik/sürüm** bilgisiyle sınıflamamak.`),
        Q("sik-10", 2, "Use case'te alternatif akış ile istisna akışı farkı nedir? Include ve extend?",
`- **Alternatif akış**: Hedefe **başka bir yoldan** yine ulaşılır (örn. havale yerine kartla ödeme).
- **İstisna akışı**: Hedefe **ulaşılamaz** (örn. bakiye yetersiz → işlem iptal).
- **Include**: Ana use case'in **her zaman** çağırdığı alt davranış (zorunlu). **Extend**: **Koşullu / isteğe bağlı** ek davranış.`),
        Q("sik-11", 2, "İyi bir use case nasıl yazılır?",
`Aktörü ve **amacı** belirle; **ön koşul**, **ana akış** (adım adım), **alternatif/istisna akışları**, **son koşul** ve ilgili **iş kuralları/NFR**'leri yaz; paydaşla **gözden geçirip doğrula**. Tek bir hedefe odaklı ve test edilebilir olsun.`),
        Q("sik-12", 2, "DFD (veri akış diyagramı) nedir?",
`Verinin **dış varlıklar, süreçler, veri depoları ve akışlar** arasında nasıl hareket ettiğini gösterir. **Bağlam diyagramı (seviye 0)** sistemi tek süreç olarak, dış dünyayla ilişkisiyle gösterir; alt seviyeler ayrıntıya iner.`),
        Q("sik-13", 2, "SQL komut türleri nelerdir? View nedir?",
`- **DDL** (yapı): CREATE, ALTER, DROP. **DML** (veri): INSERT, UPDATE, DELETE. **DQL**: SELECT. **DCL** (yetki): GRANT, REVOKE. **TCL** (işlem): COMMIT, ROLLBACK.
- **View**: Sorguyla tanımlanan **sanal tablo**; karmaşık JOIN'leri gizler, **satır/sütun erişimini kısıtlar**.`),
        Q("sik-14", 3, "Her bölgede en çok satan 3 ürünü SQL ile nasıl bulursunuz?",
`**Pencere fonksiyonu** ile bölge içinde sırala, ilk 3'ü al:
¦¦¦sql
SELECT bolge, urun, toplam FROM (
  SELECT bolge, urun, SUM(tutar) AS toplam,
         ROW_NUMBER() OVER (PARTITION BY bolge ORDER BY SUM(tutar) DESC) AS sira
  FROM satislar
  GROUP BY bolge, urun
) t
WHERE sira <= 3;
¦¦¦
Beraberlik önemliyse **RANK()**/**DENSE_RANK()** kullan.`),
        Q("sik-15", 2, "Burndown grafiği ve Agile metrikleri nelerdir? Agile'da tahmin nasıl yapılır?",
`**Burndown**: Sprint/proje boyunca **kalan işin** zamanla azalışı. Diğer metrikler: **velocity**, **lead/cycle time**, hata çözüm süresi. Tahmin: **story point**, **planning poker**, **T-shirt boyutları**; ekip öğrendikçe tahmin gerçeğe yaklaşır.`),
        Q("sik-16", 2, "Kara kutu (black-box) ve beyaz kutu (white-box) test farkı nedir? Analist testlere nasıl katkı verir?",
`- **Black-box**: İç yapıyı bilmeden **girdi-çıktı davranışı** test edilir (analist/kullanıcı açısından).
- **White-box**: **Kod yapısı** bilinerek test edilir (geliştirici).
Analist: gereksinimi netleştirir, **test senaryolarını gözden geçirir**, UAT'yi destekler, hataları **sınıflandırır** (hata / değişiklik talebi).`),
        Q("sik-17", 2, "Paydaş ile son kullanıcı arasındaki fark nedir? Paydaşları nasıl önceliklendirirsiniz?",
`- **Paydaş**: Projeden etkilenen/etkileyen herkes (sponsor, yönetim, denetim, destek). **Son kullanıcı**: Ürünü **kullanan** kişi.
- **Güç–ilgi matrisi**: Yüksek güç + yüksek ilgi → **yakından yönet**; yüksek güç + düşük ilgi → **memnun tut**; düşük güç + yüksek ilgi → **bilgilendir**; ikisi de düşük → **izle**.`),
        Q("sik-18", 2, "Şüpheci / zor bir paydaşı nasıl ikna edersiniz?",
`**Endişesini dinle** (gerçek itiraz ne?), önerini **onun hedeflerine** bağla, **veri veya prototip** göster, riski **pilot / aşamalı geçiş** ile düşür, küçük kazanımlarla güveni artır, ilişkiyi koru.`),
        Q("sik-19", 2, "Hangi araçları kullanırsınız? API'yi analist neden bilmeli?",
`Araçlar: **Excel, SQL istemcisi, Visio/Lucidchart/draw.io, Jira/Azure DevOps, Confluence, Power BI/Tableau, Postman**. İlanda geçen araçları iyi bil.
**API**: Sistemlerin veri alışverişi/işlem tetiklemesi için sözleşmedir; analist **uç noktaları, alanları, doğrulama kurallarını ve hata kodlarını** dokümante eder.`),
        Q("sik-20", 2, "Projenin ortasında beklenmedik bir değişiklik geldi. Ne yaptınız? (STAR)",
`**Durum**: Beklenmedik talep/kısıt. **Eylem**: Paydaşları hızla topla, **etki analizi** (kapsam, süre, maliyet, risk), önceliklendir, planı **kayıtlı** biçimde güncelle, ekibi bilgilendir. **Sonuç**: Teslim etkilendi mi, ne öğrendin.`),
        Q("sik-21", 2, "Sınırlı bilgiyle başladığınız bir projeyi nasıl yönettiniz? Üst yönetici belirli bir çözümü dayatırsa?",
`- **Sınırlı bilgi**: Boşlukları **listele**, görüşme/doküman/atölye ile doldur, **varsayımları yazıp doğrulat**, erken prototiple geri bildirim al.
- **Yönetici çözümü dayatırsa**: Aciliyeti kabul et, **istenen sonuca ve kısıtlara** dön, önerilen çözümü **kanıtla** karşılaştır (maliyet, risk), seçenekleri sun, kararı kayıt altına al.`),
        Q("sik-22", 3, "Vaka: E-ticaret sitesinde sepet terk oranı %70. Nasıl inceleyip iyileştirirsiniz?",
`1. **Hedef/metrik**: Terk oranı için hedef belirle.
2. **Huniyi parçala**: Sepet → adres → ödeme → onay; **nerede** kaybediliyor?
3. **Segmentle**: Cihaz, trafik kaynağı, yeni/mevcut müşteri, ürün kategorisi.
4. **Neden**: Kargo ücreti sürprizi, zorunlu üyelik, ödeme hataları, yavaş sayfa (veri + kullanıcı araştırması).
5. **Hipotez ve A/B test**: Misafir ödeme, şeffaf kargo, hatırlatma e-postası.
6. **Ölç ve tekrarla**.`),
        Q("sik-23", 3, "Vaka: Hastanede randevulara gelmeme oranı %30. Nasıl düşürürsünüz?",
`Önce **nedeni anla**: veri (gün/saat/doktor/bölüm), hasta ve personel görüşmeleri. Olası çözümler: **SMS/uygulama hatırlatma**, **kolay iptal/yeniden planlama**, uygun saat seçenekleri, **fazla randevu (overbooking) politikası** (dikkatli), randevu sürecini sadeleştirme. **Başlangıç değerini** ölç, pilotla dene, izle.`),
        Q("sik-24", 3, "Vaka: Kredi onay sürecini otomatikleştirmek istiyoruz. Nasıl yaklaşırsınız?",
`**As-Is** süreci çıkar (BPMN), darboğaz ve manuel adımları bul, **yasal/uyum** kontrol noktalarını erkenden belirle (KVKK, BDDK vb.), **To-Be** süreci tasarla, kural motoru/otomasyon adaylarını **değer-karmaşıklık** matrisiyle seç, **istisna ve insan onayı** adımlarını koru, pilotla başla, **KPI** (süre, hata, onay oranı) izle.`),
        Q("sik-25", 3, "Vaka: 200 mağazalı bir perakendeciye sadakat programı planlayın.",
`**Keşif**: Mağaza ve CRM verisi, mevcut müşteri davranışı, paydaş haritası (pazarlama, mağaza, BT, finans). **Hedef/KPI**: tekrar satın alma, sepet tutarı. **Gereksinimler**: üyelik, puan kuralları, entegrasyon (kasa, e-ticaret), KVKK izni. **Önceliklendirme (MoSCoW)**, **pilot mağazalar**, ölçme, ardından **kademeli yaygınlaştırma**.`),
      ],
    },
  ],
};
