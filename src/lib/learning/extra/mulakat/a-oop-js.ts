import { exercise, md, quizBlock as Qb, reveal } from "./kit";

/** Ünite 1 (OOP ve SDLC) ve Ünite 2 (JavaScript ve TypeScript) ders metinleri. */

export const oopIlkeler = md(`
## Nesne ve sınıf
**Sınıf (class)** bir şablondur, **nesne (object)** bu şablondan üretilmiş somut örnektir. Nesne; **veri (nitelik)** ve **davranışı (metot)** bir arada taşır. OOP, yazılımı bu nesnelerin birlikte çalışması olarak kurar.

## Dört temel ilke
- **Encapsulation (kapsülleme):** Veriyi gizle (¦private¦), yalnızca kontrollü metotlarla eriş. Geçersiz duruma düşmeyi engeller.
- **Inheritance (kalıtım):** Alt sınıf, üst sınıfın özelliklerini devralır (kod tekrarı azalır). "is-a" ilişkisi için.
- **Abstraction (soyutlama):** Gereksiz ayrıntıyı gizleyip **ne yaptığını** gösterir (arayüz / abstract sınıf).
- **Polymorphism (çok biçimlilik):** Aynı çağrı, nesnenin gerçek türüne göre farklı davranır.

## Polimorfizm: overloading ve overriding
- **Overloading (derleme zamanı):** Aynı isim, **farklı parametreler**. Derleyici seçer.
- **Overriding (çalışma zamanı):** Alt sınıf, üst sınıfın metodunu **aynı imzayla yeniden yazar**; hangi sürümün çalışacağı nesnenin gerçek türüne göre belirlenir.

~~~ts
abstract class Hayvan { abstract sesCikar(): string }
class Kedi extends Hayvan { sesCikar() { return "Miyav"; } }
class Kopek extends Hayvan { sesCikar() { return "Hav"; } }

const liste: Hayvan[] = [new Kedi(), new Kopek()];
liste.forEach(h => console.log(h.sesCikar())); // Miyav, Hav
~~~
Çağıran kod somut sınıfı bilmez; **yeni bir hayvan eklemek mevcut kodu değiştirmez**.

## Abstract class mı, interface mi?
- **Interface:** İlgisiz sınıflara ortak **yetenek** ("can-do"): Yazdırılabilir, Ödenebilir. Birden çok interface uygulanabilir.
- **Abstract class:** İlgili sınıfların **ortak kod ve durumunu** paylaştığı taban ("is-a"). Genelde tek kalıtım.

## Kalıtım mı, bileşim mi?
**Composition over inheritance:** Önce "has-a" (bileşim) düşün; kalıtım kırılgan hiyerarşi yaratabilir. Kalıtımı yalnızca gerçek "is-a" durumlarında kullan.

## Kendini sına
${Qb("Aşağıdakilerden hangisi çalışma zamanı (run-time) polimorfizmidir?", ["Aynı isimli metodun farklı parametrelerle yazılması (overloading)", "Alt sınıfın üst sınıf metodunu yeniden yazması (overriding)", "Bir alanı private yapmak", "Bir sınıfın birden çok nesnesinin olması"], 1, "Çalışma zamanı polimorfizmi overriding ile sağlanır: hangi metodun çalışacağı nesnenin gerçek türüne göre belirlenir.")}

${Qb("Kapsülleme (encapsulation) neyi sağlar?", ["Kodun daha hızlı çalışmasını", "Verinin dışarıdan doğrudan değiştirilmesini engelleyip kontrollü erişim sunmayı", "Sınıfın birden çok sınıftan miras almasını", "Metotların aynı isimle yazılmasını"], 1, "Veri private tutulur; geçerlilik kontrolü metotlarda yapılır.")}

${Qb("Birbiriyle ilgisiz sınıflara 'ödenebilir' yeteneği kazandırmak için en uygun yapı hangisidir?", ["Abstract class", "Interface", "Static metot", "Constructor"], 1, "Ortak yetenek (can-do) için interface; ortak kod/durum için abstract class tercih edilir.")}

${reveal("Polimorfizmi gerçek bir projeden örnekle anlat. (Sesli, 30 saniye)", `Örnek: **ödeme**. Tek bir ¦Odeme¦ arayüzü; **KrediKarti**, **Havale**, **DijitalCuzdan** bunu uygular. ¦tahsilEt(odeme, tutar)¦ fonksiyonu hangi yöntem olduğunu bilmeden ¦odeme.ode(tutar)¦ çağırır. Yeni yöntem eklemek mevcut kodu değiştirmez (Open/Closed).`)}

## Alıştırma
${exercise("Polimorfizm: şekillerin toplam alanı",
`class Daire {
  constructor(r) { this.r = r; }
  // alan() yaz: Math.PI * r * r
}
class Dikdortgen {
  constructor(en, boy) { this.en = en; this.boy = boy; }
  // alan() yaz: en * boy
}
function toplamAlan(sekiller) {
  // Her şeklin alan() metodunu çağırıp topla (şeklin türünü kontrol etme!)
}`,
`test("dikdörtgen", () => assert.equal(new Dikdortgen(2, 3).alan(), 6));
test("daire", () => assert.equal(Math.round(new Daire(1).alan() * 100), 314));
test("toplam", () => assert.equal(Math.round(toplamAlan([new Dikdortgen(2, 3), new Dikdortgen(1, 4)])), 10));
test("karışık liste", () => assert.equal(Math.round(toplamAlan([new Dikdortgen(1, 1), new Daire(1)]) * 100), 414));`,
"Her sınıfa kendi alan() metodunu yaz; toplamAlan içinde ¦s.alan()¦ çağır. 'if tür === ...' yazmak polimorfizmin amacına aykırıdır.",
`class Daire {
  constructor(r) { this.r = r; }
  alan() { return Math.PI * this.r * this.r; }
}
class Dikdortgen {
  constructor(en, boy) { this.en = en; this.boy = boy; }
  alan() { return this.en * this.boy; }
}
function toplamAlan(sekiller) {
  return sekiller.reduce((t, s) => t + s.alan(), 0);
}`)}

## Özet
4 ilke: **kapsülleme, kalıtım, soyutlama, polimorfizm**. Polimorfizm = aynı çağrı, farklı davranış (overriding). Yetenek için **interface**, ortak kod için **abstract class**; çoğu zaman **kalıtım yerine bileşim**.
`);

export const solidSdlc = md(`
## SOLID
- **S — Single Responsibility:** Bir sınıfın tek değişme nedeni olsun.
- **O — Open/Closed:** Gelişime açık, değişime kapalı: yeni davranış, mevcut kodu değiştirmeden eklenir.
- **L — Liskov Substitution:** Alt sınıf, üst sınıfın yerine davranışı bozmadan kullanılabilmeli.
- **I — Interface Segregation:** Büyük interface yerine küçük, amaca özel interface'ler.
- **D — Dependency Inversion:** Üst seviye modül somut sınıfa değil **soyutlamaya** bağlı olsun (**bağımlılık enjeksiyonu**).

**Düşük coupling, yüksek cohesion:** Modüller birbirine az bağlı, kendi içinde tutarlı olmalı.

## Sık kullanılan tasarım desenleri
**Singleton** (tek örnek), **Factory** (nesne üretimini ayırır), **Strategy** (değiştirilebilir algoritma), **Observer** (olay/abone), **Decorator** (davranış ekler), **Repository** (veri erişimini soyutlar). Desen **problem varsa** kullanılır, süs için değil.

## SDLC: yaşam döngüsü
**Planlama/gereksinim → Analiz → Tasarım → Geliştirme → Test → Dağıtım → Bakım.**
- **Waterfall:** Sıralı; gereksinim sabit ve net projelerde.
- **V-Model:** Her geliştirme aşamasının karşılık gelen testi var (gereksinim↔kabul, tasarım↔sistem/entegrasyon, kod↔birim).
- **Iterative/Spiral:** Küçük parçalar + (spiralde) risk analizi.
- **Agile (Scrum, Kanban):** Kısa iterasyonlar, sürekli geri bildirim, değişime açık.
- **SDLC ↔ STLC:** SDLC tüm geliştirme süreci; STLC yalnızca test aşamaları (analiz → planlama → senaryo → ortam → yürütme → hata raporu → kapanış).

## Git ve test temelleri
- **merge:** İki dalı birleştirir, geçmişi korur (merge commit). **rebase:** Commit'leri başka dalın ucuna taşır, doğrusal geçmiş verir (paylaşılan dallarda kullanma). **pull = fetch + merge.**
- **CI/CD:** Her değişiklikte otomatik derleme + test (CI); başarılı build'in otomatik dağıtımı (CD).
- **Test piramidi:** Çok sayıda hızlı **birim** test, daha az **entegrasyon**, en az **uçtan uca** test. **Regresyon testi:** değişikliğin mevcut işleyişi bozmadığını doğrular.

## Kendini sına
${Qb("'Bir sınıf yalnızca tek bir sorumluluğa sahip olmalı' hangi SOLID ilkesidir?", ["Open/Closed", "Single Responsibility", "Liskov Substitution", "Dependency Inversion"], 1, "S = Single Responsibility.")}

${Qb("V-Model'de 'gereksinim' aşamasının karşılığı olan test hangisidir?", ["Birim testi", "Entegrasyon testi", "Kabul (UAT) testi", "Performans testi"], 2, "V-Model'de gereksinim ↔ kabul testi, kodlama ↔ birim testi eşleşir.")}

${Qb("Git'te 'pull' komutu neyin birleşimidir?", ["add + commit", "fetch + merge", "clone + push", "branch + checkout"], 1, "pull = fetch (indir) + merge (birleştir).")}

${reveal("SDLC ile STLC arasındaki fark nedir? Hangisi hangisinin içindedir?", "**SDLC** yazılımın tüm geliştirme sürecidir (gereksinimden bakıma). **STLC** yalnızca test sürecinin aşamalarıdır ve SDLC'nin **içindeki** test faaliyetlerini düzenler.")}

## Özet
**SOLID** + düşük coupling/yüksek cohesion iyi tasarımın temelidir. **SDLC** modelleri (Waterfall, V, Iterative/Spiral, Agile) projenin doğasına göre seçilir. **Git merge/rebase**, **CI/CD**, **test piramidi** ve **regresyon testi** mülakatın klasik başlıklarıdır.
`);

export const jsTemel = md(`
## var, let, const
- **var:** fonksiyon kapsamlı, hoisting ile başa taşınır (¦undefined¦ ile başlar).
- **let:** blok kapsamlı; tanımdan önce erişim **TDZ (temporal dead zone)** hatası verir.
- **const:** blok kapsamlı, yeniden atanamaz (ama nesne/dizi **içeriği** değişebilir).
Modern kodda varsayılan **const**, gerekirse **let**.

## Eşitlik, null/undefined ve truthy/falsy
- ¦==¦ tür dönüşümü yapar (¦"5" == 5¦ → true); ¦===¦ tür ve değeri karşılaştırır → **=== kullan**.
- **undefined:** değer atanmamış; **null:** bilinçli boş değer. ¦typeof null¦ → "object" (tarihsel hata).
- **Falsy:** ¦false, 0, "", null, undefined, NaN¦. Boş dizi ¦[]¦ ve boş nesne ¦{}¦ **truthy**'dir. ¦NaN === NaN¦ false; ¦Number.isNaN¦ kullan.
- ¦typeof []¦ → "object"; dizi için ¦Array.isArray¦.

## this, arrow function
**this**, fonksiyonun **nasıl çağrıldığına** bağlıdır (nesne metodu, new, call/apply/bind). **Arrow function** kendi this'ini taşımaz; tanımlandığı kapsamın (**lexical**) this'ini kullanır; **new** ile çağrılamaz. ¦call(this, a, b)¦ hemen çağırır; ¦apply¦ argümanları dizi alır; ¦bind¦ çağırmaz, yeni fonksiyon döndürür.

## Kendini sına
${Qb("console.log(typeof null) ne yazdırır?", ["\"null\"", "\"undefined\"", "\"object\"", "\"number\""], 2, "typeof null → \"object\" JavaScript'in bilinen tarihsel hatasıdır.")}

${Qb("Hangisi truthy'dir?", ["0", "\"\"", "[]", "null"], 2, "Boş dizi ve boş nesne truthy'dir; 0, \"\" ve null falsy.")}

${Qb("let ile tanımlanan bir değişkene tanımından önce erişmeye çalışırsak ne olur?", ["undefined döner", "ReferenceError (TDZ) fırlatılır", "0 döner", "Hiçbir şey olmaz"], 1, "let/const hoist edilir ama TDZ nedeniyle tanımdan önce kullanılamaz; var ise undefined döner.")}

${Qb("Arrow function için hangisi doğrudur?", ["Kendi this'ini oluşturur", "new ile çağrılabilir", "Tanımlandığı kapsamın this'ini kullanır", "arguments nesnesi vardır"], 2, "Arrow function lexical this kullanır; kendi this/arguments'ı yoktur ve constructor olamaz.")}

## Alıştırma
${exercise("Güvenli tür bulucu",
`// typeof'un tuzaklarını aş: null için "null", dizi için "array", diğerleri için typeof sonucu.
function tur(x) {
}`,
`test("null", () => assert.equal(tur(null), "null"));
test("dizi", () => assert.equal(tur([1, 2]), "array"));
test("nesne", () => assert.equal(tur({}), "object"));
test("sayı", () => assert.equal(tur(5), "number"));
test("metin", () => assert.equal(tur("a"), "string"));
test("undefined", () => assert.equal(tur(undefined), "undefined"));`,
"Önce x === null, sonra Array.isArray(x) kontrolü; en sonda typeof x.",
`function tur(x) {
  if (x === null) return "null";
  if (Array.isArray(x)) return "array";
  return typeof x;
}`)}

## Özet
**const/let** kullan; **===** ile karşılaştır; **null ≠ undefined**; **typeof**'un tuzaklarını (null, dizi) bil; **this** çağrıya göre belirlenir, **arrow** lexical this kullanır.
`);

export const jsAsync = md(`
## Closure (kapanış)
İç fonksiyon, dış fonksiyon bittikten **sonra bile** dış kapsamdaki değişkenlere erişmeye devam eder. Veri gizleme, sayaç, debounce/throttle ve callback'lerde kullanılır.

~~~js
function sayac() {
  let n = 0;
  return () => ++n;
}
const s = sayac(); s(); // 1
s();                    // 2
~~~

**Klasik tuzak:** ¦var¦ ile döngüde ¦setTimeout¦ → hep aynı sayı:
~~~js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0); // 3 3 3
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j), 0); // 0 1 2
~~~
**var** fonksiyon kapsamlıdır: üç callback aynı ¦i¦'yi paylaşır; çalıştıklarında ¦i = 3¦. **let** her turda yeni bağlama oluşturur.

## JavaScript tek iş parçacıklıdır, ama bloklamaz
Aynı anda **tek çağrı yığını** vardır (single-thread). Asenkron işler (ağ, zamanlayıcı) tarayıcı/Node'un **Web API**'lerinde beklenir; bitince callback **kuyruğa** girer, **event loop** yığın boşalınca kuyruktan alır.
- **Microtask kuyruğu:** Promise ¦then/catch¦, ¦queueMicrotask¦ → **önce** çalışır.
- **Macrotask kuyruğu:** ¦setTimeout¦, ¦setInterval¦, olaylar → sonra.
- Gerçek paralellik için **Web Worker** / Node **worker_threads** (mesajlaşarak).

~~~js
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
console.log(4);
// 1, 4, 3, 2
~~~

## Callback → Promise → async/await
Callback iç içe geçince **callback hell**. **Promise** (pending → fulfilled/rejected) zincirlenir; **async/await** senkron gibi okunur, hata için **try/catch**. **Promise.all** (biri reddedilirse hepsi reddedilir), **allSettled** (hepsini bekler), **race** (ilk biten), **any** (ilk başarılı).

## Kendini sına
${Qb("console.log(1); setTimeout(()=>console.log(2),0); Promise.resolve().then(()=>console.log(3)); console.log(4); çıktısı nedir?", ["1 2 3 4", "1 4 3 2", "1 4 2 3", "4 1 3 2"], 1, "Senkron kod (1, 4) → microtask (3) → macrotask (2).")}

${Qb("JavaScript için hangisi doğrudur?", ["Çok iş parçacıklıdır, aynı anda birçok kod çalışır", "Tek iş parçacıklıdır; asenkronluk event loop ile sağlanır", "Sadece tarayıcıda asenkron çalışır", "Promise'ler ayrı thread'de çalışır"], 1, "JS kodu tek thread'de çalışır; event loop asenkron işleri sıraya koyar. Paralellik için worker gerekir.")}

${Qb("Promise.all içindeki bir promise reddedilirse sonuç ne olur?", ["Diğerleri beklenir, hata yutulur", "Promise.all hemen reddedilir", "Sonuç dizisinde undefined olur", "Hiçbir şey olmaz"], 1, "all, ilk reddedilmede reddedilir. Hepsinin bitmesini ve durumlarını istiyorsan allSettled.")}

${Qb("for (var i=0;i<3;i++) setTimeout(()=>console.log(i),0); çıktısı nedir?", ["0 1 2", "3 3 3", "2 2 2", "undefined ×3"], 1, "var fonksiyon kapsamlı: tüm callback'ler aynı i'yi paylaşır ve çalıştıklarında i = 3'tür. let ile 0 1 2 olurdu.")}

## Alıştırma
${exercise("Closure ile sayaç",
`// Her çağrıldığında 1 artıp yeni değeri döndüren bir fonksiyon döndür.
// İki ayrı sayaç birbirinden bağımsız olmalı.
function sayacOlustur(baslangic = 0) {
}`,
`test("artar", () => { const s = sayacOlustur(); assert.equal(s(), 1); assert.equal(s(), 2); });
test("başlangıç", () => { const s = sayacOlustur(10); assert.equal(s(), 11); });
test("bağımsız", () => { const a = sayacOlustur(), b = sayacOlustur(); a(); a(); assert.equal(b(), 1); });`,
"Dış fonksiyonda bir değişken tut (let n = baslangic); iç fonksiyon ++n döndürsün.",
`function sayacOlustur(baslangic = 0) {
  let n = baslangic;
  return () => ++n;
}`)}

## Özet
**Closure** = iç fonksiyon dış kapsamı hatırlar. **var + setTimeout** tuzağı. **Tek thread + event loop**: önce senkron kod, sonra microtask (Promise), sonra macrotask (setTimeout). **async/await** Promise'in okunabilir hâli.
`);

export const jsDiziTs = md(`
## Dizi metotları
- **map:** her öğeyi dönüştürür, **aynı uzunlukta yeni dizi** döner. **filter:** koşulu sağlayanlardan **yeni dizi**. **reduce:** diziyi **tek değere** indirger (toplam, gruplama). **forEach:** yan etki için, **undefined** döner.
- **find** (ilk öğe), **findIndex** (indeks), **some** (en az biri?), **every** (hepsi?), **includes** (var mı?).
- **Diziyi değiştirenler:** ¦push, pop, shift, unshift, splice, sort, reverse¦. **Değiştirmeyenler:** ¦map, filter, slice, concat¦, spread. Durum yönetiminde (React) değiştirmeyenleri tercih et.
- **Spread/rest/destructuring**, **shallow vs deep copy** (¦{...obj}¦ sığ; ¦structuredClone¦ derin).

~~~js
[1, 2, 3, 4].map(x => x * 2);            // [2, 4, 6, 8]
[1, 2, 3, 4].filter(x => x % 2 === 0);   // [2, 4]
[1, 2, 3, 4].reduce((t, x) => t + x, 0); // 10
~~~

## TypeScript
**TypeScript**, JavaScript'in **statik tip ekleyen üst kümesidir**; JS'e **derlenir** ve tipler silinir. Hatalar **derleme zamanında** yakalanır; editör desteği ve bakım kolaylığı sağlar.
- **interface** (genişler, declaration merging) ↔ **type** (union ¦A | B¦, intersection ¦A & B¦, tuple).
- **any** tip denetimini kapatır; **unknown** kullanmadan önce daraltma ister (güvenli any); **never** hiç gerçekleşmeyen değer.
- **Generics:** ¦function ilk<T>(d: T[]): T | undefined¦ → tip parametreli, yeniden kullanılabilir kod.
- **Utility types:** ¦Partial, Required, Readonly, Pick, Omit, Record¦. **Optional chaining** ¦a?.b¦, **nullish coalescing** ¦x ?? 0¦.
- ¦strict¦ modu (¦strictNullChecks¦, ¦noImplicitAny¦) yeni projelerde açık olmalı.

## Kendini sına
${Qb("map() ile forEach() arasındaki temel fark nedir?", ["map yeni bir dizi döndürür, forEach undefined döndürür", "forEach daha hızlıdır", "map diziyi değiştirir", "İkisi aynıdır"], 0, "map dönüşüm için (yeni dizi), forEach yan etki içindir.")}

${Qb("Hangisi orijinal diziyi DEĞİŞTİRİR?", ["map", "filter", "sort", "slice"], 2, "sort ve reverse diziyi yerinde değiştirir; map/filter/slice yeni dizi döndürür.")}

${Qb("TypeScript için hangisi doğrudur?", ["Tarayıcı TS'yi doğrudan çalıştırır", "JavaScript'e derlenir ve tipler çalışma zamanında yoktur", "JavaScript'ten tamamen farklı bir dildir", "Yalnızca sunucuda kullanılır"], 1, "TS, JS'e derlenir; tipler derleme zamanı denetimi içindir ve silinir.")}

${Qb("any ile unknown arasındaki fark nedir?", ["Fark yoktur", "unknown, kullanılmadan önce tip daraltması ister; any denetimi kapatır", "any daha güvenlidir", "unknown sadece sayılar içindir"], 1, "unknown güvenli bir any'dir: önce typeof/instanceof ile daraltmalısın.")}

## Alıştırma
${exercise("map + filter + reduce",
`// Çift sayıların karelerinin toplamını döndür. Örn. [1,2,3,4] → 4 + 16 = 20
function ciftKareToplami(dizi) {
}`,
`test("örnek", () => assert.equal(ciftKareToplami([1, 2, 3, 4]), 20));
test("çift yok", () => assert.equal(ciftKareToplami([1, 3, 5]), 0));
test("boş", () => assert.equal(ciftKareToplami([]), 0));
test("orijinali bozma", () => { const d = [2, 3]; ciftKareToplami(d); assert.deepEqual(d, [2, 3]); });`,
"filter ile çiftleri seç, map ile karesini al, reduce ile topla (başlangıç 0).",
`function ciftKareToplami(dizi) {
  return dizi.filter(x => x % 2 === 0).map(x => x * x).reduce((t, x) => t + x, 0);
}`)}

## Özet
**map/filter/reduce** yeni değer döndürür (orijinali bozmaz); **sort/splice/push** bozar. **TypeScript** = JS + statik tip, derleme zamanı denetimi; **unknown > any**; **interface/type**, **generics**, **utility types**.
`);
