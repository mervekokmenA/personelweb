import { Q, type InterviewTopic } from "./types";

export const oopSdlc: InterviewTopic = {
  id: "oop-sdlc",
  group: "Yazılım temelleri",
  title: "OOP ve Yazılım Yaşam Döngüsü",
  description: "Nesne yönelimli programlama (polimorfizm, kalıtım, SOLID), tasarım desenleri, SDLC modelleri, Git ve test temelleri.",
  categories: [
    {
      id: "oop",
      title: "OOP (nesne yönelimli programlama)",
      questions: [
        Q("oop-1", 1, "OOP nedir? Dört temel ilkesi nelerdir?",
`**OOP**, yazılımı veri (nitelik) ve davranışı (metot) bir arada tutan **nesneler** etrafında kurma yaklaşımıdır. Dört ilke:
- **Encapsulation (kapsülleme)**: Veriyi gizle, yalnızca kontrollü arayüzle (metot) eriş.
- **Inheritance (kalıtım)**: Bir sınıf başka bir sınıfın özelliklerini devralır; kod tekrarını azaltır.
- **Polymorphism (çok biçimlilik)**: Aynı arayüz/metot, nesnenin gerçek türüne göre farklı davranır.
- **Abstraction (soyutlama)**: Gereksiz ayrıntıyı gizleyip yalnızca **gerekli** davranışı açığa çıkar.`),
        Q("oop-2", 1, "Polymorphism (çok biçimlilik) nedir? Örnekle açıklayın.",
`Aynı çağrının, nesnenin **gerçek türüne göre** farklı çalışmasıdır. İki türü vardır:
- **Derleme zamanı (compile-time) / overloading**: Aynı isimli metodun **farklı parametrelerle** birden çok sürümü.
- **Çalışma zamanı (run-time) / overriding**: Alt sınıf, üst sınıfın metodunu **yeniden tanımlar**; hangi sürümün çalışacağı çalışma anında nesnenin türüne göre belirlenir.
¦¦¦ts
abstract class Hayvan { abstract sesCikar(): string }
class Kedi extends Hayvan { sesCikar() { return "Miyav"; } }
class Kopek extends Hayvan { sesCikar() { return "Hav"; } }

const hayvanlar: Hayvan[] = [new Kedi(), new Kopek()];
hayvanlar.forEach(h => console.log(h.sesCikar())); // Miyav, Hav
¦¦¦
Çağıran kod, **somut sınıfı bilmeden** yalnızca **Hayvan** ile çalışır; yeni bir sınıf eklemek mevcut kodu değiştirmez.`,
"Bu soru çok sık çıkar. Hayvan–ses örneğini ezbere yazabil ve 'overload vs override'ı mutlaka söyle."),
        Q("oop-3", 1, "Overloading ile overriding arasındaki fark nedir?",
`- **Overloading**: **Aynı sınıfta**, aynı isim, **farklı parametre listesi**. Derleme zamanında seçilir.
- **Overriding**: **Alt sınıfta**, üst sınıfın metodunu **aynı imzayla** yeniden yazmak. Çalışma zamanında seçilir (polimorfizm).`),
        Q("oop-4", 1, "Sınıf (class) ile nesne (object) farkı nedir?",
`**Sınıf**, nesnelerin **şablonudur** (nitelikler + metotlar). **Nesne**, sınıftan üretilmiş **somut örnektir** (instance); kendi verisi vardır. Örn. **Araba** sınıfı, **bmw** ve **audi** nesneleri.`),
        Q("oop-5", 2, "Abstract class ile interface farkı nedir? Ne zaman hangisi?",
`- **Abstract class**: Hem **soyut** hem **somut** metot, **alan (state)** ve constructor içerebilir; **tek** kalıtım (çoğu dilde). Ortak **kod ve durum** paylaşan ilişkili sınıflar için.
- **Interface**: Bir **sözleşme** (ne yapılacağı); farklı sınıflar uygular, **birden çok** interface uygulanabilir. Birbirinden bağımsız sınıflara **ortak yetenek** kazandırmak için.
Genel kural: **"is-a" + ortak kod** → abstract class; **"can-do" yetenek** → interface.`),
        Q("oop-6", 2, "Encapsulation neden önemlidir? Erişim belirleyicileri nelerdir?",
`Veriyi doğrudan değiştirmeyi engeller, **geçersiz duruma** girmeyi önler, iç yapıyı değiştirirken dışarıyı **etkilemez**.
Erişim belirleyicileri: **public** (herkes), **private** (yalnızca sınıf), **protected** (sınıf + alt sınıflar); bazı dillerde **package/internal**.
Örnek: Bakiye **private**; para çekme **metodu** negatif/yetersiz bakiyeyi kontrol eder.`),
        Q("oop-7", 2, "Kalıtım (inheritance) mi, bileşim (composition) mi? 'Composition over inheritance' ne demek?",
`- **Kalıtım**: "is-a" ilişkisi; üst sınıfa sıkı bağlılık, kırılgan hiyerarşi riski.
- **Composition**: "has-a"; nesneyi **bileşen olarak içerir**, davranış **esnek** şekilde değiştirilebilir.
**"Composition over inheritance"**: Önce bileşimi düşün; kalıtımı yalnızca gerçek "is-a" durumlarında kullan. Daha esnek, test edilebilir, bağımlılığı düşük tasarım sağlar.`),
        Q("oop-8", 2, "SOLID ilkeleri nelerdir?",
`- **S – Single Responsibility**: Bir sınıfın **tek sorumluluğu**/değişme nedeni olsun.
- **O – Open/Closed**: Gelişime **açık**, değişime **kapalı** (yeni davranış, mevcut kodu değiştirmeden eklenir).
- **L – Liskov Substitution**: Alt sınıf, üst sınıfın **yerine** davranışı bozmadan kullanılabilmeli.
- **I – Interface Segregation**: Büyük interface yerine **küçük, amaca özel** interface'ler.
- **D – Dependency Inversion**: Üst seviye modül, somut sınıfa değil **soyutlamaya** bağlı olsun (bağımlılık enjeksiyonu).`),
        Q("oop-9", 2, "Coupling (bağımlılık) ve cohesion (uyum) nedir?",
`- **Coupling**: Modüllerin birbirine **bağımlılık** derecesi → **düşük** olmalı (bir değişiklik her yeri etkilemesin).
- **Cohesion**: Bir modülün içindeki parçaların **ortak amaca** hizmet etme derecesi → **yüksek** olmalı.
İyi tasarım: **düşük coupling, yüksek cohesion**.`),
        Q("oop-10", 2, "Constructor nedir? Static üyeler nedir?",
`- **Constructor**: Nesne oluşturulurken çalışan, **ilk durumu** kuran özel metot.
- **Static üye**: **Sınıfa** aittir, nesne oluşturmadan erişilir (örn. yardımcı metot, sayaç); tüm nesneler **aynı kopyayı** paylaşır. Durum tutan static'ler test/eşzamanlılıkta sorun çıkarabilir.`),
        Q("oop-11", 3, "Bağımlılık enjeksiyonu (Dependency Injection) ve IoC nedir?",
`Bir nesnenin ihtiyaç duyduğu bağımlılıkları **kendisi oluşturmak yerine dışarıdan almasıdır** (constructor ile).
- **IoC (Inversion of Control)**: Nesne oluşturma/yaşam döngüsü kontrolünü **çatıya (framework)** devretmek.
- Fayda: **gevşek bağlılık**, **test edilebilirlik** (sahte/mock bağımlılık), değiştirilebilirlik. Spring ve .NET gibi çatılar bunu yerleşik sunar.`),
        Q("oop-12", 3, "Sık kullanılan tasarım desenlerinden bahsedin.",
`- **Singleton**: Tek örnek garantisi (dikkat: global durum, test zorluğu).
- **Factory**: Nesne oluşturmayı tek yerde toplar, çağıranı somut sınıftan ayırır.
- **Strategy**: Algoritmayı **değiştirilebilir** hale getirir (örn. farklı ödeme/hesaplama yöntemi).
- **Observer**: Bir olay olunca **abone olanlar** haberdar edilir (olay/yayın-abone).
- **Decorator**: Nesneye davranış **dinamik** eklenir.
- **Repository**: Veri erişimini soyutlar.
Desenleri **gereksiz** yere değil, **problem varsa** kullan.`),
        Q("oop-13", 2, "Immutable (değiştirilemez) nesne nedir? Faydası?",
`Oluşturulduktan sonra **durumu değişmeyen** nesne (örn. Java **String**). Faydası: **güvenli paylaşım**, thread-safe, öngörülebilir; hata azalır. Değişiklik gerekince **yeni nesne** üretilir.`),
        Q("oop-14", 1, "Exception (istisna) yönetimi neden yapılır?",
`Beklenmeyen durumlarda programın **kontrolsüz çökmesini önlemek**, hatayı anlamlı yönetmek ve **kaynakları temizlemek** için (**try / catch / finally**). Hatayı **yutma**; log'la, anlamlı mesajla ele al veya yukarı fırlat. Kullanıcıya teknik ayrıntı gösterme.`),
      ],
    },
    {
      id: "sdlc",
      title: "Yazılım geliştirme yaşam döngüsü (SDLC)",
      questions: [
        Q("sdlc-1", 1, "Software Development Life Cycle (SDLC) nedir? Aşamaları?",
`Yazılımın **fikirden kullanımdan kalkmasına** kadar geçtiği süreç. Tipik aşamalar:
1. **Planlama / gereksinim toplama**
2. **Analiz**
3. **Tasarım** (mimari, veri, arayüz)
4. **Geliştirme (kodlama)**
5. **Test**
6. **Dağıtım (deployment)**
7. **Bakım (maintenance)**
Modele göre bu aşamalar sıralı ya da iteratif ilerler.`,
"Aşamaları sırayla say ve 'modele göre değişir' de."),
        Q("sdlc-2", 1, "SDLC modelleri nelerdir? (Waterfall, V, Iterative, Spiral, Agile)",
`- **Waterfall**: Sıralı, her aşama bitince diğeri; değişiklik zor.
- **V-Model**: Waterfall + her geliştirme aşamasına **karşılık gelen test** aşaması.
- **Iterative / Incremental**: Ürün **küçük parçalar halinde** tekrar tekrar geliştirilir.
- **Spiral**: İterasyonlar + **risk analizi** odaklı.
- **Agile (Scrum, Kanban)**: Kısa iterasyonlar, sürekli geri bildirim, değişime açık.`),
        Q("sdlc-3", 2, "Waterfall ve Agile arasındaki fark nedir? Hangisini ne zaman seçersiniz?",
`**Waterfall**: Gereksinim **net ve sabit**, regüle/büyük sabit kapsamlı projeler. **Agile**: Gereksinim **değişken/belirsiz**, hızlı değer ve geri bildirim isteyen projeler.
Pratikte çoğu kurum **hibrit** çalışır (örn. üst düzey planlama + Agile geliştirme).`),
        Q("sdlc-4", 2, "Bakım (maintenance) türleri nelerdir?",
`- **Düzeltici (corrective)**: Hata düzeltme.
- **Uyarlayıcı (adaptive)**: Ortam/yasa/platform değişikliğine uyum.
- **İyileştirici (perfective)**: Yeni özellik, performans.
- **Önleyici (preventive)**: Gelecekteki sorunları azaltan yeniden yapılandırma (refactoring).`),
        Q("sdlc-5", 2, "CI/CD ve DevOps nedir?",
`- **CI (Continuous Integration)**: Değişiklikler **sık** birleştirilir; her birleşmede otomatik **derleme + test**.
- **CD (Continuous Delivery/Deployment)**: Başarılı build **otomatik** olarak test/üretim ortamına dağıtılır.
- **DevOps**: Geliştirme ve operasyon ekiplerinin **işbirliği, otomasyon ve izleme** kültürü.
Faydası: sık ve düşük riskli yayın, erken hata yakalama.`),
        Q("sdlc-6", 1, "Git nedir? Temel komutlar ve merge/rebase farkı?",
`**Git**, dağıtık sürüm kontrol sistemidir. Temel: **clone, add, commit, push, pull, branch, merge, checkout/switch, status, log**.
- **merge**: İki dalı birleştirir; **birleştirme commit'i** oluşturur, geçmiş olduğu gibi korunur.
- **rebase**: Dalın commit'lerini **başka bir dalın ucuna taşır**, **doğrusal geçmiş** verir (paylaşılan dallarda **kullanma**).
- **fetch** yalnızca indirir; **pull = fetch + merge**.`),
        Q("sdlc-7", 2, "Test piramidi nedir? Test türleri?",
`En altta çok sayıda hızlı **birim (unit)** test, ortada **entegrasyon**, üstte az sayıda yavaş **uçtan uca (E2E/UI)** test.
Diğer türler: **sistem, kabul (UAT), regresyon, performans, güvenlik**. Amaç: hataları **ucuz ve erken** yakalamak.`),
        Q("sdlc-8", 2, "Code review neden yapılır?",
`Hataları erken yakalamak, **bilgi paylaşımı**, standartlara uyum, kod kalitesi ve **tek kişiye bağımlılığı** azaltmak için. Küçük pull request, net açıklama, yapıcı ve saygılı geri bildirim.`),
        Q("sdlc-9", 2, "Teknik borç (technical debt) nedir?",
`Hızlı teslim için seçilen **kısa yol** çözümlerin ileride **ek maliyet** (bakım, hata, yavaşlık) doğurmasıdır. Yönetimi: görünür kıl, **planlı refactoring**, test ve standartlar, borcun **bilinçli** alınması.`),
        Q("sdlc-10", 2, "Gereksinim analizinden yayına kadar bir özellik nasıl ilerler? (kendi sözlerinle)",
`**Örnek akış:** İhtiyaç → analiz ve **user story + kabul kriteri** → tasarım/ekran taslağı → geliştirme (branch) → **code review** → birim/entegrasyon testi → test ortamında **UAT** → yayın (CI/CD) → izleme ve geri bildirim → bakım.
Her adımda **kim sorumlu, çıktı ne** olduğunu söyle; kendi projenden örnek ver.`),
      ],
    },
    {
      id: "sik",
      title: "İnternette sık sorulanlar (çok kaynakta geçenler)",
      questions: [
        Q("sik-1", 2, "Gerçek bir projeden polimorfizm örneği verin. (ödeme)",
`Tek bir **ödeme arayüzü**, farklı yöntemler (kredi kartı, havale, dijital cüzdan):
¦¦¦ts
interface Odeme { ode(tutar: number): string }
class KrediKarti implements Odeme { ode(t: number) { return "Kart ile " + t; } }
class Havale implements Odeme { ode(t: number) { return "Havale ile " + t; } }

function tahsilEt(o: Odeme, tutar: number) { return o.ode(tutar); } // hangi yöntem olduğunu bilmez
¦¦¦
Yeni bir ödeme yöntemi eklemek **mevcut kodu değiştirmez** (Open/Closed).`),
        Q("sik-2", 1, "Soyutlama (abstraction) ve kapsülleme (encapsulation) farkı nedir?",
`- **Abstraction**: **Ne yaptığı** (arayüz) ön planda; **ayrıntı gizlenir** (tasarım düzeyi).
- **Encapsulation**: **Veriyi ve davranışı bir arada tutup** erişimi kısıtlama (private alan + metot) (uygulama düzeyi).
Soyutlama **neyi göstereceğini**, kapsülleme **nasıl koruyacağını** belirler.`),
        Q("sik-3", 2, "Interface mi abstract class mı? Gerçek bir örnekle açıklayın.",
`**Interface**: Birbiriyle ilgisiz sınıflara ortak yetenek (**Yazdirilabilir**, **Odenebilir**). **Abstract class**: İlgili sınıfların ortak kodunu ve durumunu paylaştığı taban (**Hayvan** → Kedi, Köpek). Karar: "**yapabilir (can-do)**" → interface; "**bir tür (is-a)** + ortak kod" → abstract class.`),
        Q("sik-4", 1, "SDLC ile STLC arasındaki fark nedir?",
`- **SDLC**: Yazılımın **tüm geliştirme süreci** (gereksinim, tasarım, kodlama, test, yayın, bakım).
- **STLC (Software Testing Life Cycle)**: Yalnızca **test sürecinin** aşamaları: gereksinim analizi → test planlama → test senaryosu hazırlama → test ortamı kurma → test yürütme → hata raporlama → kapanış.
STLC, SDLC'nin **içindeki** test faaliyetlerini düzenler.`),
        Q("sik-5", 2, "V-Model'de test, geliştirme aşamalarıyla nasıl eşleşir?",
`Her geliştirme aşamasının **karşılık gelen bir test aşaması** vardır: **gereksinim ↔ kabul (UAT) testi**, **sistem tasarımı ↔ sistem testi**, **mimari/modül tasarımı ↔ entegrasyon testi**, **kodlama ↔ birim testi**. Test planı geliştirme **başlamadan** hazırlanır.`),
        Q("sik-6", 1, "Regresyon testi nedir? Neden önemlidir?",
`Yapılan **değişikliğin (yeni özellik/hata düzeltmesi) mevcut işleyişi bozmadığını** doğrulayan testlerdir. Otomasyonla sık çalıştırılır; **CI/CD** hattında her değişiklikte koşması hedeflenir.`),
        Q("sik-7", 2, "Agile'ın avantaj ve dezavantajları nelerdir?",
`**Avantaj**: Hızlı ve sık teslim, değişime uyum, sürekli geri bildirim, görünürlük. **Dezavantaj**: Kapsam/tarih belirsizliği, güçlü iletişim ve disiplin gerektirmesi, dokümantasyonun hafif kalması, büyük/regüle projelerde ek yönetim ihtiyacı.`),
        Q("sik-8", 3, "Birden çok bölgede (farklı yasalar) çalışan bir yazılımda uyumluluğu SDLC'ye nasıl katarsınız?",
`**Gereksinim aşamasında** yasal/uyum gereksinimlerini (KVKK/GDPR vb.) topla, **tasarımda** veri yerelleştirme ve erişim kontrolünü planla, **testte** uyumluluk senaryoları ekle, **denetim izi** ve değişiklik yönetimi kur, hukuk/uyum ekibini **erken** sürece dahil et.`),
      ],
    },
  ],
};
