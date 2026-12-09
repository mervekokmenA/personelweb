import { Q, type InterviewTopic } from "./types";

export const mendix: InterviewTopic = {
  id: "mendix",
  group: "Mendix ve analistlik",
  title: "Mendix (Low-Code)",
  description: "Platform, veri modeli, microflow/nanoflow/workflow, sayfalar, güvenlik, entegrasyon, performans, dağıtım ve senaryo soruları.",
  categories: [
    {
      id: "temel",
      title: "Temel ve platform",
      questions: [
        Q("temel-1", 1, "Mendix nedir? Low-code ne demektir?",
`- **Mendix**, Siemens'e ait, **model-tabanlı bir low-code uygulama geliştirme platformudur**. Uygulama; veri modeli, sayfalar ve görsel akışlar (microflow) gibi **modellerle** geliştirilir, çalışma anında Mendix Runtime (Java tabanlı) bu modelleri çalıştırır.
- **Low-code**: Kodun büyük kısmını elle yazmak yerine görsel modelleme ve hazır bileşenlerle hızlı geliştirme. Gerektiğinde **Java / JavaScript / React** ile özelleştirme yapılabilir.
- Faydası: hızlı teslimat, iş birimiyle birlikte geliştirme, tekrar kullanılabilir modüller. Bedeli: platforma bağımlılık, çok özel/performans-kritik işlerde sınırlar.`,
"Önce tanımı, sonra bir cümleyle 'gerektiğinde kod yazılabilir' vurgusunu yap; low-code'u 'kod yok' diye anlatma."),
        Q("temel-2", 1, "Studio Pro ile Studio (web) arasındaki fark nedir?",
`- **Studio Pro**: Masaüstü IDE. Tam kapasite: domain model, microflow, Java/JS aksiyonları, entegrasyonlar, güvenlik, Marketplace modülleri, hata ayıklama. Profesyonel geliştirici aracı.
- **Studio**: Tarayıcıda çalışan, daha basit arayüz (özellikle sayfa/UI ve basit mantık). Daha çok vatandaş geliştirici / iş birimi içindir.
- Her ikisi de aynı uygulama modelini değiştirir (Team Server / Git üzerinden senkron).`),
        Q("temel-3", 1, "Bir Mendix uygulamasının ana yapı taşları nelerdir?",
`- **Domain Model**: varlıklar (entity), nitelikler, ilişkiler (association).
- **Sayfalar (Pages)**: kullanıcı arayüzü; layout, widget'lar, veri görünümleri.
- **Mantık**: **Microflow** (sunucu), **Nanoflow** (istemci), **Workflow** (uzun süren iş süreçleri).
- **Güvenlik**: kullanıcı rolleri, modül rolleri, entity/page/microflow erişimi.
- **Entegrasyon**: REST, OData, SOAP, veritabanı bağlayıcıları.
- **Modüller**: uygulamanın mantıksal bölümleri; Marketplace'ten modül de eklenir.`),
        Q("temel-4", 1, "Modül (module) nedir, neden kullanılır?",
`Modül, uygulamanın **mantıksal paketidir**: kendi domain modeli, sayfaları, microflow'ları ve güvenlik (modül rolleri) vardır.
- Sorumlulukları ayırır (örn. Siparişler, Müşteriler, Entegrasyon).
- Tekrar kullanım ve ekip çalışmasını kolaylaştırır.
- **Marketplace modülleri** de uygulamaya böyle eklenir. Hazır modülün içini doğrudan değiştirmek yerine **kendi modülünde** genişletmek iyi uygulamadır (güncellemede bozulmasın).`),
        Q("temel-5", 2, "Mendix Marketplace'ten hangi modülleri kullandınız / bilirsiniz?",
`Sık kullanılanlar (örnekler):
- **Community Commons**: yardımcı Java aksiyonları (string, tarih, dosya vb.).
- **Excel Importer / Excel Exporter**: Excel'den içe, dışa aktarma.
- **Email (Email Connector)**: e-posta gönderme/alma.
- **OIDC / SAML SSO**: kurumsal tek oturum açma.
- **Deep Link**: sayfalara doğrudan bağlantı.
- **Nanoflow Commons**, **Atlas** bileşenleri, **Data Widgets** (Data Grid 2, Gallery).
**Not:** Marketplace'te kullandığın bir modülü bilmiyorsan uydurma; 'benzerini kullandım' demek yerine hangisini gerçekten kullandığını söyle.`),
        Q("temel-6", 2, "Mendix'in sürümleri ve 'LTS' ne demek?",
`Mendix düzenli sürüm çıkarır. **LTS (Long-Term Support)** sürümler daha uzun süre destek ve güvenlik düzeltmesi alır; kurumsal projelerde genelde LTS sürüm tercih edilir.
- **Mendix 10** ile web istemcisi **React tabanlı** hale geldi (eski Dojo istemcisinin yerine).
- Sürüm yükseltirken: önce test ortamında dene, Marketplace modüllerinin uyumluluğunu kontrol et, kullanımdan kalkan (deprecated) özellikleri temizle.`,
"Kesin sürüm numaralarını ezberlemeye çalışma; hangi sürümde çalıştığını ve LTS mantığını bilmen yeter."),
        Q("temel-7", 1, "Low-code'un dezavantajları nelerdir?",
`- **Platform bağımlılığı** (vendor lock-in) ve lisans maliyeti.
- Çok özel, düşük seviyeli veya aşırı performans-kritik gereksinimlerde sınırlar (gerekirse Java/React ile aşılır).
- **Yönetişim**: kontrolsüz geliştirme teknik borç doğurabilir; isimlendirme, modül ayrımı ve code review gerekir.
- Öğrenme eğrisi: görsel olsa da iyi mimari bilgi gerektirir.`,
"Dürüst ve dengeli ol: avantajı da dezavantajı da söyle, 'kendi çözümlerimle nasıl yönetirim' diye bitir."),
      ],
    },
    {
      id: "domain",
      title: "Domain model (veri modeli)",
      questions: [
        Q("domain-1", 1, "Entity nedir? Persistable ve non-persistable farkı nedir?",
`- **Entity**: veri tablosunun modeldeki karşılığı (nitelikler + ilişkiler).
- **Persistable**: Veritabanında saklanır (varsayılan).
- **Non-persistable**: Yalnızca **bellekte** (oturum/akış süresince) yaşar, veritabanına yazılmaz. Sayfa filtreleri, ekran modelleri, geçici veri taşıma (DTO benzeri) ve entegrasyon eşlemeleri için kullanılır.
- Non-persistable nesne için commit veritabanına yazmaz; veriyi saklamak istiyorsan persistable'a aktarman gerekir.`),
        Q("domain-2", 1, "Association (ilişki) türleri nelerdir?",
`- **Reference** (bire-çok / çoktan-bire): Bir nesne, diğer entity'den **tek** nesneye referans verir. Örn. Sipariş → Müşteri (bir müşterinin çok siparişi).
- **Reference set** (çoka-çok): Bir nesne, diğer entity'den **birden çok** nesneye referans verebilir. Örn. Öğrenci ↔ Ders.
- **Bire-bir** için Reference kullanılıp iki yönde de tek olacak şekilde tasarlanır.
- **Owner** (sahip) ayarı: hangi tarafın ilişkiyi tuttuğunu belirler (**Default** ya da **Both**); sorgu ve gezinme yönünü etkiler.`),
        Q("domain-3", 2, "Association'ın 'delete behavior' (silme davranışı) ayarı nedir?",
`İlişkili nesne silinince diğer tarafa ne olacağını belirler:
- **Sadece nesneyi sil** (referans temizlenir).
- **Bağlı nesneleri de sil** (örn. Sipariş silinince SiparişSatırları da silinir → cascade).
- **Hala referans varsa silmeyi engelle** (veri bütünlüğü).
Yanlış seçim ya **yetim kayıt** ya da **istemeden toplu silme** yaratır; her ilişki için bilinçli seç.`),
        Q("domain-4", 2, "Generalization (kalıtım) nedir, ne zaman kullanılır? System.User örneği?",
`Bir entity başka bir entity'nin nitelik ve ilişkilerini **miras alır** (specialization).
- Örn. **System.User** → **Account** → kendi **Employee** entity'n; çalışan sınıfına ek nitelikler ekleyerek giriş yapabilen kullanıcı oluşturursun.
- Dosya/resim için **System.FileDocument** / **System.Image** genelleştirilir.
- Dikkat: Kalıtımı abartma; sorgu ve güvenlik kuralları karmaşıklaşır. Yalnızca gerçek "is-a" durumlarında kullan.`),
        Q("domain-5", 1, "Nitelik (attribute) türleri nelerdir?",
`**String, Integer, Long, Decimal, Boolean, Date and time, Enumeration, AutoNumber, Binary, Hashed string.**
- Para için **Decimal** kullan (kayan nokta hatası olmasın).
- Sabit değer listesi için **Enumeration** (örn. Sipariş durumu: Taslak, Onayda, Onaylandı).
- Otomatik sıra numarası için **AutoNumber** (örn. sipariş no).
- **Calculated attribute**: değeri bir microflow ile hesaplanan (veritabanında saklanmayan) nitelik. Sıralama/filtrelemede maliyetli olabilir.`),
        Q("domain-6", 2, "Validation rule (doğrulama kuralı) ve entity event (olay) nedir?",
`- **Validation rule**: Nitelik bazlı kurallar: **zorunlu (required), benzersiz (unique), aralık, regex, maksimum uzunluk**. Commit sırasında kullanıcıya hata mesajı gösterir.
- **Entity events**: **Before/After Create, Commit, Delete, Rollback** olaylarına microflow bağlanır. Örn. Before Commit'te otomatik alan doldurma/ek doğrulama.
- Uyarı: Event içinde commit veya ağır işlem yapmak döngüye ve performans sorununa yol açabilir; sade tut.`),
        Q("domain-7", 2, "Index neden eklenir? Hangi niteliklere eklenir?",
`Veritabanı **index**'i, sık sorgulanan/filtrelenen/sıralanan niteliklerde okuma hızını artırır.
- Sık XPath filtresinde veya sıralamada kullanılan nitelikler (örn. Durum, SiparişNo, E-posta).
- Her index yazma maliyeti ve disk alanı getirir; **gereksiz index ekleme**.
- Büyük tablolarda yavaş sayfa/retrieve şikayetlerinde ilk bakılacaklardan biridir.`),
        Q("domain-8", 3, "Veri modelini nasıl tasarlarsınız? (yaklaşım)",
`1. **Gereksinimden** varlıkları (isimler) ve ilişkileri çıkar.
2. İlişkilerin **kardinalitesini** belirle (1-N, N-N).
3. Enumeration/lookup değerlerini ayır (durum, tür).
4. **Normalizasyon** mantığıyla tekrarı azalt ama aşırıya kaçma (okuma performansı için bilinçli tekrar olabilir).
5. **Güvenlik**: kim hangi entity'i görür/yazar? XPath ile satır bazlı kural gerekir mi?
6. Büyüyecek tablolar için **index** ve **arşivleme** planı.`),
      ],
    },
    {
      id: "mantik",
      title: "Microflow, nanoflow, workflow",
      questions: [
        Q("mantik-1", 1, "Microflow nedir? Nerede çalışır?",
`**Microflow**, görsel olarak modellenen **sunucu tarafı** mantıktır. Veritabanı işlemleri (retrieve, commit, delete), entegrasyon çağrıları, hesaplamalar, if/döngü gibi akışlar içerir.
- **Transaction** mantığıyla çalışır: akışta hata olursa varsayılan davranış **rollback**'tir (değişiklikler geri alınır).
- Sayfadan butona, olaydan ya da zamanlanmış görevden tetiklenebilir; parametre alır, değer döndürür.`),
        Q("mantik-2", 1, "Microflow ile nanoflow arasındaki fark nedir? Hangisini ne zaman seçersiniz?",
`| | **Microflow** | **Nanoflow** |
|---|---|---|
| Çalıştığı yer | Sunucu (Runtime) | İstemci (tarayıcı / mobil) |
| Veritabanı işlemleri | Doğrudan, transaction içinde | Runtime üzerinden, sınırlı |
| Çevrimdışı | Hayır | **Evet** (çevrimdışı mobil uygulamalar) |
| Hız | Her çağrı sunucu gidiş-dönüşü | Sunucuya gitmeden anında |
| Yapabilecekleri | Tüm aksiyonlar (Java aksiyonu, entegrasyon vb.) | Kısıtlı aksiyon seti, JavaScript aksiyonları |

- **Microflow**: iş kuralı, güvenlik gerektiren, veritabanı yoğun, entegrasyon.
- **Nanoflow**: anlık UI davranışı (alan göster/gizle, doğrulama, gezinme), çevrimdışı mobil.`,
"Bu soru neredeyse her Mendix mülakatında çıkar. Tabloyu ve 'ne zaman hangisi' cümlesini ezberle."),
        Q("mantik-3", 2, "Workflow nedir? Microflow'dan farkı?",
`**Workflow**, **uzun süren, insan adımları içeren iş süreçlerini** (örn. onay akışı) yönetir: kullanıcı görevleri (user task), karar noktaları, paralel dallar, microflow çağrıları. Süreç durumu **kalıcı** saklanır; günlerce sürebilir.
- Microflow kısa ömürlü ve tek işlemdir; workflow ise sürecin **durumunu** (kim, hangi adımda, ne zaman) tutar ve görev kutusu (task inbox) sağlar.
- Onay, izin talebi, satın alma süreçleri için idealdir.`),
        Q("mantik-4", 2, "Microflow'da hata yönetimi nasıl yapılır?",
`Her aksiyonda **Error handling** seçilebilir:
- **Rollback** (varsayılan): hatayı yukarı fırlatır, transaction geri alınır.
- **Custom with rollback**: Hata dalında işlem yap (log, kullanıcıya mesaj) ve transaction'ı geri al.
- **Custom without rollback**: Hatayı yakala, ama o ana kadarki değişiklikleri koru.
- **Continue**: Hatayı yok say (dikkatli kullan).
İyi uygulama: entegrasyon çağrılarında hatayı yakala, **loglayıp** anlamlı kullanıcı mesajı ver; ayrıntıyı kullanıcıya sızdırma.`),
        Q("mantik-5", 2, "Retrieve aksiyonu: veritabanından mı, ilişkiden mi? Farkı nedir?",
`- **From database**: XPath kısıtı, sıralama, **amount / offset** ile veritabanına sorgu atar.
- **By association**: Mevcut nesnenin ilişkisinden nesneleri alır; genelde daha hızlı/ucuzdur ve ilişkili veriyi izler.
**Performans:** Retrieve'i döngü içinde tekrarlama; mümkünse **önce listeyi çek**, sonra bellekte işle. Büyük listede **Amount** ile sınırla; sadece **sayı** gerekiyorsa listeyi çekmek yerine **Count (aggregate)** kullan.`),
        Q("mantik-6", 2, "Neden döngü içinde commit yapmamalıyız? Doğrusu ne?",
`Döngüde her nesne için **ayrı commit** = çok sayıda veritabanı gidiş-dönüşü ve event tetiklenmesi → yavaşlık.
**Doğrusu:**
1. Döngüde nesneleri **değiştir** (commit etmeden / "Commit: No").
2. Döngü dışında **Commit list** ile toplu commit et.
Çok büyük listeler için **batch** (örn. 1000'lik gruplar) kullan ki bellek şişmesin ve transaction çok uzamasın.`),
        Q("mantik-7", 2, "Constant, enumeration, expression ve $currentUser nedir?",
`- **Constant**: Ortama göre değişen sabit (örn. servis URL'si, e-posta adresi); ortam başına yönetim konsolundan ayarlanır → koda gömmeden yapılandırma.
- **Enumeration**: Sabit değer listesi (durumlar).
- **Expression**: Aksiyon veya koşullarda formül (örn. ¦if $Order/Total > 1000 then 'Büyük' else 'Küçük'¦).
- **$currentUser**: Oturumdaki kullanıcı nesnesi (System.User); yetkilendirme/kişiselleştirmede sık kullanılır.`),
        Q("mantik-8", 3, "Java action ne zaman yazılır? JavaScript action'dan farkı?",
`- **Java action**: **Sunucu tarafı** özel kod (kütüphane kullanımı, ağır hesap, düşük seviyeli işlem). Microflow'dan çağrılır.
- **JavaScript action**: **İstemci tarafı** özel kod (tarayıcı/cihaz API'leri); nanoflow'dan çağrılır.
**Önce** hazır Marketplace modülünü ve mevcut aksiyonları dene; özel kodu **son çare** olarak yaz (bakım ve yükseltme maliyeti).`),
        Q("mantik-9", 2, "Scheduled event ve Task queue nedir?",
`- **Scheduled event**: Belirli zamanlarda (veya aralıklarla) bir microflow'u **otomatik çalıştırır** (örn. gece veri temizliği, rapor e-postası).
- **Task queue**: Microflow'ları **arka planda, kuyrukta** çalıştırır (örn. uzun süren işleme; kullanıcıyı bekletmeden). Paralellik ve yeniden deneme yönetilebilir.
Uzun işleri kullanıcı isteğinde senkron çalıştırmak yerine **arka plana** almak iyi uygulamadır.`),
        Q("mantik-10", 1, "Hata ayıklama (debugging) nasıl yapılır?",
`- **Studio Pro debugger**: microflow'a **breakpoint** koy, adım adım ilerle, değişken/nesne değerlerini incele.
- **Log message** aksiyonu ile konsola/log'a yaz (seviye: Info, Warning, Error; **log node** adıyla filtrele).
- Tarayıcı geliştirici araçları: istemci hataları ve ağ çağrıları.
- Üretimde: uygulama logları ve **metrikler**.`),
      ],
    },
    {
      id: "sayfa",
      title: "Sayfalar ve UI",
      questions: [
        Q("sayfa-1", 1, "Layout, page, snippet ve building block farkı nedir?",
`- **Layout**: Sayfaların ortak iskeleti (üst bar, menü, içerik alanı).
- **Page**: Kullanıcının gördüğü ekran; bir layout kullanır.
- **Snippet**: Birçok sayfada **tekrar kullanılan, merkezi** düzenlenen parça (değişince her yerde güncellenir).
- **Building block**: Sayfaya **kopyalanan** hazır şablon parça (kopya olduğu için sonradan merkezi güncellenmez).`),
        Q("sayfa-2", 1, "Data view, list view, template grid, data grid arasındaki fark nedir?",
`- **Data view**: **Tek bir nesneyi** gösterir/düzenler (form). Bağlamı (context) bir nesneden alır.
- **List view**: Nesne listesini **esnek şablonla** tekrar tekrar gösterir (kart/satır görünümü).
- **Template grid**: Kart ızgarası düzeni.
- **Data grid (Data Grid 2)**: Tablo; **sıralama, filtre, sayfalama**, sütun özelleştirme.
- **Gallery**: Modern liste/ızgara widget'ı (filtre ve sayfalama).`),
        Q("sayfa-3", 2, "Sayfaya veri nasıl geçirilir? (page parameter, context)",
`- **Sayfa parametresi (page parameter)**: Sayfa bir nesne/liste parametresi alır; butondan açarken seçili nesne geçirilir.
- **Context**: Data view'ün kaynağı: **Context** (üstten gelen nesne), **Database** (XPath ile), **Microflow** (sonucu döndüren akış), **Nanoflow**.
Veriyi geçirmek için global değişken kullanma; parametre ile açık tut.`),
        Q("sayfa-4", 2, "Atlas UI nedir? Özelleştirme nasıl yapılır?",
`**Atlas UI**, Mendix'in tasarım sistemi ve varsayılan stil kütüphanesidir (hazır sayfa şablonları, bileşenler).
- Özelleştirme: **tema (Sass/CSS)** klasöründe; özellikle **marka renkleri/yazı tipleri** değişkenleri ile.
- Widget'a **class** ve **style** özellikleri verilir; temel yaklaşım stili tema dosyalarında merkezi tutmaktır (satır içi stilden kaçın).`),
        Q("sayfa-5", 3, "Pluggable widget nedir?",
`**Pluggable (React) widget**: Marketplace'ten alınan veya **kendi yazdığın** React tabanlı UI bileşeni. Studio Pro'da özellik editörüyle (XML) yapılandırılır ve modelde veriyle bağlanır.
Mendix'in yerleşik **Data Grid 2, Gallery** vb. artık pluggable widget'tır. Özel bileşen ihtiyacında **React** bilgisi gerekir.`),
        Q("sayfa-6", 2, "Kullanıcıya doğrulama ve geri bildirim nasıl gösterilir?",
`- **Validation rule** hataları ilgili alanın yanında gösterilir.
- **Show message** aksiyonu (bilgi/uyarı/hata penceresi).
- **Validation feedback** aksiyonu ile microflow'da belirli alana hata bağlanabilir.
- Hatalı işlemde ayrıntıyı değil **anlaşılır Türkçe mesajı** göster; teknik hatayı log'a yaz.`),
      ],
    },
    {
      id: "guvenlik",
      title: "Güvenlik",
      questions: [
        Q("guvenlik-1", 1, "Mendix'te güvenlik katmanları nelerdir?",
`1. **Uygulama güvenlik seviyesi**: Off / **Prototype** / **Production** (üretimde Production olmalı).
2. **Kullanıcı rolleri (user roles)**: Uygulama düzeyinde roller; her biri bir veya daha çok **modül rolüne** eşlenir.
3. **Modül rolleri**: Modül içi izinler: sayfa erişimi, microflow çalıştırma, **entity access**.
4. **Entity access**: Create/Read/Write/Delete ve **nitelik bazlı** okuma/yazma; **XPath** ile satır bazlı kural.
5. Kimlik doğrulama: yerel hesap, **SSO (SAML/OIDC)**.`),
        Q("guvenlik-2", 2, "XPath ile satır bazlı yetkilendirme nasıl yapılır? Örnek?",
`Entity access kuralına **XPath kısıtı** eklenir; kullanıcı yalnızca kısıtı sağlayan nesneleri görür/değiştirir.
Örnek: Çalışan yalnızca **kendi siparişlerini** görsün:
¦¦¦
[Sales.Order_Owner = '[%CurrentUser%]']
¦¦¦
Yönetici rolüne ayrı kural (kısıtsız) verilir. Çok **karmaşık XPath** performansı düşürür; sade tut ve ilgili nitelikleri index'le.`),
        Q("guvenlik-3", 2, "Microflow'da 'Apply entity access' ne demektir?",
`Microflow, varsayılan olarak entity erişim kurallarını **uygulamaz** (sistem yetkisiyle çalışır). **Apply entity access** işaretlenirse, microflow'un yaptığı retrieve/commit işlemleri **çağıran kullanıcının** entity yetkilerine tabi olur.
Güvenlik açısından önemli: Kullanıcıdan gelen girdiyle çalışan microflow'larda bunu bilinçli düşün; gereksiz yetki yükseltmesi yaratma.`),
        Q("guvenlik-4", 2, "Anonim kullanıcı ve yönetici (admin) hesabı nedir?",
`- **Anonim kullanıcı**: Giriş yapmadan erişen kullanıcı; yalnızca belirli sayfalara izin verilir (örn. giriş, açık form). Varsayılan kapalı tutulur.
- **Administrator (MxAdmin)**: Başlangıç yönetici hesabı. **Varsayılan parolayla üretimde bırakılmamalı**; güçlü parola/SSO ve yetki ayrımı gerekir.
- Parola politikası, oturum süresi ve hesap kilitleme yapılandırılır.`),
        Q("guvenlik-5", 3, "Mendix uygulamasında yaygın güvenlik hataları nelerdir?",
`- Güvenlik seviyesini **Production** yapmamak.
- Entity access kurallarını **boş/çok geniş** bırakmak (herkes her şeyi okur).
- İstemciden gelen id/parametreye güvenip **yetki kontrolü yapmamak**.
- Hassas veriyi **log**'a yazmak, parola/anahtarı **sabit** (constant yerine koda) gömmek.
- Sayfa erişimini kapatıp **microflow** erişimini açık bırakmak (veya tersi).
Kural: **Varsayılan reddet, gerekeni aç** (least privilege).`),
      ],
    },
    {
      id: "entegrasyon",
      title: "Entegrasyon",
      questions: [
        Q("entegrasyon-1", 1, "Mendix'te dışarıdan veri nasıl alınır / dışarıya servis nasıl sunulur?",
`- **Consumed REST service** (**Call REST service**): Harici REST API'yi çağırır. Yanıtı **import mapping** ile domain model nesnelerine çevirirsin.
- **Published REST service**: Kendi uygulamanın verisini/işlemini REST olarak sunar; **export mapping** ile nesneyi JSON'a çevirirsin; OpenAPI dokümantasyonu üretilir.
- **OData**: Entity'leri standart OData ile yayınlama (**published**) ve harici OData'yı tüketme (**consumed**, external entity).
- **SOAP / Web service**: WSDL tüketme/sunma.
- **Database connector** (Marketplace): doğrudan harici veritabanı.`),
        Q("entegrasyon-2", 2, "JSON yapısı, import ve export mapping nedir?",
`- **JSON structure**: Örnek bir JSON'dan çıkarılan yapı tanımı.
- **Import mapping**: JSON/XML → **Mendix nesneleri** (domain model).
- **Export mapping**: Mendix nesneleri → JSON/XML.
Akış: REST çağrısı → yanıt string → **import mapping** → nesnelerle iş mantığı → gerekiyorsa commit.`),
        Q("entegrasyon-3", 3, "Harici API çağrısında hata, zaman aşımı ve güvenlik nasıl ele alınır?",
`- **Timeout** ayarla (sonsuz bekleme olmasın).
- HTTP **durum kodunu** kontrol et (2xx başarı; 4xx istemci; 5xx sunucu hatası) ve ona göre dallan.
- Geçici hatalarda **yeniden deneme** (retry) / task queue.
- Hata ayrıntısını **log**'a yaz, kullanıcıya genel mesaj ver.
- Kimlik bilgilerini (**API key/token**) **constant**'ta tut, koda gömme; **HTTPS** kullan.
- Yanıtı **doğrula** (beklenen alanlar var mı?).`),
        Q("entegrasyon-4", 2, "REST ve SOAP farkı nedir?",
`- **REST**: HTTP üzerinde kaynak odaklı mimari; genelde **JSON**; hafif, esnek, yaygın.
- **SOAP**: XML tabanlı, **WSDL** ile sözleşme; daha katı, standartlaşmış (WS-Security); kurumsal/eski sistemlerde yaygın.
Mendix her ikisini de destekler; yeni entegrasyonlarda genelde REST tercih edilir.`),
      ],
    },
    {
      id: "performans",
      title: "Performans ve en iyi uygulamalar",
      questions: [
        Q("performans-1", 2, "Yavaş çalışan bir Mendix uygulamasını nasıl incelersiniz?",
`1. **Nerede yavaş?** Sayfa mı, microflow mu, entegrasyon mu? (tarayıcı ağ sekmesi, loglar, metrikler)
2. **Veri**: büyük listeler, **retrieve döngüde**, gereksiz commit, eksik **index**, karmaşık **XPath**.
3. **Sayfa**: çok fazla widget/iç içe liste, her satırda ayrı microflow çağrısı, **sayfalama olmayan** tablo.
4. **Calculated attribute**'ların maliyeti.
5. **Entegrasyon**: yavaş harici servis; arka plana (task queue) al.
6. Düzeltme sonrası **ölç** (öncesi-sonrası).`,
"Yöntem anlatman önemli: 'önce ölç, sonra düzelt'."),
        Q("performans-2", 2, "Büyük veri listelerinde sayfalama ve sınırlama nasıl yapılır?",
`- Veri tablosunda **sayfalama (paging)** kullan; tüm kaydı bir seferde getirme.
- Microflow'da retrieve için **Amount / Offset** kullan.
- Sadece **gerekli nitelikler** için sorgula/göster; filtreleri **veritabanı seviyesinde** (XPath) uygula, bellekte filtreleme yapma.`),
        Q("performans-3", 1, "İsimlendirme ve modelleme standartları neden önemlidir? Örnek verin.",
`Okunabilirlik ve ekip çalışması için:
- Microflow: **ACT_** (buton), **SUB_** (alt), **DS_** (data source), **VAL_** (doğrulama), **BCO_/ACO_** (before/after commit), **SCE_** (scheduled event) gibi önekler.
- Sayfa: **Order_Overview**, **Order_NewEdit**.
- Entity tekil isimli, **PascalCase**; modüller anlamlı.
Takımda **ortak standart** ve code review uygulanır.`),
        Q("performans-4", 2, "Teknik borç ve sürdürülebilir mimari için ne yaparsınız?",
`- Modülleri **sorumluluğa göre** ayır (domain, entegrasyon, UI).
- Tekrar eden mantığı **alt microflow'a / snippet'e** al.
- Marketplace modüllerini **doğrudan değiştirme**; genişlet.
- Kullanılmayan öğeleri temizle (Studio Pro uyarıları/ **Consistency errors**).
- Dokümantasyon ve **unit test**.
- Düzenli **sürüm yükseltme**.`),
      ],
    },
    {
      id: "yasam",
      title: "Test, dağıtım ve yaşam döngüsü",
      questions: [
        Q("yasam-1", 1, "Sürüm kontrolü nasıl yapılır? Team Server nedir?",
`Mendix projeleri **Team Server** (Mendix'in Git tabanlı sürüm kontrol sunucusu) veya harici bir Git sağlayıcısı üzerinde tutulur.
- **Branch** (dal), **commit**, **merge** (birleştirme) kullanılır. Model dosyaları birleştirirken **çakışma** olabilir; küçük, sık commit ve iletişim önemli.
- Studio Pro'da **Version Control** menüsünden çalışılır.`),
        Q("yasam-2", 1, "Uygulama nasıl dağıtılır? Ortamlar nelerdir?",
`- **Mendix Cloud**: Developer Portal'dan **paket (deployment package)** oluşturulur ve ortama dağıtılır.
- Tipik ortamlar: **Geliştirme / Test / Kabul (Acceptance) / Üretim**.
- Başka seçenekler: **Kubernetes**, Cloud Foundry, Azure, SAP BTP, on-premise.
- Ortama göre **constant** ve **yapılandırma** farklılaşır; veritabanı ortam başına ayrıdır.`),
        Q("yasam-3", 2, "Mendix'te test nasıl yapılır?",
`- **Unit test**: **Unit Testing** modülü (Marketplace) ile microflow testleri.
- **UI / uçtan uca test**: **Selenium, Cypress** vb. ile veya Mendix test araçları.
- **Manuel test**: Test senaryoları + **UAT** (kullanıcı kabul testi).
- Test verisi için ayrı ortam ve **veri üretimi**; üretim verisini kişisel veri maskelemeden test ortamına taşıma.`),
        Q("yasam-4", 2, "Agile süreçte Mendix projesi nasıl yürür? (Stories, sprint)",
`- Gereksinimler **user story** olarak backlog'a girer (Mendix **Developer Portal / Stories**).
- **Sprint planlama → geliştirme → demo → retrospektif** döngüsü.
- Low-code hızı sayesinde **kısa iterasyonlarda çalışan yazılım** gösterilir, geri bildirimle yönlendirilir.
- Analist/PO ile geliştirici **yakın çalışır**; modeller görsel olduğu için iş birimi de anlayabilir.`),
        Q("yasam-5", 2, "Uygulamayı izleme ve sorun giderme nasıl yapılır?",
`- **Log'lar**: uygulama günlükleri (log node + seviye).
- **Metrikler**: CPU, bellek, istek süresi, oturum sayısı (Developer Portal / APM araçları).
- **Alarm** tanımı (hata oranı, yanıt süresi).
- Sorun anında önce **log + zaman damgası** ile ilgili isteği bul; sonra yerelde yeniden üret.`),
      ],
    },
    {
      id: "java-js",
      title: "Java ve JavaScript aksiyonları",
      questions: [
        Q("java-js-1", 2, "Mendix'te Java action ve JavaScript action ne zaman yazılır?",
`- **Java action** (sunucu): Microflow'dan çağrılır; kütüphane kullanımı, ağır işlem, standart aksiyonlarla yapılamayan iş. **Mendix Java API** (**IContext**, **IMendixObject**, **Core**) ile nesnelere erişir.
- **JavaScript action** (istemci): Nanoflow'dan çağrılır; tarayıcı/cihaz API'leri ve istemci mantığı. **Promise** döndürür (asenkron).
Kural: **Önce standart aksiyon ve Marketplace modülü**, yoksa özel kod; bakım ve yükseltme maliyetini unutma.`,
"Mendix mülakatında Java için JVM, koleksiyonlar, exception; JavaScript için closure, async, event loop bilgin de sorulabilir. Bunların kısa açıklamaları hemen aşağıdaki 6 soruda; derin hâli için Yazılım Temelleri konusundaki Java ve JavaScript sorularına bak."),
        Q("java-js-2", 3, "Java action ile bir Mendix nesnesinin niteliğini nasıl güncellersiniz? (kavramsal)",
`Java action parametresi olarak gelen **IMendixObject** üzerinde ¦setValue(context, "Nitelik", değer)¦ çağrılır, ardından **Core.commit(context, nesne)** ile kalıcı hale getirilir. Hata durumunda anlamlı bir **exception** fırlatılır; microflow'da bu hata **error handling** ile yakalanır. Toplu işlemde nesneleri **liste halinde** commit et.`),
        Q("java-js-3", 3, "JavaScript action'da asenkron işlem nasıl yazılır?",
`JavaScript action'lar **Promise** döndürür; ¦async/await¦ kullanılabilir. Nanoflow, action **bitene kadar bekler**. Hatada **reject/throw** ile nanoflow'daki hata dalına düşülür.
¦¦¦js
export async function KonumuAl() {
  const pos = await new Promise((res, rej) =>
    navigator.geolocation.getCurrentPosition(res, rej));
  return pos.coords.latitude + "," + pos.coords.longitude;
}
¦¦¦`),
        Q("java-js-4", 1, "JVM nedir? Kısaca nasıl çalışır?",
`**JVM**, Java **bytecode**'unu çalıştıran sanal makinedir. ¦javac¦ ¦.java¦ kodunu bytecode'a çevirir; JVM bunu çalıştığı işletim sistemine uygun şekilde çalıştırır. Bu yüzden Java kodu **bir kez yazılır, her yerde çalışır**.
- **Bellek**: **heap** (nesneler) ve **stack** (metot çağrıları, yerel değişkenler).
- **Garbage Collector**: Kullanılmayan nesneleri otomatik temizler.
- **JDK** = geliştirme araçları + JRE; **JRE** = JVM + kütüphaneler.
**Mendix bağlantısı:** Mendix Runtime Java üzerinde çalışır; yazdığın Java action da aynı JVM'de koşar.`),
        Q("java-js-5", 1, "Java koleksiyonları: List, Set ve Map ne zaman seçilir?",
`- **List** (¦ArrayList¦): **Sıralı**, tekrar eden elemana izin verir; indeksle erişim hızlıdır.
- **Set** (¦HashSet¦): **Tekrarsız** eleman; "var mı?" kontrolü hızlıdır.
- **Map** (¦HashMap¦): **Anahtar → değer**; anahtarla hızlı erişim (ortalama **O(1)**).
Seçim kuralı: sıra / indeks lazımsa **List**, tekrar istemiyorsan **Set**, anahtarla bulacaksan **Map**.
**Mendix bağlantısı:** Java action'a nesne listesi ¦List<IMendixObject>¦ olarak gelir.`),
        Q("java-js-6", 1, "Java'da exception (istisna) nedir? Nasıl yönetilir?",
`**Exception**, programın normal akışını bozan hata durumudur; ¦try / catch / finally¦ ile yönetilir, ¦throw¦ ile fırlatılır.
- **Checked** (ör. ¦IOException¦): Derleyici yakalamayı veya bildirmeyi **zorunlu** kılar.
- **Unchecked** (¦RuntimeException¦, ör. ¦NullPointerException¦): Zorunlu değil, genelde programlama hatasıdır.
- ¦finally¦ ve **try-with-resources** kaynakları (dosya, bağlantı) her durumda kapatır.
İyi pratik: hatayı **yutma**; logla ya da anlamlı bir exception fırlat.
**Mendix bağlantısı:** Java action'dan fırlayan exception, microflow'da **error handling** ile yakalanır.`),
        Q("java-js-7", 1, "JavaScript'te closure nedir?",
`**Closure**: Bir iç fonksiyonun, tanımlandığı dış kapsamdaki değişkenleri dış fonksiyon bittikten sonra bile **hatırlayıp** kullanabilmesidir.
¦¦¦js
function sayac() {
  let n = 0;
  return () => ++n; // n dışarıdan erişilemez ama hatırlanır
}
const s = sayac(); s(); // 1
s();                    // 2
¦¦¦
Kullanım: **veri gizleme**, callback ve event handler'lar, ¦debounce¦. Klasik tuzak: ¦var¦ ile döngüde ¦setTimeout¦ hep aynı değeri görür; ¦let¦ her turda yeni değişken yaratır.
**Mendix bağlantısı:** JavaScript action'larda callback ve handler'lar closure ile dış değişkenleri kullanır.`),
        Q("java-js-8", 1, "JavaScript'te asenkron programlama nedir? Promise ve async/await?",
`**Asenkron**: Uzun süren iş (ağ isteği, zamanlayıcı) beklenirken ana akış **bloklanmaz**. Gelişim sırası: **callback → Promise → async/await**.
- **Promise**: İşin sonucunu temsil eder; durumları **pending, fulfilled, rejected**; ¦.then()¦ / ¦.catch()¦ ile bağlanır.
- **async/await**: Promise'i **senkron gibi okunur** yazmanı sağlar; hata ¦try/catch¦ ile yakalanır.
- ¦Promise.all¦: İşleri **paralel** çalıştırır, biri reddedilirse hepsi reddedilir.
**Mendix bağlantısı:** JavaScript action Promise döndürür; nanoflow o bitene kadar bekler.`),
        Q("java-js-9", 2, "Event loop nedir? JavaScript tek thread'le nasıl asenkron çalışır?",
`JavaScript **tek thread**'lidir (aynı anda tek iş yürütür). Asenkronluğu **event loop** sağlar: **call stack** boşalınca kuyruklardaki işleri sırayla alır.
- **Microtask kuyruğu** (Promise ¦.then¦, ¦await¦): **önce** çalışır.
- **Task (macrotask) kuyruğu** (¦setTimeout¦, olaylar): sonra çalışır.
¦¦¦js
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
console.log(4); // çıktı: 1 4 3 2
¦¦¦
**Mendix bağlantısı:** Ağır işi JavaScript action'da yaparsan arayüz donar; ağır işi sunucuda microflow / Java action'a bırak.`),
      ],
    },
    {
      id: "nanoflow-native",
      title: "Nanoflow ve native mobil",
      questions: [
        Q("nanoflow-native-1", 2, "Mendix native mobil uygulama nedir? Web / PWA'dan farkı?",
`**Native mobil** uygulama **React Native** tabanlı olarak çalışır; cihazın **native özelliklerine** (kamera, konum, bildirim, biyometrik giriş) erişir ve mağazaya (App Store / Google Play) yüklenir. **Web/PWA** ise tarayıcıda çalışır, daha sınırlı cihaz erişimi vardır. Native uygulamada **mantık nanoflow ile** yazılır.
Geliştirme sırasında uygulamayı hızlı denemek için **Make It Native** test uygulaması, mağaza paketi için **native derleme (build)** süreci kullanılır.`),
        Q("nanoflow-native-2", 2, "Native mobil uygulamada neden microflow yerine nanoflow kullanılır?",
`Nanoflow **cihazda (istemcide)** çalışır: **sunucuya gitmeden** anında yanıt verir, **çevrimdışı** çalışabilir ve cihaz özelliklerine (JavaScript action / native aksiyonlar) erişebilir. Microflow ise sunucuda çalışır, çevrimdışıyken kullanılamaz.`),
        Q("nanoflow-native-3", 3, "Çevrimdışı (offline-first) uygulama mantığı nasıl çalışır? Senkronizasyon?",
`Çevrimdışı profilde veriler cihazdaki **yerel veritabanında** tutulur. Kullanıcı çevrimdışıyken **yerel verilerle** çalışır; bağlantı gelince **senkronizasyon** ile değişiklikler sunucuya gönderilir, sunucudaki güncellemeler alınır.
Tasarım noktaları: **hangi veri cihaza inecek** (boyut), **çakışma yönetimi** (aynı kayıt iki yerde değişti), **senkronizasyon hataları**, **yetki** ve güvenlik (cihaz kaybolursa).`),
        Q("nanoflow-native-4", 2, "Nanoflow'larda yapılamayanlar / sınırlar nelerdir?",
`Nanoflow'da **Java action**, sunucuya özgü bazı aksiyonlar kullanılamaz; **transaction/rollback** davranışı microflow'dan farklıdır (istemci tarafı). Veritabanı işlemleri **runtime üzerinden** yapılır. Güvenlik gerektiren ve yetki kontrolü isteyen iş kuralları **microflow'da (sunucuda)** tutulmalıdır; istemci mantığına **güvenilmez**.`),
        Q("nanoflow-native-5", 2, "Native mobil uygulamada cihaz özellikleri (kamera, konum, bildirim) nasıl kullanılır?",
`Nanoflow'da hazır **native aksiyonlar** ve Marketplace/**Native Mobile Resources** modülü aksiyonları (konum alma, kamera, bildirim, biyometrik doğrulama, dosya) kullanılır; gerekirse **JavaScript action** yazılır. Kullanıcıdan **izin (permission)** istenir; reddedilirse ele alınmalıdır.`),
        Q("nanoflow-native-6", 2, "Native mobil uygulamada sayfa ve widget'lar web'den nasıl farklıdır?",
`Native sayfalar için **native widget'lar** kullanılır (web widget'ları native'de çalışmaz); stil **web CSS** yerine **native tema/stil özellikleri** ile yapılır. Sayfa **profili** (native) seçilerek tasarlanır.`),
      ],
    },
    {
      id: "senaryo",
      title: "Senaryo / vaka soruları",
      questions: [
        Q("senaryo-1", 2, "Sipariş yönetimi uygulaması için domain model çizin.",
`**Entity'ler:** Customer, Product, Order, OrderLine (+ Enumeration: OrderStatus).
**İlişkiler:**
- Order → Customer (**Reference**; bir müşterinin çok siparişi).
- OrderLine → Order (**Reference**; silme: sipariş silinince satırlar da silinsin).
- OrderLine → Product (**Reference**).
**Nitelikler:** Order: OrderNumber (AutoNumber), OrderDate, Status (Enum: Taslak, Onayda, Onaylandı, İptal), TotalAmount (**Decimal**; satırlardan hesaplanır).
**Kurallar:** Miktar > 0 (validation), Order için 'Onaylandı' sonrası değişiklik kısıtı (entity access / microflow).
**Güvenlik:** Satış temsilcisi yalnızca kendi siparişleri (XPath), yönetici hepsi.
**Index:** OrderNumber, Status, OrderDate.`,
"Tahtada çizerken sesli açıkla: 'Neden Reference, neden Decimal, silme davranışı ne?'"),
        Q("senaryo-2", 3, "Çok adımlı onay akışını (izin/satın alma talebi) nasıl tasarlarsınız?",
`**Seçenek 1 — Workflow:** Talep oluştur → **User task** (yönetici onayı) → **Karar** (onay/red) → paralel/ikinci onay (tutar > eşik) → **Microflow** (e-posta, kaydı kapat). Workflow durumu kalıcıdır; görev kutusu hazır gelir.
**Seçenek 2 — Durum alanıyla microflow:** Enumeration ile **Status**; her geçiş bir microflow; geçişleri **rol bazlı** kısıtla.
**Ortak:** Denetim izi (**kim, ne zaman, ne karar verdi**), bildirim e-postası, **yetki** (onaylayan kişi kendi talebini onaylayamaz), zaman aşımı/hatırlatma.
Uzun süren ve insan adımlı süreç → **workflow** tercih edilir.`),
        Q("senaryo-3", 3, "Excel'den binlerce satır veri içe aktarma gereksinimini nasıl çözersiniz?",
`1. **Excel Importer** modülü veya kendi şablonunla **non-persistable** satır nesnelerine oku.
2. **Doğrulama**: zorunlu alan, tür, tekrar (unique) → hatalı satırları ayrı raporla (satır no + hata).
3. **Toplu işlem**: döngüde commit **yok**; nesneleri topla, **batch** halinde **commit list** yap.
4. Uzun sürerse **task queue** ile arka planda çalıştır; kullanıcıya **ilerleme/sonuç** bildir.
5. **İdempotent** tasarım: aynı dosya iki kez yüklenince çift kayıt oluşmasın (anahtar kontrolü).`),
        Q("senaryo-4", 3, "Bir sayfa çok yavaş açılıyor. Adım adım ne yaparsınız?",
`1. Tarayıcı **Network** ile hangi istek yavaş (sayfa verisi / microflow / widget)?
2. İlgili **microflow** ve **XPath** → gereksiz retrieve, döngü, eksik index, calculated attribute?
3. Veri tablosu **sayfalama** kullanıyor mu? Tüm kayıt yükleniyor mu?
4. Sayfadaki widget sayısı/iç içe listeler.
5. **Log** ile süre ölçümü, düzeltme, tekrar ölçüm.
6. Kalıcı çözüm: index, sorgu sadeleştirme, **önceden hesaplanmış** (saklanan) alan.`),
        Q("senaryo-5", 3, "Harici bir REST API'den veri çekip uygulamada göstermek için akışı anlatın.",
`1. API dokümanı/örnek JSON → **JSON structure** oluştur.
2. **Import mapping** → (non-persistable veya persistable) domain nesneleri.
3. Microflow: **Call REST service** (URL, header ve **token = constant**, **timeout**) → durum kodu kontrolü → import mapping.
4. **Hata dalı**: log + anlamlı mesaj; geçici hatada yeniden deneme.
5. Sayfada **data view / list** ile göster; sık değişmeyen veriyi **önbelleğe al** (kaydet), her istekte API'yi yorma.
6. Güvenlik: **HTTPS**, gizli bilgi koda gömülmez, çıktı doğrulanır.`),
        Q("senaryo-6", 2, "Bir kullanıcının sadece kendi birimindeki verileri görmesini nasıl sağlarsınız?",
`- Domain'de **Birim (Department)** entity'si ve **Employee → Department** ilişkisi kur.
- İlgili entity'ye (örn. Order) **Department** referansı ekle.
- **Entity access** kuralına XPath: siparişin biriminin çalışanları arasında şu anki kullanıcı olmalı (siparişten birime, birimden çalışanlara ilişki yolu izlenir):
¦¦¦
[Sales.Order_Department/Sales.Department/Sales.Employee_Department/Sales.Employee = '[%CurrentUser%]']
¦¦¦
- Yönetici rolü için ayrı kuralla kısıtsız erişim.
- Sayfa ve microflow erişimi de **rol bazlı** kapat; test et (farklı birimden kullanıcıyla).`),
      ],
    },
    {
      id: "sik",
      title: "İnternette sık sorulanlar (çok kaynakta geçenler)",
      questions: [
        Q("sik-1", 1, "Mendix Cloud nedir? Hangi imkanları sağlar?",
`**Mendix Cloud**, Mendix'in sunduğu **yönetilen barındırma** hizmetidir: uygulamanı tek tıkla **ortamlara** (test, kabul, üretim) dağıtırsın; **yedekleme, izleme, loglar, ölçekleme** ve yüksek erişilebilirlik hizmetin parçasıdır. Altyapıyı (sunucu, veritabanı, ağ) sen yönetmezsin.
Alternatif: kendi bulutuna / sunucularına (Kubernetes, Azure, AWS, SAP BTP, on-premise) dağıtmak.`),
        Q("sik-2", 1, "Mendix'in rakipleri kimlerdir? Mendix'i nasıl konumlandırırsınız?",
`Low-code alanında: **OutSystems**, **Appian**, **Microsoft Power Apps**, **Salesforce**, **ServiceNow** gibi platformlar.
Mendix'in öne çıkan yönleri: **kurumsal ölçekte** geliştirme, **güçlü model tabanlı** yaklaşım, **Java/JavaScript/React** ile genişletilebilirlik, çoklu bulut desteği ve **Siemens** altında yaygın kurumsal kullanım. Dürüst ol: Seçim ihtiyaca, mevcut ekosisteme ve lisansa bağlıdır.`),
        Q("sik-3", 2, "Mendix uygulamaları nasıl ölçeklenir? Yatay ve dikey ölçekleme?",
`- **Dikey**: Uygulama örneğine daha fazla **CPU/bellek** vermek.
- **Yatay**: Aynı uygulamanın **birden çok örneğini** yük dengeleyici arkasında çalıştırmak (Mendix Cloud'da ve Kubernetes'te desteklenir).
Ölçeklenebilir tasarım için: **sorguları verimli yaz** (XPath, index, sayfalama), **oturumda/bellekte gereksiz büyük veri tutma**, uzun işleri **arka planda** (task queue) çalıştır, yavaş entegrasyonları izole et. Veritabanı çoğu zaman ilk darboğazdır.`),
        Q("sik-4", 2, "Performansı artırmak için hangi yöntemleri kullanırsınız?",
`**Verimli XPath** ve doğru **index**, gereksiz **retrieve**'lerden kaçınma, **sayfalama/limit**, **non-persistable** entity'ler ile gereksiz veritabanı yazımını azaltma, **toplu commit**, **asenkron** (arka plan) microflow'lar, sayfada gereksiz widget/iç içe liste olmaması, **calculated attribute**'lardan kaçınma ve **ölçüm** (log, metrik, profil).`),
        Q("sik-5", 2, "Microflow'da döngü (loop) nasıl çalışır? Break ve continue?",
`**Loop** aksiyonu bir **listedeki her nesne** için içindeki akışı çalıştırır (**iterator** nesnesi her turda geçerli öğedir). **Break event** döngüyü **hemen bitirir**, **continue event** o turu **atlayıp** sonrakine geçer. Döngü içinde **commit/retrieve** yapma (toplu işlem tercih edilir).`),
        Q("sik-6", 2, "Microflow'dan bir workflow nasıl başlatılır? Workflow'un temel öğeleri nelerdir?",
`Microflow'da **Call workflow** aksiyonu kullanılır: **workflow** seçilir ve **workflow context** (süreci temsil eden nesne, örn. İzinTalebi) parametre olarak verilir.
Workflow'un temel öğeleri: **Start/End**, **User task** (kullanıcı görevi + sayfası), **Decision** (karar), **Parallel split** (paralel dallar), **Jump to** (atlama), **Call microflow** (otomatik adım), **Wait for notification**. Yardımcı aksiyonlar: **Complete task**, **Retrieve workflow data**, **Show user task page**.`),
        Q("sik-7", 2, "Gallery/List view'da arama, filtre, sıralama ve sayfalama nasıl yapılır?",
`Modern **Gallery** ve **Data Grid 2** widget'larında **filtre (metin, açılır liste, tarih)**, **sıralama** ve **sayfalama** hazır gelir; veri **sunucu tarafında** (XPath ile) sorgulanır, yani tüm kayıtlar tarayıcıya inmez. Eski **List view** da arama ve sıralama sunar; yeni geliştirmelerde Gallery/Data Grid 2 tercih edilir.`),
        Q("sik-8", 2, "Studio Pro'nun ana panelleri nelerdir? (Connector, Toolbox, Properties, Errors...)",
`- **App Explorer**: Modüller ve içindeki öğeler.
- **Toolbox**: Sayfaya/microflow'a sürüklenecek öğeler.
- **Properties**: Seçili öğenin özellikleri.
- **Errors / Warnings**: Tutarlılık hataları (**Consistency errors**).
- **Console**: Çalıştırma/derleme çıktıları.
- **Changes**: Sürüm kontrol değişiklikleri.
- **Connector**: Entity'yi sayfadaki bir data view/grid'e sürükleyerek **hızlıca veri bağlama**.`),
        Q("sik-9", 2, "PWA nedir? Mendix'te neler sağlar?",
`**Progressive Web App**: Tarayıcıda çalışan ama **uygulama gibi** davranan web uygulaması. Özellikleri: **güvenilir** (çevrimdışı/zayıf ağda çalışabilir), **yüklenebilir** (ana ekrana eklenir), **yetenekli** (bildirim vb.). Mendix'te **PWA** ayarlarıyla yüklenebilir uygulama, **çevrimdışı** kullanım ve nanoflow mantığı mümkündür; mağaza gerektirmez. Native uygulamadan farkı: cihaz özelliklerine erişimi daha sınırlıdır.`),
        Q("sik-10", 2, "Mendix'te KVKK/GDPR gibi veri koruma gereksinimleri nasıl karşılanır?",
`**Veri minimizasyonu** (yalnızca gerekli kişisel veri), **erişim kontrolü** (rol + entity access), **şifreleme** (iletim HTTPS, hassas alanlar için şifreleme modülü), **denetim izi (audit trail)**, **saklama süresi ve silme** (unutulma hakkı için silme/anonimleştirme microflow'ları), **açık rıza** kaydı, log'a kişisel veri yazmama ve test ortamında **maskeleme**.`),
        Q("sik-11", 2, "Mendix'te uygulama testi ve yük testi nasıl yapılır?",
`**Unit test** (Unit Testing modülü), **entegrasyon ve UAT**, **UI testi** (Selenium/Cypress/Playwright). **Yük/performans testi** için **JMeter** gibi araçlarla gerçekçi kullanıcı senaryoları (giriş, liste açma, kayıt) çalıştırılır; yanıt süresi, hata oranı ve **kaynak kullanımı** izlenir, darboğaz (genelde **veritabanı/XPath**) iyileştirilir.`),
        Q("sik-12", 2, "Uygulamayı üretimde nasıl yayınlar, sürüm yükseltmeyi nasıl yönetirsiniz?",
`**CI/CD** hattı veya Developer Portal ile **paket oluştur → test ortamına dağıt → test/UAT → üretime dağıt**. Sürüm yükseltmede: **önce kopya/test ortamında dene**, Marketplace modül uyumluluğunu ve **kullanımdan kalkan** özellikleri kontrol et, **yedek al**, geri dönüş (rollback) planı hazırla, kullanıcıya bakım penceresi duyur.`),
        Q("sik-13", 1, "Mendix deneyiminizi anlatın. (yapı: proje → rolünüz → yaptığınız → sonuç)",
`Hazırlan: **Hangi projede, hangi sürümde, ekibin kaç kişi** olduğu; **senin sorumluluğun** (domain model, microflow, sayfa, entegrasyon, test); **somut çıktı** (örn. 'onay sürecini 5 günden 1 güne indirdik'). Deneyimin sınırlıysa dürüstçe belirt, **öğrenme hızını ve Mendix Academy/rozet** çalışmalarını göster.`,
"Mendix deneyimin azsa 'Rapid Developer' eğitimi, küçük bir kişisel proje veya bu uygulamadaki gibi kendi çalışmalarını anlatabilirsin."),
        Q("sik-14", 2, "Mendix'teki gelişmeleri nasıl takip edersiniz?",
`**Release notes**, **Mendix Community forumu**, **Mendix Academy / Learning Paths**, Mendix blog ve etkinlikleri (MxCon vb.), Marketplace yeniliklerini inceleme ve küçük deneme projeleri. Hangi kaynağı **gerçekten** takip ediyorsan onu söyle.`),
        Q("sik-15", 2, "Zorlu bir projeyi ve nasıl aştığınızı anlatın. (Mendix bağlamında)",
`**STAR** kullan: **Durum** (örn. yavaş çalışan liste ekranı / karmaşık yetki gereksinimi) → **Görev** → **Eylem** (log ile darboğaz bulma, XPath ve index iyileştirme, sayfalama, test) → **Sonuç** (süre %…, kullanıcı memnuniyeti). Teknik terimleri **somut** kullan.`),
        Q("sik-16", 2, "Birden çok projeyi/talebi aynı anda nasıl yönetirsiniz?",
`**Etki ve aciliyete göre** önceliklendir, **net beklenti** kur (neyi ne zaman teslim edebileceğini söyle), işi **küçük parçalara** böl, **blokaj**ları erken yükselt, takip aracı (Jira/Mendix Stories) ve düzenli senkron toplantıları kullan.`),
      ],
    },
  ],
};
