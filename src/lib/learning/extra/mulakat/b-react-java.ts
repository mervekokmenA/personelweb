import { md, quizBlock as Qb, reveal } from "./kit";

/** Ünite 3 (React) ve Ünite 4 (Java) ders metinleri. */

export const reactTemel = md(`
## React nedir, neden kullanılır?
**React**, arayüz geliştirmek için Meta'nın geliştirdiği **bileşen tabanlı bir JavaScript kütüphanesidir** (çatı/framework değil).
- **Bileşenler:** arayüzü küçük, yeniden kullanılabilir parçalara böler.
- **Bildirimsel (declarative):** "Durum şöyleyse ekran şöyle görünsün" dersin; DOM güncellemesini React yapar.
- **Virtual DOM:** gerçek DOM'un bellekteki hafif temsili. Durum değişince React yeni ağacı eskisiyle **karşılaştırır (diffing/reconciliation)** ve gerçek DOM'u **yalnızca değişen yerde** günceller.
- Büyük ekosistem: React Router, Next.js, TanStack Query, state kütüphaneleri.

## JavaScript ile React farkı
**JavaScript bir programlama dilidir. React, o dille yazılmış bir arayüz kütüphanesidir.** React kullanmak için JavaScript bilmek gerekir. Benzetme: JavaScript malzeme ve dil, React ise onunla ev yapmayı kolaylaştıran hazır kalıp ve araç setidir.

## JSX, props, state
- **JSX:** JS içinde HTML benzeri yazım (¦className¦, camelCase olay adları, ifadeler ¦{ }¦ içinde). Derleyici bunu fonksiyon çağrılarına çevirir.
- **Props:** üstten gelen, bileşende **değiştirilemeyen** veri. **State:** bileşenin kendi içindeki, değişince **yeniden render** tetikleyen veri. Veri akışı **tek yönlüdür** (yukarıdan aşağı); ortak durum gerekirse **state yukarı taşınır (lifting state up)**.
- **Liste ve key:** ¦items.map(i => <Item key={i.id} />)¦. Key **kararlı ve benzersiz** olmalı; sıra değişen listede **indeksi key yapma**.
- **Controlled** bileşen: form değeri React state'inde; **uncontrolled**: DOM'da, ref ile okunur.

## Hooks
- **useState:** ¦const [n, setN] = useState(0)¦. Önceki duruma bağlıysa ¦setN(n => n + 1)¦. Nesne/diziyi **doğrudan değiştirme**, kopyasını üret.
- **useEffect:** yan etkiler (veri çekme, abonelik, zamanlayıcı) render **sonrası**. Bağımlılık dizisi: ¦[]¦ yalnızca ilk render, ¦[a]¦ a değişince, dizi yoksa her render. **Cleanup** fonksiyonu döndürüp aboneliği/zamanlayıcıyı temizle.
- **useRef:** render'lar arası kalıcı, değişince render **tetiklemeyen** değer; DOM erişimi.
- **useMemo / useCallback:** hesap sonucunu / fonksiyon referansını saklar (erken optimizasyon yapma, önce ölç). **useContext:** prop drilling'i azaltır. **useReducer:** karmaşık state.
- **Hook kuralları:** yalnızca bileşenin/özel hook'un **en üst düzeyinde** çağır (koşul/döngü içinde değil); yalnızca fonksiyon bileşenlerinden veya özel hook'lardan.

## Kendini sına
${Qb("React için hangisi doğrudur?", ["Bir programlama dilidir", "Arayüz geliştirmek için bir JavaScript kütüphanesidir", "Bir veritabanıdır", "Sadece sunucuda çalışır"], 1, "React, JavaScript ile yazılmış bileşen tabanlı bir arayüz kütüphanesidir.")}

${Qb("useEffect(() => {...}, []) ne zaman çalışır?", ["Her render'da", "Yalnızca ilk render'dan sonra (mount)", "Hiç çalışmaz", "Her state değişiminde"], 1, "Boş bağımlılık dizisi, efektin yalnızca ilk render sonrası çalışması demektir.")}

${Qb("Liste render ederken key neden gerekir?", ["Stil vermek için", "React'in hangi öğenin eklendiğini/silindiğini/taşındığını anlaması için", "Veriyi şifrelemek için", "Sıralamayı bozmak için"], 1, "Key, reconciliation sırasında öğeleri eşleştirir; benzersiz ve kararlı olmalı.")}

${Qb("Hook'ları hangi durumda ÇAĞIRMAMALIYIZ?", ["Bileşenin en üst düzeyinde", "Bir if koşulu veya döngü içinde", "Özel hook içinde", "Fonksiyon bileşeninde"], 1, "Hook'lar çağrı sırasına göre eşleşir; koşul/döngü içinde çağırmak sırayı bozar.")}

${reveal("JavaScript ile React arasındaki fark nedir? (20 saniyede söyle)", "JavaScript bir **dil**, React ise o dille yazılmış arayüz **kütüphanesi**dir. React'i kullanmak için JavaScript bilmek gerekir; React bileşenler, state ve virtual DOM ile arayüz kurmayı kolaylaştırır.")}

## Özet
React = bileşen tabanlı arayüz **kütüphanesi**; **virtual DOM** ile verimli güncelleme. **props** (yukarıdan, değişmez) ↔ **state** (kendi içinde, render tetikler). **useState/useEffect/useRef** temel hook'lar; **hook kuralları** ve **key** sık sorulur.
`);

export const reactIleri = md(`
## Gereksiz render nasıl azaltılır?
- **React.memo** (props değişmediyse bileşeni atla), **useMemo/useCallback** (kararlı referans).
- State'i ihtiyaç duyulan yere **yakın** tut. Büyük listede **sanallaştırma (virtualization)**.
- **Kod bölme:** ¦React.lazy¦ + ¦Suspense¦. Önce **Profiler** ile ölç.
- **StrictMode** (geliştirme): efektleri ek kez çalıştırır; **cleanup**'ın doğru olduğunu denetler (üretimde yok).

## State yönetimi
Önce **yerel state**; çok bileşenin paylaştığı durum için **Context** (+ useReducer); karmaşık/global durum için **Redux Toolkit / Zustand**. **Sunucu verisi** için **TanStack Query / SWR** (önbellek, yeniden doğrulama) çoğu zaman global state'ten doğrudur.

## Reconciliation ve error boundary
- **Aynı tür** eleman → mevcut DOM güncellenir; **farklı tür** → alt ağaç sökülüp yeniden kurulur (state kaybolur). Listede **key** eşleşmeyi sağlar.
- **Error boundary**, alt bileşenlerdeki **render hatalarını** yakalar ve yedek arayüz gösterir (class bileşenle yazılır); olay işleyici ve asenkron hataları yakalamaz.

## Next.js, SSR/CSR, Server Components
- **CSR:** sayfa tarayıcıda JS ile çizilir. **SSR:** HTML sunucuda üretilir (ilk yükleme, SEO). **Next.js:** React üzerine yönlendirme, SSR/SSG, API uçları ekleyen çatı.
- **Server Component:** yalnızca sunucuda çalışır, tarayıcıya JS göndermez, doğrudan veriye erişebilir; **state/effect kullanamaz**. **Client Component** (¦"use client"¦) etkileşim içindir.
- **Concurrent rendering:** render işi kesilebilir/önceliklendirilebilir; **useTransition/useDeferredValue** acil olmayan güncellemeyi işaretler.
- React 19 ile **Actions** (useActionState, useOptimistic, useFormStatus) form ve asenkron durumu kolaylaştırır. Emin olmadığın ayrıntıda dürüst ol.

## Güvenlik
JSX değerleri varsayılan olarak **kaçışlanır**; tehlike ¦dangerouslySetInnerHTML¦ ve doğrulanmamış URL (¦javascript:¦) yazmaktır. Oturum belirtecini mümkünse **HttpOnly cookie**'de tut.

## Kendini sına
${Qb("Büyük bir liste yavaş çalışıyor. Aşağıdakilerden hangisi uygun bir iyileştirmedir?", ["Tüm öğeleri tek state'te tutmak", "Liste sanallaştırma (virtualization) ve gereksiz render'ları azaltma", "Key'i kaldırmak", "useEffect'i her render'da çalıştırmak"], 1, "Ekranda görünen öğeleri render etmek (virtualization) ve React.memo gibi yöntemler maliyeti düşürür.")}

${Qb("Server Component için hangisi doğrudur?", ["Tarayıcıda çalışır ve useState kullanır", "Sunucuda çalışır, tarayıcıya JS göndermez, state/effect kullanamaz", "Yalnızca CSS içindir", "Her zaman Redux gerektirir"], 1, "Server Component sunucuda çalışır; etkileşimli kısımlar Client Component'te tutulur.")}

${Qb("Sunucudan gelen veriyi (önbellek, yeniden doğrulama) yönetmek için hangisi çoğu zaman en uygundur?", ["Elle yazılmış global değişkenler", "TanStack Query / SWR", "localStorage", "Fragment"], 1, "Sorgu kütüphaneleri sunucu durumunu (cache, yenileme, hata) yönetmek için tasarlanmıştır.")}

${reveal("Virtual DOM nedir ve neden kullanılır?", "Gerçek DOM'un bellekteki hafif temsilidir. Durum değişince React yeni sanal ağacı eskisiyle karşılaştırır (diffing) ve gerçek DOM'a yalnızca değişen kısımları uygular; böylece pahalı DOM işlemleri azalır.")}

## Özet
Performans: **memo, useMemo/useCallback, sanallaştırma, kod bölme — önce ölç**. **Server vs Client Component**, **SSR/CSR**, **error boundary**, **reconciliation + key**, sunucu verisi için **TanStack Query** sık sorulur.
`);

export const javaTemel = md(`
## JDK, JRE, JVM
**JVM** bytecode'u çalıştırır; **JRE** = JVM + kütüphaneler; **JDK** = JRE + geliştirme araçları (javac). Kaynak kod **bytecode**'a derlenir, JVM olan her platformda çalışır ("write once, run anywhere").

## String ve eşitlik
- **String immutable:** güvenlik, **string pool** ile bellek tasarrufu, thread-safety, hash önbelleği. **StringBuilder** hızlı (thread-safe değil), **StringBuffer** thread-safe (daha yavaş).
- ¦==¦ referans, ¦equals()¦ içerik karşılaştırır. ¦"a" == "a"¦ true (havuz), ¦new String("a") == "a"¦ false.
- **equals/hashCode sözleşmesi:** equals ile eşit nesnelerin hashCode'u da eşit olmalı; ikisini birlikte override et.

## Koleksiyonlar
- **List** (sıralı, tekrar eder): **ArrayList** (dizi; erişim O(1), ortaya ekleme O(n)), **LinkedList**.
- **Set** (benzersiz): **HashSet**, **TreeSet** (sıralı). **Map** (anahtar–değer): **HashMap**, **TreeMap**.
- **HashMap:** anahtarın **hashCode**'u ile kovaya yerleşir; arama ortalama **O(1)**; yük oranı (0.75) aşılınca büyür; **thread-safe değil** (ConcurrentHashMap). Aynı anahtarla ikinci ¦put¦ eski değeri ezer. **Anahtar nesne değişirse bulunamaz** → anahtarlar immutable olmalı. Bir adet null anahtara izin verir.
- **Comparable** (doğal sıra, sınıf içinde) ↔ **Comparator** (dışarıdan özel sıra).

## final ve diğerleri
**final** değişken (yeniden atanamaz), metot (override edilemez), sınıf (miras alınamaz). **finally** her durumda çalışan blok. **finalize** kullanımdan kalktı.

## Kendini sına
${Qb("Java'da iki String'in içeriğini karşılaştırmak için ne kullanılır?", ["==", "equals()", "hashCode()", "compare()"], 1, "== referans eşitliğini kontrol eder; içerik için equals kullanılır.")}

${Qb("HashMap'e koyduğun nesneyi sonra bulamıyorsun. En olası neden nedir?", ["Map çok büyük", "equals/hashCode override edilmemiş veya anahtar nesnenin hashCode'u değişmiş", "Key null", "Java sürümü eski"], 1, "Anahtar, hashCode'a göre kovaya yerleşir; hashCode tutarsız ya da değişince nesne yanlış kovada aranır.")}

${Qb("ArrayList ile LinkedList karşılaştırması için hangisi doğrudur?", ["LinkedList'te indeksle erişim O(1)'dir", "ArrayList'te indeksle erişim O(1)'dir", "İkisi de hep aynı hızdadır", "LinkedList dizi tabanlıdır"], 1, "ArrayList dizi tabanlıdır: indeksle erişim O(1); LinkedList'te düğüm gezilir (O(n)).")}

${Qb("StringBuilder ile StringBuffer arasındaki fark nedir?", ["StringBuffer thread-safe (senkronize), StringBuilder değil", "StringBuilder immutable", "Fark yoktur", "StringBuffer daha hızlıdır"], 0, "StringBuffer senkronizedir (daha yavaş); tek thread'de StringBuilder tercih edilir.")}

## Özet
**String immutable**, **==** ↔ **equals**, **equals/hashCode** birlikte; **HashMap** içi (kova, yük oranı, O(1)); **ArrayList vs LinkedList**; **Comparable vs Comparator**.
`);

export const javaIleri = md(`
## Exception yönetimi
- **Checked** (Exception; derleyici ele almayı zorunlu kılar, örn. IOException) ↔ **unchecked** (RuntimeException: NullPointerException, IllegalArgumentException). Çağıranın **kurtarabileceği** hatalar için checked, programlama hataları için unchecked.
- **try-with-resources:** ¦AutoCloseable¦ kaynakları blok bitince otomatik kapatır.
- **Özel exception:** ¦class YetersizBakiyeException extends Exception¦ + anlamlı mesaj (ve gerekirse cause).

## Lambda, Stream, Optional (Java 8)
~~~java
List<String> adlar = kisiler.stream()
    .filter(k -> k.getYas() >= 18)
    .map(Kisi::getAd)
    .sorted()
    .collect(Collectors.toList());
~~~
**Stream** koleksiyonu fonksiyonel işler, orijinali değiştirmez. **Optional** değerin olmayabileceğini açıkça temsil eder.

## Eşzamanlılık
**Thread/Runnable**, **ExecutorService** (thread havuzu — önerilen), **CompletableFuture**. **synchronized** kritik bölgeye aynı anda tek thread sokar; **volatile** değerin thread'ler arası güncel görünmesini sağlar (atomiklik vermez). **Race condition** ve **deadlock**'a dikkat.

## Modern Java
**var** (10), switch ifadeleri (14), text block (15), **record** (16), instanceof pattern matching (16), **sealed class** (17), **virtual thread** (21). LTS sürümler: 8, 11, 17, 21.

## Mendix'te Java action
**Java action** microflow'dan çağrılan **sunucu tarafı** özel koddur: Studio Pro taslağı üretir, kodu IDE'de yazarsın. Mendix nesnelerine **Mendix Java API** (¦IContext¦, ¦IMendixObject¦, ¦Core¦) ile erişilir; değişiklik ¦Core.commit(context, nesne)¦ ile kalıcı olur; dış kütüphaneler **userlib** klasörüne konur. **Önce standart aksiyon/Marketplace modülü**, yoksa özel kod; bakım/yükseltme maliyetini unutma.

## Kendini sına
${Qb("Checked exception için hangisi doğrudur?", ["Derleyici ele alınmasını veya fırlatılmasını zorunlu kılar", "RuntimeException'dan türer", "Hiç yakalanamaz", "Sadece NullPointerException'dır"], 0, "Checked exception'lar derleme zamanında ele alınmak (try/catch veya throws) zorundadır.")}

${Qb("try-with-resources neyi sağlar?", ["Kaynakların (AutoCloseable) blok bitince otomatik kapatılmasını", "Kodun hızlanmasını", "Exception'ların yok sayılmasını", "Thread oluşturmayı"], 0, "Blok bitince close() otomatik çağrılır; dosya/bağlantı sızıntısını önler.")}

${Qb("Mendix'te Java action nerede çalışır ve nereden çağrılır?", ["Tarayıcıda, nanoflow'dan", "Sunucuda, microflow'dan", "Veritabanında, domain model'den", "Sadece Marketplace'te"], 1, "Java action sunucu tarafıdır ve microflow'dan çağrılır; istemci tarafı için JavaScript action vardır.")}

${reveal("Java action'ı ne zaman yazarsın, ne zaman yazmazsın?", "Standart microflow aksiyonları ve Marketplace modülleri ihtiyacı karşılamıyorsa (özel kütüphane, ağır hesaplama, düşük seviyeli işlem) yazarım. Karşılıyorsa yazmam: özel kod bakım ve sürüm yükseltme maliyeti getirir.")}

## Özet
**Checked ↔ unchecked**, **try-with-resources**, **Stream/lambda/Optional**, **ExecutorService/synchronized/volatile**, modern Java özellikleri. Mendix'te **Java action = sunucu tarafı özel kod**, **JavaScript action = istemci (nanoflow)**.
`);
