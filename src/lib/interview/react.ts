import { Q, type InterviewTopic } from "./types";

export const react: InterviewTopic = {
  id: "react",
  group: "Yazılım temelleri",
  title: "React",
  description: "React nedir ve neden kullanılır, JavaScript'ten farkı, bileşenler, props/state, hooks, performans, state yönetimi ve Next.js.",
  categories: [
    {
      id: "temel",
      title: "React temelleri",
      questions: [
        Q("temel-1", 1, "React nedir? Neden kullanılır?",
`**React**, kullanıcı arayüzü (UI) geliştirmek için Meta'nın geliştirdiği, **bileşen tabanlı bir JavaScript kütüphanesidir.**
Neden:
- **Bileşenler**: Arayüz küçük, **yeniden kullanılabilir** parçalara bölünür.
- **Bildirimsel (declarative)**: "Durum şöyleyse ekran şöyle görünsün" dersin; DOM güncellemesini React yapar.
- **Virtual DOM** ile verimli güncelleme.
- Büyük **ekosistem** (Router, Next.js, state kütüphaneleri) ve topluluk.`,
"Kısa tanımı 'kütüphane, çatı (framework) değil' diye vurgula."),
        Q("temel-2", 1, "JavaScript ile React arasındaki fark nedir?",
`- **JavaScript**: Programlama **dilidir** (değişken, fonksiyon, nesne, asenkron…).
- **React**: JavaScript ile yazılmış, arayüz kurmaya yarayan bir **kütüphanedir**. React kullanmak için **JavaScript bilmen** gerekir.
Benzetme: JavaScript **malzeme ve dil**, React ise onunla ev yapmayı kolaylaştıran **hazır kalıp ve araç seti**.`,
"Bu soru sorulmuş. 'Dil vs kütüphane' ayrımını net söyle."),
        Q("temel-3", 1, "Virtual DOM nedir? Nasıl çalışır?",
`**Virtual DOM**, gerçek DOM'un **bellekteki hafif temsilidir**. Durum değişince React yeni bir sanal ağaç oluşturur, eskisiyle **karşılaştırır (diffing / reconciliation)** ve gerçek DOM'a **yalnızca değişen kısımları** uygular. Böylece pahalı DOM işlemleri azalır.`),
        Q("temel-4", 1, "JSX nedir?",
`JavaScript içinde **HTML benzeri** yazım sağlayan sözdizimi uzantısıdır; derleyici (Babel/derleyici) bunu **fonksiyon çağrılarına** çevirir. Kurallar: tek kök öğe (veya Fragment), **className**, **camelCase** olay adları, JS ifadeleri **{ }** içinde.`),
        Q("temel-5", 1, "Props ile state farkı nedir?",
`- **Props**: Üst bileşenden **gelen**, alt bileşende **değiştirilemeyen** (read-only) veri.
- **State**: Bileşenin **kendi içindeki**, zamanla değişen ve değişince **yeniden render** tetikleyen veri.
Veri akışı **tek yönlüdür** (yukarıdan aşağı). Ortak durum gerekirse **state yukarı taşınır (lifting state up)**.`),
        Q("temel-6", 1, "Function component ile class component farkı nedir?",
`**Class**: ¦render()¦, ¦this.state¦, yaşam döngüsü metotları (**componentDidMount** vb.). **Function component**: Düz fonksiyon; durum ve yan etkiler **hooks** ile (React 16.8+). Modern React'te **function component + hooks** standarttır; class'lar yalnızca eski kodda (ve **error boundary** için) görülür.`),
        Q("temel-7", 2, "Liste render ederken 'key' neden gerekir?",
`React, listede hangi öğenin **eklendiğini/silindiğini/taşındığını** key ile anlar. Key **kararlı ve benzersiz** olmalı (veri id'si). Sıra değişebilen listede **dizi indeksini key yapma**: yanlış öğeye durum (input değeri vb.) karışabilir.`),
        Q("temel-8", 2, "Controlled ve uncontrolled component nedir?",
`- **Controlled**: Form değeri **React state'inde** tutulur (¦value + onChange¦); tek doğruluk kaynağı React.
- **Uncontrolled**: Değer **DOM'da** kalır, **ref** ile okunur. Basit formlarda yeterli olabilir.`),
        Q("temel-9", 2, "Koşullu render ve liste render nasıl yapılır?",
`¦¦¦jsx
{yukleniyor ? <Spinner /> : <Liste />}
{hata && <Hata mesaj={hata} />}
{urunler.map(u => <Urun key={u.id} {...u} />)}
¦¦¦`),
        Q("temel-10", 2, "Fragment ve Portal nedir?",
`- **Fragment** (¦<>...</>¦): Fazladan DOM düğümü eklemeden **birden çok öğe** döndürmek.
- **Portal**: Bileşeni DOM'da **başka bir yere** (örn. body'ye; modal, tooltip) render eder, React ağacındaki konumu korunur.`),
      ],
    },
    {
      id: "hooks",
      title: "Hooks",
      questions: [
        Q("hooks-1", 1, "useState nasıl çalışır?",
`Bileşene **durum** ekler: ¦const [sayi, setSayi] = useState(0)¦. Setter çağrılınca bileşen **yeniden render** olur.
- Güncellemeler **toplu (batched)** ve **asenkron** gibi davranır; önceki duruma bağlıysa **fonksiyonel güncelleme**: ¦setSayi(s => s + 1)¦.
- Nesne/dizi state'ini **doğrudan değiştirme**; yeni kopya oluştur (¦setListe([...liste, yeni])¦).`),
        Q("hooks-2", 1, "useEffect ne işe yarar? Bağımlılık dizisi nedir?",
`**Yan etkileri** (veri çekme, abonelik, zamanlayıcı, DOM) render **sonrası** çalıştırır.
- ¦useEffect(fn)¦: Her render'da.
- ¦useEffect(fn, [])¦: **Yalnızca ilk** render'dan sonra (mount).
- ¦useEffect(fn, [a, b])¦: **a veya b değişince**.
- **Cleanup**: ¦return () => ...¦ ile temizlik (abonelik/zamanlayıcıyı kaldırma); bileşen kalkarken veya efekt yeniden çalışmadan önce çalışır.`),
        Q("hooks-3", 2, "Hooks kuralları nelerdir?",
`1. Hook'ları yalnızca **bileşenin / özel hook'un en üst düzeyinde** çağır (**koşul, döngü, iç fonksiyon içinde değil**).
2. Hook'ları yalnızca **React fonksiyon bileşenlerinden** veya **özel hook'lardan** çağır.
Sebep: React hook'ları **çağrı sırasına** göre eşler.`),
        Q("hooks-4", 2, "useRef ne için kullanılır?",
`Render'lar arasında **kalıcı, değişince render tetiklemeyen** bir değer tutar (¦ref.current¦). Kullanım: **DOM öğesine erişim** (focus), önceki değeri/zamanlayıcı id'sini saklama.`),
        Q("hooks-5", 2, "useMemo ve useCallback farkı nedir? Ne zaman kullanılır?",
`- **useMemo**: Pahalı bir **hesaplamanın sonucunu** bağımlılıklar değişmedikçe saklar.
- **useCallback**: Bir **fonksiyonun referansını** saklar (**React.memo** ile sarılı alt bileşenlere vermek için).
**Erken optimizasyon yapma**: Önce ölç; gerçekten gereksiz render/pahalı hesap varsa kullan.`),
        Q("hooks-6", 2, "useContext ve Context API nedir? Prop drilling?",
`**Prop drilling**: Veriyi birçok ara bileşenden **props ile** geçirmek. **Context**, veriyi ağaç boyunca **doğrudan** erişilebilir kılar (tema, kullanıcı, dil). Dikkat: Context değerini değiştirmek onu kullanan **tüm bileşenleri** yeniden render eder; sık değişen büyük durumlar için uygun olmayabilir.`),
        Q("hooks-7", 3, "useReducer ne zaman tercih edilir?",
`**Karmaşık/birbirine bağlı state** ve çok sayıda güncelleme türü olduğunda: ¦const [state, dispatch] = useReducer(reducer, ilk)¦. Mantığı **reducer** fonksiyonunda toplar, test edilebilir ve öngörülebilir olur (Redux benzeri).`),
        Q("hooks-8", 2, "Özel hook (custom hook) nedir?",
`Adı **use** ile başlayan, **durumlu mantığı** yeniden kullanılabilir hale getiren fonksiyon (örn. **useFetch**, **useLocalStorage**). Bileşenlerin içinde hook'ları sarmalayıp tekrar eden kodu azaltır.`),
        Q("hooks-9", 3, "useEffect ile useLayoutEffect farkı nedir? StrictMode neden iki kez çalıştırır?",
`- **useEffect**: Ekran çizildikten **sonra** (asenkron). **useLayoutEffect**: DOM güncellemesinden sonra, **çizimden önce** (senkron; ölçüm gerektiren nadir durumlar).
- **StrictMode** (geliştirme): Yan etki hatalarını yakalamak için bileşenleri/efektleri **ek kez** çalıştırır; efektlerin **cleanup'ı doğru** yazılmalı. Üretimde bu davranış yoktur.`),
      ],
    },
    {
      id: "ileri",
      title: "Performans, durum yönetimi ve ekosistem",
      questions: [
        Q("ileri-1", 2, "Gereksiz re-render nasıl engellenir?",
`- **React.memo** ile bileşeni (props değişmediyse) atlat.
- **useMemo / useCallback** ile kararlı referans.
- State'i **gerçekten ihtiyaç duyulan yere yakın** tut (state'i aşağı indir).
- Büyük listelerde **sanallaştırma** (virtualization).
- **Kod bölme**: ¦React.lazy + Suspense¦ ile.
Önce **React Profiler** ile ölç.`),
        Q("ileri-2", 2, "Durum yönetimi için hangi araçları bilirsiniz? Ne zaman gerekir?",
`**Context + useReducer**, **Redux (Toolkit)**, **Zustand**, **Jotai**; sunucu verisi için **TanStack Query / SWR** (önbellek, yeniden doğrulama). Önce **yerel state**; yalnızca birçok uzak bileşenin paylaştığı durum için global çözüm. Sunucu verisini **global state** yerine **sorgu kütüphanesi** ile yönetmek çoğu zaman daha doğrudur.`),
        Q("ileri-3", 2, "Error boundary nedir?",
`Alt bileşenlerdeki **render hatalarını yakalayıp** yedek arayüz gösteren bileşen (**getDerivedStateFromError / componentDidCatch** ile, class olarak yazılır). Olay işleyicilerdeki ve asenkron hataları **yakalamaz**.`),
        Q("ileri-4", 2, "SSR, CSR ve Next.js nedir?",
`- **CSR (Client-Side Rendering)**: Sayfa tarayıcıda JS ile çizilir.
- **SSR (Server-Side Rendering)**: HTML **sunucuda** üretilir; ilk yükleme ve **SEO** için avantajlı.
- **Next.js**: React üzerine **yönlendirme, SSR/SSG, sunucu bileşenleri, API uçları** ekleyen çatı.`),
        Q("ileri-5", 2, "React'te olaylar (events) nasıl işlenir? Synthetic event?",
`Olaylar **camelCase** (¦onClick¦) ve fonksiyon geçirilir. React, tarayıcı farklarını soyutlayan **SyntheticEvent** sarmalayıcısı kullanır. Form gönderiminde ¦e.preventDefault()¦ ile varsayılan davranış engellenir.`),
        Q("ileri-6", 3, "React 19 ile gelen başlıca yenilikler nelerdir?",
`Formlar ve veri değişikliği için **Actions** (**useActionState**, **useOptimistic**, **useFormStatus**), promise/context okumak için **use**, ref'in prop gibi geçirilebilmesi gibi yenilikler. Ayrıntıya girmeden **'form ve asenkron durum yönetimini kolaylaştıran Actions'** demek yeterli; kullandığın sürümü söyle.`,
"Emin olmadığın ayrıntıda dürüst ol; 'yakın zamanda baktım ama üretimde kullanmadım' demek sorun değildir."),
        Q("ileri-7", 2, "React uygulamasını nasıl test edersiniz?",
`**Jest/Vitest** + **React Testing Library** (kullanıcının gördüğü gibi test: metin/rol ile sorgu, tıklama), **Playwright/Cypress** ile uçtan uca test. Uygulama detayı (state, iç metot) yerine **davranışı** test et.`),
        Q("ileri-8", 2, "React Router nedir?",
`React için **istemci tarafı yönlendirme** kütüphanesi: URL'e göre bileşen gösterir (**Routes/Route**), **Link/NavLink** ile sayfa yenilemeden gezinti, **useParams, useNavigate**, iç içe rotalar ve yükleyiciler (loader).`),
        Q("ileri-9", 3, "React'te güvenlik: XSS'ten nasıl korunulur?",
`React, JSX içindeki değerleri **varsayılan olarak kaçışlar** (escape). Tehlike: **dangerouslySetInnerHTML** ile ham HTML basmak (gerekirse **sanitize** et), kullanıcıdan gelen **URL**'leri (¦javascript:¦) doğrulamadan **href**'e koymak. Token'ı **localStorage** yerine mümkünse **HttpOnly cookie**'de tut.`),
      ],
    },
    {
      id: "sik",
      title: "İnternette sık sorulanlar (çok kaynakta geçenler)",
      questions: [
        Q("sik-1", 2, "Reconciliation (uzlaştırma) nasıl çalışır? Neden key önemli?",
`React eski ve yeni sanal ağacı **karşılaştırır (diffing)**:
- **Aynı tür** eleman → mevcut DOM düğümünü **günceller**.
- **Farklı tür** → eski alt ağacı **söküp** yenisini kurar (state kaybolur).
- **Listelerde key** ile hangi öğenin aynı olduğunu bulur; aksi halde yanlış eşleşme ve gereksiz yeniden oluşturma olur.`),
        Q("sik-2", 3, "useEffect neden geliştirmede iki kez çalışır? Cleanup hataları nelerdir?",
`**StrictMode** geliştirme modunda yan etkilerdeki hataları yakalamak için efekti **bir kez çalıştırıp temizleyip tekrar çalıştırır**. Cleanup eksikse **çift abonelik/zamanlayıcı** olur. Çözüm: Cleanup'ı doğru yaz (abonelikten çık, istek iptal et ¦AbortController¦), **bağımlılık dizisini** doğru ver. Üretimde bu çift çalışma yoktur.`),
        Q("sik-3", 3, "React Compiler varken useMemo/useCallback hâlâ gerekli mi?",
`**React Compiler**, bileşenleri derleme zamanında analiz edip **otomatik memoization** yapabilen bir araçtır; çoğu durumda elle ¦useMemo/useCallback¦ ihtiyacını azaltır. Yine de **tüm durumları kapsamaz**, bazı yerlerde (örn. kararlı referans gerektiren efekt bağımlılıkları) elle kullanım gerekebilir. Doğru yaklaşım: **önce ölç**, sonra optimize et; kullandığın sürüm ve araç zincirini söyle.`,
"Kesin konuşma; 'projemde derleyiciyi kullanmadım ama mantığı şu' demek dürüst ve yeterlidir."),
        Q("sik-4", 3, "Concurrent rendering, useTransition ve Suspense nedir?",
`React 18+ ile **render işi kesilebilir ve önceliklendirilebilir**. **useTransition** / **useDeferredValue**, bir güncellemeyi **acil değil** (örn. büyük liste filtreleme) işaretler; yazma gibi **acil** etkileşimler akıcı kalır. **Suspense**, veri/kod hazır olana kadar **yedek arayüz (fallback)** gösterir (¦lazy¦, veri çekme kütüphaneleri).`),
        Q("sik-5", 3, "Server Components nedir? Client Component'ten farkı?",
`**Server Component**, yalnızca **sunucuda** çalışır; tarayıcıya **JS göndermez**, doğrudan veritabanı/dosya erişebilir (Next.js App Router'da varsayılan). **State, effect, tarayıcı API'si kullanamaz**. **Client Component** (¦"use client"¦) tarayıcıda çalışır, etkileşim ve state içindir. Etkileşimli kısımlar küçük client bileşenlerinde tutulur → **daha az JS, daha hızlı yükleme**.`),
        Q("sik-6", 2, "Lifting state up nedir? Ne zaman context ya da state kütüphanesi?",
`Kardeş bileşenlerin ortak durumu için state'i **ortak ebeveyne taşıyıp** props ile aşağı vermek. Çok katmanlı **prop drilling** oluyorsa **Context**; karmaşık/global durumda **Zustand/Redux**; **sunucu verisi** için **TanStack Query**.`),
      ],
    },
  ],
};
