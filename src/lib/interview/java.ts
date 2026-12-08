import { Q, type InterviewTopic } from "./types";

export const java: InterviewTopic = {
  id: "java",
  group: "Yazılım temelleri",
  title: "Java",
  description: "Mendix'te Java action yazarken ve genel mülakatlarda sorulan Java temelleri: JVM, koleksiyonlar, istisnalar, Stream/lambda, eşzamanlılık.",
  categories: [
    {
      id: "temel",
      title: "Java temelleri",
      questions: [
        Q("temel-1", 1, "JDK, JRE ve JVM farkı nedir? 'Write once, run anywhere' ne demek?",
`- **JVM**: Java **bytecode**'unu çalıştıran sanal makine (platforma özgü).
- **JRE**: JVM + çalışma için gereken kütüphaneler.
- **JDK**: JRE + **geliştirici araçları** (derleyici **javac**, debugger...).
Kaynak kod **bytecode**'a derlenir; bytecode **JVM bulunan her platformda** çalışır → "bir kez yaz, her yerde çalıştır".`),
        Q("temel-2", 1, "String neden immutable? String, StringBuilder ve StringBuffer farkı?",
`**String** değiştirilemez: güvenlik, **string pool** ile bellek tasarrufu, thread-safety, hash önbelleği. Sık birleştirmede her seferinde yeni nesne oluşur.
- **StringBuilder**: Değiştirilebilir, **hızlı**, thread-safe **değil**.
- **StringBuffer**: Değiştirilebilir, **thread-safe** (senkronize), daha yavaş.`),
        Q("temel-3", 1, "== ile equals() farkı nedir?",
`- **==**: Nesneler için **aynı referans mı?** (primitive'lerde değer karşılaştırır).
- **equals()**: **İçerik eşitliği** (sınıf tanımına göre). String karşılaştırırken **equals** kullan.`),
        Q("temel-4", 2, "equals() ve hashCode() sözleşmesi nedir?",
`**equals ile eşit** olan iki nesnenin **hashCode**'u da **aynı** olmalıdır. Aksi halde **HashMap/HashSet**'te nesne bulunamaz/yinelenir. Birini override edince **ikisini birlikte** override et.`),
        Q("temel-5", 1, "final, finally ve finalize farkı nedir?",
`- **final**: Değişken (yeniden atanamaz), metot (override edilemez), sınıf (miras alınamaz).
- **finally**: try/catch sonrası **her durumda** çalışan blok (temizlik).
- **finalize()**: Çöp toplamadan önce çağrılan eski metot; **kullanımdan kalktı**, kullanma.`),
        Q("temel-6", 2, "Autoboxing ve primitive / wrapper farkı nedir?",
`**Primitive** (int, double, boolean…): değer, nesne değil. **Wrapper** (Integer, Double…): nesne, **null** olabilir, koleksiyonlarda kullanılır. **Autoboxing**: ikisi arası otomatik dönüşüm. Dikkat: wrapper'larda **==** referans karşılaştırır, **equals** kullan; null **unboxing** NullPointerException verir.`),
        Q("temel-7", 2, "Abstract class ile interface farkı Java'da nasıldır?",
`- **Interface**: Sözleşme; Java 8'den beri **default/static** metot içerebilir; birden çok interface uygulanır.
- **Abstract class**: Alan ve constructor içerebilir; **tek** sınıftan miras alınır.
"Yetenek" için interface, "ortak kod/durum" için abstract class.`),
        Q("temel-8", 2, "Java'da çöp toplama (Garbage Collection) nasıl çalışır?",
`JVM, **erişilemeyen nesneleri** otomatik temizler. Heap genelde **genç (young)** ve **yaşlı (old)** nesil olarak ayrılır; çoğu nesne kısa ömürlüdür. Farklı GC algoritmaları vardır (örn. **G1**). Geliştirici bellek **sızıntılarını** (statik koleksiyonlarda biriken referanslar vb.) yönetmelidir; **System.gc()** garanti vermez.`),
      ],
    },
    {
      id: "koleksiyon",
      title: "Koleksiyonlar ve genel yapılar",
      questions: [
        Q("koleksiyon-1", 1, "List, Set ve Map farkı nedir?",
`- **List**: **Sıralı**, tekrar **edebilir** (ArrayList, LinkedList).
- **Set**: **Benzersiz** öğeler (HashSet, LinkedHashSet sıralı, TreeSet sıralanmış).
- **Map**: **Anahtar–değer** (HashMap, LinkedHashMap, TreeMap); anahtar benzersiz.`),
        Q("koleksiyon-2", 2, "ArrayList ile LinkedList farkı nedir?",
`- **ArrayList**: Dinamik **dizi**; indeksle erişim **O(1)**, ortaya ekleme/silme **O(n)**.
- **LinkedList**: Çift bağlı liste; ekleme/silme (düğüm biliniyorsa) **O(1)**, indeksle erişim **O(n)**.
Çoğu durumda **ArrayList** tercih edilir.`),
        Q("koleksiyon-3", 2, "HashMap içeride nasıl çalışır?",
`Anahtarın **hashCode**'u ile bir **kovaya (bucket)** yerleştirilir. Aynı kovada çakışma olursa bağlı liste (çok olursa ağaç) kullanılır; arama **ortalama O(1)**. Yük oranı (varsayılan **0.75**) aşılınca tablo **büyütülür (resize)**. HashMap **thread-safe değildir** (**ConcurrentHashMap** kullan).`),
        Q("koleksiyon-4", 2, "Comparable ile Comparator farkı nedir?",
`- **Comparable**: Sınıfın **doğal sırası** (¦compareTo¦), sınıfın içinde.
- **Comparator**: **Dışarıdan** özel sıralama (¦compare¦); birden çok farklı sıralama için.`),
        Q("koleksiyon-5", 2, "Checked ve unchecked exception farkı nedir? try-with-resources?",
`- **Checked** (Exception'dan, RuntimeException hariç): **Derleyici** ele almayı/fırlatmayı zorunlu kılar (IOException).
- **Unchecked** (RuntimeException): Zorunlu değil (NullPointerException, IllegalArgumentException).
**try-with-resources**: **AutoCloseable** kaynakları (dosya, bağlantı) blok bitince **otomatik kapatır**.`),
        Q("koleksiyon-6", 2, "Generics nedir? Type erasure?",
`Tip güvenli, yeniden kullanılabilir kod: ¦List<String>¦. Derleme sırasında **tip denetimi** yapılır; çalışma zamanında tip bilgisi **silinir (type erasure)**.`),
        Q("koleksiyon-7", 2, "Lambda, Stream API ve Optional nedir?",
`- **Lambda**: Kısa isimsiz fonksiyon (Java 8).
- **Stream**: Koleksiyonu **fonksiyonel** işleme (**filter, map, collect**), orijinali değiştirmez.
- **Optional**: Değer **olabilir de olmayabilir** durumunu açıkça temsil eder; null kontrolünü azaltır.
¦¦¦java
List<String> adlar = kisiler.stream()
    .filter(k -> k.getYas() >= 18)
    .map(Kisi::getAd)
    .sorted()
    .collect(Collectors.toList());
¦¦¦`),
        Q("koleksiyon-8", 3, "Java'da thread nasıl oluşturulur? synchronized, volatile ve ExecutorService?",
`- **Thread / Runnable** veya **ExecutorService** (thread havuzu, önerilen) ile.
- **synchronized**: Aynı anda **tek thread**'in kritik bölgeye girmesini sağlar.
- **volatile**: Değişkenin değerinin thread'ler arasında **güncel görünmesini** sağlar (atomiklik garantisi vermez).
- **CompletableFuture**: Asenkron işler ve zincirleme.
Yarış durumu (race condition) ve **deadlock**'a dikkat.`),
        Q("koleksiyon-9", 2, "Java'da nesne yönelimli ilkeler nasıl uygulanır? (kısa örnek)",
`**Encapsulation**: private alan + getter/setter. **Inheritance**: ¦extends¦. **Polymorphism**: üst sınıf referansıyla alt sınıf nesnesi, ¦@Override¦. **Abstraction**: abstract class/interface.
¦¦¦java
abstract class Hayvan { abstract String sesCikar(); }
class Kedi extends Hayvan { @Override String sesCikar() { return "Miyav"; } }
Hayvan h = new Kedi();
System.out.println(h.sesCikar()); // Miyav
¦¦¦`),
      ],
    },
    {
      id: "mendix-java",
      title: "Mendix ile Java",
      questions: [
        Q("mendix-java-1", 2, "Mendix'te Java action nasıl yazılır?",
`Studio Pro'da **Java action** oluşturulur (parametreler, dönüş tipi tanımlanır); Studio Pro bir **Java taslağı** üretir. Kodu bir **IDE'de (Eclipse/IntelliJ)** yazarsın; microflow'dan **Java action call** ile çağırırsın.
Mendix nesnelerine **Mendix Java API** ile erişilir: ¦IContext¦ (oturum/işlem bağlamı), ¦IMendixObject¦ (nesne), ¦Core¦ sınıfı (retrieve, commit, log). Dış kütüphane (jar) dosyaları projenin **userlib** klasörüne konur.`,
"Önce 'Mendix'te mümkünse standart aksiyon/Marketplace modülü, yoksa Java action' de."),
        Q("mendix-java-2", 2, "Java action ne zaman tercih edilir, nelere dikkat edilir?",
`- Standart microflow aksiyonlarıyla veya Marketplace modülüyle çözülemeyen işlerde (özel kütüphane, ağır hesaplama, düşük seviyeli işlem).
- Dikkat: **bakım ve sürüm yükseltme** maliyeti; **test**; **context** ve işlem yönetimi (dışarıdan context kullanma); **hata yönetimi** (anlamlı mesaj, log); büyük veri için **bellek/performans**.`),
        Q("mendix-java-3", 3, "Java action'da Mendix nesnesi okuma/yazma ve commit nasıl yapılır? (kavramsal)",
`Parametre olarak gelen **IMendixObject** üzerinden nitelikler okunur/yazılır (¦getValue(context, "Attr")¦, ¦setValue(context, "Attr", değer)¦). Değişiklikler **Core.commit(context, nesne)** ile kalıcı hale gelir. Listeler için **Core.retrieveXPathQuery** ile sorgu yapılabilir. Mümkünse **toplu (batch)** işlem ve doğru **context** kullan.`),
        Q("mendix-java-4", 2, "Java action hataları nasıl ayıklanır?",
`Mendix **Log** (logger) ile mesaj yaz; Studio Pro'dan **Eclipse için dağıtım** yapıp **uzaktan hata ayıklama (remote debug)** ile adım adım ilerle; hataları anlamlı **exception** mesajıyla microflow'a taşı ve microflow'da **error handling** ile ele al.`),
      ],
    },
    {
      id: "sik",
      title: "İnternette sık sorulanlar (çok kaynakta geçenler)",
      questions: [
        Q("sik-1", 2, "HashMap'e aynı anahtarla iki kez değer eklersek ne olur? Null anahtar olur mu?",
`Aynı anahtarla ikinci ¦put¦ **eski değeri ezer** (ve **eski değeri döndürür**); anahtar tekrar etmez. **HashMap bir adet null anahtara** ve birden çok null değere izin verir (**Hashtable/ConcurrentHashMap** vermez).`),
        Q("sik-2", 3, "Nesneyi HashMap'e koydum ama sonra bulamıyorum. Neden olabilir?",
`1. **equals/hashCode override edilmemiş** (veya tutarsız): aynı içerikli nesne farklı kovaya düşer.
2. **Anahtar nesne değiştirilmiş**: hashCode'u değişince eski kovada aranamaz → anahtarlar **immutable** olmalı (String, Integer gibi).
3. hashCode **rastgele/değişken** alanlara bağlı.
Çözüm: equals+hashCode'u **sabit alanlarla** birlikte yaz; anahtar olarak değişmez nesne kullan.`),
        Q("sik-3", 2, "String pool nedir? new String(\"a\") ile \"a\" farkı nedir?",
`**String pool**, aynı değerli string literal'lerin **tek kopyada** tutulduğu bellek alanıdır. ¦"a" == "a"¦ → **true** (aynı havuz nesnesi); ¦new String("a") == "a"¦ → **false** (yeni nesne). İçerik karşılaştırması için **equals**; ¦intern()¦ havuzdaki kopyayı döndürür.`),
        Q("sik-4", 2, "Java 8'den sonra gelen modern özellikler nelerdir?",
`**var** (10, yerel tür çıkarımı), **switch ifadeleri** (14), **text block** (15), **record** (16, değişmez veri sınıfı), **instanceof pattern matching** (16), **sealed class** (17), **virtual thread** (21, hafif iş parçacığı). Kullandığın sürümü ve **LTS** olanı (8, 11, 17, 21) bil.`),
        Q("sik-5", 2, "Checked exception'ı ne zaman kullanırsınız?",
`**Çağıranın makul şekilde kurtarabileceği** hatalar için (dosya yok, ağ hatası → yeniden dene/alternatif); programlama hataları (null, geçersiz argüman) için **unchecked** (RuntimeException). Gereksiz yere her şeyi checked yapmak kodu şişirir.`),
        Q("sik-6", 2, "Özel (custom) exception nasıl yazılır?",
`Uygun sınıftan (**Exception** ya da **RuntimeException**) türeyip anlamlı mesaj ve (gerekirse) **neden (cause)** verirsin:
¦¦¦java
public class YetersizBakiyeException extends Exception {
    public YetersizBakiyeException(String mesaj) { super(mesaj); }
    public YetersizBakiyeException(String mesaj, Throwable neden) { super(mesaj, neden); }
}
¦¦¦
Fırlatırken: ¦throw new YetersizBakiyeException("Bakiye yetersiz");¦`),
      ],
    },
  ],
};
