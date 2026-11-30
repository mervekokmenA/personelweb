import type { ModuleContent } from "./types";

type Bodies = ModuleContent["bodies"];

export const reactBodiesA: Bodies = {
  "html-semantik": {
    body: `## Semantik HTML neden önemli?

Tarayıcı, arama motoru ve ekran okuyucu sayfanın **anlamını** elementlerden okur. \`<div>\` yerine doğru element kullanmak erişilebilirliği, SEO'yu ve klavye davranışını ücretsiz verir.

## Sayfa iskeleti

\`\`\`html
<header>
  <nav aria-label="Ana menü">
    <a href="/">Ürünler</a>
    <a href="/siparisler">Siparişler</a>
  </nav>
</header>
<main>
  <h1>Ürünler</h1>
  <section aria-labelledby="filtre-baslik">
    <h2 id="filtre-baslik">Filtre</h2>
    <form>
      <label for="ara">Ara</label>
      <input id="ara" name="q" type="search" />
      <button type="submit">Ara</button>
    </form>
  </section>
  <table>
    <caption>Ürün listesi</caption>
    <thead><tr><th scope="col">Ad</th><th scope="col">Fiyat</th></tr></thead>
    <tbody><tr><td>Klavye</td><td>1.200 TL</td></tr></tbody>
  </table>
</main>
\`\`\`

## Kurallar

1. Sayfada **tek** \`<h1>\`; başlık seviyeleri atlamadan ilerler.
2. Her form alanının bir \`<label>\`'ı vardır (\`for\`/\`id\` ile).
3. Tıklanabilir şey: gezinme için \`<a>\`, eylem için \`<button>\`. \`<div onclick>\` klavye ile çalışmaz.
4. Tablo veri içindir; yerleşim için kullanılmaz.

## Kendini sına

~~~quiz
Tıklanabilir bir öğe sayfa değiştiriyorsa hangi element kullanılmalıdır?
- <div onclick>
+ <a> (bağlantı)
- <span>
- <p>
> Gezinme için <a>, eylem için <button> kullanılır; <div onclick> klavye ile çalışmaz.
~~~

~~~quiz
Bir form alanını ekran okuyucu ve tıklama için doğru bağlamanın yolu hangisidir?
- Yanına bir <div> koymak
+ <label for> ile input id'sini eşleştirmek
- Yalnızca placeholder yazmak
- title özniteliği
~~~

~~~quiz
Bir sayfada kaç tane <h1> olmalıdır?
+ Tek
- Hiç
- Her bölümde bir
- İstediğin kadar
~~~

~~~reveal
Yerleşim (layout) için neden <table> kullanılmaz?
--- cevap
Tablo, **veri** içindir; ekran okuyucular satır/sütun ilişkisi bekler. Yerleşim için CSS Grid/Flexbox kullanılır; aksi hâlde erişilebilirlik ve duyarlı tasarım bozulur.
~~~

## Alıştırma
Ürün listesi + arama formu sayfasını yalnızca HTML ile yaz. Sonra fareyi bırakıp sadece **Tab, Shift+Tab, Enter, Space** ile bütün sayfayı kullan.`,
    verification: `**Kaynak:** MDN Web Docs ve W3C WAI erişilebilirlik rehberleri ([MDN — Learn web development](https://developer.mozilla.org/en-US/docs/Learn_web_development), [W3C WAI](https://www.w3.org/WAI/fundamentals/accessibility-intro/)). Bu ders bu kaynakların yaygın önerilerini özetler; sürüme bağlı bir iddia içermez.`,
  },
  "css-layout": {
    body: `## Mobile-first yaklaşım

Önce en dar ekran için CSS yaz, sonra \`min-width\` medya sorgularıyla genişlet.

\`\`\`css
:root { --gap: 1rem; --bg: #fff; --fg: #111; }
@media (prefers-color-scheme: dark) { :root { --bg: #111; --fg: #eee; } }

.layout { display: grid; gap: var(--gap); padding: var(--gap); }
@media (min-width: 768px) { .layout { grid-template-columns: 220px 1fr; } }

.cards { display: grid; gap: var(--gap); grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr)); }
\`\`\`

## Flexbox mı, Grid mi?

- **Flexbox**: Tek eksende hizalama (nav çubuğu, buton grubu).
- **Grid**: İki eksenli yerleşim (sayfa iskeleti, kart ızgarası).

## Odak stili

Klavye kullanıcıları için \`:focus-visible\` stilini **silme**, belirgin yap:

\`\`\`css
:focus-visible { outline: 3px solid #4f8; outline-offset: 2px; }
\`\`\`

## Test kırılımları

360 · 768 · 1280 · 1440 px. Yatay kaydırma çıkıyorsa genelde sabit genişlikli bir element vardır (\`max-width: 100%\` ve \`min-width: 0\` kontrol et).

## Kendini sına

~~~quiz
Mobile-first yaklaşımda medya sorguları nasıl yazılır?
- Yalnızca max-width kullanılır
- Masaüstü yazılıp mobil için silinir
- Medya sorgusu kullanılmaz
+ Küçük ekran varsayılan; büyükler için min-width sorgusu eklenir
~~~

~~~quiz
Sayfa iskeleti gibi iki eksenli yerleşim için hangisi uygundur?
- Flexbox
+ CSS Grid
- float
- table
~~~

~~~quiz
:focus-visible ile ilgili doğru yaklaşım hangisidir?
- Tamamen kaldırmak
- Şeffaf yapmak
+ Silmemek, belirgin yapmak
- Yalnızca fareyle göstermek
~~~

~~~quiz
Mobilde yatay kaydırma çıkarsa ilk bakılacak şey nedir?
- Yazı tipi
+ Sabit genişlikli bir öğe
- Sunucu önbelleği
- Renk paleti
~~~

## Alıştırma
Masaüstünde kenar çubuğu + tablo, mobilde çekmece + kart şeklinde değişen bir ürün sayfası yap.`,
    verification: `**Kaynak:** [MDN CSS Grid / Flexbox rehberleri](https://developer.mozilla.org/en-US/docs/Learn_web_development) ve [web.dev Learn CSS](https://web.dev/learn). Kod örnekleri standart CSS'tir.`,
  },
  "js-core": {
    body: `## Neden JS çekirdeği?

React hatalarının çoğu aslında JavaScript kavramlarından gelir: kapsam, referans/değer, kapanış, \`this\`, event loop.

## Kapanış (closure)

\`\`\`js
function sayac() {
  let n = 0;
  return () => ++n;
}
const a = sayac();
a(); a(); // 2
\`\`\`
İç fonksiyon, tanımlandığı kapsamdaki \`n\`'i "hatırlar". React'te bir olay işleyicisinin **eski** bir durumu görmesinin (stale closure) sebebi budur.

## Referans ve değer

\`\`\`js
const a = { x: 1 };
const b = a;      // aynı nesneye referans
b.x = 2;          // a.x de 2 olur
const c = { ...a }; // kopya (sığ)
\`\`\`
React durumunu **değiştirme (mutate)**, yeni nesne üret.

## Event loop

\`\`\`js
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve().then(() => console.log(3));
console.log(4);
// 1, 4, 3, 2
\`\`\`
Mikro görevler (Promise) makro görevlerden (setTimeout) önce çalışır.

## Prototip ve \`this\`
Sınıflar prototip zincirinin sözdizimi şekeridir; ok fonksiyonlar \`this\`'i kapsamdan alır, normal fonksiyonlar çağrılış biçiminden.

## Kendini sına

~~~quiz
¦console.log(1); setTimeout(()=>console.log(2),0); Promise.resolve().then(()=>console.log(3)); console.log(4);¦ çıktı sırası nedir?
- 1, 2, 3, 4
- 1, 3, 4, 2
+ 1, 4, 3, 2
- 4, 3, 2, 1
~~~

~~~quiz
React'te bir olay işleyicisinin eski bir durumu görmesine ne ad verilir?
- Race condition
- Memory leak
+ Stale closure
- Hydration
~~~

~~~quiz
¦const a = {x:1}; const b = a; b.x = 2;¦ sonrası ¦a.x¦ kaçtır?
- 1
- undefined
+ 2
- Hata
~~~

~~~exercise js Memoize
--- başlangıç
function memoize(fn) {
  // Aynı argümanla (tek argüman) tekrar çağrılınca fn'i yeniden çalıştırmadan önceki sonucu döndüren fonksiyon üret
}
--- test
test("sonucu önbelleğe alır", () => {
  let cagri = 0;
  const kare = memoize((x) => { cagri++; return x * x; });
  assert.equal(kare(4), 16);
  assert.equal(kare(4), 16);
  assert.equal(cagri, 1);
});
test("farklı argüman farklı sonuç", () => {
  const f = memoize((x) => x + 1);
  assert.equal(f(1), 2);
  assert.equal(f(2), 3);
});
--- ipucu
Bir Map'i closure içinde tut: önce has(x) kontrol et.
--- çözüm
function memoize(fn) {
  const onbellek = new Map();
  return (x) => {
    if (onbellek.has(x)) return onbellek.get(x);
    const s = fn(x);
    onbellek.set(x, s);
    return s;
  };
}
~~~

## Alıştırma
10 "çıktıyı tahmin et" sorusu yaz (closure, event loop, referans); sonra çalıştırıp doğrula. Bir \`debounce\` ve bir \`memoize\` fonksiyonu yaz.`,
    verification: `**Kaynak:** [javascript.info](https://javascript.info), [MDN — JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript). Kod çıktıları ECMAScript davranışıdır (mikro görev önceliği HTML/ECMAScript spesifikasyonunda tanımlıdır).`,
  },
  "js-es6": {
    body: `## Sık kullanılan ES6+ özellikleri

\`\`\`js
// destructuring + varsayılan değer
const { id, name, price = 0 } = product;
const [first, ...rest] = list;

// spread (değişmez güncelleme)
const updated = { ...product, price: 250 };
const added = [...list, newItem];

// optional chaining + nullish coalescing
const city = customer?.address?.city ?? "Bilinmiyor";
const stock = product.stock ?? 0; // 0 geçerli değerdir; || kullanma!

// dizi yöntemleri
const active = products.filter((p) => p.active);
const total = products.reduce((sum, p) => sum + p.price, 0);
const byStatus = Object.groupBy(orders, (o) => o.status); // yeni ortamlarda
\`\`\`

## async/await

\`\`\`js
async function getProducts() {
  const res = await fetch("/api/products");
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`); // fetch 4xx/5xx'te fırlatmaz!
  return res.json();
}
\`\`\`

## Modüller
\`export\`/\`import\` ile dosyaları bağla; varsayılan ve isimli export farkını bil.

## Kendini sına

~~~quiz
¦product.stock ?? 0¦ ile ¦product.stock || 0¦ arasındaki fark nedir?
- Fark yoktur
- || daha güvenlidir
+ ?? yalnızca null/undefined için yedek verir; || ise 0 gibi geçerli değerleri de yedeğe çevirir
- ?? hata fırlatır
~~~

~~~quiz
fetch'in 404 gibi HTTP hatalarında davranışı nedir?
- Her zaman fırlatır
- Sonsuz bekler
+ Promise'i reddetmez; res.ok kontrol edip hata fırlatmak gerekir
- Otomatik tekrar dener
~~~

~~~quiz
Para hesaplarında neden kuruş (tam sayı) kullanılır?
- Daha az yer kaplar
+ Kayan nokta yuvarlama hatalarını (0.1 + 0.2 !== 0.3) önlemek için
- Veritabanı zorunlu kılar
- Daha hızlıdır
~~~

~~~exercise js Sipariş yardımcıları
--- başlangıç
// Tutarlar kuruş (tam sayı). kalemler: [{ adet, birimFiyat }]
function araToplam(kalemler) {}
function kdv(tutar, oran) {}            // oran 0.20 → Math.round(tutar * oran)
function genelToplam(kalemler, oran) {} // ara toplam + kdv
function durumaGoreGrupla(siparisler) {} // [{ durum }] → { durum: [siparis, ...] }
--- test
const k = [{ adet: 2, birimFiyat: 1000 }, { adet: 1, birimFiyat: 550 }];
test("ara toplam", () => assert.equal(araToplam(k), 2550));
test("kdv", () => assert.equal(kdv(2550, 0.2), 510));
test("genel toplam", () => assert.equal(genelToplam(k, 0.2), 3060));
test("gruplama", () => assert.deepEqual(durumaGoreGrupla([{ id: 1, durum: "A" }, { id: 2, durum: "B" }, { id: 3, durum: "A" }]), { A: [{ id: 1, durum: "A" }, { id: 3, durum: "A" }], B: [{ id: 2, durum: "B" }] }));
--- ipucu
araToplam için reduce; gruplamada boş nesneyle başla ve (g[d] ??= []).push(s) kullan.
--- çözüm
function araToplam(kalemler) { return kalemler.reduce((t, x) => t + x.adet * x.birimFiyat, 0); }
function kdv(tutar, oran) { return Math.round(tutar * oran); }
function genelToplam(kalemler, oran) { const a = araToplam(kalemler); return a + kdv(a, oran); }
function durumaGoreGrupla(siparisler) {
  const g = {};
  for (const s of siparisler) (g[s.durum] ??= []).push(s);
  return g;
}
~~~

## Alıştırma: sipariş yardımcıları
\`order-utils.ts\` yaz: \`calculateSubtotal\`, \`calculateTax\`, \`calculateGrandTotal\`, \`calculateDiscount\`, \`groupOrdersByStatus\`. Para için ondalık hatalarına dikkat: kuruş (minor unit) tamsayı kullan.`,
    verification: `**Kaynak:** [MDN — JavaScript guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide), [javascript.info](https://javascript.info). \`Object.groupBy\` yeni bir özelliktir (ES2024); hedef tarayıcı/Node sürümünü kontrol et.`,
  },
  "dom-http": {
    body: `## DOM ve olaylar

\`\`\`js
const list = document.querySelector("#list");
list.addEventListener("click", (e) => {
  const li = e.target.closest("li");   // olay delegasyonu
  if (li) console.log(li.dataset.id);
});
\`\`\`
Olaylar **yukarı kabarcıklanır (bubbling)**; tek dinleyiciyle çok eleman yönetilir.

## HTTP temelleri

| Kod | Anlam |
|---|---|
| 200 | Başarılı |
| 201 | Oluşturuldu |
| 204 | İçerik yok (silme) |
| 400 | Hatalı istek |
| 401 | Kimlik doğrulanmadı |
| 403 | Yetkisiz |
| 404 | Bulunamadı |
| 409 | Çakışma |
| 422 | Doğrulama hatası |
| 429 | Çok fazla istek |
| 500 | Sunucu hatası |

Yöntemler: GET (oku), POST (oluştur), PUT/PATCH (güncelle), DELETE (sil). GET **güvenli ve idempotent** olmalıdır.

## Kendini sına

~~~quiz
Yeni bir kaynak başarıyla oluşturulduğunda hangi durum kodu döner?
- 200
- 204
- 404
+ 201 Created
~~~

~~~quiz
401 ile 403 arasındaki fark nedir?
- Aynıdır
- 401 sunucu hatasıdır
+ 401: kimlik doğrulanmadı, 403: kimlik var ama yetki yok
- 403 yönlendirmedir
~~~

~~~quiz
Olay delegasyonunda tek dinleyiciyle çok öğeyi yönetmek hangi özelliğe dayanır?
+ Olayın yukarı kabarcıklanması (bubbling)
- Olayın silinmesi
- CSS seçicileri
- Çerezler
~~~

~~~quiz
GET isteği hakkında hangisi doğru olmalıdır?
+ Güvenli ve idempotent olmalıdır
- Veriyi silmelidir
- Her zaman gövde içermelidir
- Yalnızca yazma içindir
~~~

## Alıştırma
Framework kullanmadan fetch ile ürün listesi çek, filtrele ve DOM'a bas. Tarayıcı **Network** sekmesinde isteğin başlıklarını, durum kodunu ve yanıt gövdesini incele.`,
    verification: `**Kaynak:** [MDN — HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) durum kodları ve yöntem semantiği.`,
  },
  "ts-basics": {
    body: `## Temel tipler

\`\`\`ts
type Role = "ADMIN" | "SALES" | "VIEWER";     // literal birleşim
interface User { id: string; name: string; role: Role; email?: string }

function greet(u: User) { return \`Merhaba \${u.name}\`; }
\`\`\`

## unknown vs any

\`any\` tip denetimini kapatır; **yasak** kabul et. Dışarıdan gelen veri için \`unknown\` kullan ve daralt:

\`\`\`ts
function parse(x: unknown) {
  if (typeof x === "string") return x.toUpperCase();
  if (Array.isArray(x)) return x.length;
  throw new Error("Desteklenmeyen tip");
}
\`\`\`

## Daraltma (narrowing)

\`\`\`ts
type Result = { ok: true; data: string } | { ok: false; error: string };
function show(r: Result) {
  if (r.ok) return r.data;   // burada r.data var
  return r.error;
}
\`\`\`

## tsconfig

\`strict: true\`, \`noUncheckedIndexedAccess: true\` (dizi/obje erişimi \`undefined\` olabilir) önerilir.

## Kendini sına

~~~quiz
Dışarıdan gelen veri için ¦any¦ yerine hangisi tercih edilir?
- object
+ unknown (daraltarak kullanılır)
- never
- void
~~~

~~~quiz
Ayrımcı birleşim (¦{ok:true,...} | {ok:false,...}¦) ne kazandırır?
- Daha hızlı kod
- Otomatik test
+ Alana göre tip daraltma ve eksik durumları derleyiciye yakalatma
- Çalışma zamanı doğrulaması
~~~

~~~quiz
¦noUncheckedIndexedAccess¦ ne yapar?
- Dizileri kilitler
- Tipleri siler
- Performansı artırır
+ Dizi/obje indeks erişimini undefined olabilir sayar
~~~

~~~exercise ts Sonucu göster
--- başlangıç
type Sonuc = { ok: true; veri: string } | { ok: false; hata: string };
function goster(s: Sonuc): string {
  // başarılıysa veriyi, değilse "Hata: " + hata döndür
  return "";
}
--- test
test("başarı", () => assert.equal(goster({ ok: true, veri: "merhaba" }), "merhaba"));
test("hata", () => assert.equal(goster({ ok: false, hata: "yok" }), "Hata: yok"));
--- ipucu
if (s.ok) ... ile daralt.
--- çözüm
function goster(s: Sonuc): string {
  if (s.ok) return s.veri;
  return "Hata: " + s.hata;
}
~~~

## Alıştırma
strict + noUncheckedIndexedAccess açıkken küçük bir kuyruk (Queue<T>) sınıfı ve tipli bir event emitter yaz.`,
    verification: `**Kaynak:** [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html). \`noUncheckedIndexedAccess\` TypeScript 4.1'den beri bulunan bir derleyici seçeneğidir.`,
  },
  "ts-generics": {
    body: `## Generic'ler

\`\`\`ts
async function fetchJson<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(String(res.status));
  return res.json() as Promise<T>;   // dikkat: çalışma zamanı doğrulaması yok
}
const products = await fetchJson<Product[]>("/api/products");
\`\`\`

## Yardımcı tipler

\`\`\`ts
type CreateProduct = Omit<Product, "id" | "createdAt">;
type UpdateProduct = Partial<CreateProduct>;
type Dict = Record<string, number>;
\`\`\`

## Generic bileşen

\`\`\`tsx
type Column<T> = { header: string; cell: (row: T) => React.ReactNode };
function Table<T extends { id: string }>({ rows, columns }: { rows: T[]; columns: Column<T>[] }) {
  return (
    <table>
      <thead><tr>{columns.map((c) => <th key={c.header}>{c.header}</th>)}</tr></thead>
      <tbody>{rows.map((r) => <tr key={r.id}>{columns.map((c) => <td key={c.header}>{c.cell(r)}</td>)}</tr>)}</tbody>
    </table>
  );
}
\`\`\`

## Uyarı
\`as Promise<T>\` bir **iddiadır**, doğrulama değildir. Güvenilmeyen veri için Zod (sonraki ders) kullan.

## Kendini sına

~~~quiz
¦as Promise<T>¦ dönüşümü hakkında doğru olan hangisidir?
+ Bir iddiadır; çalışma zamanında doğrulama yapmaz
- Veriyi doğrular
- Hataları yakalar
- Zod ile aynıdır
~~~

~~~quiz
¦Omit<Product, "id" | "createdAt">¦ ne üretir?
+ id ve createdAt dışındaki alanlardan oluşan tip
- Yalnızca id ve createdAt
- Tüm alanları isteğe bağlı yapar
- Diziyi tersine çevirir
~~~

~~~quiz
Generic ¦Table<T extends { id: string }>¦ bileşeninin faydası nedir?
+ Farklı veri tipleri için aynı tablo bileşenini tip güvenli yeniden kullanmak
- Daha az bellek
- Sunucu render
- Otomatik sayfalama
~~~

~~~exercise ts Gruplama (generic)
--- başlangıç
function gruplaBy<T>(liste: T[], anahtar: (x: T) => string): Record<string, T[]> {
  return {};
}
--- test
test("gruplar", () => assert.deepEqual(gruplaBy([1, 2, 3, 4], (x) => (x % 2 === 0 ? "cift" : "tek")), { tek: [1, 3], cift: [2, 4] }));
test("boş", () => assert.deepEqual(gruplaBy([], () => "a"), {}));
--- ipucu
Boş nesneyle başla; her eleman için anahtarı hesapla ve dizi yoksa oluştur.
--- çözüm
function gruplaBy<T>(liste: T[], anahtar: (x: T) => string): Record<string, T[]> {
  const g: Record<string, T[]> = {};
  for (const x of liste) (g[anahtar(x)] ??= []).push(x);
  return g;
}
~~~

## Alıştırma
Generic \`Table<T>\` bileşenini ürün ve sipariş listelerinde yeniden kullan.`,
    verification: `**Kaynak:** [TypeScript Handbook — Generics, Utility Types](https://www.typescriptlang.org/docs/handbook/2/generics.html).`,
  },
  "ts-react": {
    body: `## Props ve olaylar

\`\`\`tsx
type ButtonProps = {
  variant?: "primary" | "ghost";
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
};
export function Button({ variant = "primary", ...rest }: ButtonProps) {
  return <button data-variant={variant} {...rest} />;
}
\`\`\`

## Native elementi genişletme

\`\`\`tsx
type InputProps = React.ComponentPropsWithoutRef<"input"> & { label: string };
\`\`\`

## Durumu birleşim tipiyle modelle

\`\`\`ts
type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; data: Product[] };
\`\`\`
Böylece "loading iken data var" gibi imkânsız durumlar tipte ifade edilemez.

## Ref

\`\`\`tsx
const inputRef = useRef<HTMLInputElement>(null);
inputRef.current?.focus();
\`\`\`

## Kendini sına

~~~quiz
Native bir elementin tüm props'larını genişletmek için hangi tip kullanılır?
- HTMLInputElement
+ React.ComponentPropsWithoutRef<"input">
- JSX.Input
- Props<input>
~~~

~~~quiz
loading/error/success durumunu birleşim tipiyle modellemenin faydası nedir?
+ 'loading iken data var' gibi imkânsız durumlar tipte ifade edilemez
- Kod kısalır
- Render hızlanır
- Test gerekmez
~~~

~~~quiz
¦useRef<HTMLInputElement>(null)¦ sonrası güvenli kullanım hangisidir?
- inputRef.focus()
- inputRef.current.focus() her zaman
- inputRef()
+ inputRef.current?.focus()
~~~

## Alıştırma
Bir Button, Input ve Select bileşeni yaz; hepsi native props'u kabul etsin ve erişilebilir etiket zorunlu olsun.`,
    verification: `**Kaynak:** [React — TypeScript ile kullanım](https://react.dev/learn/typescript), [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app).`,
  },
  "ts-runtime": {
    body: `## Tip ≠ doğrulama

TypeScript tipleri **derleme zamanıdır**; sunucudan gelen JSON'u doğrulamaz. Zod ile şema yaz, tipi şemadan türet:

\`\`\`ts
import { z } from "zod";

export const productSchema = z.object({
  id: z.string(),
  name: z.string().trim().min(2).max(120),
  price: z.number().nonnegative(),
  stock: z.number().int().nonnegative(),
});
export type Product = z.infer<typeof productSchema>;

const result = productSchema.safeParse(json);
if (!result.success) {
  console.error(result.error.flatten());
} else {
  const product: Product = result.data;
}
\`\`\`

## Nerede kullanılır?

1. **Form girdileri** (React Hook Form ile resolver).
2. **API yanıtları** (güvenmediğin sınır).
3. **Sunucuda istek gövdesi** (backend'de de tekrar doğrula).

## Kendini sına

~~~quiz
TypeScript tipleri çalışma zamanında neden doğrulama yapmaz?
+ Tipler derleme zamanıdır, çalışırken silinir
- Tipler hiç yoktur
- Yalnızca Node'da silinir
- Zod yasaklar
~~~

~~~quiz
¦z.infer<typeof schema>¦ ne sağlar?
- Şemayı JSON'a çevirir
- Veriyi şifreler
+ Şemadan TypeScript tipini türetir
- İstek atar
~~~

~~~quiz
Zod doğrulaması nerelerde yapılmalıdır?
- Yalnızca CSS'te
- Hiçbir yerde
- Sadece veritabanında
+ Form girdileri, API yanıtları ve sunucuda istek gövdesi
~~~

## Alıştırma
Bir API yanıtını Zod ile doğrula; alan adı değiştiğinde (örn. \`price → unitPrice\`) uygulamanın anlamlı bir hata verdiğini göster.`,
    verification: `**Kaynak:** [Zod dokümantasyonu](https://zod.dev) — \`z.infer\`, \`safeParse\`.`,
  },
  "react-thinking": {
    body: `## React'te düşünmek (5 adım)

1. **UI'ı bileşen hiyerarşisine böl** (tek sorumluluk).
2. **Statik sürüm yaz** (durum olmadan, props ile).
3. **Minimal durum** belirle (türetilebilen veriyi durumda tutma).
4. **Durumun sahibini seç** (ortak üst bileşen — "lifting state up").
5. **Ters veri akışı** ekle (alt bileşen olayla üste haber verir).

## Örnek

\`\`\`tsx
function ProductPage({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [onlyActive, setOnlyActive] = useState(false);

  // Türetilmiş değer: durumda tutma, render sırasında hesapla.
  const visible = products.filter(
    (p) => p.name.toLowerCase().includes(query.toLowerCase()) && (!onlyActive || p.active),
  );

  return (
    <>
      <Filters query={query} onQuery={setQuery} onlyActive={onlyActive} onOnlyActive={setOnlyActive} />
      <ProductTable rows={visible} />
    </>
  );
}
\`\`\`

## Kurallar
- Props **salt okunurdur**.
- Render **saf** olmalıdır: aynı props/state → aynı çıktı; render içinde veri çekme veya DOM değiştirme yok.
- Listede \`key\` kalıcı ve benzersiz kimlik olmalı (dizi indeksi değil).

## Kendini sına

~~~quiz
'React'te düşünmek' adımlarından 'durumun sahibini seç' neyi ifade eder?
+ Durumu kullanan bileşenlerin ortak üst bileşenine taşımak (lifting state up)
- Durumu global yapmak
- Durumu silmek
- Sunucuya taşımak
~~~

~~~quiz
Türetilebilen bir değeri (ör. filtrelenmiş liste) nerede hesaplamalısın?
- useEffect içinde state'e yazarak
- Veritabanında
- localStorage'da
+ Render sırasında; durumda tutmadan
~~~

~~~quiz
Listede key için en uygun değer nedir?
- Dizi indeksi
+ Kalıcı ve benzersiz kimlik (id)
- Math.random()
- Başlık metni
~~~

~~~reveal
Render fonksiyonunun 'saf' olması ne demektir ve neden önemlidir?
--- cevap
Aynı props/state ile her zaman aynı çıktıyı üretir; render içinde veri çekme, DOM değiştirme gibi yan etkiler yoktur. React, bileşenleri istediği zaman yeniden çalıştırabilir; saf olmayan render beklenmedik davranışa yol açar.
~~~

## Alıştırma
react.dev "Thinking in React" örneğini kendi alanında (ürün listesi) baştan kur.`,
    verification: `**Kaynak:** [react.dev — Thinking in React](https://react.dev/learn/thinking-in-react). Adımlar resmi dokümantasyondan özetlenmiştir.`,
  },
  "react-state": {
    body: `## useState

\`\`\`tsx
const [count, setCount] = useState(0);
setCount((c) => c + 1);   // önceki değere bağlıysa fonksiyonel güncelleme
\`\`\`

## Durum tasarımı ilkeleri
1. Aynı bilgiyi **iki yerde** tutma.
2. Türetilebilen değeri durumda tutma.
3. Çelişen durumları (isLoading + isError aynı anda) birleşim tipiyle önle.
4. Derin iç içe nesne yerine düz yapı.

## useReducer

Birbirine bağlı çok geçişli durumda reducer daha okunur ve test edilebilirdir:

\`\`\`tsx
type Action = { type: "add"; item: Item } | { type: "remove"; id: string } | { type: "clear" };
function reducer(state: Item[], action: Action): Item[] {
  switch (action.type) {
    case "add": return [...state, action.item];
    case "remove": return state.filter((i) => i.id !== action.id);
    case "clear": return [];
  }
}
const [items, dispatch] = useReducer(reducer, []);
\`\`\`

## Değişmezlik
\`state.push(x)\` yapma; yeni dizi/nesne üret. Aksi hâlde React değişikliği fark etmeyebilir.

## Kendini sına

~~~quiz
Önceki değere bağlı güncellemede hangisi doğrudur?
- setCount(count + 1) iki kez
- count++
+ setCount((c) => c + 1)
- count = count + 1
~~~

~~~quiz
State'i doğrudan değiştirmek (¦state.push(x)¦) neden sorunludur?
+ React yeni referans görmediği için yeniden render etmeyebilir
- Daha yavaştır
- TypeScript hata verir
- Hook kuralını bozar
~~~

~~~quiz
Birbirine bağlı çok geçişli durumda hangi hook daha uygundur?
- useId
- useRef
+ useReducer
- useLayoutEffect
~~~

~~~exercise js Sepet reducer
--- başlangıç
function sepetReducer(state, action) {
  // action.type: "ekle" (action.urun {id, ad}) → adet 1 ile ekler, varsa adedi artırır
  //              "cikar" (action.id) → ürünü kaldırır
  //              "temizle" → []
  // state: [{ id, ad, adet }] (değiştirmeden yeni dizi döndür)
  return state;
}
--- test
const u = { id: "a", ad: "Klavye" };
test("ekle", () => assert.deepEqual(sepetReducer([], { type: "ekle", urun: u }), [{ id: "a", ad: "Klavye", adet: 1 }]));
test("aynı ürünü artırır", () => assert.deepEqual(sepetReducer([{ id: "a", ad: "Klavye", adet: 1 }], { type: "ekle", urun: u }), [{ id: "a", ad: "Klavye", adet: 2 }]));
test("çıkar", () => assert.deepEqual(sepetReducer([{ id: "a", ad: "K", adet: 1 }], { type: "cikar", id: "a" }), []));
test("temizle", () => assert.deepEqual(sepetReducer([{ id: "a", ad: "K", adet: 1 }], { type: "temizle" }), []));
test("değişmezlik", () => { const s = [{ id: "a", ad: "K", adet: 1 }]; sepetReducer(s, { type: "ekle", urun: u }); assert.equal(s[0].adet, 1); });
--- ipucu
map ile adedi artırırken yeni nesne üret: { ...x, adet: x.adet + 1 }.
--- çözüm
function sepetReducer(state, action) {
  switch (action.type) {
    case "ekle": {
      const var_ = state.some((x) => x.id === action.urun.id);
      if (var_) return state.map((x) => (x.id === action.urun.id ? { ...x, adet: x.adet + 1 } : x));
      return [...state, { ...action.urun, adet: 1 }];
    }
    case "cikar": return state.filter((x) => x.id !== action.id);
    case "temizle": return [];
    default: return state;
  }
}
~~~

## Alıştırma
Sepet mantığını (ekle, çıkar, adet değiştir, temizle) reducer olarak yaz ve Vitest ile test et.`,
    verification: `**Kaynak:** [react.dev — State: A Component's Memory](https://react.dev/learn/state-a-components-memory) ve [Extracting State Logic into a Reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer).`,
  },
  "react-effects": {
    body: `## Efekt nedir?

\`useEffect\`, React **dışındaki** bir sistemle (tarayıcı API'si, ağ, zamanlayıcı, üçüncü parti widget) senkronizasyon içindir.

\`\`\`tsx
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);   // temizleme
}, []);
\`\`\`

## "Efekte ihtiyacın olmayabilir"

Şu durumlarda efekt **yanlıştır**:
- Prop/state'ten türetilen veri → render sırasında hesapla.
- Kullanıcı olayına tepki → olay işleyicide yap.
- State'i prop değişince sıfırlamak → \`key\` ver.

\`\`\`tsx
// KÖTÜ
useEffect(() => { setFullName(first + " " + last); }, [first, last]);
// İYİ
const fullName = first + " " + last;
\`\`\`

## Veri çekme
Elle \`useEffect + fetch\` yarış durumlarına (race condition) açıktır; TanStack Query veya framework veri katmanını kullan.

## Strict Mode
Geliştirmede efektler iki kez çalışabilir; temizlemesi doğru yazılmış efekt bundan etkilenmez.

## Kendini sına

~~~quiz
useEffect ne için kullanılmalıdır?
- Türetilen veriyi hesaplamak için
+ React dışındaki bir sistemle (ağ, zamanlayıcı, tarayıcı API'si) senkronizasyon için
- Her olay işleyici için
- State'i sıfırlamak için
~~~

~~~quiz
Prop değişince bir bileşenin state'ini sıfırlamanın doğru yolu nedir?
- useEffect içinde setState
- Sayfayı yenilemek
+ Bileşene o prop'u key olarak vermek
- Global değişken
~~~

~~~quiz
Efektteki temizleme (cleanup) fonksiyonu neden önemlidir?
- Performansı kapatır
- Gerekli değildir
- Yalnızca sunucuda çalışır
+ Zamanlayıcı/abonelik gibi kaynakların sızmasını önler; Strict Mode çift çalıştırmada da doğru çalışır
~~~

~~~reveal
¦useEffect(() => setFullName(first + ' ' + last), [first, last])¦ neden kötü bir kalıptır ve nasıl düzeltilir?
--- cevap
Türetilebilir veri için gereksiz bir ek render ve efekt üretir. Doğrusu: render sırasında ¦const fullName = first + ' ' + last;¦ hesaplamak.
~~~

## Alıştırma
Bir bileşendeki gereksiz efektleri bul; olay işleyiciye veya türetilmiş değere dönüştür.`,
    verification: `**Kaynak:** [react.dev — You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect) ve [Synchronizing with Effects](https://react.dev/learn/synchronizing-with-effects).`,
  },
  "react-hooks-custom": {
    body: `## Özel hook

"use" ile başlayan, başka hook'ları kullanan fonksiyon. Mantığı bileşenden ayırır, paylaşılabilir ve test edilebilir yapar.

\`\`\`tsx
function useDebounce<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}
\`\`\`

## Kompozisyon

Props'u derinlere taşımak yerine **children** ve bileşen kompozisyonu kullan:

\`\`\`tsx
<Card>
  <Card.Header>Başlık</Card.Header>
  <Card.Body>İçerik</Card.Body>
</Card>
\`\`\`

## Context ne zaman?
Tema, oturum kullanıcısı, dil gibi **seyrek değişen** ve çok bileşenin okuduğu veriler için. Sık değişen sunucu verisi için Context yerine veri kütüphanesi kullan.

## Kendini sına

~~~quiz
Özel hook'un adı ne ile başlamalıdır?
- get
- hook
- custom
+ use
~~~

~~~quiz
Context ne tür veri için uygundur?
- Sık değişen sunucu verisi
+ Seyrek değişen, çok bileşenin okuduğu veri (tema, kullanıcı, dil)
- Büyük listeler
- Form girdileri
~~~

~~~quiz
Props'u derinlere taşımak yerine ne kullanılabilir?
- Global değişkenler
+ children ve bileşen kompozisyonu
- eval
- Çerezler
~~~

## Alıştırma
\`useLocalStorage\`, \`useDebounce\`, \`useMediaQuery\` hook'larını yaz ve React Testing Library \`renderHook\` ile test et.`,
    verification: `**Kaynak:** [react.dev — Reusing Logic with Custom Hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) ve [Passing Data Deeply with Context](https://react.dev/learn/passing-data-deeply-with-context).`,
  },
  "react-forms": {
    body: `## React Hook Form + Zod

\`\`\`tsx
const schema = z.object({
  name: z.string().min(2, "En az 2 karakter"),
  price: z.coerce.number().nonnegative(),
});
type Values = z.infer<typeof schema>;

function ProductForm({ onSubmit }: { onSubmit: (v: Values) => void }) {
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<Values>({ resolver: zodResolver(schema) });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <label htmlFor="name">Ad</label>
      <input id="name" aria-invalid={!!errors.name} aria-describedby="name-err" {...register("name")} />
      <p id="name-err" role="alert">{errors.name?.message}</p>
      <button disabled={isSubmitting}>Kaydet</button>
    </form>
  );
}
\`\`\`

## React 19 form eylemleri

\`\`\`tsx
function Rename({ action }: { action: (fd: FormData) => Promise<void> }) {
  const [state, formAction, pending] = useActionState(async (_prev: string | null, fd: FormData) => {
    try { await action(fd); return null; } catch { return "Kaydedilemedi"; }
  }, null);
  return (
    <form action={formAction}>
      <input name="title" />
      <button disabled={pending}>Kaydet</button>
      {state && <p role="alert">{state}</p>}
    </form>
  );
}
\`\`\`
\`useOptimistic\` ile sunucu yanıtı gelmeden arayüzü iyimser güncelleyebilirsin.

## Erişilebilirlik
Etiket, hata mesajı ilişkisi (\`aria-describedby\`), \`role="alert"\`, klavye ile gönderim.

## Kendini sına

~~~quiz
React Hook Form ile Zod birlikte ne sağlar?
- Sunucu render
- Önbellekleme
- Stil
+ Tek kaynaktan hem doğrulama kuralları hem TypeScript tipi
~~~

~~~quiz
Form hata mesajını ekran okuyucuya duyurmak için hangi öznitelik kullanılır?
+ role="alert" (ve aria-describedby/aria-invalid)
- tabindex=-1
- hidden
- title
~~~

~~~quiz
¦useActionState¦ hangi üç değeri döndürür?
- [ref, set, get]
+ [durum, eylem, bekliyor]
- [veri, hata]
- [state, dispatch]
~~~

## Alıştırma
Ürün oluşturma formu: Zod şeması, hata mesajları, erişilebilir etiketler, gönderim durumu.`,
    verification: `**Kaynak:** [React Hook Form](https://react-hook-form.com), [Zod](https://zod.dev), [react.dev — useActionState](https://react.dev/reference/react/useActionState), [useOptimistic](https://react.dev/reference/react/useOptimistic). Bu API'ler React 19'da stabildir; sürümünü kontrol et.`,
  },
  "react-suspense": {
    body: `## Suspense ve lazy

\`\`\`tsx
const Reports = lazy(() => import("./Reports"));

<Suspense fallback={<Skeleton />}>
  <Reports />
</Suspense>
\`\`\`
Rota veya ağır bileşenleri lazy yükleyerek ilk paketi küçültürsün.

## Error Boundary

Render sırasında fırlatılan hatayı yakalar (olay işleyici ve async hatalar hariç):

\`\`\`tsx
<ErrorBoundary fallback={<p>Bir şeyler ters gitti.</p>}>
  <Reports />
</ErrorBoundary>
\`\`\`
(\`react-error-boundary\` paketi yaygındır.)

## use()

React 19'da \`use(promise)\` bir Promise'i render içinde okur; Suspense ile birlikte çalışır. Promise'i render içinde **yeniden oluşturma** — üst bileşenden/önbellekten ver.

## Geçişler

\`\`\`tsx
const [isPending, startTransition] = useTransition();
startTransition(() => setTab("raporlar")); // acil olmayan güncelleme
\`\`\`
Arayüz donmadan yeni ekran hazırlanır.

## Kendini sına

~~~quiz
Error Boundary neyi yakalar?
- Tüm async hataları
- Yalnızca ağ hatalarını
- Hiçbirini
+ Render sırasında fırlatılan hataları (olay işleyici ve async hatalar hariç)
~~~

~~~quiz
¦startTransition¦ ne için kullanılır?
- Veritabanı işlemleri için
+ Acil olmayan güncellemeleri arayüzü dondurmadan yapmak için
- Sunucu başlatmak için
- Hata yakalamak için
~~~

~~~quiz
React.lazy + Suspense'in faydası nedir?
+ Ağır bileşenleri gerektiğinde yükleyip ilk paketi küçültmek
- Hataları gizlemek
- State'i silmek
- Stil yüklemek
~~~

## Alıştırma
Raporlar rotasını lazy yükle; fallback skeleton + hata sınırı ekle; ağ yavaşlatma ile deneyimi test et.`,
    verification: `**Kaynak:** [react.dev — Suspense](https://react.dev/reference/react/Suspense), [lazy](https://react.dev/reference/react/lazy), [use](https://react.dev/reference/react/use), [useTransition](https://react.dev/reference/react/useTransition).`,
  },
  "react-perf-basics": {
    body: `## Önce ölç

React DevTools **Profiler** ve tarayıcı Performance sekmesi ile "yavaş" olanı bul; tahminle optimize etme.

## Neden yeniden render olur?
Bir bileşen render olur: kendi durumu değişince, ebeveyni render olunca, kullandığı context değişince.

## Araçlar

- **memo / useMemo / useCallback**: Yalnızca ölçülmüş bir sorun varsa. Yanlış kullanımda karmaşıklık artar, kazanç yok.
- **React Compiler**: Bileşenleri derleme zamanında otomatik memoize edebilen derleyici; kodu doğru "saf" yazmak onun ön koşuludur.
- **Liste**: Sayfalama; çok büyük listede sanallaştırma (ör. TanStack Virtual).
- **Debounce**: Arama girdisinde istek sayısını azalt.

## Deney
Ürün listesini 100 → 1.000 → 10.000 satırla test et:
1. Önce: Profiler çıktısı, ilk render ve yazma gecikmesi.
2. Sayfalama + debounce + query cache.
3. Gerekirse sanallaştırma.
4. Sonra: aynı ölçümler; README'ye önce/sonra yaz.

## Kendini sına

~~~quiz
Performans optimizasyonunda ilk adım nedir?
- Her şeyi memoize etmek
+ Önce ölçmek (Profiler / Performance sekmesi)
- Tahminle kod değiştirmek
- Kütüphane eklemek
~~~

~~~quiz
Bir bileşen hangi durumlarda yeniden render olur?
- Yalnızca prop değişince
- Hiç olmaz
+ Kendi state'i, ebeveyni veya kullandığı context değiştiğinde
- Her saniye
~~~

~~~quiz
memo/useMemo/useCallback ne zaman kullanılmalıdır?
+ Ölçülmüş bir performans sorunu varsa
- Her bileşende
- Hiç
- Sadece sınıf bileşenlerinde
~~~

## Alıştırma
Yukarıdaki deneyi yap; **sayısal** sonuç tablosu çıkar.`,
    verification: `**Kaynak:** [react.dev — Profiler](https://react.dev/reference/react/Profiler), [React Compiler](https://react.dev/learn/react-compiler), [web.dev — Performance](https://web.dev/learn/performance). React Compiler'ın kararlı sürüm durumu ve kurulumu için resmi dokümantasyona bak.`,
  },
  routing: {
    body: `## React Router

\`\`\`tsx
const router = createBrowserRouter([
  { path: "/", element: <Layout />, children: [
    { index: true, element: <Dashboard /> },
    { path: "products", element: <ProductsPage /> },
    { path: "products/:id", element: <ProductDetail /> },
    { path: "orders", lazy: () => import("./orders/routes") },
  ]},
  { path: "/login", element: <Login /> },
  { path: "*", element: <NotFound /> },
]);
\`\`\`

## URL = durum

Filtre ve sayfa bilgisini URL'de tut: yenilemede korunur, link paylaşılır, geri/ileri çalışır.

\`\`\`tsx
const [params, setParams] = useSearchParams();
const status = params.get("status") ?? "ALL";
const page = Number(params.get("page") ?? 1);
\`\`\`

## Koruma

\`\`\`tsx
function RequirePermission({ permission, children }: { permission: string; children: React.ReactNode }) {
  const user = useAuthUser();
  if (!user) return <Navigate to="/login" replace />;
  if (!user.permissions.includes(permission)) return <Navigate to="/403" replace />;
  return children;
}
\`\`\`
**Güvenlik uyarısı:** Arayüz koruması bir güvenlik sınırı değildir; asıl yetkilendirme API'de yapılır.

## Kendini sına

~~~quiz
Filtre ve sayfa bilgisini URL'de tutmanın faydası nedir?
- Daha az kod
- Güvenlik
+ Yenilemede korunur, link paylaşılır, geri/ileri çalışır
- Daha hızlı render
~~~

~~~quiz
Arayüzdeki rota koruması (RequirePermission) hakkında doğru olan nedir?
- Tam güvenlik sağlar
- API kontrolünü gereksiz kılar
- Sadece admin için çalışır
+ Güvenlik sınırı değil, kullanıcı deneyimidir; asıl yetki API'de verilir
~~~

~~~exercise js Arama parametrelerini oku
--- başlangıç
function filtreOku(arama) {
  // arama: "?status=CONFIRMED&page=2" → { status: "CONFIRMED", page: 2 }
  // status yoksa "ALL", page yoksa veya geçersizse 1
}
--- test
test("hepsi var", () => assert.deepEqual(filtreOku("?status=CONFIRMED&page=2"), { status: "CONFIRMED", page: 2 }));
test("varsayılanlar", () => assert.deepEqual(filtreOku(""), { status: "ALL", page: 1 }));
test("geçersiz sayfa", () => assert.deepEqual(filtreOku("?page=abc"), { status: "ALL", page: 1 }));
test("sıfır/negatif sayfa", () => assert.equal(filtreOku("?page=-3").page, 1));
--- ipucu
new URLSearchParams(arama) kullan; Number ile çevirip tam sayı ve >= 1 mi kontrol et.
--- çözüm
function filtreOku(arama) {
  const p = new URLSearchParams(arama);
  const n = Number(p.get("page"));
  return { status: p.get("status") ?? "ALL", page: Number.isInteger(n) && n >= 1 ? n : 1 };
}
~~~

## Alıştırma
Sipariş listesinde \`?status=CONFIRMED&page=2\` filtresini URL ile senkronize et; 403 ve 404 sayfaları ekle.`,
    verification: `**Kaynak:** [React Router dokümantasyonu](https://reactrouter.com). Rota tanımı API'leri sürümler arasında değişebilir (v6/v7); kullandığın sürümün dokümanını esas al.`,
  },
  architecture: {
    body: `## Feature-driven yapı

\`\`\`text
src/
  app/            # provider'lar, router
  components/     # gerçekten ortak UI
  features/
    products/
      api/ components/ hooks/ schemas/ pages/ types.ts
    orders/
    auth/
  lib/            # axios, query client, yardımcılar
\`\`\`

**Neden?** Alan (domain) sınırları korunur; bir feature'daki iş kuralı diğerine sızmaz.

## Katmanlar ve bağımlılık yönü

\`\`\`text
UI → Page → Feature component/hook → Query hook → API servisi → Axios → Backend
\`\`\`
Üst katman alt katmanı bilir; tersi olmaz. UI bileşeni doğrudan \`axios\` çağırmaz.

## Server state ve istemci durumu (client state)

- **Server state** (ürün listesi, siparişler): TanStack Query.
- **arayüz durumu (UI state)** (sidebar açık mı, modal): useState/Zustand.
- Server verisini Zustand'a **kopyalama**.

## ADR (Mimari Karar Kaydı)

Her önemli karar için kısa kayıt:
\`\`\`text
ADR-001: Server state için TanStack Query
Karar: ...  Neden: önbellek, yeniden deneme, invalidation  Sonuç: ...
\`\`\`

## Kendini sına

~~~quiz
Feature-driven yapıda temel fikir nedir?
- Tüm dosyalar tek klasörde
- Her bileşen ayrı repoda
+ Kod, teknik katmana değil özelliğe (features/products...) göre gruplanır
- Yalnızca utils klasörü
~~~

~~~quiz
Sunucudan gelen listeyi Zustand store'a kopyalamak neden kötüdür?
- Zustand listeleri desteklemez
- Daha hızlıdır
+ İkinci bir doğruluk kaynağı oluşur ve senkron dışı kalır
- Güvenlik açığı oluşturur
~~~

~~~quiz
ADR neden yazılır?
+ Mimari kararı, alternatifleri ve gerekçeyi kayda geçirmek için
- Kodu hızlandırmak
- Test yazmak
- Lisans için
~~~

## Alıştırma
Projeni features/ yapısına geçir; 3 ADR yaz (state yönetimi, rota stratejisi, form kütüphanesi).`,
    verification: `Bu ders kurumsal mimari **uygulamalarından derlenmiş bir öneridir**; tek bir resmi standart değildir. Yüklediğin "Enterprise React 19 + Vite" rehberindeki feature-driven yapı ile uyumludur.`,
  },
  styling: {
    body: `## Tailwind CSS

Utility sınıflarıyla stil. Avantaj: tasarım token'larıyla tutarlılık, ölü CSS yok.

\`\`\`tsx
<button className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-black/80 focus-visible:outline-2">
  Kaydet
</button>
\`\`\`

## Koşullu sınıflar

\`\`\`ts
import clsx from "clsx";
import { twMerge } from "tailwind-merge";
export const cn = (...a: Parameters<typeof clsx>) => twMerge(clsx(a));
\`\`\`

## shadcn/ui yaklaşımı

Bileşenleri bir bağımlılık olarak değil, **kendi kod tabanına kopyalayarak** (Radix primitive'leri üzerine) sahiplenirsin; özelleştirmek kolaydır, ama bakımı sana aittir.

## Tasarım sistemi katmanları

1. **Token**: renk, boşluk, tipografi, gölge.
2. **Primitive**: Button, Input, Dialog (erişilebilir davranış).
3. **Bileşen**: Feature'a özgü (ProductTable).

## Kendini sına

~~~quiz
shadcn/ui yaklaşımında bileşenler nasıl kullanılır?
- npm bağımlılığı olarak kilitlenir
- CDN'den yüklenir
- Sunucuda çalışır
+ Kendi kod tabanına kopyalanıp sahiplenilir
~~~

~~~quiz
Tasarım sistemi katmanları hangi sıradadır?
- Bileşen → Token
- Sayfa → Token
+ Token → Primitive → Bileşen
- Primitive → Sayfa
~~~

~~~quiz
¦cn(...)¦ yardımcısı (clsx + tailwind-merge) ne yapar?
+ Koşullu sınıfları birleştirir ve çakışan Tailwind sınıflarını çözer
- CSS'i derler
- Sunucuya gönderir
- Animasyon üretir
~~~

## Alıştırma
Token'lardan (CSS değişkenleri) türeyen açık/koyu tema yap; 5 primitive bileşen oluştur.`,
    verification: `**Kaynak:** [Tailwind CSS dokümantasyonu](https://tailwindcss.com/docs), [shadcn/ui](https://ui.shadcn.com). Tailwind sürümüne göre yapılandırma farklıdır (v4'te CSS tabanlı ayar); kullandığın sürümün dokümanına bak.`,
  },
  a11y: {
    body: `## Erişilebilirlik (a11y) temelleri

1. **Semantik HTML** (button, nav, main, label).
2. **Klavye**: Her şey Tab/Enter/Space/Escape ile kullanılabilir; odak sırası mantıklı; **odak görünür**.
3. **İsimlendirme**: Her etkileşimli elemanın erişilebilir adı vardır (\`aria-label\` ancak görünür metin yoksa).
4. **Renk kontrastı**: Metin için WCAG AA ≥ 4,5:1 (büyük metin ≥ 3:1). Yalnızca renkle durum bildirme.
5. **Modal**: Odak içeri alınır, Escape ile kapanır, kapanınca tetikleyiciye döner (Radix/Headless UI bunu yönetir).
6. **Asenkron geri bildirim**: Toast/yükleme için \`aria-live\`.

## ARIA kuralı
"ARIA kullanmanın ilk kuralı: yerel HTML elemanı varsa onu kullan." Yanlış ARIA, hiç ARIA'dan kötüdür.

## Araçlar
Lighthouse, axe DevTools, ekran okuyucu (NVDA/VoiceOver), yalnızca klavye testi.

## Kendini sına

~~~quiz
ARIA'nın ilk kuralı nedir?
+ Yerel HTML elemanı varsa onu kullan
- Her şeye aria-label ekle
- ARIA hiç kullanılmaz
- role'ü her yere yaz
~~~

~~~quiz
Modal açıldığında odak yönetimi nasıl olmalıdır?
- Odak sayfa başında kalır
- Odak kaybolur
- Önemli değil
+ Odak modala taşınır, Escape ile kapanır, kapanınca tetikleyiciye döner
~~~

~~~quiz
Normal metin için WCAG AA kontrast oranı nedir?
- 2 : 1
- 3 : 1
- 10 : 1
+ 4,5 : 1
~~~

## Alıştırma
Uygulamanı yalnızca klavyeyle kullan; bulduğun 5 sorunu düzelt ve axe raporunu "önce/sonra" kaydet.`,
    verification: `**Kaynak:** [W3C WAI — Accessibility Fundamentals](https://www.w3.org/WAI/fundamentals/accessibility-intro/), [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/). WCAG kontrast eşikleri (AA: 4,5:1 / 3:1) WCAG 2.x standardındadır.`,
  },
};
