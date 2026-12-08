import { exercise, md, qz, quizBlock as Qb, reveal } from "./kit";

/** Ünite 5 (Veri Yapıları ve Algoritmalar) ders metinleri. */

export const dsaTemel = md(`
## Big-O: büyüme oranı
Algoritmanın **girdi büyüdükçe** zaman/bellek büyümesini (en kötü durum odaklı) gösterir. Hızlıdan yavaşa: **O(1)** sabit, **O(log n)** (ikili arama), **O(n)** (doğrusal tarama), **O(n log n)** (iyi sıralamalar), **O(n²)** (iç içe döngü), **O(2ⁿ)** (üstel). Sabit ve küçük terimler atılır: ¦3n + 5¦ → O(n).

## Temel veri yapıları
- **Dizi:** ardışık bellek; indeksle erişim **O(1)**, ortaya ekleme/silme **O(n)**.
- **Bağlı liste:** düğümler işaretçilerle bağlı; ekleme/silme (düğüm biliniyorsa) **O(1)**, erişim **O(n)**.
- **Stack (yığın):** **LIFO** — push/pop/peek. Geri alma, fonksiyon çağrı yığını, **parantez kontrolü**, DFS.
- **Queue (kuyruk):** **FIFO** — enqueue/dequeue. Görev kuyruğu, **BFS**.
- **Hash tablosu:** anahtar → hash → kova; ekleme/arama/silme **ortalama O(1)**, en kötü O(n). Çakışma: **chaining** veya **open addressing**.

## Özyineleme ve dinamik programlama
Özyinelemenin iki şartı: **base case** ve **küçülen alt problem** (yoksa stack overflow). Aynı alt problemler tekrar hesaplanıyorsa **memoization / DP**: Fibonacci saf özyineleme O(2ⁿ), DP ile **O(n)**.

## Kendini sına
${Qb("n elemanlı sıralı dizide ikili arama (binary search) karmaşıklığı nedir?", ["O(n)", "O(log n)", "O(n²)", "O(1)"], 1, "Her adımda arama aralığı yarıya iner → O(log n).")}

${Qb("Hash tablosunda arama işleminin ortalama karmaşıklığı nedir?", ["O(n)", "O(log n)", "O(1)", "O(n log n)"], 2, "İyi bir hash fonksiyonuyla ortalama O(1); çok çakışmada O(n)'e yaklaşır.")}

${Qb("Geri alma (undo) ve parantez kontrolü için hangi veri yapısı uygundur?", ["Queue", "Stack", "Heap", "Hash tablosu"], 1, "Son girenin ilk çıkması (LIFO) gereken durumlar yığın ister.")}

${Qb("Bağlı listenin diziye göre dezavantajı hangisidir?", ["Ortaya ekleme O(n)'dir", "İndeksle erişim O(n)'dir", "Boyutu sabittir", "Hiç bellek kullanmaz"], 1, "Bağlı listede n. elemana ulaşmak için düğümleri gezmek gerekir (O(n)).")}

## Alıştırma
${exercise("Dengeli parantez",
`// (), [], {} dengeli mi? Örn. "([]{})" → true, "(]" → false, "((" → false
function dengeli(s) {
}`,
`test("dengeli", () => assert.equal(dengeli("([]{})"), true));
test("yanlış kapanış", () => assert.equal(dengeli("(]"), false));
test("açık kalan", () => assert.equal(dengeli("(("), false));
test("fazla kapanış", () => assert.equal(dengeli("())"), false));
test("boş", () => assert.equal(dengeli(""), true));
test("harfli", () => assert.equal(dengeli("a(b[c]{d})e"), true));`,
"Yığın (dizi) kullan: açanı push et; kapananda yığının tepesi eşleşiyor mu bak ve pop et. Sonunda yığın boş olmalı.",
`function dengeli(s) {
  const eslesme = { ")": "(", "]": "[", "}": "{" };
  const yigin = [];
  for (const c of s) {
    if ("([{".includes(c)) yigin.push(c);
    else if (eslesme[c]) { if (yigin.pop() !== eslesme[c]) return false; }
  }
  return yigin.length === 0;
}`)}

## Özet
**Big-O** (O(1) < O(log n) < O(n) < O(n log n) < O(n²)), **dizi vs bağlı liste**, **stack = LIFO, queue = FIFO**, **hash ortalama O(1)**, özyineleme + DP.
`);

export const dsaAgac = md(`
## Ağaç ve BST
**Ağaç:** düğümler ve ebeveyn–çocuk ilişkisi (kök, yaprak, derinlik). **İkili ağaç:** her düğümün en çok iki çocuğu. **BST:** sol alt ağaç < düğüm < sağ alt ağaç; arama/ekleme/silme **ortalama O(log n)**, ağaç dengesizse (liste gibi) **O(n)**. **AVL / Red-Black** kendini dengeleyen ağaçlardır.

## Gezinti yöntemleri
**Inorder** (sol-kök-sağ; BST'de **sıralı** çıktı), **preorder** (kök-sol-sağ; kopyalama), **postorder** (sol-sağ-kök; silme), **level-order** (seviye seviye; **kuyruk/BFS**).

## Heap
**Heap**, **tam ikili ağaç** özelliğinde, genelde dizide tutulan yapıdır. **Min-heap:** kök en küçük; **max-heap:** kök en büyük. Ekleme ve kökü çıkarma **O(log n)**, kökü okuma **O(1)**, diziden heap kurma **O(n)**. Kullanım: **öncelik kuyruğu**, **heap sort**, "en büyük k eleman". **Heap ≠ BST**: heap'te yalnızca ebeveyn-çocuk sırası vardır.

## Graf: BFS ve DFS
- **BFS:** **kuyruk** ile katman katman; ağırlıksız **en kısa yol**.
- **DFS:** **yığın/özyineleme** ile derine; yol bulma, döngü tespiti, topolojik sıralama.
- İkisi de **O(V + E)**. Temsil: **komşuluk listesi** (seyrek graf) / **komşuluk matrisi** (yoğun graf).

## Kendini sına
${Qb("BST'de inorder gezinti ne verir?", ["Düğümleri seviye seviye", "Değerleri küçükten büyüğe sıralı", "Değerleri büyükten küçüğe", "Yalnızca yaprakları"], 1, "BST'de sol-kök-sağ gezinti sıralı çıktı üretir.")}

${Qb("Min-heap'te kökte hangi eleman bulunur?", ["En büyük", "En küçük", "Ortanca", "Son eklenen"], 1, "Min-heap'te her düğüm çocuklarından küçük/eşit olduğundan kök en küçüktür.")}

${Qb("Ağırlıksız bir grafta en kısa yolu bulmak için hangi gezinti uygundur?", ["DFS", "BFS", "Inorder", "Heap sort"], 1, "BFS katman katman ilerlediği için ilk bulduğu yol en kısadır.")}

${Qb("Dengesiz (liste gibi) bir BST'de arama karmaşıklığı nedir?", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], 2, "Ağaç tek yöne uzarsa her düğüm gezilir: O(n). Dengeli ağaçlar bunu önler.")}

## Alıştırma
${exercise("Ağacın yüksekliği",
`// Düğüm: { deger, sol, sag } (sol/sag null olabilir). Boş ağacın yüksekliği 0, tek düğümün 1.
function yukseklik(dugum) {
}`,
`const yaprak = (d) => ({ deger: d, sol: null, sag: null });
test("boş", () => assert.equal(yukseklik(null), 0));
test("tek düğüm", () => assert.equal(yukseklik(yaprak(1)), 1));
test("üç seviye", () => assert.equal(yukseklik({ deger: 1, sol: { deger: 2, sol: yaprak(4), sag: null }, sag: yaprak(3) }), 3));
test("tek yöne uzayan", () => assert.equal(yukseklik({ deger: 1, sol: null, sag: { deger: 2, sol: null, sag: yaprak(3) } }), 3));`,
"Özyineleme: boşsa 0; değilse 1 + max(sol yüksekliği, sağ yüksekliği).",
`function yukseklik(dugum) {
  if (!dugum) return 0;
  return 1 + Math.max(yukseklik(dugum.sol), yukseklik(dugum.sag));
}`)}

## Özet
**BST** O(log n) (dengeliyse), **inorder = sıralı**, **heap = kök min/max, ekleme O(log n)**, **BFS = kuyruk (en kısa yol)**, **DFS = yığın/özyineleme**.
`);

export const dsaSiralama = md(`
## Sıralama algoritmaları
| Algoritma | Ortalama | En kötü | Kararlı mı? |
|---|---|---|---|
| Bubble | O(n²) | O(n²) | Evet |
| Selection | O(n²) | O(n²) | Hayır |
| Insertion | O(n²) | O(n²) | Evet |
| Merge | O(n log n) | O(n log n) | Evet (ek bellek O(n)) |
| Quick | O(n log n) | O(n²) | Hayır (yerinde) |
| Heap | O(n log n) | O(n log n) | Hayır (yerinde) |

**Kararlı (stable):** eşit anahtarlı öğelerin göreli sırası korunur. **Merge sort:** böl–fethet, ikiye böl, sırala, birleştir. **Quick sort:** pivot seç, küçükleri sola/büyükleri sağa ayır; **en kötü durum** kötü pivot (örn. sıralı dizide). **Heap sort:** diziyi max-heap yap, kökü sona al, tekrarla. **Counting/radix sort:** karşılaştırmasız, belirli veri kısıtlarında O(n + k)'ya yakın. Pratikte yerleşik sıralama (Timsort vb.) çoğu zaman en iyi seçimdir.

## İkili arama
**Sıralı** dizide orta elemanı hedefle karşılaştırıp aralığı yarıya indirir: **O(log n)**.

## Klasik problemler
- **Two Sum:** toplamı hedefe eşit iki sayı → **hash map** ile tek geçiş **O(n)** (kaba kuvvet O(n²)).
- **Parantez kontrolü:** yığın. **Bağlı liste tersleme:** üç işaretçi. **Döngü tespiti:** Floyd (yavaş 1, hızlı 2 adım).
- **Two pointers / sliding window:** dizi-string problemlerinde O(n²)'yi O(n)'e indirir. **FizzBuzz:** önce 15'e bölünme kontrolü.

## Kendini sına
${Qb("Quick sort'un en kötü durum karmaşıklığı nedir?", ["O(n log n)", "O(n²)", "O(n)", "O(log n)"], 1, "Pivot sürekli en küçük/büyük seçilirse (örn. zaten sıralı dizide kötü pivot) O(n²) olur.")}

${Qb("Hangisi kararlı (stable) bir sıralamadır?", ["Quick sort", "Heap sort", "Merge sort", "Selection sort"], 2, "Merge sort kararlıdır (ek bellek O(n) ile).")}

${Qb("Two Sum probleminde O(n) çözüm için ne kullanılır?", ["İç içe iki döngü", "Hash map (gördüğün sayıları sakla)", "Bubble sort", "Özyineleme"], 1, "Her sayı için (hedef − sayı) daha önce görüldü mü diye hash map'te O(1)'de bakılır.")}

## Alıştırma 1
${exercise("İkili arama",
`// Sıralı dizide hedefin indeksini döndür, yoksa -1.
function ikiliArama(a, hedef) {
}`,
`test("bulur", () => assert.equal(ikiliArama([1, 3, 5, 7, 9, 11], 7), 3));
test("ilk eleman", () => assert.equal(ikiliArama([1, 3, 5], 1), 0));
test("son eleman", () => assert.equal(ikiliArama([1, 3, 5], 5), 2));
test("yok", () => assert.equal(ikiliArama([1, 3, 5], 4), -1));
test("boş", () => assert.equal(ikiliArama([], 4), -1));`,
"sol=0, sag=n-1; orta=(sol+sag)>>1; küçükse sağı, büyükse solu daralt.",
`function ikiliArama(a, hedef) {
  let sol = 0, sag = a.length - 1;
  while (sol <= sag) {
    const o = (sol + sag) >> 1;
    if (a[o] === hedef) return o;
    if (a[o] < hedef) sol = o + 1; else sag = o - 1;
  }
  return -1;
}`)}

## Alıştırma 2
${exercise("Two Sum",
`// Toplamı hedefe eşit iki elemanın indekslerini [i, j] (i < j) döndür; yoksa null. O(n) çöz.
function twoSum(a, hedef) {
}`,
`test("örnek", () => assert.deepEqual(twoSum([2, 7, 11, 15], 9), [0, 1]));
test("ortada", () => assert.deepEqual(twoSum([3, 2, 4], 6), [1, 2]));
test("aynı sayı iki kez", () => assert.deepEqual(twoSum([3, 3], 6), [0, 1]));
test("yok", () => assert.equal(twoSum([1, 2, 3], 10), null));`,
"Map kullan: her sayı için aranan = hedef - sayı daha önce görüldüyse [onun indeksi, şimdiki indeks] döndür; değilse sayıyı kaydet.",
`function twoSum(a, hedef) {
  const gorulen = new Map();
  for (let i = 0; i < a.length; i++) {
    const aranan = hedef - a[i];
    if (gorulen.has(aranan)) return [gorulen.get(aranan), i];
    gorulen.set(a[i], i);
  }
  return null;
}`)}

${reveal("Merge sort ile quick sort'u karşılaştır. Hangisini ne zaman seçersin?", "**Merge sort** her durumda O(n log n) ve **kararlı**, ama ek bellek O(n) ister. **Quick sort** ortalama O(n log n), **yerinde** ve pratikte hızlı; ama en kötü O(n²) ve kararlı değil. Kararlılık/öngörülebilir süre gerekiyorsa merge; bellek kısıtlı ve genel amaçlı işte quick (rastgele/medyan pivotla).")}

## Özet
Sıralama tablosunu ve **kararlılık**ı bil; **quick = ortalama n log n / en kötü n²**, **merge = hep n log n / ek bellek**; **ikili arama O(log n) (sıralı dizi)**; **Two Sum = hash map**.
`);

/* ---------------- Konu denemeleri (ünite sonu testleri) ---------------- */

export const quizOop = [
  qz("OOP'nin dört temel ilkesi hangi seçenekte doğru verilmiştir?", ["Kapsülleme, kalıtım, soyutlama, çok biçimlilik", "Derleme, bağlama, çalıştırma, test", "Sınıf, nesne, metot, değişken", "Waterfall, Agile, Scrum, Kanban"], 0, "Encapsulation, Inheritance, Abstraction, Polymorphism."),
  qz("Overloading ve overriding için hangisi doğrudur?", ["Overloading çalışma zamanında, overriding derleme zamanında seçilir", "Overloading derleme zamanında (farklı parametre), overriding çalışma zamanında (alt sınıfta yeniden yazma) çözülür", "İkisi de aynı anlama gelir", "İkisi de sadece interface'lerde kullanılır"], 1, "Overloading: aynı isim farklı parametre. Overriding: alt sınıfta aynı imzayla yeniden yazma."),
  qz("Birbiriyle ilgisiz sınıflara ortak bir yetenek kazandırmak için ne kullanılır?", ["Abstract class", "Interface", "Static alan", "Final sınıf"], 1, "Yetenek (can-do) için interface."),
  qz("Dependency Inversion ilkesi ne der?", ["Her sınıf kendi bağımlılığını new ile üretmeli", "Üst seviye modüller somut sınıflara değil soyutlamalara bağlı olmalı", "Alt sınıflar üst sınıfın yerine geçememeli", "Sınıflar mümkün olduğunca büyük olmalı"], 1, "D = Dependency Inversion: soyutlamaya bağlan, bağımlılığı dışarıdan ver (DI)."),
  qz("'Composition over inheritance' ne anlama gelir?", ["Her şeyi kalıtımla çözmek", "Önce 'has-a' bileşimi düşünmek; kalıtımı yalnızca gerçek 'is-a' durumlarında kullanmak", "Kalıtımın yasak olduğu", "Bileşimin yalnızca Java'da olduğu"], 1, "Bileşim daha esnek ve kırılgan hiyerarşiden kaçınır."),
  qz("SDLC ile STLC için doğru olan hangisidir?", ["İkisi aynıdır", "SDLC tüm geliştirme süreci, STLC yalnızca test aşamalarıdır", "STLC tüm geliştirme süreci, SDLC yalnızca testtir", "SDLC sadece bakımdır"], 1, "STLC, SDLC'nin içindeki test faaliyetleridir."),
  qz("Test piramidinde en çok sayıda bulunması gereken test türü hangisidir?", ["Uçtan uca (E2E) testler", "Birim testleri", "Manuel testler", "Performans testleri"], 1, "Çok sayıda hızlı birim testi tabanı oluşturur."),
  qz("Git'te rebase için hangisi doğrudur?", ["Dalları birleştirip merge commit oluşturur", "Commit'leri başka bir dalın ucuna taşır; doğrusal geçmiş verir, paylaşılan dallarda kullanılmamalıdır", "Uzak depoyu siler", "Sadece commit mesajını değiştirir"], 1, "merge geçmişi korur; rebase doğrusallaştırır (paylaşılan dalda tehlikeli)."),
];

export const quizJs = [
  qz("'5' === 5 ifadesinin sonucu nedir?", ["true", "false", "undefined", "Hata"], 1, "=== tür ve değeri karşılaştırır: string ≠ number."),
  qz("console.log(a); var a = 1; ne yazdırır?", ["1", "undefined", "ReferenceError", "null"], 1, "var hoist edilir ve undefined ile başlar. let olsaydı ReferenceError (TDZ) olurdu."),
  qz("Closure için doğru tanım hangisidir?", ["Fonksiyonun kendi kendini çağırması", "İç fonksiyonun, dış fonksiyon bittikten sonra bile dış kapsam değişkenlerine erişebilmesi", "Bir dosyayı kapatma", "Nesnenin dondurulması"], 1, "Closure iç fonksiyonun dış kapsamı hatırlamasıdır."),
  qz("Event loop'ta hangisi önce çalışır?", ["setTimeout callback'i", "Promise.then callback'i (microtask)", "setInterval", "Hepsi aynı anda"], 1, "Microtask kuyruğu (Promise) macrotask'tan (setTimeout) önce işlenir."),
  qz("[1,2,3].map(x => x * 2) ne döndürür ve orijinal diziye ne olur?", ["[2,4,6] döner; orijinal değişir", "[2,4,6] döner; orijinal değişmez", "undefined döner", "Orijinal [2,4,6] olur"], 1, "map yeni dizi döndürür, orijinali değiştirmez."),
  qz("Tüm promise'lerin sonucunu (başarılı/başarısız fark etmeksizin) beklemek için hangisi kullanılır?", ["Promise.all", "Promise.race", "Promise.allSettled", "Promise.resolve"], 2, "allSettled hepsini bekler ve her birinin durumunu verir."),
  qz("Union tip (string | number) tanımlamak için hangisi doğrudur?", ["Yalnızca interface ile yapılır", "type ile yapılır (interface ile union tanımlanamaz)", "Hiçbiriyle yapılamaz", "Yalnızca enum ile yapılır"], 1, "Union için type kullanılır; interface nesne şekilleri içindir."),
  qz("sessionStorage için doğru olan hangisidir?", ["Tarayıcı kapansa bile kalır", "Sekme/oturum kapanınca silinir", "Her istekte sunucuya gönderilir", "Süresiz saklanır"], 1, "sessionStorage oturum (sekme) boyunca yaşar; localStorage kalıcıdır."),
];

export const quizReact = [
  qz("Virtual DOM'un amacı nedir?", ["Tarayıcıyı hızlandırmak için kodu şifrelemek", "Değişiklikleri bellekte hesaplayıp gerçek DOM'a yalnızca değişen kısımları uygulamak", "CSS yazmak", "Veritabanı bağlantısı kurmak"], 1, "Diffing ile minimum DOM işlemi."),
  qz("Props için doğru olan hangisidir?", ["Bileşende doğrudan değiştirilebilir", "Üstten gelir ve bileşen içinde değiştirilmemelidir (read-only)", "Sadece sayı olabilir", "Sadece class bileşenlerde olur"], 1, "Props salt okunurdur; değişen veri state ile tutulur."),
  qz("Aşağıdakilerden hangisi liste render ederken key olarak İYİ bir seçimdir?", ["Dizi indeksi (sıra değişen listede)", "Rastgele sayı (her render'da yeni)", "Verinin benzersiz kimliği (id)", "Sabit bir metin"], 2, "Kararlı ve benzersiz id key olmalı."),
  qz("Bağımlılık dizisi olmayan useEffect ne zaman çalışır?", ["Yalnızca ilk render", "Her render sonrası", "Hiç çalışmaz", "Yalnızca unmount'ta"], 1, "Dizi verilmezse efekt her render'da çalışır."),
  qz("useMemo ne için kullanılır?", ["Bileşeni silmek", "Pahalı bir hesaplamanın sonucunu bağımlılıklar değişmedikçe saklamak", "Yeni state oluşturmak", "Sayfa yönlendirmek"], 1, "Memoization; gereksiz yeniden hesaplamayı önler."),
  qz("Kardeş bileşenlerin ortak durumu için ne yapılır?", ["Global değişken", "State'i ortak ebeveyne taşımak (lifting state up)", "localStorage", "Her bileşende ayrı kopya"], 1, "State ortak ebeveynde tutulur, props ile aşağı verilir."),
  qz("Error boundary neyi yakalar?", ["Olay işleyicilerdeki hataları", "Alt bileşenlerin render sırasındaki hatalarını", "Asenkron istek hatalarını", "Sunucu hatalarını"], 1, "Render hatalarını yakalar; olay işleyici ve asenkron hataları yakalamaz."),
  qz("Server Component için doğru olan hangisidir?", ["useState kullanabilir", "Tarayıcıda çalışır", "Sunucuda çalışır, tarayıcıya JS göndermez, state/effect kullanamaz", "Sadece mobil içindir"], 2, "Etkileşim gereken kısım Client Component olur."),
];

export const quizJava = [
  qz("JDK, JRE ve JVM ilişkisi için hangisi doğrudur?", ["JVM = JDK + JRE", "JDK = JRE + geliştirme araçları, JRE = JVM + kütüphaneler", "JRE = JDK + IDE", "Hepsi aynıdır"], 1, "JDK ⊃ JRE ⊃ JVM."),
  qz("Java'da String neden immutable'dır?", ["Daha az yer kapladığı için", "Güvenlik, string pool, thread-safety ve hash önbelleği için", "Hızlı olduğu için", "Hiç sebebi yoktur"], 1, "Immutable string havuzda paylaşılabilir ve hash'i sabittir."),
  qz("İki nesnenin içeriğini karşılaştırmak için ne kullanılır?", ["==", "equals()", "this", "instanceof"], 1, "== referans karşılaştırır, equals içerik."),
  qz("equals() override edildiğinde ne yapılmalıdır?", ["Hiçbir şey", "hashCode() de tutarlı şekilde override edilmelidir", "Sınıf final yapılmalıdır", "Sınıf abstract yapılmalıdır"], 1, "Eşit nesnelerin hashCode'u eşit olmalı."),
  qz("HashMap ile ilgili hangisi doğrudur?", ["Null anahtara hiç izin vermez", "Bir adet null anahtara izin verir", "Thread-safe'tir", "Anahtarları sıralı tutar"], 1, "HashMap bir null anahtara izin verir, thread-safe değildir, sıra garantisi yoktur."),
  qz("Checked exception'ın özelliği nedir?", ["Derleyici ele alınmasını zorunlu kılar", "Hiç yakalanmaz", "Sadece RuntimeException'dır", "Performansı düşürür"], 0, "Checked exception'lar try/catch veya throws ile ele alınmalıdır."),
  qz("volatile anahtar kelimesi ne sağlar?", ["Atomik işlem", "Değişken değerinin thread'ler arasında güncel görünmesini", "Değişkenin sabit olmasını", "Hızlı sıralama"], 1, "volatile görünürlük sağlar, atomiklik garantisi vermez."),
  qz("Java'da 'record' hangi sürümle kalıcı özellik oldu?", ["Java 8", "Java 11", "Java 16", "Java 5"], 2, "Record'lar Java 16'da kalıcı hale geldi."),
];

export const quizDsa = [
  qz("O(n log n) hangi algoritmalar için tipik karmaşıklıktır?", ["Bubble sort", "Merge sort ve heap sort", "Doğrusal arama", "Hash tablosunda arama"], 1, "Merge ve heap sort her durumda O(n log n)."),
  qz("Stack hangi sıralama ilkesiyle çalışır?", ["FIFO", "LIFO", "Rastgele", "Sıralı"], 1, "Last In, First Out."),
  qz("Hash tablosunda çakışma (collision) nedir?", ["İki farklı anahtarın aynı kovaya düşmesi", "Tablonun dolması", "Anahtarın silinmesi", "Tablonun sıralanması"], 0, "Çözüm: chaining veya open addressing."),
  qz("Dengesiz bir BST'de en kötü arama süresi nedir?", ["O(log n)", "O(1)", "O(n)", "O(n²)"], 2, "Ağaç listeye dönüşürse O(n)."),
  qz("Max-heap'te kökte ne bulunur?", ["En küçük eleman", "En büyük eleman", "Ortanca", "Rastgele"], 1, "Max-heap'te her düğüm çocuklarından büyük/eşit."),
  qz("Aşağıdakilerden hangisi kararlı (stable) bir sıralama algoritmasıdır?", ["Quick sort", "Heap sort", "Merge sort", "Selection sort"], 2, "Merge sort kararlıdır."),
  qz("BFS hangi veri yapısını kullanır?", ["Stack", "Queue", "Heap", "Hash tablosu"], 1, "BFS kuyrukla katman katman ilerler."),
  qz("Sıralı dizide hedefi O(log n)'de bulmak için ne kullanılır?", ["Doğrusal arama", "İkili arama", "Bubble sort", "DFS"], 1, "Binary search her adımda aralığı yarıya indirir."),
];

/** Genel (karma) deneme: tüm alanlardan 20 soru. */
export const quizKarma = [
  qz("Çalışma zamanı polimorfizmi hangisiyle sağlanır?", ["Overloading", "Overriding", "Static alan", "Constructor"], 1, "Alt sınıfın üst sınıf metodunu yeniden yazması."),
  qz("'Gelişime açık, değişime kapalı' hangi SOLID ilkesidir?", ["Single Responsibility", "Open/Closed", "Interface Segregation", "Liskov"], 1, "O = Open/Closed."),
  qz("Git'te 'pull' neyin birleşimidir?", ["add + commit", "fetch + merge", "push + clone", "branch + merge"], 1, "pull = fetch + merge."),
  qz("Agile için hangisi doğrudur?", ["Tüm gereksinimler baştan sabitlenir", "Kısa iterasyonlar, sürekli geri bildirim, değişime açıklık", "Test en sonda yapılır", "Dokümantasyon yasaktır"], 1, "Agile iteratif ve adaptiftir."),
  qz("typeof null sonucu nedir?", ["null", "undefined", "object", "number"], 2, "Tarihsel bir hata: \"object\"."),
  qz("let ve var farkı için hangisi doğrudur?", ["let fonksiyon kapsamlı, var blok kapsamlı", "let blok kapsamlı, var fonksiyon kapsamlı", "İkisi aynıdır", "var yalnızca sabitler içindir"], 1, "let blok kapsamlı ve TDZ'ye sahiptir."),
  qz("JavaScript'in tek iş parçacıklı olmasına rağmen asenkron çalışabilmesini ne sağlar?", ["Çoklu çekirdek", "Event loop ve Web API'leri", "Her fonksiyonun ayrı thread'i", "Derleyici"], 1, "Event loop kuyruktaki callback'leri yığın boşalınca çalıştırır."),
  qz("Aşağıdakilerden hangisi diziyi yerinde DEĞİŞTİRİR?", ["map", "filter", "reverse", "slice"], 2, "reverse ve sort diziyi değiştirir."),
  qz("TypeScript için hangisi doğrudur?", ["Tarayıcı doğrudan çalıştırır", "JavaScript'e derlenir; tipler çalışma zamanında yoktur", "JavaScript'ten bağımsız bir çalışma ortamıdır", "Sadece Node.js'te çalışır"], 1, "Tipler derleme zamanı içindir."),
  qz("React hakkında hangisi doğrudur?", ["Bir veritabanıdır", "Bileşen tabanlı arayüz kütüphanesidir", "Bir programlama dilidir", "Sadece mobil için"], 1, "React JavaScript ile yazılmış arayüz kütüphanesidir."),
  qz("State yanlışlıkla doğrudan değiştirilirse (ör. liste.push) ne olur?", ["React yeniden render etmeyebilir", "Her zaman daha hızlı çalışır", "Hata fırlatır", "Hiçbir etkisi olmaz"], 0, "React referans değişimini görmediği için güncellemeyi kaçırabilir; kopya üret."),
  qz("Next.js'te Server Component'in avantajı nedir?", ["Tarayıcıya hiç HTML göndermez", "Tarayıcıya JS göndermeden sunucuda render edilir", "Her zaman daha yavaştır", "Sadece CSS içindir"], 1, "Daha az istemci JS'i, doğrudan veriye erişim."),
  qz("Java'da == ve equals farkı için doğru olan hangisidir?", ["İkisi aynıdır", "== referans, equals içerik karşılaştırır", "equals yalnızca sayılar içindir", "== yalnızca String içindir"], 1, "Nesne karşılaştırmasında içerik için equals."),
  qz("ArrayList'te indeksle erişim karmaşıklığı nedir?", ["O(n)", "O(log n)", "O(1)", "O(n²)"], 2, "Dizi tabanlıdır."),
  qz("Mendix'te Java action nerede çalışır?", ["İstemci tarafında", "Sunucu tarafında (microflow'dan çağrılır)", "Sadece mobil cihazda", "Veritabanı içinde"], 1, "İstemci tarafı için JavaScript action vardır."),
  qz("Big-O sıralaması (hızlıdan yavaşa) hangisidir?", ["O(n²) < O(n) < O(log n)", "O(1) < O(log n) < O(n) < O(n log n) < O(n²)", "O(n) < O(1) < O(n²)", "O(log n) < O(1) < O(n)"], 1, "Sabit < logaritmik < doğrusal < n log n < kare."),
  qz("Parantez dengesi kontrolünde hangi veri yapısı kullanılır?", ["Queue", "Stack", "Heap", "Graf"], 1, "Açanı push, kapananı pop ile eşleştirirsin."),
  qz("Quick sort için doğru olan hangisidir?", ["Her zaman O(n log n)'dir", "Ortalama O(n log n), en kötü O(n²); yerinde sıralar", "Kararlıdır", "Ek bellek O(n) gerektirir"], 1, "Kötü pivot en kötü durumu doğurur."),
  qz("Ağırlıksız grafta en kısa yol için hangi gezinti uygundur?", ["DFS", "BFS", "Inorder", "Preorder"], 1, "BFS katman katman ilerler."),
  qz("Two Sum problemini O(n)'de çözmek için ne kullanılır?", ["İç içe iki döngü", "Hash map", "Quick sort", "Bağlı liste"], 1, "Gördüğün sayıları map'te tutarak tek geçişte çözersin."),
];
