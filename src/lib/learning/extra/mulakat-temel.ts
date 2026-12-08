import { extraModule } from "./builder";
import { web } from "../helpers";
import { md } from "../content/md";
import { reveal } from "./mulakat/kit";
import { jsAsync, jsDiziTs, jsTemel, oopIlkeler, solidSdlc } from "./mulakat/a-oop-js";
import { javaIleri, javaTemel, reactIleri, reactTemel } from "./mulakat/b-react-java";
import { dsaAgac, dsaSiralama, dsaTemel, quizDsa, quizJava, quizJs, quizKarma, quizOop, quizReact } from "./mulakat/c-dsa-quiz";

const dogrulama = md(
  "Bu ders, teknik mülakat hazırlık sayfalarında tekrar eden konulardan ve resmî dokümantasyondaki (MDN, TypeScript Handbook, react.dev, dev.java) tanımlardan derlendi; metinler özgündür. " +
    "Genel hazırlık içeriği resmî kaynak değildir: sürüme bağlı ayrıntılarda (örn. React 19, Java sürüm özellikleri) ilgili resmî dokümana bak.",
);

export const mulakatTemelModule = extraModule({
  id: "ek-mulakat-yazilim-temelleri",
  title: "Yazılım Temelleri — Mülakat Hazırlığı",
  tagline: "OOP, SDLC, JavaScript/TypeScript, React, Java, veri yapıları: anlatım, etkileşimli sorular, konu denemeleri ve karma deneme",
  description:
    "Teknik mülakatlarda sık sorulan temel yazılım konularının tek programda toplanmış hâli. Her derste önce anlatım, sonra etkileşimli sorular ve kodlu alıştırmalar var; her ünite sonunda konu denemesi, en sonda ise tüm alanlardan karma deneme ile pekiştirirsin. Soru-cevap çalışması için Teknik Mülakatlar bölümüne de bak.",
  source: {
    file: "İnternet kaynakları ve mülakat hazırlık derlemesi (kitap yüklemesi yok)",
    author: "Derleme",
    language: "Türkçe",
    readNote: "Hazırlık sayfalarında tekrar eden konular ve resmî dokümantasyon temel alınarak özgün anlatım yazıldı.",
  },
  resources: [
    web("MDN — JavaScript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"),
    web("Modern JavaScript Eğitimi", "https://javascript.info"),
    web("TypeScript El Kitabı", "https://www.typescriptlang.org/docs/handbook/intro.html"),
    web("React — Resmî Doküman", "https://react.dev"),
    web("dev.java — Java Öğren", "https://dev.java/learn/"),
    web("Refactoring.Guru — Tasarım Desenleri", "https://refactoring.guru/design-patterns"),
    web("VisuAlgo — algoritma görselleştirme", "https://visualgo.net"),
    web("Big-O Hile Kâğıdı", "https://www.bigocheatsheet.com"),
  ],
  units: [
    {
      id: "m1",
      title: "1. OOP ve Yazılım Yaşam Döngüsü",
      description: "Dört ilke, polimorfizm, SOLID, tasarım desenleri, SDLC modelleri, Git ve test temelleri.",
      lessons: [
        { id: "mt-oop", title: "OOP: dört ilke ve polimorfizm", summary: "Kapsülleme, kalıtım, soyutlama, polimorfizm; overload/override; interface vs abstract class.", minutes: 30, body: oopIlkeler, verification: dogrulama },
        { id: "mt-solid-sdlc", title: "SOLID, desenler, SDLC, Git ve test", summary: "SOLID, tasarım desenleri, SDLC/STLC, V-Model, merge/rebase, CI/CD, test piramidi.", minutes: 30, body: solidSdlc, verification: dogrulama },
      ],
      quiz: quizOop,
    },
    {
      id: "m2",
      title: "2. JavaScript ve TypeScript",
      description: "Kapsam, hoisting, this, closure, event loop, asenkron yapı, dizi metotları ve TypeScript.",
      lessons: [
        { id: "mt-js-temel", title: "Değişkenler, eşitlik, this", summary: "var/let/const, hoisting, ==/===, null/undefined, truthy/falsy, this ve arrow function.", minutes: 25, body: jsTemel, verification: dogrulama },
        { id: "mt-js-async", title: "Closure, event loop ve asenkron", summary: "Closure, var-döngü tuzağı, tek thread + event loop, Promise ve async/await.", minutes: 30, body: jsAsync, verification: dogrulama },
        { id: "mt-js-dizi-ts", title: "Dizi metotları ve TypeScript", summary: "map/filter/reduce, mutating/non-mutating, TypeScript'in JS'ten farkı, interface/type, generics.", minutes: 30, body: jsDiziTs, verification: dogrulama },
      ],
      quiz: quizJs,
    },
    {
      id: "m3",
      title: "3. React",
      description: "React nedir, JS'ten farkı, virtual DOM, props/state, hooks, performans, state yönetimi, Next.js.",
      lessons: [
        { id: "mt-react-temel", title: "React temelleri ve hooks", summary: "React nedir, JSX, props/state, key, useState/useEffect/useRef, hook kuralları.", minutes: 30, body: reactTemel, verification: dogrulama },
        { id: "mt-react-ileri", title: "Performans, state yönetimi ve Next.js", summary: "memo/useMemo, state yönetimi, reconciliation, error boundary, SSR/Server Components.", minutes: 25, body: reactIleri, verification: dogrulama },
      ],
      quiz: quizReact,
    },
    {
      id: "m4",
      title: "4. Java",
      description: "JVM, String, equals/hashCode, koleksiyonlar, exception, Stream, thread ve Mendix Java action.",
      lessons: [
        { id: "mt-java-temel", title: "JVM, String ve koleksiyonlar", summary: "JDK/JRE/JVM, String immutability, == vs equals, equals/hashCode, HashMap, ArrayList/LinkedList.", minutes: 30, body: javaTemel, verification: dogrulama },
        { id: "mt-java-ileri", title: "Exception, Stream, thread ve Mendix", summary: "Checked/unchecked, try-with-resources, Stream/lambda, eşzamanlılık, Mendix Java action.", minutes: 25, body: javaIleri, verification: dogrulama },
      ],
      quiz: quizJava,
    },
    {
      id: "m5",
      title: "5. Veri Yapıları ve Algoritmalar",
      description: "Big-O, temel veri yapıları, ağaç/heap/graf, sıralama ve arama, klasik mülakat problemleri.",
      lessons: [
        { id: "mt-dsa-temel", title: "Big-O ve temel veri yapıları", summary: "Big-O, dizi/bağlı liste/stack/queue/hash, özyineleme ve DP; parantez alıştırması.", minutes: 30, body: dsaTemel, verification: dogrulama },
        { id: "mt-dsa-agac", title: "Ağaç, heap ve graf", summary: "BST, gezintiler, heap, BFS/DFS; ağaç yüksekliği alıştırması.", minutes: 30, body: dsaAgac, verification: dogrulama },
        { id: "mt-dsa-siralama", title: "Sıralama, arama ve klasik problemler", summary: "Sıralama tablosu, ikili arama, Two Sum; iki kodlu alıştırma.", minutes: 35, body: dsaSiralama, verification: dogrulama },
      ],
      quiz: quizDsa,
    },
    {
      id: "m6",
      title: "6. Pekiştirme: Karma Deneme",
      description: "Tüm alanlardan karışık 20 soru: zayıf kaldığın konuyu burada bul, ilgili derse dön.",
      lessons: [
        {
          id: "mt-karma",
          title: "Nasıl çalışmalı? Karma denemeye hazırlık",
          summary: "Önerilen sıra ve pekiştirme yöntemi; ardından 20 soruluk karma deneme.",
          minutes: 10,
          body: md(`
## Önerilen çalışma sırası
1. Her dersi **anlatım → kendini sına → alıştırma** sırasıyla bitir.
2. Her ünitenin sonundaki **konu denemesini** çöz (geçme sınırı %70).
3. En sonda bu ünitenin **Karma Denemesi**'ni çöz; yanlışlarını **Yanlışlarım** sayfasından tekrar et.
4. **Teknik Mülakatlar → Yazılım Temelleri** bölümünde soru-cevap kartlarıyla sözlü anlatma çalış.

## Mülakat günü
Bilmediğin teknik bir soruda **sesli düşün**: tanımla, benzer bildiğini söyle, nasıl doğrulayacağını belirt. Kod sorusunda önce **basit çözümü**, sonra optimizasyonu anlat.

${reveal("Bu programı bitirdiğinde hangi 5 cümleyi (her alandan 1) rahatça söyleyebilmelisin?", "1) Polimorfizm: aynı çağrı, nesnenin türüne göre farklı davranır (overriding). 2) JavaScript tek thread; asenkronluk event loop ile, önce microtask sonra macrotask. 3) React bir arayüz kütüphanesidir; JS dilin kendisidir. 4) equals ile eşit nesnelerin hashCode'u eşit olmalı. 5) Quick sort ortalama O(n log n), en kötü O(n²); merge sort her zaman O(n log n) ve kararlıdır.")}
`),
          verification: dogrulama,
        },
      ],
      quiz: quizKarma,
    },
  ],
  notIncluded:
    "- Soru-cevap bankası (sözlü anlatma çalışması) bu modülde değil, **Teknik Mülakatlar → Yazılım Temelleri** bölümündedir.\n" +
    "- .NET/C# konuları bilerek eklenmedi.\n" +
    "- Çok derin konular (ileri Java eşzamanlılığı, React Native, sistem tasarımı, gelişmiş dinamik programlama) kapsam dışıdır.",
});
