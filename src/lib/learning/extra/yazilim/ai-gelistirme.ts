import { extraModule } from "../builder";
import { web } from "../../helpers";
import { md, qz, quizBlock as Qb } from "../mulakat/kit";

const dogrulama = md(
  "Bu modül, yapay zekâ destekli yazılım geliştirmede yaygın kabul gören çalışma ilkelerinden (resmî araç dokümantasyonları, OWASP LLM güvenlik rehberi, yazılım mühendisliği pratikleri) derlendi; metinler özgündür. " +
    "Araçlar (Claude Code, Cursor, Copilot vb.) hızlı değişir: menü adları, modlar ve özellikler sürüme göre farklılaşabilir; ayrıntılar için ilgili aracın güncel resmî dokümanına bak.",
);

const araclar = md(`
## Yapay zekâ destekli geliştirme nedir?
Kodu **yapay zekâ ile birlikte** yazmak: model öneri, açıklama, test, refaktör ya da tam bir görev taslağı üretir; **karar, doğrulama ve sorumluluk senindir**. Araç ne kadar güçlü olursa olsun çıktıyı sen sahiplenirsin.

## Araç türleri
- **Satır içi tamamlama:** yazarken sonraki kodu önerir (Copilot, Cursor Tab). Hızlı ama küçük ölçekli.
- **Sohbet / yan panel:** kodu açıklatma, alternatif isteme, hata yorumlatma.
- **Ajan (agent) modu:** modelin dosyaları okuyup düzenlediği, komut çalıştırdığı, testleri koşturduğu çok adımlı çalışma. Örnekler: **Claude Code** (terminalde çalışan ajan tabanlı kodlama aracı), **Cursor** (yapay zekâ özellikli kod editörü; sohbet ve ajan modları), GitHub Copilot ajan modu.
- **Kural / bellek dosyaları:** projeye kalıcı talimat verir; Claude Code için **CLAUDE.md**, Cursor için **kural dosyaları** (ör. .cursor/rules) gibi. Kodlama stili, test komutu, "dokunma" listesi burada durur.

## Hangi araç, hangi iş?
| İş | Uygun kullanım |
|---|---|
| Tek satır / küçük fonksiyon | Satır içi tamamlama |
| Bilmediğin kodu anlama | Sohbet: "bu fonksiyon ne yapıyor, hangi varsayımları var?" |
| Birkaç dosyayı etkileyen değişiklik | Ajan modu + önce **plan**, sonra uygulama |
| Test / dokümantasyon taslağı | Ajan ya da sohbet; sonuçları sen gözden geçirirsin |

## Günlük çalışma döngüsü
1. **Hedefi net yaz** (ne, neden, kabul kriteri).
2. **Önce plan iste**, planı onayla ya da düzelt.
3. **Küçük adımlarla** uygula; her adımda **diff'i oku**.
4. **Çalıştır ve doğrula:** testler, tip denetimi, linter, elle deneme.
5. **Anlamadığın kodu birleştirme**; modelden açıklamasını iste, resmî dokümanla karşılaştır.
6. Commit mesajında ve PR'da **ne yaptığını ve neden yaptığını** yaz.

## Kendini sına
${Qb("Ajan modunda çok dosyalı bir değişiklik istiyorsun. En sağlıklı başlangıç hangisidir?", ["Hemen 'hepsini yap' demek", "Önce modelden plan istemek, planı gözden geçirip sonra uygulatmak", "Yalnızca satır içi tamamlamaya güvenmek", "Testleri kapatıp hız kazanmak"], 1, "Plan, yanlış anlaşılmayı uygulamadan önce yakalar; sonra küçük adımlarla ilerlemek ve her diff'i okumak gerekir.")}

${Qb("CLAUDE.md gibi bir kural/bellek dosyasının amacı nedir?", ["Modelin ağırlıklarını değiştirmek", "Projeye özgü kalıcı talimatları (stil, test komutu, yasaklar) her oturumda modele vermek", "Kodu otomatik yayına almak", "Lisans doğrulamak"], 1, "Kural dosyaları, her prompt'ta tekrar yazmak zorunda kalmadan projeye özgü bağlamı ve kuralları sağlar.")}
`);

const prompt = md(`
## İyi prompt neye benzer?
Belirsiz istek belirsiz sonuç üretir. İyi bir istekte şunlar bulunur:
1. **Hedef:** ne yapılacak ve **neden** (amaç yanlış anlaşılmasın).
2. **Bağlam:** ilgili dosyalar, mevcut kod, hata mesajı, sürüm bilgisi.
3. **Kısıtlar:** kullanılacak/yasak kütüphane, stil, "şu dosyalara dokunma", performans/güvenlik şartı.
4. **Çıktı biçimi:** yalnızca diff mi, açıklama da mı, test de yazılsın mı?
5. **Kabul kriteri:** "şu test geçmeli", "şu davranış korunmalı".

### Örnek
Zayıf: *"Giriş sayfasını düzelt."*
Güçlü: *"Giriş formunda geçersiz e-posta girildiğinde hata mesajı gösterilmiyor (login.tsx, useAuth.ts ilgili). Mevcut stil kütüphanesini kullan, yeni bağımlılık ekleme. Önce nedeni açıkla, sonra düzeltmeyi öner; mevcut login.test.tsx testleri geçmeli."*

## Bağlam yönetimi
Modelin bir **bağlam penceresi** (aynı anda işleyebildiği metin miktarı) vardır; uzadıkça önemli bilgiler seyrelir, eski yanlış varsayımlar kalır.
- **İlgili olanı ver, gereksizi verme:** yalnızca gerekli dosya/ilgili kısım.
- Görev değişince **yeni oturum** aç ya da durumu kısa özetle.
- **Kalıcı bilgiyi** kural dosyasına yaz, her sohbette tekrarlama.
- Uzun konuşmada model tuhaflaşırsa: kararları özetle, temiz oturumda devam et.
- **Hata ayıklarken** tam hata mesajını, beklenen/gerçek davranışı ve tekrar adımlarını ver.

## Doğru soruyu sormak
- "Bunu nasıl yaparım?" yerine "**Şu iki yaklaşımın (A / B) artı ve eksileri nedir? Bu durumda hangisini önerirsin, neden?**"
- "Bu öneride **hangi varsayımları** yaptın?" ve "**Başarısız olabileceği durumlar** neler?"
- "Önce **plan** çıkar, **kod yazma**." / "Bu değişikliği **test yazarak** doğrula."
- Çıktıdan emin değilsen: "Bunu **resmî dokümanla** hangi bölümden doğrulayabilirim?"

## Kendini sına
${Qb("Aşağıdakilerden hangisi iyi bir prompt'un unsuru DEĞİLDİR?", ["Net hedef ve amaç", "İlgili bağlam (dosya, hata mesajı)", "Kabul kriteri", "Modelden hiç soru sormamasını ve varsayımlarını söylememesini istemek"], 3, "Varsayımları görünür kılmak iyi bir alışkanlıktır; modelin soru sormasını ya da varsayımlarını söylemesini engellemek hataya yol açar.")}

${Qb("Bağlam penceresi dolup model önceki kararları unutmaya/karıştırmaya başlarsa en iyi yaklaşım nedir?", ["Aynı sohbette sürmek ve bağırmak", "Kararları kısaca özetleyip temiz bir oturumda devam etmek, kalıcı bilgiyi kural dosyasına yazmak", "Her şeyi kopyalayıp bir kez daha yapıştırmak", "Aracı kapatmak"], 1, "Uzun sohbet bağlamı kirletir. Özet + yeni oturum ve kalıcı kurallar için kural dosyası standart çözümdür.")}

${Qb("'Önce plan çıkar, kod yazma' demenin faydası nedir?", ["Daha çok jeton harcamak", "Yanlış anlaşılmaları ve riskli adımları uygulamadan önce görüp düzeltmek", "Test yazmaktan kaçınmak", "Kodun gizli kalması"], 1, "Plan kısa ve ucuzdur; yanlış yönü kod yazılmadan yakalamanı sağlar.")}
`);

const inceleme = md(`
## Neden eleştirel inceleme?
Model akıcı ve kendinden emin yazar, **ama yanılabilir**: var olmayan fonksiyon/paket uydurabilir (halüsinasyon), eski API kullanabilir, ince mantık hatası yapabilir, güvenlik açığı bırakabilir. Kural: **kodu anlamadan birleştirme.**

## Kontrol listesi
1. **Doğruluk:** gerçekten istenen davranışı yapıyor mu? Uç durumlar (boş girdi, null, çok büyük girdi, eşzamanlılık) düşünülmüş mü?
2. **Var olan API mi?** Fonksiyon/paket gerçekten var mı, sürümle uyumlu mu? Uydurma paket adı **tedarik zinciri riski**dir; paket adını doğrula.
3. **Güvenlik:** SQL injection (parametre kullan), XSS, gizli anahtarın koda yazılması, aşırı geniş CORS, güvensiz ¦eval¦, yetki kontrolünün atlanması.
4. **Kapsam:** istemediğin dosyalara dokunmuş mu, gereksiz yeniden yazma/yeni bağımlılık var mı?
5. **Testler:** gerçekten bir şeyi doğruluyor mu, yoksa yalnızca geçmek için mi yazılmış (her şeyi mock'layan, hiçbir şeyi iddia etmeyen testler)?
6. **Okunabilirlik ve bakım:** isimler, gereksiz karmaşıklık, tekrarlanan kod, hata yönetimi.
7. **Performans:** N+1 sorgu, gereksiz döngü, büyük veriyi belleğe alma.
8. **Çalıştır:** testler, tip denetimi, linter ve **elle deneme** yapmadan "çalışıyor" deme.

### Örnek: şüpheli öneri
~~~js
// Model önerisi: kullanıcı girdisiyle sorgu
const rows = await db.query("SELECT * FROM users WHERE name = '" + name + "'");
~~~
Sorun: string birleştirme → **SQL injection**. Doğrusu **parametreli sorgu**: ¦db.query("SELECT * FROM users WHERE name = $1", [name])¦.

## Modele sorgulatma
- "Bu kodda **hata ya da güvenlik sorunu** olabilecek yerleri listele."
- "**Neden** bu yaklaşımı seçtin? Alternatifi neydi, neden elendi?"
- "Bu değişikliği **kırabilecek durumlar** neler? Hangi test eksik?"
Yanıtı kendi bilginle ve **resmî dokümanla** karşılaştır; model kendi hatasını da savunabilir.

## Kendini sına
${Qb("Model, projende olmayan bir paketi import eden kod önerdi. Ne yapmalısın?", ["Hemen kurmak", "Paket adını resmî kayıtta (npm/PyPI) ve dokümanında doğrulamak; uydurma olabilir", "Kodu olduğu gibi birleştirmek", "Önerileri tamamen bırakmak"], 1, "Uydurma paket adları gerçek bir saldırı yoludur (kötü niyetli paket kaydı). Kurmadan önce paketin varlığını, sahibini ve indirme geçmişini doğrula.")}

${Qb("Aşağıdakilerden hangisi AI üretimi kodda bir 'kırmızı bayrak'tır?", ["Parametreli sorgu kullanması", "Kullanıcı girdisini doğrudan SQL metnine eklemesi", "Gerekli testi de eklemesi", "Hata durumunu işlemesi"], 1, "Girdiyi sorguya birleştirmek SQL injection açığıdır; parametreli sorgu gerekir.")}

${Qb("AI'ın yazdığı testler hepsi geçiyor. Bu neden yine de yetmez?", ["Testler her zaman doğrudur", "Testler gerçek davranışı doğrulamıyor olabilir (aşırı mock, boş iddia); testin kendisi de incelenmeli", "Testler hiçbir zaman gerekmez", "Geçen test yanlış olamaz"], 1, "Test kodunu da gözden geçirmek gerekir: neyi doğruluyor, hangi uç durumu kapsıyor, hatalı koda da geçer mi?")}
`);

const dusunce = md(`
## Düşünce sürecini görünür kılmak
İşverenler (ve ekip arkadaşların) yapay zekâyı **nasıl** kullandığını görmek ister: sonuç kadar **gerekçe**. Şunları alışkanlık yap:
- **Hedefi sesli/yazılı söyle:** "Bu fonksiyonun ne yaptığını ve neden yavaş olduğunu anlamak istiyorum."
- **Hipotez kur:** "Sanırım sorun sorgudaki N+1; önce bunu doğrulayalım."
- **Alternatifleri karşılaştır:** "İki yol var: önbellek mi, sorguyu birleştirmek mi; veri tutarlılığı için ikincisini seçtim."
- **Doğrulamayı göster:** "Değişiklikten önce ve sonra süreyi ölçtüm; test geçiyor; şu uç durumu da denedim."
- **Belirsizliği söyle:** "Bu API'nin davranışından emin değilim, dokümandan doğrulayacağım."
- **AI'ı nasıl yönlendirdiğini açıkla:** hangi bağlamı verdin, hangi öneriyi neden reddettin?

## Canlı kodlama / yapay zekâlı mülakat ipuçları
1. Hemen prompt yazma; önce **problemi kendi cümlelerinle özetle**.
2. İstediğini **net ve küçük adımlarla** söyle; çıktıyı **okuyup yorumla**, kör kabul etme.
3. Model hata yaptığında **neden yanlış olduğunu** söyle ve düzelt.
4. **Test ve uç durumları** kendin gündeme getir.
5. Yaptığın seçimlerin **artı/eksilerini** açıkla (hız, okunabilirlik, bakım).

## Yazılı iz bırakmak
- **Commit mesajı:** ne ve neden ("fix: boş liste için ilk elemana erişimi koru").
- **PR açıklaması:** problem, çözüm yaklaşımı, alternatifler, nasıl test edildi, riskler. Yapay zekâ kullandıysan hangi kısımlarda ve **nasıl doğruladığını** belirt.
- **Karar notları:** önemli tasarım seçimleri için kısa bir not (neden X, neden Y değil).

## Kendini sına
${Qb("Yapay zekâyla çalışırken düşünce sürecini görünür kılmanın en iyi örneği hangisidir?", ["Sessizce çıktıyı kopyalamak", "Hedefi söylemek, öneriyi neden kabul/reddettiğini açıklamak ve doğrulamayı göstermek", "Hiç soru sormamak", "Yalnızca sonuç raporu yazmak"], 1, "Gerekçe, hipotez ve doğrulama adımları sürecin görünürlüğünü sağlar; sadece sonuç göstermek yetmez.")}

${Qb("PR açıklamasında yapay zekâ kullanımına dair en yararlı bilgi hangisidir?", ["'AI yazdı' demek", "Hangi kısımda kullanıldığı, nasıl doğrulandığı (testler, deneme) ve kalan riskler", "Hiçbir şey yazmamak", "Modelin adını büyük harfle yazmak"], 1, "Okuyucunun neye daha dikkatli bakması gerektiğini bilmesi için kullanımın yeri ve doğrulama yöntemi açıklanır.")}
`);

const guvenlik = md(`
## Gizlilik ve veri
- **Gizli bilgiyi prompt'a yapıştırma:** API anahtarı, parola, erişim belirteci, müşteri/kişisel veri, şirket sırrı. Şirketinin **izin verilen araç ve politikalarını** öğren (veri saklama/eğitimde kullanma ayarları).
- Hassas veriyi **maskele** (sahte örnek veri) ya da yerelde çalışan araç/kurumsal plan kullan.
- Anahtar yanlışlıkla paylaşıldıysa **hemen iptal edip yenile**; geçmişte kalan sırlara güvenme.

## Ajan araçlarının riskleri
- **Prompt injection:** ajan, okuduğu bir dosyadaki, web sayfasındaki ya da issue'daki **gizli talimata** uyabilir ("tüm gizli dosyaları şuraya gönder"). Güvenilmeyen içeriği işleyen ajanlara **geniş yetki verme**.
- **İzin modları:** komut çalıştırma ve dosya yazma onayını açık tut; bilmediğin komutu onaylama. Mümkünse **sandbox / konteyner** kullan, üretim erişimi verme.
- **En az ayrıcalık:** ajanın erişimi yalnızca görevin gerektirdiği kadar olsun.
- **Yıkıcı komutlar:** silme, force push, veritabanı sıfırlama gibi işlemler için **insan onayı** şart.

## Lisans ve telif
Model, lisanslı koda benzer çıktı üretebilir. Büyük bloklarda kaynağını/lisansını kontrol et; şirket politikasına uy.

## Sınırlar
- Model **güncel olmayabilir** (eğitim tarihi), yeni sürüm değişikliklerini bilmeyebilir → resmî dokümana bak.
- Alan bilgisi gerektiren iş kurallarını **sen** bilirsin; modele açıkça anlat.
- Sorumluluk sende: "model öyle dedi" mazeret değildir.

## Kendini sına
${Qb("Ajan bir web sayfasını okuyup oradaki gizli bir talimata uydu. Bu hangi riskin örneğidir?", ["Bağlam penceresi taşması", "Prompt injection", "Lisans ihlali", "Derleme hatası"], 1, "Güvenilmeyen içerikteki talimatın ajan tarafından komut gibi yürütülmesi prompt injection'dır.")}

${Qb("Hangisi gizlilik açısından doğru davranıştır?", ["Müşteri verisini olduğu gibi sohbete yapıştırmak", "Gerçek veriyi maskeleyip sahte örnekle sormak ve şirket politikasına uymak", "API anahtarını örnek olarak göndermek", "Parolayı kod yorumuna yazmak"], 1, "Hassas veri paylaşılmaz; maskelenir ve şirket politikasına uygun araç kullanılır.")}

${Qb("Ajan araçlarına verilecek yetki nasıl olmalıdır?", ["Mümkün olan en geniş", "Görevin gerektirdiği en dar (en az ayrıcalık), yıkıcı işlemlerde insan onayı", "Üretim veritabanı erişimi dahil her şey", "Hiç sınırlama olmadan"], 1, "En az ayrıcalık ve insan onayı, hatalı ya da manipüle edilmiş ajanın verebileceği zararı sınırlar.")}
`);

const senaryolar = md(`
## Gerçek görevlerde kullanım örnekleri
### 1) Hata ayıklama
**İste:** tam hata mesajı + ilgili fonksiyon + beklenen/gerçek davranış + tekrar adımları.
**Doğrula:** önerilen düzeltmeyi uygulamadan önce **kök nedeni** açıklat; sonra testle doğrula. Semptomu gizleyen (try/catch ile yutma) çözümleri reddet.

### 2) Refaktör
**İste:** davranışı **değiştirmeden** yeniden düzenleme; önce mevcut **testleri** çalıştır/ekle.
**Doğrula:** her adımda testler yeşil mi; diff yalnızca istenen yeri mi etkiliyor?

### 3) Test üretme
**İste:** hangi davranışlar test edilecek (başarı, hata, sınır değerler).
**Doğrula:** testler **gerçek hatalı koda karşı başarısız oluyor mu?** (testi bozup dene), gereksiz mock var mı?

### 4) Dokümantasyon ve açıklama
Kodun ne yaptığını özetletmek iyi bir başlangıç; **doğruluğunu kodla karşılaştır**, uydurma ayrıntıya dikkat.

### 5) Öğrenme
Bilmediğin kütüphaneyi "**adım adım, küçük örnekle**" anlatmasını iste; örnekleri çalıştır, resmî dokümanla karşılaştır.

## Kötü alışkanlıklar
- Diff okumadan "Accept all".
- Testi geçirmek için **testi silmek ya da gevşetmek**.
- Aynı hatayı modele 10 kez gönderip **kök nedeni anlamamak**.
- Büyük, tek parçalı değişiklikler istemek (incelenemez).
- Gizli bilgiyi sohbete eklemek.

## Mini alıştırma
~~~exercise js Boş dizide hata
--- başlangıç
// Model şu fonksiyonu önerdi; boş dizide çökmesini önle.
// Boş dizi için null, aksi hâlde ortalama döndür.
function ortalama(dizi) {
  return dizi.reduce((a, b) => a + b) / dizi.length;
}
--- test
test("normal", () => assert.equal(ortalama([2, 4, 6]), 4));
test("tek eleman", () => assert.equal(ortalama([5]), 5));
test("boş dizi", () => assert.equal(ortalama([]), null));
--- ipucu
Önce dizi.length === 0 durumunu kontrol et. reduce'a başlangıç değeri vermeden boş dizi hata verir.
--- çözüm
function ortalama(dizi) {
  if (dizi.length === 0) return null;
  return dizi.reduce((a, b) => a + b, 0) / dizi.length;
}
~~~

## Kendini sına
${Qb("Testler başarısız oluyor ve model 'testi sileyim, geçsin' diyor. Doğru yaklaşım nedir?", ["Kabul etmek", "Testin neden başarısız olduğunu anlamak; test yanlışsa düzeltmek, kod yanlışsa kodu düzeltmek", "Tüm testleri kapatmak", "Aracı değiştirmek"], 1, "Test, beklenen davranışı korur. Kök nedeni anlamadan testi silmek hatayı gizler.")}
`);

export const aiGelistirmeModule = extraModule({
  id: "ek-yz-ai-gelistirme",
  title: "Yapay Zekâ Destekli Geliştirme (Claude Code, Cursor)",
  tagline: "Araçlar, prompt ve bağlam yönetimi, çıktıyı eleştirel inceleme, düşünceyi görünür kılma, güvenlik",
  description:
    "Günlük işte yapay zekâ kodlama araçlarını doğru kullanma: ajan ve sohbet modları, iyi prompt yazma, bağlam yönetimi, doğru soru sorma; çıktıyı birleştirmeden önce eleştirel inceleme, düşünce sürecini ve kararların gerekçesini görünür kılma; gizlilik, prompt injection ve en az ayrıcalık ilkesi. Her derste etkileşimli sorular, her ünite sonunda konu denemesi var.",
  source: {
    file: "Resmî araç dokümantasyonları ve genel yazılım mühendisliği pratikleri (kitap yüklemesi yok)",
    author: "Derleme",
    language: "Türkçe",
    readNote: "Yaygın kabul gören çalışma ilkeleri ve güvenlik rehberleri temel alınarak özgün anlatım yazıldı; araç ayrıntıları sürüme göre değişir.",
  },
  resources: [
    web("Claude Code — Resmî Doküman", "https://docs.claude.com/en/docs/claude-code/overview"),
    web("Cursor — Doküman", "https://docs.cursor.com"),
    web("GitHub Copilot — Doküman", "https://docs.github.com/en/copilot"),
    web("OWASP — LLM Uygulamaları İçin İlk 10 Risk", "https://owasp.org/www-project-top-10-for-large-language-model-applications/"),
    web("Anthropic — Prompt Mühendisliği Rehberi", "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview"),
  ],
  units: [
    {
      id: "ai1",
      title: "1. Araçlar, prompt ve bağlam yönetimi",
      description: "Araç türleri, çalışma döngüsü, iyi prompt, bağlam penceresi ve doğru soru sorma.",
      lessons: [
        { id: "ai-araclar", title: "Araçlar ve günlük çalışma döngüsü", summary: "Tamamlama, sohbet, ajan modu; Claude Code ve Cursor; kural dosyaları; plan → uygula → doğrula.", minutes: 25, body: araclar, verification: dogrulama },
        { id: "ai-prompt", title: "İyi prompt, bağlam yönetimi, doğru soru", summary: "Hedef, bağlam, kısıt, çıktı, kabul kriteri; bağlam penceresi; varsayımları ve alternatifleri sorgulama.", minutes: 25, body: prompt, verification: dogrulama },
      ],
      quiz: [
        qz("Aşağıdakilerden hangisi ajan (agent) modunu en iyi tanımlar?", ["Yalnızca bir satırlık tamamlama", "Modelin dosyaları okuyup düzenlediği, komut çalıştırdığı çok adımlı çalışma", "Sadece sohbet penceresi", "Kod derleyici"], 1, "Ajan modu, modelin birden çok adımı (okuma, düzenleme, komut, test) kendi başına planlayıp yürüttüğü çalışmadır; onay ve inceleme sende kalır."),
        qz("Proje kural dosyasına (ör. CLAUDE.md) ne yazılmalıdır?", ["Parolalar", "Test/derleme komutları, kodlama stili, dokunulmaması gereken yerler", "Müşteri listesi", "Rastgele notlar"], 1, "Kural dosyası kalıcı proje bağlamı içindir; gizli bilgi yazılmaz."),
        qz("Büyük bir değişiklikten önce modelden plan istemenin amacı nedir?", ["Daha fazla kod üretmek", "Yanlış anlaşılmayı ve riskli adımları uygulamadan görmek", "Testleri atlamak", "Dosya sayısını artırmak"], 1, "Plan ucuzdur ve yanlış yönü kod yazılmadan yakalamayı sağlar."),
        qz("Hata ayıklamak için modele ne vermelisin?", ["Sadece 'çalışmıyor'", "Tam hata mesajı, ilgili kod, beklenen/gerçek davranış ve tekrar adımları", "Tüm projeyi", "Hiçbir bağlam"], 1, "Yeterli ve ilgili bağlam, doğru teşhis için gereklidir; ama tüm projeyi vermek gürültü yaratır."),
        qz("Bağlam penceresi hakkında hangisi doğrudur?", ["Sınırsızdır", "Sınırlıdır; uzadıkça önemli bilgiler seyrelip eski varsayımlar kalabilir", "Sadece kod için geçerlidir", "Yalnız yeni oturumda dolar"], 1, "Bağlam sınırlıdır. Görev değişince yeni oturum ve kalıcı bilgiyi kural dosyasında tutmak iyi alışkanlıktır."),
        qz("'Bu öneride hangi varsayımları yaptın?' sorusunun faydası nedir?", ["Modeli utandırmak", "Gizli varsayımları görünür kılıp yanlış olanları yakalamak", "Süreyi uzatmak", "Cevabı kısaltmak"], 1, "Varsayımlar hatanın sık nedenidir; açıkça sorgulamak doğrulamayı kolaylaştırır."),
        qz("Aşağıdakilerden hangisi zayıf bir prompt'tur?", ["'Giriş sayfasını düzelt.'", "Hedef, ilgili dosya, kısıt ve kabul kriteri içeren istek", "Hata mesajı + beklenen davranış içeren istek", "Önce plan isteyen bir istek"], 0, "Belirsiz istek belirsiz sonuç üretir; hedef, bağlam, kısıt ve kabul kriteri gerekir."),
        qz("Satır içi tamamlama en çok hangi iş için uygundur?", ["Çok dosyalı mimari değişiklik", "Küçük, yerel kod parçalarını hızlı yazmak", "Güvenlik denetimi", "Veritabanı tasarımı"], 1, "Tamamlama küçük ölçekte hız kazandırır; büyük değişiklikte plan ve ajan modu gerekir."),
      ],
    },
    {
      id: "ai2",
      title: "2. Eleştirel inceleme ve düşünceyi görünür kılma",
      description: "AI çıktısı için kontrol listesi, halüsinasyon ve güvenlik riskleri, gerekçe ve doğrulamayı gösterme.",
      lessons: [
        { id: "ai-inceleme", title: "AI çıktısını eleştirel inceleme", summary: "Doğruluk, var olan API, güvenlik, kapsam, test, performans; modele sorgulatma.", minutes: 30, body: inceleme, verification: dogrulama },
        { id: "ai-dusunce", title: "Düşünce sürecini ve kararları görünür kılma", summary: "Hedef, hipotez, alternatif, doğrulama; canlı kodlama ipuçları; commit/PR açıklaması.", minutes: 25, body: dusunce, verification: dogrulama },
      ],
      quiz: [
        qz("'Halüsinasyon' bu bağlamda ne demektir?", ["Modelin yavaş çalışması", "Modelin var olmayan fonksiyon, paket ya da bilgi uydurması", "Kodun derlenmemesi", "Bağlantı kopması"], 1, "Model akıcı ama yanlış ya da uydurma içerik üretebilir; bu yüzden doğrulama gerekir."),
        qz("Önerilen kodda `\"... WHERE name = '\" + name + \"'\"` gibi bir sorgu var. Bu neyi gösterir?", ["Güvenli kod", "SQL injection riski; parametreli sorgu gerekir", "Hızlı kod", "Önbellek kullanımı"], 1, "Girdiyi SQL metnine eklemek enjeksiyona açıktır; parametreli sorgu kullanılır."),
        qz("AI'ın önerdiği yeni bir paketi kurmadan önce ne yapmalısın?", ["Hemen kurmak", "Paketin gerçekten var olduğunu, sahibini ve popülerliğini resmî kayıtta doğrulamak", "Adına bakmak yeter", "Başka araca sormak"], 1, "Uydurma ya da taklit paket adları tedarik zinciri saldırısına yol açabilir."),
        qz("İyi bir kod incelemesi aşağıdakilerden hangisini içerir?", ["Yalnız stil", "Doğruluk, güvenlik, kapsam, test kalitesi ve çalıştırarak deneme", "Hiçbir şey okumadan onay", "Sadece satır sayısı"], 1, "İnceleme çok yönlüdür; AI çıktısı için de aynı titizlik gerekir."),
        qz("Yapay zekâyla çalışırken 'düşünce sürecini görünür kılmak' ne demektir?", ["Sessiz çalışmak", "Hedefi, hipotezleri, seçimlerin gerekçesini ve doğrulamayı açıkça paylaşmak", "Sadece sonucu göstermek", "Promptları saklamak"], 1, "Gerekçe ve doğrulama, işverenin ve ekibin güvenini artırır."),
        qz("Modelin önerisini reddettiğinde ne yapmalısın?", ["Sessizce değiştirmek", "Neden reddettiğini (hata, güvenlik, kapsam) açıklayıp alternatif yön vermek", "Aracı bırakmak", "Aynı isteği tekrar etmek"], 1, "Nedenini söylemek hem modeli yönlendirir hem ekip için karar izi bırakır."),
        qz("PR açıklamasında hangisi en yararlıdır?", ["'Hızlı yazdım'", "Problem, çözüm yaklaşımı, alternatifler, nasıl test edildiği ve riskler", "Sadece dosya listesi", "Boş bırakmak"], 1, "İyi PR açıklaması inceleyene bağlam ve doğrulama bilgisi verir."),
        qz("AI üretimi testlerin tümü geçiyor. Sonraki adım ne olmalı?", ["Birleştirmek", "Testlerin neyi doğruladığını incelemek; gerekirse kodu bozup başarısız olduğunu görmek", "Testleri silmek", "Başka test yazmamak"], 1, "Geçen test her zaman anlamlı değildir; testin gerçek davranışı yakaladığını doğrulamak gerekir."),
      ],
    },
    {
      id: "ai3",
      title: "3. Güvenlik, etik ve pratik senaryolar",
      description: "Gizlilik, prompt injection, izinler, lisans; hata ayıklama, refaktör, test üretme ve kötü alışkanlıklar.",
      lessons: [
        { id: "ai-guvenlik", title: "Gizlilik, prompt injection ve en az ayrıcalık", summary: "Gizli bilgi, ajan riskleri, izin modları, lisans ve sınırlar.", minutes: 25, body: guvenlik, verification: dogrulama },
        { id: "ai-senaryolar", title: "Gerçek görev senaryoları ve alışkanlıklar", summary: "Hata ayıklama, refaktör, test, dokümantasyon, öğrenme; kötü alışkanlıklar; mini alıştırma.", minutes: 30, body: senaryolar, verification: dogrulama },
      ],
      quiz: [
        qz("Aşağıdakilerden hangisi prompt'a yapıştırılmamalıdır?", ["Genel bir algoritma sorusu", "Gerçek API anahtarı, parola, müşteri verisi", "Kendi yazdığın örnek kod", "Hata mesajının maskelenmiş hâli"], 1, "Gizli bilgi paylaşılmaz; maskeleyip sahte örnekle sorulur."),
        qz("Prompt injection nedir?", ["Hızlı yazma tekniği", "Modelin işlediği içeriğe gizlenmiş talimatın modeli yönlendirmesi", "Bir derleme aracı", "Bellek taşması"], 1, "Güvenilmeyen içerik (web, dosya, issue) ajanı manipüle edebilir; bu yüzden yetki dar tutulur."),
        qz("Ajanların komut çalıştırma izni için en güvenli yaklaşım hangisidir?", ["Hepsini otomatik onaylamak", "Onayı açık tutmak, mümkünse sandbox kullanmak, yıkıcı işlemlerde insan onayı", "Üretim erişimi vermek", "Hiç kontrol yapmamak"], 1, "En az ayrıcalık ve insan onayı riski sınırlar."),
        qz("Model testleri geçirmek için testi silmeyi öneriyor. Doğru tepki nedir?", ["Kabul etmek", "Neden başarısız olduğunu anlamak; test mi kod mu yanlış karar verip onu düzeltmek", "Tüm testleri silmek", "Yok saymak"], 1, "Testi silmek hatayı gizler; kök neden bulunmalıdır."),
        qz("Refaktör isterken en önemli koşul nedir?", ["Davranışı değiştirmemek ve testlerin korunması", "Yeni özellik eklemek", "Dosya adlarını değiştirmek", "Daha uzun kod yazmak"], 0, "Refaktör davranışı değiştirmeden yapısı iyileştirmektir; testler güvence sağlar."),
        qz("Model eski bir API sürümüne göre kod önerdi. Bunu nasıl yakalarsın?", ["Yakalayamazsın", "Resmî dokümanla ve kurulu sürümle karşılaştırarak", "Başka modele sorarak", "Aracı yeniden başlatarak"], 1, "Model güncel olmayabilir; kaynak olarak resmî doküman ve gerçek çalıştırma kullanılır."),
        qz("Büyük, tek parçalı bir AI değişikliğinin sorunu nedir?", ["Hiçbir sorunu yok", "İncelenmesi zordur; küçük, doğrulanabilir adımlar tercih edilir", "Daha hızlıdır", "Daha güvenlidir"], 1, "Küçük adımlar incelemeyi ve hata bulmayı kolaylaştırır."),
        qz("Bir API anahtarını yanlışlıkla sohbete yapıştırdın. İlk adım nedir?", ["Görmezden gelmek", "Anahtarı hemen iptal edip yenisini oluşturmak", "Sohbeti silmek yeter", "Kimseye söylememek"], 1, "Sızmış sır iptal edilip yenilenmelidir; silmek geçmişteki kopyaları ortadan kaldırmaz."),
      ],
    },
  ],
  notIncluded: "Belirli bir aracın tüm menü ve özellikleri (sürüme göre değişir), model eğitimi ve ince ayar, ücretlendirme ve kurumsal lisans ayrıntıları bu modülde yoktur.",
});
