import { Q, type InterviewTopic } from "./types";

export const javascript: InterviewTopic = {
  id: "javascript",
  group: "Yazılım temelleri",
  title: "JavaScript ve TypeScript",
  description: "Dilin temelleri, closure, this, event loop (tek iş parçacığı), asenkron yapı, dizi metotları (map/filter/reduce) ve TypeScript farkları.",
  categories: [
    {
      id: "temel",
      title: "JavaScript temelleri",
      questions: [
        Q("temel-1", 1, "var, let ve const arasındaki fark nedir?",
`- **var**: **Fonksiyon kapsamlı**, tekrar tanımlanabilir, **hoisting** ile başa taşınır ve **undefined** ile başlar.
- **let**: **Blok kapsamlı**, tekrar tanımlanamaz, değeri değiştirilebilir. Tanımdan önce erişim **TDZ** hatası verir.
- **const**: **Blok kapsamlı**, **yeniden atanamaz**; ama nesne/dizi **içeriği** değişebilir.
Modern kodda **const** varsayılan, gerekirse **let**; **var** kullanılmaz.`),
        Q("temel-2", 1, "Hoisting nedir?",
`Tanımların (değişken/fonksiyon) kapsamın **başına taşınmış gibi** davranmasıdır.
- **var**: Hoist edilir, **undefined** olarak başlar.
- **let/const**: Hoist edilir ama **TDZ** (temporal dead zone) nedeniyle tanımdan önce kullanılamaz.
- **Fonksiyon bildirimi**: Tamamen hoist edilir (tanımdan önce çağrılabilir); **fonksiyon ifadesi / arrow** için değişkenin kuralı geçerlidir.`),
        Q("temel-3", 1, "== ile === farkı nedir?",
`- **==** (gevşek eşitlik): Tür dönüşümü (**coercion**) yaparak karşılaştırır. ¦"5" == 5¦ → true.
- **===** (katı eşitlik): **Tür ve değer** aynı olmalı. ¦"5" === 5¦ → false.
Beklenmedik sonuçlardan kaçınmak için **===** kullan. (¦NaN === NaN¦ → false; **Number.isNaN** kullan.)`),
        Q("temel-4", 1, "null ile undefined farkı nedir?",
`- **undefined**: Değişkene **henüz değer atanmamış** (veya olmayan özellik) — JS'in varsayılanı.
- **null**: **Bilinçli olarak boş** değer atamasıdır.
Not: ¦typeof null¦ → "object" (tarihsel bir hata); ¦null == undefined¦ → true, ¦null === undefined¦ → false.`),
        Q("temel-5", 2, "Closure (kapanış) nedir? Örnek verin.",
`İç fonksiyonun, **dış fonksiyon bittikten sonra bile** dış kapsamdaki değişkenlere erişmeye devam etmesidir.
¦¦¦js
function sayac() {
  let n = 0;
  return () => ++n;      // n'e erişmeye devam eder
}
const s = sayac();
s(); // 1
s(); // 2
¦¦¦
Kullanım: **veri gizleme (private durum)**, fabrika fonksiyonlar, callback'ler, **debounce/throttle**.`,
"Sayaç örneğini yazabilmek yeterli; 'neden n kaybolmuyor?' sorusuna 'iç fonksiyon dış kapsamı tutar' de."),
        Q("temel-6", 2, "this anahtar kelimesi nasıl çalışır? Arrow function farkı?",
`**this**, fonksiyonun **nasıl çağrıldığına** bağlıdır: nesne metodunda o nesne; tek başına çağrıda (strict) **undefined**; **new** ile yeni nesne; **call/apply/bind** ile elle belirlenir.
**Arrow function** kendi **this**'ini taşımaz; tanımlandığı kapsamın (**lexical**) this'ini kullanır. Ayrıca kendi **arguments**'ı yoktur ve **constructor** olarak kullanılamaz.`),
        Q("temel-7", 2, "call, apply ve bind farkı nedir?",
`Üçü de **this**'i elle belirler:
- **call(thisArg, a, b)**: Fonksiyonu hemen çağırır, argümanlar **tek tek**.
- **apply(thisArg, [a, b])**: Hemen çağırır, argümanlar **dizi** olarak.
- **bind(thisArg)**: **Çağırmaz**, this'i sabitlenmiş **yeni fonksiyon** döndürür.`),
        Q("temel-8", 2, "Prototype ve prototype zinciri nedir?",
`Her nesnenin gizli bir **prototype** bağı vardır. Özellik nesnede bulunamazsa JS **zincir boyunca** (nesne → prototype → ... → null) arar. JavaScript'te kalıtım **prototip tabanlıdır**; **class** sözdizimi bunun üstüne yazılmış sözdizimsel şekerdir.`),
        Q("temel-9", 2, "Spread, rest ve destructuring nedir?",
`- **Spread (...)**: Diziyi/nesneyi **açar** (kopyalama, birleştirme): ¦[...a, ...b]¦, ¦{...obj, x: 1}¦.
- **Rest (...)**: Kalan değerleri **toplar**: ¦function f(...args)¦.
- **Destructuring**: Diziden/nesneden değerleri **değişkenlere açar**: ¦const {ad, yas} = kisi¦, ¦const [ilk, ...geri] = liste¦.`),
        Q("temel-10", 2, "Shallow copy ile deep copy farkı nedir? Nasıl yapılır?",
`- **Shallow (sığ)**: Yalnızca ilk seviye kopyalanır; iç içe nesneler **referans** olarak paylaşılır (¦{...obj}¦, **Object.assign**, **slice**).
- **Deep (derin)**: İç içe her şey kopyalanır: **structuredClone(obj)** (modern), ¦JSON.parse(JSON.stringify(obj))¦ (fonksiyon, **Date**, **undefined** kaybolur).`),
        Q("temel-11", 1, "Truthy ve falsy değerler nelerdir?",
`**Falsy**: ¦false, 0, -0, 0n, "", null, undefined, NaN¦. Bunların **dışındaki her şey truthy** (boş dizi **[]** ve boş nesne **{}** dahil!).`),
        Q("temel-12", 2, "Bir değişkenin türünü nasıl kontrol edersiniz? typeof'un tuzakları?",
`**typeof** ile: "number", "string", "boolean", "undefined", "function", "object". Tuzaklar: ¦typeof null¦ → "object", ¦typeof []¦ → "object" (dizi için **Array.isArray**), ¦typeof NaN¦ → "number".`),
      ],
    },
    {
      id: "async",
      title: "Asenkron yapı ve event loop",
      questions: [
        Q("async-1", 1, "JavaScript single-thread (tek iş parçacıklı) mı, multi-thread mi?",
`JavaScript, **tek iş parçacıklı (single-threaded)** çalışır: aynı anda **tek çağrı yığını (call stack)** vardır. Yine de **asenkron** işler (ağ, zamanlayıcı) tarayıcının/Node'un **Web API'leri ve event loop** sayesinde **engellemeden** yürür.
Gerçek paralellik için **Web Worker** (tarayıcı) veya **worker_threads** (Node) kullanılır; bunlar **mesajlaşarak** haberleşir, bellek paylaşmaz. (Motorun kendisi arka planda çoklu thread kullanabilir, ama JS kodun **tek thread**'de çalışır.)`,
"Bu soru gerçekten sorulmuş. 'Tek thread + event loop ile asenkron' cümlesini kur ve Web Worker'ı an."),
        Q("async-2", 2, "Event loop nasıl çalışır? Microtask ile macrotask farkı?",
`Çağrı yığını boşalınca event loop **kuyruktaki** işleri alır.
- **Microtask kuyruğu**: Promise callback'leri (**then/catch**), **queueMicrotask** — **önce** çalışır.
- **Macrotask (task) kuyruğu**: **setTimeout, setInterval**, olay (event) işleyicileri — sonra çalışır.
¦¦¦js
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
console.log(4);
// Çıktı: 1, 4, 3, 2
¦¦¦
Senkron kod → microtask'lar → macrotask sırası.`,
"Bu çıktı sırasını sormak çok yaygın. Neden 3'ün 2'den önce geldiğini 'microtask önceliği' ile açıkla."),
        Q("async-3", 2, "Callback, Promise ve async/await farkı nedir?",
`- **Callback**: Asenkron işe verilen fonksiyon; iç içe geçince **callback hell**.
- **Promise**: Gelecekteki sonucu temsil eder (**pending, fulfilled, rejected**); **then/catch/finally** ile zincirlenir.
- **async/await**: Promise'lerin üstünde, **senkron gibi okunan** sözdizimi; hata için **try/catch**.
¦¦¦js
async function getir() {
  try {
    const r = await fetch("/api/veri");
    if (!r.ok) throw new Error("HTTP " + r.status);
    return await r.json();
  } catch (e) {
    console.error(e);
  }
}
¦¦¦`),
        Q("async-4", 2, "Promise.all, allSettled, race ve any farkı nedir?",
`- **all**: Hepsi başarılı olursa sonuç dizisi; **biri reddedilirse** hemen reddedilir.
- **allSettled**: Hepsinin **bitmesini** bekler, her birinin durumunu verir (hata yutulmaz).
- **race**: **İlk biten** (başarı ya da hata) sonucu belirler.
- **any**: **İlk başarılı** olanı döner; hepsi başarısızsa hata.`),
        Q("async-5", 2, "setTimeout(fn, 0) hemen mi çalışır?",
`Hayır. **Senkron kod ve microtask'lar bittikten sonra**, macrotask kuyruğundan çalışır. Gecikme "en az" anlamındadır, **garanti değildir**.`),
        Q("async-6", 3, "Debounce ve throttle nedir?",
`- **Debounce**: Olay **durduktan X ms sonra** bir kez çalıştırır (arama kutusu).
- **Throttle**: Olayı **X ms'de en fazla bir kez** çalıştırır (scroll, resize).
¦¦¦js
function debounce(fn, ms) {
  let t;
  return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}
¦¦¦
Her ikisi de **closure** kullanır.`),
        Q("async-7", 2, "Event bubbling, capturing ve event delegation nedir?",
`Olay hedefte tetiklendiğinde: **capturing** (yukarıdan aşağı) → hedef → **bubbling** (aşağıdan yukarı, varsayılan).
**Event delegation**: Çok sayıda çocuk öğe için **tek bir dinleyiciyi ebeveyne** koyup ¦event.target¦ ile ayırt etmek. Fayda: daha az dinleyici, **sonradan eklenen** öğelerde de çalışır.`),
      ],
    },
    {
      id: "fonksiyon",
      title: "Dizi metotları ve fonksiyonlar",
      questions: [
        Q("fonksiyon-1", 1, "map() ile filter() farkı nedir?",
`- **map**: Her öğeyi **dönüştürür**, **aynı uzunlukta** yeni dizi döner.
- **filter**: Koşulu sağlayan öğelerden **daha kısa (veya eşit)** yeni dizi döner.
¦¦¦js
const s = [1, 2, 3, 4];
s.map(x => x * 2);        // [2, 4, 6, 8]
s.filter(x => x % 2 === 0); // [2, 4]
¦¦¦
İkisi de **orijinal diziyi değiştirmez**.`,
"map/filter/reduce/forEach farkı çok sorulur; küçük örnekleri ezbere yazabil."),
        Q("fonksiyon-2", 1, "forEach ile map farkı nedir?",
`- **forEach**: Yalnızca **yan etki** için döner, **undefined** döndürür; zincirlenemez.
- **map**: **Yeni dizi** döndürür; dönüşüm için kullanılır.
Sonuç dizisi lazımsa **map**, sadece işlem yapacaksan **forEach**.`),
        Q("fonksiyon-3", 2, "reduce() nasıl çalışır?",
`Diziyi **tek bir değere** indirger: ¦reduce((birikim, eleman) => ..., başlangıç)¦.
¦¦¦js
[1, 2, 3, 4].reduce((toplam, x) => toplam + x, 0); // 10
¦¦¦
Toplam, sayım, gruplama (nesneye dönüştürme) için kullanılır; **başlangıç değerini** vermek güvenlidir.`),
        Q("fonksiyon-4", 2, "find, findIndex, some, every, includes farkları?",
`- **find**: Koşulu sağlayan **ilk öğeyi** döner (yoksa undefined).
- **findIndex**: İlk öğenin **indeksini** (yoksa -1).
- **some**: **En az biri** sağlıyor mu? (boolean)
- **every**: **Hepsi** sağlıyor mu? (boolean)
- **includes**: Değer **var mı**? (boolean)`),
        Q("fonksiyon-5", 2, "Hangi dizi metotları diziyi değiştirir (mutate eder)?",
`**Değiştirenler**: **push, pop, shift, unshift, splice, sort, reverse, fill**.
**Değiştirmeyenler**: **map, filter, slice, concat, reduce**, spread. Durum yönetiminde (örn. React) **değiştirmeyen** yöntemler (veya kopyalayıp **sort**) tercih edilir.`),
        Q("fonksiyon-6", 2, "Arrow function ile normal fonksiyon farkı nedir?",
`Arrow: **kısa sözdizimi**, **lexical this**, kendi **arguments**'ı yok, **new** ile çağrılamaz, **hoist** edilmez (ifade). Normal fonksiyon: kendi **this**'i çağrıya göre, constructor olabilir, bildirim olarak hoist edilir.`),
        Q("fonksiyon-7", 3, "Higher-order function ve pure function nedir?",
`- **Higher-order function**: Başka fonksiyon **alan veya döndüren** fonksiyon (**map**, **filter**, **debounce**).
- **Pure function**: Aynı girdiye **aynı çıktı**, **yan etkisi yok** (dışarıyı değiştirmez). Test edilebilir ve öngörülebilir; React'te bileşenlerin **saf** olması beklenir.`),
        Q("fonksiyon-8", 2, "JSON.stringify ve JSON.parse ne yapar?",
`**stringify**: JS değerini **JSON metnine** çevirir; **parse**: JSON metnini JS değerine. Fonksiyon/undefined/Symbol serileştirilmez; **Date** metne dönüşür. Hatalı JSON'da **parse** hata fırlatır → **try/catch**.`),
        Q("fonksiyon-9", 1, "localStorage, sessionStorage ve cookie farkı nedir?",
`- **localStorage**: Tarayıcıda **kalıcı** (kullanıcı silene kadar), ~5 MB, sunucuya gönderilmez.
- **sessionStorage**: **Sekme/oturum** boyunca, sekme kapanınca silinir.
- **Cookie**: ~4 KB, her istekte **sunucuya gönderilir**, **süre/HttpOnly/Secure** ayarlanabilir. Oturum için güvenli seçenek **HttpOnly** cookie. Hassas veriyi localStorage'da tutma.`),
      ],
    },
    {
      id: "ts",
      title: "TypeScript ve JavaScript ilişkisi",
      questions: [
        Q("ts-1", 1, "JavaScript ile TypeScript farkı nedir?",
`**TypeScript**, JavaScript'in **statik tip** ekleyen **üst kümesidir** (superset). Tarayıcı TS'yi doğrudan çalıştırmaz; **JavaScript'e derlenir (transpile)** ve tipler derleme sonrası silinir.
- **JS**: Dinamik tip, hatalar **çalışma zamanında**.
- **TS**: Tipler **derleme zamanında** denetlenir; hatalar **kod yazarken** yakalanır, editör **otomatik tamamlama** ve refactoring güçlüdür.
Bedel: ek derleme adımı, tip yazma emeği.`,
"Bu soru neredeyse kesin gelir. 'Superset + derleme zamanı tip denetimi' ifadesini kullan."),
        Q("ts-2", 1, "TypeScript'in avantajları nelerdir?",
`Erken hata yakalama, **okunabilir ve kendini belgeleyen** kod, güvenli refactoring, **büyük ekipler/kod tabanlarında** bakım kolaylığı, güçlü IDE desteği.`),
        Q("ts-3", 2, "interface ile type farkı nedir?",
`İkisi de nesne şekli tanımlar.
- **interface**: **extends** ile genişler, **declaration merging** (aynı isimli interface birleşir) destekler; nesne/sınıf sözleşmeleri için.
- **type**: **Union** (¦string | number¦), **intersection**, tuple, kesin değerler gibi **daha esnek** tipler.
Pratik: Nesne şekilleri için **interface**, birleşik/özel tipler için **type**; tutarlı ol.`),
        Q("ts-4", 2, "any, unknown ve never farkı nedir?",
`- **any**: Tip denetimini **kapatır** (kaçın).
- **unknown**: Her değeri alabilir ama kullanmadan önce **tip daraltma (narrowing)** zorunlu → **güvenli** any.
- **never**: Hiçbir zaman gerçekleşmeyen (hep hata fırlatan / sonsuz döngü / tükenmiş union) tip.`),
        Q("ts-5", 2, "Generics nedir? Örnek verin.",
`Tipi **parametre** olarak alıp **yeniden kullanılabilir ve tip güvenli** kod yazmaktır.
¦¦¦ts
function ilk<T>(dizi: T[]): T | undefined {
  return dizi[0];
}
const n = ilk([1, 2, 3]);       // number | undefined
const s = ilk(["a", "b"]);      // string | undefined
¦¦¦`),
        Q("ts-6", 2, "Union, intersection ve tip daraltma (narrowing) nedir?",
`- **Union** (¦A | B¦): A **veya** B.
- **Intersection** (¦A & B¦): A **ve** B özelliklerinin birleşimi.
- **Narrowing**: Koşullarla (**typeof**, **instanceof**, **in**, ayırt edici alan) tipi daraltmak.
¦¦¦ts
function uzunluk(x: string | string[]) {
  return typeof x === "string" ? x.length : x.length; // daraltma
}
¦¦¦`),
        Q("ts-7", 2, "Sık kullanılan utility type'lar nelerdir?",
`**Partial<T>** (hepsi opsiyonel), **Required<T>**, **Readonly<T>**, **Pick<T, K>** (seçilen alanlar), **Omit<T, K>** (hariç alanlar), **Record<K, V>** (anahtar-değer sözlüğü).`),
        Q("ts-8", 3, "TypeScript'te enum ve optional chaining nedir? tsconfig 'strict' ne yapar?",
`- **enum**: Adlandırılmış sabit kümesi (modern kodda çoğu zaman **union literal** tipler tercih edilir).
- **Optional chaining** (¦a?.b?.c¦): Ara değer null/undefined ise **hata vermeden** undefined döner. **Nullish coalescing** (¦x ?? varsayılan¦) yalnızca null/undefined'da varsayılanı kullanır.
- **strict**: Sıkı tip denetimini açar (**strictNullChecks, noImplicitAny** vb.); yeni projelerde **açık** olmalı.`),
      ],
    },
    {
      id: "sik",
      title: "İnternette sık sorulanlar (çok kaynakta geçenler)",
      questions: [
        Q("sik-1", 2, "Döngüde var ile setTimeout kullanınca neden hep aynı sayı çıkıyor? Nasıl düzeltilir?",
`**var** fonksiyon kapsamlıdır: üç callback **aynı i değişkenini** paylaşır; çalıştıklarında döngü bitmiş ve **i = 3** olmuştur.
¦¦¦js
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0); // 3, 3, 3
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j), 0); // 0, 1, 2
¦¦¦
Çözüm: **let** (her turda **yeni bağlama**) ya da callback'i bir **IIFE/closure** içinde sarmak.`,
"Closure sorusunun en sık hâli bu; çıktıyı ve nedenini söyleyebil."),
        Q("sik-2", 2, "İç içe diziyi düzleştirin (flatten). Ve Array.prototype.map'i kendiniz yazın (polyfill).",
`¦¦¦js
// Yerleşik: [1,[2,[3]]].flat(Infinity)   // [1,2,3]
function flatten(a) {
  return a.reduce((r, x) => r.concat(Array.isArray(x) ? flatten(x) : x), []);
}

// map polyfill
Array.prototype.benimMap = function (fn, thisArg) {
  const sonuc = [];
  for (let i = 0; i < this.length; i++) sonuc.push(fn.call(thisArg, this[i], i, this));
  return sonuc;
};
¦¦¦
Mülakatta önce yerleşik çözümü söyle, sonra elle yazılışı anlat.`),
        Q("sik-3", 2, "Veri gizleme (encapsulation) için closure nasıl kullanılır? Modül deseni?",
`Closure ile **private** değişkenler tutulur; yalnızca döndürülen fonksiyonlar bunlara erişir:
¦¦¦js
function hesap(baslangic) {
  let bakiye = baslangic;           // dışarıdan erişilemez
  return {
    yatir: (x) => (bakiye += x),
    bakiye: () => bakiye,
  };
}
¦¦¦
Modern JS'te **ES modülleri** ve **#private alanlar** da aynı amaca hizmet eder.`),
        Q("sik-4", 2, "Callback'ler, event handler'lar ve modüller (import/export, CommonJS) nedir?",
`- **Callback**: Başka fonksiyona geçirilen, sonra çağrılan fonksiyon.
- **Event handler**: Olay (tıklama vb.) olunca çalışan callback.
- **Modül**: Kodu dosyalara bölme. **ES modules** (¦import/export¦, tarayıcı + modern Node) ve **CommonJS** (¦require/module.exports¦, eski Node).`),
      ],
    },
  ],
};
