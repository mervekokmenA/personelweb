import { Q, type InterviewTopic } from "./types";

export const sqlApi: InterviewTopic = {
  id: "sql-api",
  group: "Mendix ve analistlik",
  title: "SQL, Veri ve API",
  description: "Analistlik ve low-code mülakatlarında sık çıkan SQL, veri modelleme, REST/JSON ve entegrasyon temelleri.",
  categories: [
    {
      id: "sql",
      title: "SQL",
      questions: [
        Q("sql-1", 1, "INNER, LEFT, RIGHT ve FULL JOIN farkı nedir?",
`- **INNER JOIN**: İki tabloda **eşleşen** satırlar.
- **LEFT JOIN**: Soldaki tablonun **tüm** satırları + sağdan eşleşenler (yoksa NULL).
- **RIGHT JOIN**: Sağdaki tablonun tüm satırları + soldan eşleşenler.
- **FULL JOIN**: İki tarafın tüm satırları (eşleşmeyenler NULL).
¦¦¦sql
SELECT c.name, o.id
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id;
¦¦¦
Bu sorgu, **siparişi olmayan müşterileri de** listeler.`),
        Q("sql-2", 1, "WHERE ile HAVING farkı nedir?",
`- **WHERE**: **Gruplamadan önce** satırları filtreler.
- **HAVING**: **Gruplamadan sonra**, toplam (aggregate) sonuçları filtreler.
¦¦¦sql
SELECT customer_id, COUNT(*) AS adet
FROM orders
WHERE status = 'Onaylandı'
GROUP BY customer_id
HAVING COUNT(*) > 5;
¦¦¦`),
        Q("sql-3", 1, "PRIMARY KEY ve FOREIGN KEY nedir?",
`- **Primary key**: Satırı **benzersiz** tanımlar; NULL olamaz.
- **Foreign key**: Başka tablonun anahtarına **referans**; **referans bütünlüğünü** sağlar (olmayan müşteriye sipariş açılamaz).`),
        Q("sql-4", 1, "DELETE, TRUNCATE ve DROP farkı nedir?",
`- **DELETE**: Satırları (WHERE ile **seçerek**) siler; geri alınabilir (transaction), tetikleyicileri çalıştırır.
- **TRUNCATE**: Tablodaki **tüm satırları** hızlıca siler; yapı kalır.
- **DROP**: **Tabloyu tamamen** kaldırır (yapı dahil).`),
        Q("sql-5", 2, "UNION ile UNION ALL farkı nedir?",
`- **UNION**: İki sorgu sonucunu birleştirir ve **tekrarlayan satırları kaldırır** (daha yavaş).
- **UNION ALL**: Birleştirir, **tekrarları korur** (daha hızlı).`),
        Q("sql-6", 2, "NULL ile çalışırken nelere dikkat edilir?",
`- **NULL = bilinmeyen**; ¦= NULL¦ ile karşılaştırılmaz → **IS NULL / IS NOT NULL** kullan.
- NULL ile aritmetik NULL verir; **COALESCE(x, 0)** ile varsayılan değer ver.
- **COUNT(*)** tüm satırları, **COUNT(sütun)** NULL olmayanları sayar.`),
        Q("sql-7", 2, "Her müşterinin toplam sipariş tutarını ve en yüksek 3 müşteriyi nasıl bulursunuz?",
`¦¦¦sql
SELECT c.name, SUM(o.total) AS toplam
FROM customers c
JOIN orders o ON o.customer_id = c.id
GROUP BY c.name
ORDER BY toplam DESC
LIMIT 3;
¦¦¦
(SQL Server'da **TOP 3**, Oracle'da **FETCH FIRST 3 ROWS ONLY**.)`),
        Q("sql-8", 2, "Index nedir? Ne zaman faydalı, ne zaman zararlı?",
`**Index**, aramayı hızlandıran ek veri yapısıdır (kitap dizini gibi).
- **Faydalı**: Sık **WHERE / JOIN / ORDER BY** kullanılan sütunlar, büyük tablolar.
- **Zararlı**: Çok yazılan tablolarda **yazma yavaşlar**, disk alanı artar; çok az satırlı tabloda anlamsız.`),
        Q("sql-9", 3, "Alt sorgu (subquery) ile JOIN farkı? Window function nedir?",
`- **Subquery**: Sorgu içinde sorgu; basit filtre/karşılaştırmada okunaklı. **JOIN** genelde büyük verilerde daha öngörülebilir performans verir (optimizer'a göre değişir).
- **Window function**: Satırları **gruplamadan** hesaplama (sıra, kümülatif toplam).
¦¦¦sql
SELECT name, total,
       RANK() OVER (ORDER BY total DESC) AS sira
FROM orders;
¦¦¦`),
      ],
    },
    {
      id: "veri",
      title: "Veri modelleme",
      questions: [
        Q("veri-1", 1, "Normalizasyon nedir? 1NF, 2NF, 3NF?",
`Veri **tekrarını** azaltıp tutarlılığı artırma.
- **1NF**: Her hücrede **tek değer**, tekrar eden grup yok.
- **2NF**: 1NF + **kısmi bağımlılık yok** (bileşik anahtarın bir parçasına bağlı nitelik yok).
- **3NF**: 2NF + **geçişli bağımlılık yok** (anahtar dışı nitelik, başka anahtar dışı niteliğe bağlı olmaz).
Okuma performansı için **bilinçli denormalizasyon** yapılabilir.`),
        Q("veri-2", 2, "1-1, 1-N, N-N ilişkiler nasıl modellenir?",
`- **1-N**: Çok tarafındaki tabloda **foreign key** (Sipariş → Müşteri).
- **N-N**: **Ara tablo** (Öğrenci–Ders için Kayıt tablosu; iki foreign key).
- **1-1**: Genelde tek tabloda ya da iki tabloda aynı anahtar.
Mendix'te: **Reference** (1-N) ve **Reference set** (N-N).`),
        Q("veri-3", 2, "Veri kalitesi sorunlarını (tekrar, eksik, tutarsız) nasıl ele alırsınız?",
`**Profilleme** (hangi alanlarda eksik/tekrar var), **doğrulama kuralları** (zorunlu, format, benzersiz), **temizleme/standartlaştırma**, kaynak sistemde **düzeltme**, veri sahibi (data owner) belirleme, düzenli **izleme/rapor**.`),
      ],
    },
    {
      id: "api",
      title: "REST, JSON ve entegrasyon",
      questions: [
        Q("api-1", 1, "REST nedir? HTTP metotları ve idempotency?",
`**REST**: Kaynak odaklı, HTTP üzerinde, durumsuz (stateless) API stili.
- **GET** okuma (güvenli, **idempotent**), **POST** oluşturma (idempotent değil), **PUT** tam güncelleme (**idempotent**), **PATCH** kısmi güncelleme, **DELETE** silme (**idempotent**).
**Idempotent**: Aynı isteği birden çok kez göndermek sonucu değiştirmez.`),
        Q("api-2", 1, "Sık kullanılan HTTP durum kodları?",
`- **200** OK, **201** Created, **204** No Content
- **400** Bad Request (hatalı istek), **401** Unauthorized (kimlik yok), **403** Forbidden (yetki yok), **404** Not Found, **409** Conflict, **422** Unprocessable (doğrulama hatası)
- **500** Sunucu hatası, **502/503/504** ağ geçidi/servis yok
İlk rakam: **2** başarı, **3** yönlendirme, **4** istemci hatası, **5** sunucu hatası.`),
        Q("api-3", 1, "JSON nedir? Örnek bir yapı?",
`**JSON**: Anahtar-değer tabanlı, hafif veri formatı (nesne, dizi, metin, sayı, boolean, null).
¦¦¦json
{
  "id": 12,
  "customer": "Ayşe",
  "lines": [ { "product": "Kalem", "qty": 3 } ],
  "approved": false
}
¦¦¦
XML'e göre daha hafif ve okunaklı; REST'te standart.`),
        Q("api-4", 2, "API'de kimlik doğrulama yöntemleri nelerdir?",
`- **API key**: Basit anahtar (header'da).
- **Basic auth**: Kullanıcı/parola (sadece HTTPS ile).
- **Bearer token / JWT**: İmzalı token; süreli.
- **OAuth 2.0**: Yetki devri (kullanıcı adına erişim); access/refresh token.
Her zaman **HTTPS**; gizli anahtarı kodda değil **yapılandırmada** tut.`),
        Q("api-5", 2, "Entegrasyon projesinde analist ne tanımlar?",
`**Kapsam ve veri**: hangi sistem, hangi veri, hangi yönde (tek yön / çift yön), **sıklık** (anlık / toplu), **eşleme** (alan karşılıkları), **hata durumları** (yeniden deneme, bildirim), **güvenlik** (kimlik doğrulama), **performans/hacim**, **test verisi** ve sorumlular.
Çıktı: **arayüz (interface) dokümanı** ve sıra (sequence) diyagramı.`),
        Q("api-6", 3, "Senkron ve asenkron entegrasyon farkı? Ne zaman hangisi?",
`- **Senkron**: İstek–cevap anında; çağıran **bekler** (örn. fiyat sorgulama).
- **Asenkron**: İstek kuyruğa alınır, sonuç **sonra** bildirilir (örn. toplu rapor, uzun işlem, mesaj kuyruğu).
Uzun veya hataya açık işlerde asenkron; **dayanıklılık** ve kullanıcı bekletmeme avantajı.`),
      ],
    },
    {
      id: "sik",
      title: "İnternette sık sorulanlar (çok kaynakta geçenler)",
      questions: [
        Q("sik-1", 2, "Clustered ve non-clustered index farkı nedir?",
`- **Clustered index**: Tablo verisinin **fiziksel sırasını** belirler; tabloda **yalnızca bir tane** olabilir (genelde birincil anahtar). Veri index'in yaprağındadır.
- **Non-clustered index**: Verinin **ayrı bir dizini**dir; yaprakta satırı gösteren bir **işaretçi** bulunur; birden çok olabilir.
Aralık sorgularında clustered, farklı sütunlarla aramada non-clustered faydalıdır (veritabanına göre ayrıntılar değişir).`),
        Q("sik-2", 2, "Yüksek trafikli bir sistem için yük testi (load testing) nasıl yapılır?",
`Gerçekçi **kullanıcı senaryoları** belirle, **JMeter/k6/Gatling** ile artan sanal kullanıcı yükü uygula; **yanıt süresi, hata oranı, işlem/sn, CPU-bellek-veritabanı** kullanımını izle. Darboğazı bul (çoğunlukla veritabanı), düzelt, **tekrar ölç**. Üretime benzer ortamda ve gerçekçi veriyle yap.`),
        Q("sik-3", 2, "Veri tabanında transaction ve ACID nedir?",
`**Transaction**: Ya hep birlikte başarılı olan ya da hiç uygulanmayan işlem grubu. **ACID**: **Atomicity** (bölünmezlik), **Consistency** (tutarlılık), **Isolation** (yalıtım), **Durability** (kalıcılık). Örn. havale: bir hesaptan düşme ve diğerine ekleme **birlikte** olmalı. Mendix microflow'ları da varsayılan olarak **transaction** içinde çalışır.`),
      ],
    },
  ],
};
