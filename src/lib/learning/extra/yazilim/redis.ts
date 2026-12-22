import { extraModule } from "../builder";
import { web } from "../../helpers";
import { md, qz, quizBlock as Qb } from "../mulakat/kit";

const dogrulama = md(
  "Bu modül, Redis resmî dokümantasyonundaki (redis.io) kavram ve komut tanımlarına dayanır; metinler özgündür. " +
    "Sürüme ve dağıtıma (Redis, Valkey, bulut yönetimli hizmetler) göre varsayılanlar ve özellikler değişebilir; ayrıntı için kullandığın sürümün dokümanına bak.",
);

const temel = md(`
## Redis nedir?
**Redis**, verileri **bellekte (RAM)** tutan çok hızlı bir **anahtar–değer (key-value)** veri deposudur. Yanıt süreleri genelde **mikrosaniye–milisaniye** düzeyindedir. En sık kullanım: **önbellek (cache)**, **oturum deposu**, **hız sınırlama (rate limit)**, **kuyruk**, **sıralama tabloları (leaderboard)**, **pub/sub** mesajlaşma.

Redis, PostgreSQL gibi ilişkisel veritabanının **yerine değil, yanında** kullanılır: asıl veri DB'de durur, sık okunan ya da geçici veri Redis'te tutulur.

## Veri tipleri
| Tip | Ne için | Örnek komutlar |
|---|---|---|
| **String** | Metin, sayı, serileştirilmiş JSON | ¦SET¦, ¦GET¦, ¦INCR¦ |
| **Hash** | Nesne alanları (kullanıcı profili) | ¦HSET¦, ¦HGET¦, ¦HGETALL¦ |
| **List** | Sıralı liste, basit kuyruk | ¦LPUSH¦, ¦RPUSH¦, ¦LPOP¦, ¦BRPOP¦ |
| **Set** | Tekrarsız küme | ¦SADD¦, ¦SISMEMBER¦, ¦SMEMBERS¦ |
| **Sorted Set** | Skora göre sıralı küme (leaderboard) | ¦ZADD¦, ¦ZRANGE¦, ¦ZREVRANGE¦ |
| **Stream** | Kalıcı olay günlüğü, tüketici grupları | ¦XADD¦, ¦XREADGROUP¦ |

Ayrıca bitmap, HyperLogLog (yaklaşık benzersiz sayım) ve coğrafi indeks gibi özel yapılar vardır.

## Temel komutlar
~~~js
SET kullanici:42:ad "Ayşe"          // yaz
GET kullanici:42:ad                  // oku → "Ayşe"
SET oturum:abc "veri" EX 3600       // 1 saat sonra otomatik silinsin
EXPIRE oturum:abc 600               // ömrü 600 sn yap
TTL oturum:abc                      // kalan süre (sn); -1 = süresiz, -2 = anahtar yok
INCR sayac                           // atomik +1
HSET kullanici:42 ad "Ayşe" yas 30
HGETALL kullanici:42
~~~

## Neden hızlı?
- Veri **bellekte**dir.
- Komutlar tek bir ana iş parçacığında sırayla yürütülür; bu yüzden her komut **atomik**tir (ör. ¦INCR¦ iki istemcide bile doğru sayar).
- Basit ve verimli veri yapıları.

## Anahtar adlandırma
İki nokta ile hiyerarşi: ¦kullanici:42:profil¦, ¦urun:7:stok¦. Tutarlı bir önek, bakımı ve silmeyi kolaylaştırır.

## Kendini sına
${Qb("Redis'in birincil olarak ne tür bir veri deposu olduğu söylenebilir?", ["Disk tabanlı ilişkisel veritabanı", "Bellek tabanlı anahtar–değer veri deposu", "Belge veritabanı (SQL)", "Dosya sunucusu"], 1, "Redis verileri bellekte tutar; bu yüzden çok hızlıdır. Kalıcılık seçenekleri ayrıca vardır.")}

${Qb("¦SET oturum:abc \"veri\" EX 3600¦ komutu ne yapar?", ["Anahtarı sonsuza dek saklar", "Anahtarı yazar ve 3600 saniye sonra otomatik silinmesini sağlar", "Anahtarı 3600 kez artırır", "Hata verir"], 1, "EX saniye cinsinden ömür (TTL) belirler; süre dolunca anahtar silinir.")}

${Qb("Hangi komut bir sayaç anahtarını atomik olarak 1 artırır?", ["¦SET¦", "¦INCR¦", "¦GETSET¦", "¦HGET¦"], 1, "INCR atomiktir; eşzamanlı istemcilerde de sayım doğru kalır.")}
`);

const kaliplar = md(`
## 1) Cache-aside (en yaygın önbellek kalıbı)
1. İstek gelir → önce **Redis'e** bak.
2. **Bulunduysa (hit)** onu döndür.
3. **Bulunamadıysa (miss)** veritabanından oku, sonucu **TTL ile** Redis'e yaz, döndür.
4. Veri **değişince** ilgili anahtarı **sil** (invalidation) ya da güncelle.

~~~js
async function kullaniciGetir(id) {
  const anahtar = "kullanici:" + id;
  const onbellek = await redis.get(anahtar);
  if (onbellek) return JSON.parse(onbellek);          // hit
  const kullanici = await db.query("SELECT * FROM users WHERE id = $1", [id]);
  await redis.set(anahtar, JSON.stringify(kullanici), { EX: 300 }); // 5 dk
  return kullanici;                                   // miss
}
~~~

**Dikkat edilecekler**
- **TTL** koy; yoksa bellek dolar ve eski veri kalır.
- **Cache stampede (thundering herd):** popüler anahtar süresi dolunca çok istek aynı anda DB'ye gider → **kilit**, **TTL'ye rastgele sapma (jitter)** ya da erken yenileme kullan.
- **Tutarlılık:** önbellek ile DB bir süre farklı olabilir; yazmada anahtarı silmek yaygın çözümdür.

## 2) Oturum (session) deposu
Oturum verisini **String/Hash** olarak **TTL** ile sakla (ör. 30 dk, her istekte uzat). Birden çok sunucu aynı oturumlara erişebilir.

## 3) Hız sınırlama (sabit pencere)
~~~js
async function izinVar(kullaniciId, limit = 100) {
  const anahtar = "hiz:" + kullaniciId + ":" + Math.floor(Date.now() / 60000); // dakika penceresi
  const sayi = await redis.incr(anahtar);
  if (sayi === 1) await redis.expire(anahtar, 60);
  return sayi <= limit;
}
~~~

## 4) Pub/Sub ve kuyruk
- **Pub/Sub:** yayınlanan mesajlar o anda dinleyen abonelere gider; **kalıcı değildir** (abone yoksa mesaj kaybolur).
- **List** ile basit iş kuyruğu: ¦LPUSH¦ ile ekle, ¦BRPOP¦ ile bekleyerek al.
- Güvenilir/kalıcı akış için **Stream** (tüketici grupları, onaylama) kullanılır.

## 5) Dağıtık kilit (basit)
~~~js
// sahibi benzersiz belirteç; NX: yoksa yaz; PX: milisaniye TTL
SET kilit:rapor token123 NX PX 30000
~~~
Bırakırken **yalnızca kendi belirtecin eşleşiyorsa** sil (Lua betiği ile atomik). Kritik tutarlılık için tek bir Redis'e güvenmenin sınırlarını bil.

## 6) Sıralama tablosu
¦ZADD skorlar 1500 "ali"¦, ¦ZREVRANGE skorlar 0 9 WITHSCORES¦ → ilk 10.

## Kendini sına
${Qb("Cache-aside kalıbında önbellek ıska (miss) olduğunda ne yapılır?", ["Hata döndürülür", "Veritabanından okunur, sonuç TTL ile Redis'e yazılıp döndürülür", "Önbellek silinir", "İstek reddedilir"], 1, "Miss olunca asıl kaynaktan okunur ve sonraki istekler için önbelleğe yazılır.")}

${Qb("Popüler bir anahtarın süresi dolduğunda çok istek aynı anda DB'ye giderse buna ne denir?", ["Cache hit", "Cache stampede", "Pub/Sub", "Sharding"], 1, "Aynı anda çok sayıda miss'in veritabanını yüklemesine stampede denir; kilit ve jitter ile hafifletilir.")}

${Qb("Pub/Sub mesajları hakkında hangisi doğrudur?", ["Kalıcıdır, her zaman saklanır", "Dinleyen yoksa mesaj kaybolur; kalıcılık için Stream gerekir", "Sadece diske yazılır", "Sadece list ile çalışır"], 1, "Pub/Sub 'ateşle ve unut' modelindedir; kalıcı ve onaylı tüketim için Stream kullanılır.")}

${Qb("Hız sınırlamada INCR + EXPIRE kombinasyonu ne sağlar?", ["Her istekte yeni anahtar", "Belirli bir zaman penceresinde istek sayısını sayıp pencere sonunda anahtarı otomatik silmek", "Veriyi diske yazmak", "Kilit almak"], 1, "INCR sayar, EXPIRE pencere süresini belirler; sabit pencere sınırlamasının temelidir.")}
`);

const isletim = md(`
## Kalıcılık (persistence)
Redis bellekte çalışsa da diske yazabilir:
- **RDB:** belirli aralıklarla **anlık görüntü (snapshot)**; hızlı yeniden başlatma, ama son anlık görüntüden sonraki yazmalar kaybolabilir.
- **AOF (Append Only File):** her yazma komutunu günlüğe ekler; daha az veri kaybı, daha büyük dosya.
- İkisi birlikte de kullanılabilir. **Salt önbellek** ise kalıcılık gerekmeyebilir.

## Bellek ve tahliye (eviction)
Bellek sınırsız değildir. ¦maxmemory¦ ve ¦maxmemory-policy¦ ile dolunca ne olacağı belirlenir:
- **noeviction:** yeni yazmaları reddeder.
- **allkeys-lru:** tüm anahtarlardan **en az yakın zamanda kullanılanı** siler (önbellek için yaygın).
- **volatile-lru / volatile-ttl:** yalnızca TTL'si olan anahtarlar arasından siler.
- **allkeys-lfu:** en az sık kullanılanı siler.
Önbellek olarak kullanıyorsan çoğunlukla **allkeys-lru** uygundur.

## Ölçekleme ve yüksek erişilebilirlik
- **Replikasyon:** birincil (primary) → kopya (replica); okuma dağıtma ve yedek.
- **Sentinel:** birincil çökerse otomatik **failover** ve izleme.
- **Cluster:** veriyi **16384 hash slotuna** bölerek birden çok düğüme dağıtır (yatay ölçekleme).
- Yönetilen hizmetler (ör. AWS ElastiCache) bunların çoğunu senin yerine yönetir.

## Üretimde dikkat
- ¦KEYS *¦ kullanma → tüm anahtarları tarar ve sunucuyu **bloklar**; bunun yerine **¦SCAN¦** ile adım adım tara.
- **Büyük anahtarlar** (çok büyük hash/list) ve **sıcak anahtarlar** (tek anahtara aşırı yük) sorun yaratır.
- **Şifre/TLS** ve ağ erişimi kısıtla; Redis'i internete açma.
- **Gizli bilgi** (parola, kişisel veri) önbelleğe şifresiz ve süresiz yazma.
- İzleme: bellek kullanımı, hit oranı, gecikme, bağlantı sayısı, tahliye edilen anahtar sayısı.

## Node.js'te kullanım
~~~js
import { createClient } from "redis";

const redis = createClient({ url: process.env.REDIS_URL });
redis.on("error", (e) => console.error("Redis hatası:", e));
await redis.connect();

await redis.set("selam", "dünya", { EX: 60 });
console.log(await redis.get("selam")); // "dünya"
~~~
Node.js için popüler istemciler: **node-redis** (resmî) ve **ioredis**. Bağlantı bilgisini **ortam değişkeninde** tut, koda yazma. Redis erişilemezse uygulamanın **önbelleksiz de çalışabilmesi** (zarif düşüş) tasarım hedefi olmalı.

## Kendini sına
${Qb("Üretimde tüm anahtarları listelemek için ¦KEYS *¦ yerine neden ¦SCAN¦ kullanılır?", ["SCAN daha eski bir komuttur", "KEYS tek seferde tarayıp sunucuyu bloklayabilir; SCAN adım adım tarar", "SCAN veriyi siler", "KEYS sadece string bulur"], 1, "KEYS büyük veri kümelerinde Redis'i bloke eder; SCAN imleç (cursor) ile parça parça tarar.")}

${Qb("Önbellek olarak kullanılan Redis dolduğunda genellikle hangi tahliye politikası uygundur?", ["noeviction", "allkeys-lru", "Hiçbiri; Redis sınırsızdır", "volatile-ttl yalnızca"], 1, "allkeys-lru, en az yakın zamanda kullanılan anahtarları silerek önbellek davranışı sağlar.")}

${Qb("Redis Cluster veriyi nasıl dağıtır?", ["Tek düğümde tutar", "16384 hash slotuna bölüp düğümler arasında dağıtır", "Dosya sistemine yazar", "SQL tablolarına böler"], 1, "Cluster, anahtarı hash'leyip slota atar ve slotları düğümlere dağıtır.")}

${Qb("RDB ile AOF arasındaki temel fark nedir?", ["RDB her komutu kaydeder, AOF anlık görüntü alır", "RDB belirli aralıklarla anlık görüntü alır, AOF her yazma komutunu günlüğe ekler", "İkisi de aynıdır", "AOF yalnızca bellekte tutar"], 1, "RDB periyodik snapshot'tır; AOF yazma günlüğüdür ve genelde daha az veri kaybı sağlar.")}
`);

export const redisModule = extraModule({
  id: "ek-redis",
  title: "Redis: Önbellek, Oturum ve Kuyruk Kalıpları",
  tagline: "Veri tipleri, TTL, cache-aside, hız sınırlama, pub/sub, kalıcılık, tahliye, ölçekleme ve Node.js ile kullanım",
  description:
    "Redis'in veri tiplerini, temel komutlarını ve en yaygın kullanım kalıplarını (cache-aside, oturum, hız sınırlama, pub/sub ve kuyruk, dağıtık kilit, sıralama tablosu) öğren; üretimde dikkat edilecekler (kalıcılık, tahliye, replikasyon, cluster, SCAN) ve Node.js'te kullanım. Her derste etkileşimli sorular, her ünite sonunda konu denemesi var.",
  source: {
    file: "Redis resmî dokümantasyonu ve yaygın kullanım kalıpları (kitap yüklemesi yok)",
    author: "Derleme",
    language: "Türkçe",
    readNote: "Resmî dokümantasyon tanımları temel alınarak özgün anlatım yazıldı.",
  },
  resources: [
    web("Redis — Resmî Doküman", "https://redis.io/docs/latest/"),
    web("Redis — Veri Tipleri", "https://redis.io/docs/latest/develop/data-types/"),
    web("Redis — Komutlar", "https://redis.io/docs/latest/commands/"),
    web("node-redis — GitHub", "https://github.com/redis/node-redis"),
    web("Redis University (ücretsiz kurslar)", "https://university.redis.io"),
  ],
  units: [
    {
      id: "rd1",
      title: "1. Redis temelleri",
      description: "Redis nedir, veri tipleri, temel komutlar, TTL ve atomiklik.",
      lessons: [{ id: "rd-temel", title: "Redis nedir? Veri tipleri ve komutlar", summary: "Bellek tabanlı key-value, String/Hash/List/Set/Sorted Set/Stream, SET-GET-EXPIRE-INCR, neden hızlı.", minutes: 25, body: temel, verification: dogrulama }],
      quiz: [
        qz("Redis ile PostgreSQL arasındaki en doğru ilişki hangisidir?", ["Redis, PostgreSQL'in yerine geçer", "Redis genelde yanında kullanılır: asıl veri DB'de, sık okunan/geçici veri Redis'te", "İkisi aynı iştir", "Redis yalnızca dosya saklar"], 1, "Redis çoğunlukla önbellek/geçici veri için DB'nin yanında kullanılır."),
        qz("Skora göre sıralı bir liderlik tablosu için hangi veri tipi uygundur?", ["String", "Sorted Set", "Hash", "Bitmap"], 1, "Sorted Set, üyeleri skora göre sıralı tutar (ZADD, ZREVRANGE)."),
        qz("TTL komutu -2 döndürürse ne anlama gelir?", ["Anahtar süresiz", "Anahtar yok", "Süre 2 saniye", "Hata"], 1, "TTL: -1 süresiz, -2 anahtar yok demektir."),
        qz("`INCR` neden eşzamanlı istemcilerde güvenlidir?", ["Çünkü yavaştır", "Çünkü komutlar atomiktir", "Çünkü diske yazar", "Güvenli değildir"], 1, "Komutlar atomik yürütülür; iki istemcinin artırımı birbirini ezmez."),
        qz("Bir kullanıcı nesnesinin alanlarını (ad, yaş) tek anahtarda tutmak için en uygun tip hangisidir?", ["List", "Hash", "Set", "HyperLogLog"], 1, "Hash alan–değer çiftleri tutar (HSET/HGETALL)."),
        qz("Redis neden hızlıdır?", ["Verileri diskten okuduğu için", "Verileri bellekte tutması ve komutların basit/atomik yürütülmesi", "Sadece SQL kullanmasıyla", "İnternete yazmasıyla"], 1, "Veriler bellektedir; basit yapılar ve tek iş parçacıklı komut yürütme düşük gecikme sağlar."),
        qz("Anahtar adlandırmada hangisi iyi bir uygulamadır?", ["Rastgele kısa isimler", "Tutarlı ve hiyerarşik (kullanici:42:profil)", "Boşluklu uzun cümleler", "Hepsi aynı ad"], 1, "Tutarlı önek/hiyerarşi bakımı ve toplu silmeyi kolaylaştırır."),
      ],
    },
    {
      id: "rd2",
      title: "2. Kullanım kalıpları",
      description: "Cache-aside, oturum, hız sınırlama, pub/sub, kuyruk, kilit ve sıralama tablosu.",
      lessons: [{ id: "rd-kaliplar", title: "Cache-aside, oturum, hız sınırlama, pub/sub", summary: "Önbellek kalıbı ve tuzakları (stampede, invalidation), oturum, rate limit, kuyruk, kilit, leaderboard.", minutes: 30, body: kaliplar, verification: dogrulama }],
      quiz: [
        qz("Cache-aside kalıbında veri güncellenince genelde ne yapılır?", ["Önbellek hiç dokunulmaz", "İlgili anahtar silinir (ya da güncellenir)", "Redis kapatılır", "DB silinir"], 1, "Bayat veriyi önlemek için yazmada anahtar silinir; sonraki okuma yeniden doldurur."),
        qz("Cache stampede'i azaltmak için hangisi kullanılır?", ["Önbelleği kapatmak", "Kilit, TTL'ye rastgele sapma (jitter) ya da erken yenileme", "TTL'yi sıfırlamak", "Daha büyük anahtar"], 1, "Aynı anda çok sayıda miss'i engellemek için bu teknikler kullanılır."),
        qz("Önbellek anahtarlarına neden TTL verilir?", ["Gereksiz", "Bellek dolmasın ve eski veri sonsuza dek kalmasın", "Hız için", "Şifreleme için"], 1, "TTL, bayat veriyi ve bellek şişmesini sınırlar."),
        qz("Dağıtık kilitte `SET ... NX PX 30000` ne yapar?", ["Anahtar varsa üzerine yazar", "Yalnızca anahtar yoksa yazar ve 30 sn sonra otomatik düşürür", "Anahtarı siler", "Hata verir"], 1, "NX: yoksa yaz; PX: milisaniye TTL. Kilit sahibi çökerse kilit sonsuza dek kalmaz."),
        qz("Pub/Sub ile kuyruk arasındaki önemli fark nedir?", ["Hiçbiri", "Pub/Sub'da abone yoksa mesaj kaybolur; kuyruk/Stream mesajı saklar", "Kuyruk daha yavaştır", "Pub/Sub kalıcıdır"], 1, "Güvenilir teslim için List/Stream gibi kalıcı yapılar kullanılır."),
        qz("Oturum verisini Redis'te tutmanın bir faydası nedir?", ["Sunucuyu kapatır", "Birden çok uygulama sunucusunun aynı oturuma erişebilmesi", "Veriyi şifreler", "Hiçbiri"], 1, "Merkezi oturum deposu yatay ölçekleme sağlar."),
        qz("Sabit pencere hız sınırlamasında anahtar nasıl kurulur?", ["Her istek için rastgele", "Kullanıcı + zaman penceresi (örn. dakika) ile, INCR ve EXPIRE", "Sadece kullanıcı adı", "Dosya adı"], 1, "Pencereye özgü anahtar sayılır ve süre dolunca düşer."),
        qz("Kilit bırakılırken neden belirteç kontrol edilir?", ["Süs", "Başkasının aldığı kilidi yanlışlıkla silmemek için", "Hız için", "Zorunlu değil"], 1, "Süre dolup başkası kilidi almış olabilir; yalnızca kendi belirteciyle silinmelidir."),
      ],
    },
    {
      id: "rd3",
      title: "3. İşletim: kalıcılık, bellek, ölçekleme",
      description: "RDB/AOF, tahliye politikaları, replikasyon, Sentinel, Cluster, SCAN ve Node.js kullanımı.",
      lessons: [{ id: "rd-isletim", title: "Kalıcılık, tahliye, ölçekleme ve Node.js", summary: "RDB/AOF, maxmemory politikaları, replica/Sentinel/Cluster, KEYS yerine SCAN, güvenlik, node-redis.", minutes: 30, body: isletim, verification: dogrulama }],
      quiz: [
        qz("allkeys-lru politikası ne yapar?", ["Hiç silmez", "Bellek dolunca en az yakın zamanda kullanılan anahtarları siler", "Yalnız TTL'li anahtarları siler", "Tüm veriyi siler"], 1, "Önbellek olarak yaygın tahliye politikasıdır."),
        qz("Sentinel ne işe yarar?", ["Şifreler", "Birincil çökerse otomatik failover ve izleme", "Veriyi SQL'e çevirir", "Anahtarları siler"], 1, "Sentinel yüksek erişilebilirlik için izleme ve otomatik failover sağlar."),
        qz("Redis Cluster'da kaç hash slotu vardır?", ["256", "1024", "16384", "65536"], 2, "Cluster, anahtar uzayını 16384 slota böler."),
        qz("Üretimde `KEYS *` kullanmak neden risklidir?", ["Yavaş internet", "Sunucuyu bloklayabilir; SCAN tercih edilir", "Veriyi siler", "Şifreleme kapanır"], 1, "KEYS tüm anahtarları tek seferde tarar ve diğer komutları bekletir."),
        qz("Salt önbellek amacıyla kullanılan Redis için kalıcılık genelde nasıldır?", ["Zorunlu AOF", "Çoğu zaman gerekmez; veri kaynağından yeniden doldurulabilir", "Mutlaka RDB+AOF", "Disk dolu olmalı"], 1, "Önbellek kaybolsa asıl veri DB'de olduğundan yeniden oluşturulabilir."),
        qz("Redis'i güvenli işletmek için hangisi doğrudur?", ["İnternete açmak", "Parola/TLS ve ağ erişimini kısıtlamak", "Varsayılan ayarlarla bırakmak", "Herkese yetki vermek"], 1, "Redis internete açılmamalı; kimlik doğrulama ve ağ kısıtı şarttır."),
        qz("Redis erişilemediğinde iyi tasarım ne yapar?", ["Uygulama çöker", "Önbelleksiz (DB'den) çalışmaya devam eder, hatayı kaydeder", "Kullanıcıya hata gösterir", "Veriyi siler"], 1, "Zarif düşüş (graceful degradation): önbellek isteğe bağlı performans katmanıdır."),
        qz("Replikasyonun amacı nedir?", ["Veriyi silmek", "Okuma yükünü dağıtmak ve yedek bulundurmak", "SQL çalıştırmak", "Şifrelemek"], 1, "Replica'lar birincilin kopyasıdır; okuma ve dayanıklılık sağlar."),
      ],
    },
  ],
  notIncluded: "Redis Modules (RediSearch, RedisJSON vb.) ayrıntıları, Lua betik yazımı, Redis Stack ürünleri ve bulut sağlayıcılara özgü fiyatlandırma bu modülde yoktur.",
});
