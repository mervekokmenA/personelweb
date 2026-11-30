import type { ModuleContent } from "./types";

type Bodies = ModuleContent["bodies"];

export const reactBodiesB: Bodies = {
  rest: {
    body: `## REST nedir?

Kaynaklar (resources) URL ile adreslenir; işlemler HTTP yöntemleriyle ifade edilir.

| İşlem | İstek | Başarı yanıtı |
|---|---|---|
| Listele | \`GET /api/products?page=1&pageSize=20&search=kablo\` | 200 |
| Oku | \`GET /api/products/p-1\` | 200 / 404 |
| Oluştur | \`POST /api/products\` | 201 + oluşan kaynak |
| Güncelle | \`PATCH /api/products/p-1\` | 200 |
| Sil | \`DELETE /api/products/p-1\` | 204 |

## Liste sözleşmesi

\`\`\`json
{ "items": [], "page": 1, "pageSize": 20, "total": 120 }
\`\`\`

## Hata modeli

\`\`\`json
{ "status": 422, "code": "VALIDATION_ERROR", "message": "Geçersiz istek", "details": { "price": "0'dan küçük olamaz" }, "requestId": "..." }
\`\`\`
Tek tip hata modeli arayüzde anlamlı mesaj göstermeyi kolaylaştırır.

## Tasarım kuralları
- URL'de çoğul isim, fiil yok (\`/orders\`, \`/orders/:id\`).
- Fiyatı **istemciden kabul etme**; sunucu güncel fiyatı DB'den okur.
- Sayfalama, filtre, sıralama query parametreleriyle.
- Kırıcı değişikliklerde sürüm veya geçiş dönemi.

## Kendini sına

~~~quiz
REST'te URL tasarımı için doğru örnek hangisidir?
- GET /getOrder?id=42
- POST /deleteOrder
+ GET /orders/42
- GET /order/delete/42
~~~

~~~quiz
Güncelleme için tipik başarılı yanıt ve yöntem hangisidir?
- GET → 201
- DELETE → 200 gövdesiz
- POST → 204
+ PATCH → 200 ve güncel kaynak
~~~

~~~quiz
Fiyat neden istemciden alınmaz?
- Fiyat sunucuda yoktur
- Hız için
- Yasal zorunluluk
+ İstemci verisi manipüle edilebilir; sunucu fiyatı veritabanından okur
~~~

## Alıştırma
\`/api/products\` ve \`/api/orders\` için sözleşmeyi (OpenAPI/YAML) yaz; \`price → unitPrice\` alan adı değişikliği için geçiş planı ekle.`,
    verification: `**Kaynak:** [MDN — HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP). Durum kodu ve yöntem semantiği HTTP spesifikasyonu (RFC 9110) ile uyumludur; REST tasarım kuralları yaygın pratiklerdir, tek bir resmi standart değildir.`,
  },
  "axios-query": {
    body: `## TanStack Query ile sunucu durumu (server state)

\`\`\`tsx
export const productKeys = {
  all: ["products"] as const,
  lists: () => [...productKeys.all, "list"] as const,
  list: (p: ProductListParams) => [...productKeys.lists(), p] as const,
  detail: (id: string) => [...productKeys.all, "detail", id] as const,
};

export function useProducts(params: ProductListParams) {
  return useQuery({
    queryKey: productKeys.list(params),
    queryFn: () => productApi.list(params),
    staleTime: 30_000,
  });
}

export function useCreateProduct() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: productApi.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: productKeys.lists() }),
  });
}
\`\`\`

## Kavramlar
- **staleTime**: Veri ne kadar süre "taze" sayılır (bu sürede yeniden istek atılmaz).
- **gcTime**: Kullanılmayan veri önbellekte ne kadar kalır.
- **invalidate**: Mutasyondan sonra ilgili sorguları bayat işaretleyip yeniden çek.
- **İyimser güncelleme (optimistic update)**: Sunucu yanıtı gelmeden arayüzü güncelle, hata olursa geri al.

## Durumlar
\`isPending\`, \`isError\`, boş liste, kısmi veri — hepsini tasarla (yükleme iskeleti, hata + tekrar dene, boş durum).

## Kendini sına

~~~quiz
TanStack Query'de staleTime neyi belirler?
+ Verinin ne kadar süre taze sayılacağını
- Önbellekte kalma süresini
- İstek zaman aşımını
- Yeniden deneme sayısını
~~~

~~~quiz
Mutasyondan sonra liste neden invalidateQueries ile yenilenir?
- Sayfayı kapatmak için
- State'i silmek için
+ Eski veriyi bayat işaretleyip güncelini çekmek için
- Çerez temizlemek için
~~~

~~~quiz
İyimser güncelleme (optimistic update) nedir?
- Hata yoksayma
+ Sunucu yanıtı gelmeden arayüzü güncelleyip hata olursa geri almak
- Önbelleği kapatma
- İstekleri birleştirme
~~~

~~~reveal
Server state ile UI state arasındaki fark nedir? Birer örnek ver.
--- cevap
**Server state**: sunucuda yaşayan, bayatlayabilen veri (ürün listesi) → TanStack Query. **UI state**: yalnızca arayüze ait (sidebar açık mı, modal) → useState/Zustand.
~~~

## Alıştırma
productKeys fabrikası, useProducts/useCreateProduct/useUpdateProduct yaz; ürün oluşturunca listenin otomatik yenilendiğini göster.`,
    verification: `**Kaynak:** [TanStack Query dokümantasyonu](https://tanstack.com/query/latest). \`isPending\` ve \`gcTime\` adlandırması v5'tir (v4'te \`isLoading\`/\`cacheTime\`); kullandığın sürümü kontrol et.`,
  },
  "client-state": {
    body: `## İstemci/arayüz durumu (client/arayüz durumu (UI state))

Yalnızca **arayüze ait** küçük global durumlar: sidebar, modal, tablo yoğunluğu, tema.

\`\`\`ts
import { create } from "zustand";

type UiState = { sidebarOpen: boolean; toggleSidebar: () => void };
export const useUiStore = create<UiState>((set) => ({
  sidebarOpen: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
}));

// Sadece gereken parçayı seç:
const sidebarOpen = useUiStore((s) => s.sidebarOpen);
\`\`\`

## Yapılmaması gereken

\`\`\`ts
// YANLIŞ: sunucu verisini store'a kopyalamak
const products = useProductStore((s) => s.products);
\`\`\`
Doğrusu: \`const { data } = useProducts(filters);\`

## Context vs Zustand
Seyrek değişen, ağaçta yayılan değer (tema, kullanıcı) → Context. Sık güncellenen veya birçok yerden okunan UI durumu → Zustand gibi seçici abonelik sunan kütüphane.

## Kendini sına

~~~quiz
Zustand'da sadece gereken parçayı seçmenin faydası nedir?
+ Gereksiz yeniden render'ları azaltır
- Veriyi şifreler
- Sunucuya kaydeder
- Tipleri siler
~~~

~~~quiz
Hangisi UI durumudur?
- Ürün listesi
- Sipariş detayı
- Kullanıcının faturaları
+ Sidebar açık/kapalı
~~~

## Alıştırma
Sidebar ve modal durumunu Zustand'a taşı; render sayısını Profiler ile karşılaştır.`,
    verification: `**Kaynak:** [Zustand dokümantasyonu](https://zustand.docs.pmnd.rs). "Server state'i kopyalama" TanStack Query'nin resmi önerisidir.`,
  },
  msw: {
    body: `## MSW (Mock Service Worker)

Ağ isteklerini **HTTP seviyesinde** yakalayıp sahte yanıt döner; kodun gerçek API ile aynı yolu izler (Component → hook → Axios → \`/api/...\`).

\`\`\`ts
import { http, HttpResponse } from "msw";

export const handlers = [
  http.get("/api/products", () =>
    HttpResponse.json({ items: [{ id: "p-1", name: "Klavye", price: 1200 }], page: 1, pageSize: 20, total: 1 }),
  ),
  http.post("/api/products", async ({ request }) => {
    const body = (await request.json()) as { name: string };
    if (!body.name) return HttpResponse.json({ code: "VALIDATION_ERROR" }, { status: 422 });
    return HttpResponse.json({ id: "p-2", ...body }, { status: 201 });
  }),
];
\`\`\`

## Kullanım alanları
- Backend hazır değilken geliştirme.
- Testlerde (Vitest + RTL) ağ katmanını gerçekçi taklit.
- Hata/gecikme senaryoları (\`HttpResponse.error()\`, \`delay()\`).

## Kendini sına

~~~quiz
MSW'nin avantajı nedir?
+ Ağ isteklerini HTTP seviyesinde yakalayıp gerçek akışa yakın test/geliştirme sağlar
- Veritabanını değiştirir
- Derlemeyi hızlandırır
- Stil üretir
~~~

~~~quiz
MSW ile hangi senaryolar test edilebilir?
- Yalnızca başarı
- Yalnızca CSS
+ Başarı, boş liste, 500 hatası ve yavaş ağ
- Yalnızca derleme
~~~

## Alıştırma
Ürün listesi için başarı, boş liste, 500 hatası ve yavaş ağ senaryolarını MSW ile kur; arayüzün hepsini doğru gösterdiğini doğrula.`,
    verification: `**Kaynak:** [Mock Service Worker](https://mswjs.io). \`http\` ve \`HttpResponse\` adları MSW v2 API'sidir; v1'de \`rest\` ve \`res(ctx...)\` kullanılırdı.`,
  },
  "node-express": {
    body: `## Katmanlı Express API

\`\`\`text
server/src/
  routes/        # URL → controller
  controllers/   # HTTP girdi/çıktı
  services/      # iş kuralları
  repositories/  # veritabanı
  middleware/    # auth, hata, doğrulama
\`\`\`

\`\`\`ts
import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

const createProduct = z.object({ name: z.string().min(2), price: z.number().nonnegative() });

app.post("/api/products", async (req, res, next) => {
  try {
    const parsed = createProduct.safeParse(req.body);
    if (!parsed.success) return res.status(422).json({ code: "VALIDATION_ERROR", details: parsed.error.flatten() });
    const product = await productService.create(parsed.data);
    res.status(201).json(product);
  } catch (e) { next(e); }
});

// merkezi hata yakalayıcı (4 parametreli)
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ code: "INTERNAL", message: "Sunucu hatası" });
});
\`\`\`

## Kurallar
- Doğru HTTP kodları (201, 204, 404, 409, 422).
- Girdiyi **sunucuda doğrula**, istemciye güvenme.
- Ortam değişkenleri \`.env\`'de; secret'ı koda gömme.
- Express 5 async hatalarını otomatik iletir (sürüme göre \`try/catch\` gerekebilir).

## Kendini sına

~~~quiz
Express'te hata yakalayıcı middleware kaç parametre alır?
- 1
- 2
+ 4 (err, req, res, next)
- 3
~~~

~~~quiz
Geçersiz istek gövdesi için hangi durum kodu uygundur?
+ 422 (veya 400)
- 200
- 301
- 500
~~~

~~~quiz
Katmanlı mimaride iş kuralları nerededir?
- Route dosyasında SQL ile
- Repository'de HTTP nesneleriyle
- CSS'te
+ Service katmanında
~~~

## Alıştırma
Ürün ve sipariş için CRUD uçlarını yaz; her ucu Vitest/Supertest ile test et.`,
    verification: `**Kaynak:** [Express rehberi](https://expressjs.com), [Node.js Learn](https://nodejs.org/en/learn). Express 5'te async hata iletimi davranışı Express 4'ten farklıdır; kullandığın sürümü kontrol et.`,
  },
  sql: {
    body: `## İlişkisel model

\`\`\`sql
CREATE TABLE customers (id uuid PRIMARY KEY, company_name text NOT NULL, email text UNIQUE NOT NULL);
CREATE TABLE products  (id uuid PRIMARY KEY, sku text UNIQUE NOT NULL, name text NOT NULL, price_cents integer NOT NULL CHECK (price_cents >= 0), stock integer NOT NULL CHECK (stock >= 0));
CREATE TABLE orders    (id uuid PRIMARY KEY, customer_id uuid NOT NULL REFERENCES customers(id), status text NOT NULL DEFAULT 'DRAFT', created_at timestamptz NOT NULL DEFAULT now());
CREATE TABLE order_items (id uuid PRIMARY KEY, order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE, product_id uuid NOT NULL REFERENCES products(id), quantity integer NOT NULL CHECK (quantity > 0), unit_price_cents integer NOT NULL);
\`\`\`

## Sorgu

\`\`\`sql
SELECT o.id, c.company_name, SUM(i.quantity * i.unit_price_cents) AS total_cents
FROM orders o
JOIN customers c ON c.id = o.customer_id
JOIN order_items i ON i.order_id = o.id
WHERE o.status = $1
GROUP BY o.id, c.company_name
ORDER BY o.created_at DESC
LIMIT 20 OFFSET 0;
\`\`\`

## Transaction

\`\`\`sql
BEGIN;
UPDATE products SET stock = stock - 3 WHERE id = $1 AND stock >= 3;  -- 0 satır ise stok yetersiz
INSERT INTO order_items (...) VALUES (...);
COMMIT;
\`\`\`

## İpuçları
- Parayı **kuruş (tamsayı)** olarak sakla.
- Sık filtrelenen/JOIN edilen sütunlara indeks ekle; gereksiz indeks yazmayı yavaşlatır.
- Toplamı sunucuda yeniden hesapla.

## Kendini sına

~~~quiz
Stok düşümünde ¦UPDATE ... WHERE stock >= n¦ koşulu neden önemlidir?
- Sorguyu yavaşlatır
+ Eşzamanlı isteklerde negatif stok oluşmasını önler
- Gerekli değildir
- Yalnızca okuma içindir
~~~

~~~sqllab Sipariş toplamları
--- şema
CREATE TABLE customers (id int PRIMARY KEY, company_name text NOT NULL, city text);
CREATE TABLE products (id int PRIMARY KEY, name text NOT NULL, price_cents int NOT NULL CHECK (price_cents >= 0), stock int NOT NULL);
CREATE TABLE orders (id int PRIMARY KEY, customer_id int NOT NULL REFERENCES customers(id), status text NOT NULL DEFAULT 'DRAFT');
CREATE TABLE order_items (id int PRIMARY KEY, order_id int NOT NULL REFERENCES orders(id), product_id int NOT NULL REFERENCES products(id), quantity int NOT NULL, unit_price_cents int NOT NULL);
INSERT INTO customers VALUES (1,'Acme','Ankara'),(2,'Globex','İzmir'),(3,'Initech','Ankara');
INSERT INTO products VALUES (1,'Klavye',120000,10),(2,'Fare',40000,0),(3,'Kablo',5000,100);
INSERT INTO orders VALUES (1,1,'CONFIRMED'),(2,1,'DRAFT'),(3,2,'CONFIRMED');
INSERT INTO order_items VALUES (1,1,1,2,120000),(2,1,3,4,5000),(3,2,2,1,40000),(4,3,1,1,120000);
--- görev
CONFIRMED durumundaki siparişlerin id'sini, müşteri adını (company_name) ve toplam tutarını (adet × birim fiyat) listele.
--- çözüm
SELECT o.id, c.company_name, SUM(i.quantity * i.unit_price_cents) FROM orders o JOIN customers c ON c.id = o.customer_id JOIN order_items i ON i.order_id = o.id WHERE o.status = 'CONFIRMED' GROUP BY o.id, c.company_name
--- ipucu
İki JOIN, WHERE ile durum, GROUP BY ile sipariş başına toplam.
~~~

~~~sqllab Stokta olmayan ürünler
--- şema
CREATE TABLE customers (id int PRIMARY KEY, company_name text NOT NULL, city text);
CREATE TABLE products (id int PRIMARY KEY, name text NOT NULL, price_cents int NOT NULL CHECK (price_cents >= 0), stock int NOT NULL);
CREATE TABLE orders (id int PRIMARY KEY, customer_id int NOT NULL REFERENCES customers(id), status text NOT NULL DEFAULT 'DRAFT');
CREATE TABLE order_items (id int PRIMARY KEY, order_id int NOT NULL REFERENCES orders(id), product_id int NOT NULL REFERENCES products(id), quantity int NOT NULL, unit_price_cents int NOT NULL);
INSERT INTO customers VALUES (1,'Acme','Ankara'),(2,'Globex','İzmir'),(3,'Initech','Ankara');
INSERT INTO products VALUES (1,'Klavye',120000,10),(2,'Fare',40000,0),(3,'Kablo',5000,100);
INSERT INTO orders VALUES (1,1,'CONFIRMED'),(2,1,'DRAFT'),(3,2,'CONFIRMED');
INSERT INTO order_items VALUES (1,1,1,2,120000),(2,1,3,4,5000),(3,2,2,1,40000),(4,3,1,1,120000);
--- görev
Stoğu 0 olan ürünlerin adını listele.
--- çözüm
SELECT name FROM products WHERE stock = 0
--- ipucu
WHERE ile süz.
~~~

## Alıştırma
Şemayı kur; stok düşümünü eşzamanlı iki istekle dene ve negatif stok oluşmadığını doğrula.`,
    verification: `**Kaynak:** [PostgreSQL Tutorial](https://www.postgresql.org/docs/current/tutorial.html), [Use The Index, Luke](https://use-the-index-luke.com). SQL standart PostgreSQL sözdizimidir.`,
  },
  orm: {
    body: `## Prisma

Şema dosyasından tip güvenli istemci üretir ve migrasyon yönetir.

\`\`\`prisma
model Product {
  id     String @id @default(cuid())
  sku    String @unique
  name   String
  price  Int          // kuruş
  stock  Int
  items  OrderItem[]
}
\`\`\`

\`\`\`ts
const orders = await prisma.order.findMany({
  where: { status: "CONFIRMED" },
  include: { customer: true, items: true },
  orderBy: { createdAt: "desc" },
  take: 20,
});
\`\`\`

## Dikkat
- **N+1 sorgu**: Listede her satır için ayrı sorgu atma; \`include\`/\`select\` ile tek seferde çek.
- Migrasyonu gözden geçir (\`prisma migrate dev\` → SQL dosyası).
- Üretimde \`prisma migrate deploy\`.

## Bu sitenin şeması
Bu sitenin kendi şemasından iki model (sayfa içi kopya; dosyayı açmana gerek yok). \`CostProduct\` ile \`CostItem\` **bire-çok** ilişkidir; \`onDelete: Cascade\` ürün silinince kalemlerini de siler:

\`\`\`prisma
model CostProduct {
  id           String     @id @default(cuid())
  name         String
  profitMargin Float      @default(30)
  commission   Float      @default(0)
  order        Int        @default(0)
  createdAt    DateTime   @default(now())
  updatedAt    DateTime   @updatedAt
  items        CostItem[]
}

model CostItem {
  id        String      @id @default(cuid())
  product   CostProduct @relation(fields: [productId], references: [id], onDelete: Cascade)
  productId String
  name      String
  // ... fiyat/miktar alanları
}

model LearningProgress {
  id     String    @id @default(cuid())
  key    String    @unique   // "react/ts-basics"
  done   Boolean   @default(false)
  doneAt DateTime?
  note   String?
}
\`\`\`

- \`@relation(fields, references, onDelete)\`: yabancı anahtar (\`productId\`) ve silme davranışı.
- \`@unique\` (\`key\`): aynı ilerleme anahtarı iki kez oluşamaz; \`upsert\` ile "varsa güncelle, yoksa oluştur" yapılır.
- Her şema değişikliği \`prisma migrate dev\` ile bir **SQL migrasyon dosyası** üretir (\`prisma/migrations/...\`); üretimde \`prisma migrate deploy\` çalışır.

## Kendini sına

~~~quiz
Prisma'da N+1 sorgu problemini önlemek için ne kullanılır?
- Her satır için ayrı sorgu
- Döngüde findUnique
- Önbelleği kapatmak
+ include/select ile ilişkili veriyi tek seferde çekmek
~~~

~~~quiz
Üretim veritabanına migrasyon uygulamak için hangi komut kullanılır?
+ prisma migrate deploy
- prisma migrate dev
- prisma generate
- prisma studio
~~~

~~~quiz
Para alanını neden kuruş (Int) saklamak önerilir?
- Daha okunaklı olduğu için
+ Ondalık yuvarlama hatalarını önlemek için
- Prisma zorunlu kıldığı için
- İndeks hızlandığı için
~~~

## Alıştırma
Yukarıdaki üç modelden birini seç ve ona ilişkili yeni bir model ekle (örn. \`Customer\` ve \`Order\`); şemayı kendi projende yaz, migrasyon üret ve bir server action ile CRUD yaz.`,
    verification: `**Kaynak:** [Prisma dokümantasyonu](https://www.prisma.io/docs). Prisma 7 ile istemci/yapılandırma biçimi önceki sürümlerden farklıdır (bu repoda \`prisma.config.ts\` kullanılır); güncel dokümana bak.`,
  },
  auth: {
    body: `## Token stratejisi

\`\`\`text
Browser
  ├─ access token: bellekte (kısa ömürlü)
  └─ refresh token: HttpOnly + Secure + SameSite çerez
\`\`\`
\`localStorage\` içinde uzun ömürlü token tutmak, XSS durumunda çalınma riskini artırır.

## Axios interceptor ve refresh kuyruğu

\`\`\`ts
let accessToken: string | null = null;
let refreshPromise: Promise<string> | null = null;

async function refresh() {
  refreshPromise ??= api.post<{ accessToken: string }>("/auth/refresh")
    .then(({ data }) => (accessToken = data.accessToken))
    .finally(() => { refreshPromise = null; });
  return refreshPromise;
}

api.interceptors.request.use((c) => { if (accessToken) c.headers.Authorization = \`Bearer \${accessToken}\`; return c; });
api.interceptors.response.use(undefined, async (err) => {
  const original = err.config;
  if (err.response?.status !== 401 || original._retry) throw err;
  original._retry = true;
  const token = await refresh();             // 10 istek 401 alsa da tek refresh
  original.headers.Authorization = \`Bearer \${token}\`;
  return api(original);
});
\`\`\`

## RBAC

| Rol | Yetki |
|---|---|
| ADMIN | Ürün CRUD + Sipariş CRUD |
| SALES | Ürün okuma + Sipariş oluştur/güncelle |
| OPERATIONS | Sipariş durum güncelleme |
| VIEWER | Salt okunur |

**Kritik:** Arayüz yetki kontrolü UX içindir; asıl yetkilendirme **backend**'de yapılır.

## Kendini sına

~~~quiz
Access token'ı bellekte, refresh token'ı HttpOnly çerezde tutmanın amacı nedir?
- Hızı artırmak
+ XSS ile uzun ömürlü token çalınma riskini azaltmak
- Çerez boyutunu küçültmek
- CORS'u kapatmak
~~~

~~~quiz
Axios interceptor'da refresh kuyruğunun (tek refreshPromise) amacı nedir?
- Tüm istekleri iptal etmek
- Token'ı silmek
+ 10 istek aynı anda 401 alsa da tek yenileme yapmak
- Önbellek temizlemek
~~~

~~~quiz
RBAC yetkisi asıl olarak nerede uygulanmalıdır?
+ Backend'de; arayüz yalnızca kullanıcı deneyimi içindir
- Yalnızca arayüzde
- CSS'te
- localStorage'da
~~~

## Alıştırma
Refresh akışını uygula; eşzamanlı 3 isteğin tek refresh çağrısı yaptığını test et; refresh başarısızsa oturumu kapat.`,
    verification: `**Kaynak:** [OWASP Cheat Sheet Series — Session Management / JWT](https://cheatsheetseries.owasp.org). Bellekte access + HttpOnly refresh çerezi yaklaşımı yaygın bir öneridir; her mimaride CSRF stratejisi ayrıca düşünülmelidir.`,
  },
  "sec-xss": {
    body: `## XSS (Cross-Site Scripting)

Saldırgan girdisinin **HTML/JS olarak çalıştırılması**.

React JSX değerleri varsayılan olarak **kaçışlar**:

\`\`\`tsx
const input = "<script>alert('XSS')</script>";
<p>{input}</p>   // metin olarak gösterilir, çalışmaz
\`\`\`

## Tehlikeli kalıplar

\`\`\`tsx
<div dangerouslySetInnerHTML={{ __html: userInput }} />   // XSS riski!
<a href={userUrl}>link</a>                                // javascript: URL riski
\`\`\`

## Savunma
1. Kullanıcı girdisini HTML olarak render etme.
2. HTML gerekiyorsa **sanitizer** (DOMPurify).
3. URL'leri doğrula (\`https:\`/\`http:\`).
4. **CSP** başlığı uygula.
5. Hassas token'ı \`localStorage\`'da tutma.

## Laboratuvar (yalnızca kendi yerel uygulamanda)
Aynı girdiyi güvenli (\`{input}\`) ve güvensiz (\`dangerouslySetInnerHTML\`) olarak render et; farkı gözlemle ve düzelt.

## Kendini sına

~~~quiz
React JSX'te ¦{input}¦ neden varsayılan olarak XSS'e karşı korur?
- Hiç render etmez
- Sunucuda siler
+ Değeri metin olarak kaçışlar (escape eder)
- Şifreler
~~~

~~~quiz
Hangisi XSS riski taşıyan kalıptır?
- {text}
+ dangerouslySetInnerHTML ile işlenmemiş girdi
- <p>sabit metin</p>
- className
~~~

~~~quiz
Kullanıcıdan gelen bir URL'yi ¦href¦'e koymadan önce ne yapılmalıdır?
- Hiçbir şey
+ Yalnızca http/https olduğunu doğrulamak (javascript: URL'sini engellemek)
- Büyük harfe çevirmek
- Başa # koymak
~~~
`,
    verification: `**Kaynak:** [OWASP — XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html), [OWASP Top 10](https://owasp.org/www-project-top-ten/).`,
  },
  "sec-csrf-cors": {
    body: `## CSRF

Tarayıcı, çerezleri hedef siteye **otomatik** gönderir. Saldırgan, kullanıcıyı farkında olmadan oturum çerezli bir istek yapmaya zorlayabilir.

**Savunma:**
- \`SameSite=Lax/Strict\` çerezler (çoğu CSRF'i engeller).
- \`Secure\`, \`HttpOnly\`.
- Durum değiştiren isteklerde **CSRF token** (özellikle çerez tabanlı kimlik doğrulamada).
- \`Origin\`/\`Referer\` kontrolü.
- Bearer token (Authorization başlığı) kullanan API'ler tarayıcı tarafından otomatik gönderilmediği için klasik CSRF'e daha az açıktır; ancak XSS riski ayrı konudur.

## CORS

Tarayıcının "başka origin'den gelen yanıtı okuma" politikası. **Sunucu**, izin verdiği origin'leri açıkça belirtir:

\`\`\`ts
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
\`\`\`
\`origin: "*"\` ile \`credentials: true\` birlikte kullanılamaz; ayrıca CORS bir **kimlik doğrulama** mekanizması değildir.

## Laboratuvar
5173 (frontend) ↔ 3000 (backend) arasında yalnızca gerekli origin'e izin veren CORS kur; farklı bir origin'den isteğin tarayıcıda engellendiğini göster.

## Kendini sına

~~~quiz
CSRF'e karşı etkili savunma hangisidir?
- Yalnızca HTTPS
- Yalnızca CORS
+ SameSite çerezler ve CSRF token
- Sayfayı küçültmek
~~~

~~~quiz
CORS için doğru ifade hangisidir?
- Sunucuyu saldırıdan korur
+ Tarayıcının farklı origin yanıtını okuma politikasıdır; kimlik doğrulama değildir
- Veritabanı kuralıdır
- Şifreleme yöntemidir
~~~

~~~quiz
¦origin: "*"¦ ile ¦credentials: true¦ birlikte kullanılabilir mi?
- Evet
- Yalnızca localhost'ta
+ Hayır, birlikte kullanılamaz
- Yalnızca HTTPS'te
~~~
`,
    verification: `**Kaynak:** [OWASP — CSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html), [MDN — CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS).`,
  },
  "sec-sqli": {
    body: `## SQL Injection

Kullanıcı girdisi SQL'e **string birleştirmeyle** eklenirse sorgunun yapısı değişebilir.

\`\`\`js
// GÜVENSİZ
const q = \`SELECT * FROM users WHERE email = '\${email}'\`;
// email = ' OR '1'='1  →  tüm kullanıcılar
\`\`\`

\`\`\`js
// GÜVENLİ: parametreli sorgu
const r = await db.query("SELECT * FROM users WHERE email = $1", [email]);
\`\`\`

## Savunma
1. **Parametreli sorgu / hazır ifade** (veya ORM).
2. Girdi doğrulama (Zod) — ek katman, birincil savunma değil.
3. En az yetkili veritabanı kullanıcısı.
4. Hata mesajlarında SQL detayı sızdırma.

## İstemciye güvenmeme
Sipariş oluştururken **fiyatı istemciden alma**; ürünü DB'den bul, güncel fiyatla hesapla, stok kontrolü yap, yetkiyi doğrula, transaction kullan.

## Laboratuvar (yalnızca yerel)
\`/api/lab/insecure-login\` ve \`/api/lab/secure-login\` uçlarını yaz; aynı girdiyle farkı gözlemle ve README'ye nedenini yaz.

## Kendini sına

~~~quiz
SQL injection'a karşı birincil savunma nedir?
- Girdiyi büyük harfe çevirmek
- Sorguyu gizlemek
- Hata mesajını uzatmak
+ Parametreli sorgu / hazır ifade
~~~

~~~quiz
Sipariş oluştururken sunucu ne yapmalıdır?
- İstemcinin gönderdiği fiyatı kullanmak
- Stoğa bakmamak
- Yetkiyi arayüze bırakmak
+ Ürünü DB'den bulup güncel fiyatla hesaplamak, stok ve yetkiyi doğrulamak
~~~

~~~quiz
Veritabanı kullanıcısı için hangi ilke geçerlidir?
- Her zaman süper kullanıcı
- Parola kullanmamak
- Tüm şemaya DROP yetkisi
+ En az yetki
~~~
`,
    verification: `**Kaynak:** [OWASP — SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html).`,
  },
  "test-unit": {
    body: `## Test piramidi

\`\`\`text
      E2E (az, kritik akışlar)
    Integration
  Component   Unit (çok)
\`\`\`

## Vitest — iş mantığı

\`\`\`ts
import { describe, expect, it } from "vitest";
import { calculateOrderTotal } from "./order-total";

describe("calculateOrderTotal", () => {
  it("kalem toplamını hesaplar", () => {
    expect(calculateOrderTotal([{ id: "1", productId: "p1", productName: "Klavye", quantity: 2, unitPrice: 100 }])).toBe(200);
  });
});
\`\`\`

## React Testing Library — davranış

\`\`\`tsx
test("ürün ekleme formu doğrulama hatası gösterir", async () => {
  const user = userEvent.setup();
  render(<ProductForm onSubmit={vi.fn()} />);
  await user.click(screen.getByRole("button", { name: /kaydet/i }));
  expect(await screen.findByRole("alert")).toHaveTextContent(/en az 2 karakter/i);
});
\`\`\`
Kullanıcının yaptığını test et; \`getByRole\` öncelikli, \`getByTestId\` son çare.

## Ne test edilmez?
Uygulama detayları (state adı, iç fonksiyon çağrıları). Kırılgan testler refactor'u yavaşlatır.

## Kendini sına

~~~quiz
Test piramidinde en çok sayıda olması önerilen test türü hangisidir?
+ Birim testleri
- E2E testleri
- Manuel testler
- Yük testleri
~~~

~~~quiz
React Testing Library'de öncelikli sorgu hangisidir?
- getByTestId
- querySelector
+ getByRole
- getByClassName
~~~

~~~quiz
Hangisi test edilmemesi gereken bir uygulama ayrıntısıdır?
- Butona tıklayınca çıkan mesaj
- Form doğrulama hatası
+ Bileşenin iç state değişkeninin adı
- Kaydet sonrası yönlendirme
~~~

## Alıştırma
order-utils için testleri yaz; ürün formu ve "sipariş oluştur" mutation akışı için MSW ile bileşen testi ekle.`,
    verification: `**Kaynak:** [Vitest](https://vitest.dev/guide/), [Testing Library](https://testing-library.com/docs/react-testing-library/intro/).`,
  },
  "test-e2e": {
    body: `## Playwright

Gerçek tarayıcıda (Chromium, Firefox, WebKit) uçtan uca akış testi.

\`\`\`ts
import { test, expect } from "@playwright/test";

test("satış kullanıcısı sipariş oluşturur", async ({ page }) => {
  await page.goto("/orders/new");
  await page.getByLabel("Müşteri").selectOption("c-1");
  await page.getByRole("button", { name: "Ürün ekle" }).click();
  await page.getByRole("button", { name: "Siparişi oluştur" }).click();
  await expect(page).toHaveURL(/\\/orders\\/ord-/);
});
\`\`\`

## Çok tarayıcı ve viewport
\`playwright.config.ts\` içinde \`projects\` ile üç tarayıcı; viewport'lar: 360×800, 768×1024, 1280×800, 1440×900.

## İyi uygulamalar
- Rol/etiket seçicileri kullan (\`getByRole\`, \`getByLabel\`).
- Testler birbirinden **bağımsız** olsun; veriyi her testte hazırla.
- Yalnızca kritik iş akışlarını E2E'ye koy (yavaş ve pahalı).
- Başarısızlıklarda trace/screenshot sakla.

## Kendini sına

~~~quiz
E2E testlerinde hangi akışlar tercih edilir?
+ Kritik iş akışları (giriş, sipariş vb.)
- Her küçük fonksiyon
- Yalnızca stil
- Hiçbiri
~~~

~~~quiz
Playwright'ta tercih edilen seçici türü hangisidir?
+ Rol/etiket (getByRole, getByLabel)
- CSS sınıfı zinciri
- XPath uzun yol
- nth-child
~~~

~~~quiz
E2E testleri neden birbirinden bağımsız olmalıdır?
+ Sıraya bağımlı testler kırılgan ve ayıklanması zor olur
- Daha hızlı olduğu için
- Zorunlu olduğu için
- Önemi yok
~~~

## Alıştırma
3 kritik akış (giriş, ürün oluştur, sipariş oluştur) için E2E yaz; 3 tarayıcıda koştur.`,
    verification: `**Kaynak:** [Playwright dokümantasyonu](https://playwright.dev/docs/intro).`,
  },
  quality: {
    body: `## Kod kalitesi araçları

- **ESLint** (flat config): hataları ve riskli kalıpları yakalar.
- **Prettier**: biçim tartışmasını bitirir.
- **TypeScript strict**: derleme zamanı güvenlik.
- **Husky + lint-staged**: commit öncesi yalnızca değişen dosyaları kontrol.

\`\`\`json
{
  "scripts": { "lint": "eslint .", "test": "vitest run", "build": "tsc -b && vite build" },
  "lint-staged": { "*.{ts,tsx}": ["eslint --fix", "prettier --write"] }
}
\`\`\`

## CI (GitHub Actions)

\`\`\`yaml
name: ci
on: [push, pull_request]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build
\`\`\`

## Tanım: "Bitti" (Definition of Done)
TS hatasız, lint temiz, ilgili testler var, yükleme/hata/boş durumları, yetki kontrolü, anlamlı hata mesajı, production build başarılı.

## Kendini sına

~~~quiz
CI hattında tipik adım sırası hangisidir?
- Build → silme
+ Kurulum → lint → test → build
- Deploy → test
- Yalnızca deploy
~~~

~~~quiz
Husky + lint-staged ne sağlar?
- Otomatik deploy
- Otomatik test yazımı
- Kod şifreleme
+ Commit öncesi yalnızca değişen dosyaları kontrol etmeyi
~~~

~~~quiz
'Bitti' tanımında (Definition of Done) hangisi bulunur?
- Yalnızca çalışması
- Yalnızca kodun yazılması
- Reklam
+ TS hatasız, lint temiz, testler, yükleme/hata/boş durumları, yetki kontrolü
~~~

## Alıştırma
Projene CI ekle; bir PR'da lint hatası bırakıp CI'ın engellemesini gör.`,
    verification: `**Kaynak:** [GitHub Actions dokümantasyonu](https://docs.github.com/actions). Eylem sürümleri (\`@v4\`) zamanla güncellenir; güncel sürümü kontrol et.`,
  },
  perf: {
    body: `## Ölç → optimize et → tekrar ölç

**Temel Web Metrikleri (Core Web Vitals):** LCP (yükleme), INP (etkileşim), CLS (görsel kayma).

## Sık kazanımlar

1. **Kod bölme**: rota bazlı \`lazy\`.
2. **Görsel optimizasyonu**: doğru boyut/format (WebP/AVIF), \`loading="lazy"\`, genişlik/yükseklik belirt (CLS).
3. **Önbellek**: TanStack Query \`staleTime\`; HTTP önbellek başlıkları.
4. **Liste**: sayfalama; çok büyükte sanallaştırma.
5. **Bundle analizi**: ağır bağımlılıkları bul (visualizer eklentisi).
6. **Gereksiz global state / yeniden render**: Profiler ile bul.

## Araçlar
Lighthouse, Chrome DevTools Performance/Network, React Profiler, web.dev rehberleri.

## Kendini sına

~~~quiz
Hangisi bir Core Web Vitals metriğidir?
- RAM
- FPS-sunucu
- TTL
+ LCP
~~~

~~~quiz
Performans iyileştirmede doğru sıra hangisidir?
- Tahmin et → uygula
- Önce her şeyi memoize et
- Yalnızca bundle küçült
+ Ölç → iyileştir → tekrar ölç
~~~

~~~quiz
Görsellerde CLS'i önlemek için ne belirtilir?
- Renk
- Alt metni
+ Genişlik ve yükseklik
- Dosya adı
~~~

## Alıştırma
Bir sayfanın Lighthouse skorunu al; üç iyileştirme uygula; "önce/sonra" tablosunu README'ye yaz (sayılarla).`,
    verification: `**Kaynak:** [web.dev — Learn Performance](https://web.dev/learn/performance), [Core Web Vitals](https://web.dev/articles/vitals). Metrik eşikleri Google tarafından zamanla güncellenebilir; güncel tanımı kaynakta kontrol et.`,
  },
  "next-app": {
    body: `## App Router ve Server Components

Next.js App Router'da bileşenler **varsayılan olarak sunucuda** çalışır.

\`\`\`tsx
// app/maliyet/page.tsx — Server Component
export default async function Page() {
  const products = await prisma.costProduct.findMany();   // doğrudan veritabanı
  return <ProductList items={products} />;
}
\`\`\`

\`"use client"\` yalnızca etkileşim (state, event, tarayıcı API) gereken yaprak bileşenlerde kullanılır.

## Bu sitedeki örnek akış
Bu sitedeki maliyet sayfasının akışı (sayfa içi kopya):

\`\`\`ts
// actions.ts  →  "use server": bu dosyadaki fonksiyonlar sunucuda çalışır
"use server";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function addProduct(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return;
  const count = await prisma.costProduct.count();
  const product = await prisma.costProduct.create({ data: { name, order: count } });
  revalidatePath("/maliyet");               // liste sayfasının önbelleğini geçersiz kıl
  redirect(\`/maliyet/\${product.id}\`);        // yeni ürünün sayfasına git
}
\`\`\`

\`\`\`tsx
// page.tsx (Server Component): veriyi doğrudan veritabanından okur
const products = await prisma.costProduct.findMany({ orderBy: { order: "asc" } });
// <form action={addProduct}> : tarayıcıdan gelen form, sunucuda addProduct'u çalıştırır
\`\`\`

Akış: **sayfa (server)** → **form (action={addProduct})** → **server action** → **Prisma** → **\`revalidatePath\`** → yeniden sunucu render. Etkileşim gereken yerlerde (ör. silme onayı) küçük bir \`"use client"\` bileşeni kullanılır.

## Önemli
Bu depo **güncel Next.js sürümünü** kullanır; sürümler arası kırıcı değişiklikler olabilir. Kod yazmadan önce \`node_modules/next/dist/docs/\` altındaki ilgili rehbere bak. (Örneğin bu sürümde \`params\` ve \`searchParams\` **Promise**'tir ve \`await\` edilir.)

## Kendini sına

~~~quiz
Next.js App Router'da bileşenler varsayılan olarak nerede çalışır?
+ Sunucuda (Server Component)
- Tarayıcıda
- Yalnızca edge'de
- Worker'da
~~~

~~~quiz
¦"use client"¦ ne zaman kullanılır?
- Her dosyada
- Yalnızca sayfalarda
+ State, olay işleyici veya tarayıcı API'si gereken yaprak bileşenlerde
- Veritabanı erişiminde
~~~

~~~quiz
Mutasyondan sonra liste sayfasının önbelleğini geçersiz kılmak için ne kullanılır?
- window.reload
- setTimeout
+ revalidatePath
- localStorage
~~~

## Alıştırma
Yukarıdaki kodu satır satır incele: hangi parçanın sunucuda, hangisinin istemcide çalıştığını işaretle; \`revalidatePath\` olmasaydı kullanıcı ne görürdü, bir cümleyle açıkla.`,
    verification: `**Kaynak:** Kendi repondaki \`node_modules/next/dist/docs/\` ve [Next.js dokümantasyonu](https://nextjs.org/docs). \`params\`/\`searchParams\` Promise davranışı bu repodaki sayfalarda görülebilir (\`await params\`).`,
  },
  "next-data": {
    body: `## Server Actions

\`\`\`ts
"use server";
export async function addProduct(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return;
  await prisma.costProduct.create({ data: { name } });
  revalidatePath("/maliyet");
}
\`\`\`

\`\`\`tsx
<form action={addProduct}><input name="name" required /><button>Ekle</button></form>
\`\`\`

## Güvenlik
Server action'lar **herkese açık HTTP uç noktalarıdır**; yetki kontrolü ve girdi doğrulamasını action içinde yap.

## Veri tutarlılığı
- Mutasyondan sonra \`revalidatePath\` / \`revalidateTag\`.
- Formda bekleme durumu: \`useFormStatus\`, \`useTransition\`.
- Hata: doğrulama sonucu döndür veya hata sınırını kullan.

## Kendini sına

~~~quiz
Server Action'lar güvenlik açısından nasıl ele alınmalıdır?
- Gizlidir, kontrol gerekmez
- Yalnızca CSS ile korunur
- Sadece istemcide doğrulanır
+ Açık uç nokta gibi: yetki ve girdi doğrulaması action içinde yapılır
~~~

~~~quiz
Formda bekleme durumunu göstermek için hangileri kullanılır?
- setTimeout
- alert
- localStorage
+ useFormStatus / useTransition / useActionState'in pending değeri
~~~

## Alıştırma
Bir formu hem sunucu doğrulamasıyla hem \`useActionState\` ile hata mesajı gösterecek şekilde dönüştür.`,
    verification: `**Kaynak:** [Next.js — Server Actions ve veri mutasyonu](https://nextjs.org/docs). Server action'ların açık uç nokta gibi ele alınması gerektiği resmi güvenlik rehberlerinde belirtilir.`,
  },
  deploy: {
    body: `## Yayınlama akışı (Vercel + Postgres örneği)

1. Depoyu Vercel'e bağla; \`main\` her push'ta production'a, dallar **preview** URL'ine dağıtılır.
2. **Ortam değişkenleri**: \`DATABASE_URL\` gibi secret'lar Vercel panelinde; koda veya repoya koyma.
3. **Veritabanı migrasyonu**: Şema değişince \`prisma migrate deploy\` production veritabanına uygulanmalı (build adımına ekleyebilir veya elle çalıştırabilirsin). **Migrasyon uygulanmadan yeni tablo kullanan sayfa 500 verir.**
4. **Gözlemlenebilirlik**: Vercel runtime logları; hata izleme (Sentry vb.).

## Kontrol listesi
- [ ] Build yerelde geçiyor
- [ ] Env değişkenleri production'da tanımlı
- [ ] Migrasyon uygulandı
- [ ] Önizleme dağıtımında akış test edildi
- [ ] Hata ve log izleme açık

## Kendini sına

~~~quiz
DATABASE_URL gibi sırlar nerede tutulmalıdır?
- Kaynak kodda
+ Platformun ortam değişkenlerinde, repoda değil
- README'de
- public klasöründe
~~~

~~~quiz
Yeni tabloyu kullanan kod yayına gitmeden önce ne yapılmalıdır?
+ Migrasyon production veritabanına uygulanmalıdır
- Hiçbir şey
- Tabloyu elle silmek
- Önbelleği temizlemek
~~~

~~~quiz
Dal (branch) push'larında Vercel ne üretir?
- Production dağıtımı
- Hiçbir şey
- Veritabanı yedeği
+ Preview (önizleme) dağıtımı
~~~

## Alıştırma
Bu sitenin (\`personelweb\`) bir şema değişikliği için migrasyon → push → production sırasını yaz ve her adımın başarısızlık belirtisini listele.`,
    verification: `**Kaynak:** [Vercel dokümantasyonu](https://vercel.com/docs), [Prisma — migrate deploy](https://www.prisma.io/docs). Bu sitedeki "migrasyon uygulanmadan sayfa 500 verir" gözlemi bu projede yaşandı (maliyet tabloları).`,
  },
  git: {
    body: `## Git akışı

\`\`\`text
main
 └─ develop
     ├─ feature/products
     ├─ feature/orders
     └─ fix/order-total
\`\`\`

## Conventional commits

\`\`\`text
feat(products): ürün listesi
fix(orders): toplam hesabı düzeltildi
refactor(auth): token servisi ayrıştırıldı
test(products): CRUD testleri
docs(api): sipariş uçları
\`\`\`

## Pull Request kontrol listesi
- [ ] TypeScript temiz · ESLint temiz · testler geçiyor
- [ ] \`console.log\` yok
- [ ] Güvenlik gözden geçirildi (girdi doğrulama, yetki)
- [ ] Responsive ve erişilebilirlik kontrol edildi
- [ ] API sözleşmesi güncellendi
- [ ] Loading/error/empty durumları

## Kod incelemesi yapmak
Davranışı, test kapsamını, güvenliği ve okunabilirliği incele; **kişiyi değil kodu** eleştir; soru sorarak öner.

## Çatışma çözme
\`git merge main\` veya \`git rebase main\`; çakışan dosyada iki tarafı da anla, yalnızca birini körü körüne seçme.

## Kendini sına

~~~quiz
Conventional commit örneği hangisidir?
- düzeltme yaptım
+ fix(orders): toplam hesabı düzeltildi
- asdf
- update
~~~

~~~quiz
Kod incelemesinde yaklaşım nasıl olmalıdır?
- Kişiyi eleştirmek
- Hiç yorum yapmamak
- Sadece onaylamak
+ Kişiyi değil kodu eleştirmek, soru sorarak önermek
~~~

~~~quiz
Çakışma çözerken doğru yaklaşım nedir?
- Hep kendi tarafını seçmek
- Hep karşı tarafı seçmek
+ İki tarafı da anlayıp bilinçli birleştirmek
- Dosyayı silmek
~~~

## Alıştırma
Bir feature dalı aç, 3 anlamlı commit yap, PR açıklaması yaz ve kendi PR'ını kontrol listesiyle incele.`,
    verification: `**Kaynak:** [Pro Git (Türkçe)](https://git-scm.com/book/tr/v2), [Conventional Commits](https://www.conventionalcommits.org).`,
  },
  integration: {
    body: `## Kırıcı değişiklik senaryosu

Backend ekibi bir alanı **\`price → unitPrice\`** olarak yeniden adlandırdı. Ne olur?

1. **Tespit**: Zod şeması parse hatası verir; veya E2E/sözleşme testi kırılır.
2. **Tip modelini güncelle**: \`Product\` tipi ve şema.
3. **Adapter**: Eski ve yeni biçimi tek iç modele çeviren katman, geçiş döneminde ikisini de kabul eder:

\`\`\`ts
const raw = productSchemaV2.or(productSchemaV1).parse(json);
const price = "unitPrice" in raw ? raw.unitPrice : raw.price;
\`\`\`

4. **Testleri güncelle** (MSW handler'ları dahil).
5. **PR notu**: Neyin değiştiği, geçiş stratejisi, geri alma planı.

## Önlemler
- Sözleşmeyi (OpenAPI) kod olarak versiyonla ve CI'da doğrula.
- Alan kaldırmayı önce **deprecated** işaretle, sonra kaldır.
- Ekipler arasında değişiklik duyurusu ve takvim.

## Kendini sına

~~~quiz
Bir API alanının adı değiştiğinde güvenli geçiş için ne yapılır?
+ Geçiş döneminde eski ve yeni biçimi kabul eden adapter + deprecation
- Anında eskiyi silmek
- Hiç haber vermemek
- Frontend'i dondurmak
~~~

~~~exercise js Alan adı geçişi (adapter)
--- başlangıç
// Eski biçim: { price: 1200 }  — Yeni biçim: { unitPrice: 1200 }
// İkisini de kabul edip tek iç modele çevir: { fiyat }. İkisi de yoksa Error fırlat.
function fiyatOku(ham) {
}
--- test
test("eski", () => assert.deepEqual(fiyatOku({ price: 1200 }), { fiyat: 1200 }));
test("yeni", () => assert.deepEqual(fiyatOku({ unitPrice: 900 }), { fiyat: 900 }));
test("ikisi de varsa yeni geçerli", () => assert.deepEqual(fiyatOku({ price: 1, unitPrice: 2 }), { fiyat: 2 }));
test("hiçbiri yoksa hata", () => assert.throws(() => fiyatOku({})));
--- ipucu
'unitPrice' in ham ile kontrol et.
--- çözüm
function fiyatOku(ham) {
  if ("unitPrice" in ham) return { fiyat: ham.unitPrice };
  if ("price" in ham) return { fiyat: ham.price };
  throw new Error("Fiyat alanı yok");
}
~~~

## Alıştırma
Bu senaryoyu kendi mini API'nde uygula; eski ve yeni biçimin birlikte çalıştığı bir geçiş dönemi tasarla.`,
    verification: `Bu ders bir **uygulama senaryosudur**; belirli bir kaynak iddiası içermez. Yüklediğin "Enterprise React 19 + Vite" rehberinin 3I bölümü ile uyumludur.`,
  },
  senior: {
    body: `## Kıdemli düzeyde ayrım yaratan beceriler

1. **Trade-off düşünme**: "En iyi teknoloji" yoktur; bağlama göre ödünleşimler vardır. Kararı yazıya dök (ADR).
2. **Sadelik**: Gereksiz soyutlama ve teknolojiden kaçın; sınırları net tut.
3. **Hata ve gözlemlenebilirlik**: İstek kimliği, yapılandırılmış log, hata izleme, gecikme ölçümü.
4. **Teknik borç yönetimi**: Borcu görünür kıl (liste), kasıtlı ödünleri belgele, refactor'u küçük ve test korumalı yap.
5. **İletişim**: Kod incelemesi, tasarım dokümanı (RFC), net PR açıklamaları.
6. **Güvenlik ve veri**: Yetkilendirme backend'de; sır yönetimi; veri modelini yanlış yönlendirmeden tasarla.

## Okuma
- *Refactoring* (Martin Fowler) — güvenli yeniden düzenleme.
- *Designing Data-Intensive Applications* (Martin Kleppmann) — veri sistemleri mimarisi.

## Beş yıl sonunda
Küçük bir ekibin teknik kararlarını sahiplenebilir, başkasının kodunu gerekçeleriyle değerlendirebilir, üretimde çıkan sorunu ölçerek teşhis edebilirsin.

## Kendini sına

~~~quiz
ADR neden yazılır?
+ Mimari kararı, alternatifleri ve gerekçeyi kayda geçirmek için
- Kodu hızlandırmak
- Test yazmak
- Lisans için
~~~

~~~quiz
Teknik borç için sağlıklı yaklaşım hangisidir?
- Yok saymak
- Hepsini bir gecede yeniden yazmak
- Sadece suçlu aramak
+ Görünür kılmak, kasıtlı ödünleri belgelemek, küçük ve test korumalı refactor
~~~

~~~reveal
Bir teknolojiyi seçerken 'en iyisi hangisi?' yerine hangi soruyu sormalısın?
--- cevap
'Bu bağlamda hangi ödünleşimler (trade-off) var?' Ekip bilgisi, bakım maliyeti, ölçek, güvenlik ve süre gibi kısıtlara göre karar verilir ve gerekçe ADR ile yazılır.
~~~

## Alıştırma
Kendi projenden 5 mimari kararı ADR olarak yaz; her birinde alternatifleri ve neden seçmediğini belirt.`,
    verification: `Bu bölüm, sektör kaynaklarında (Fowler, Kleppmann) yaygın önerilerin özetidir; belirli bir olgusal iddia içermez.`,
  },
};
