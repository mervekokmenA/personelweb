import { extraModule } from "../builder";
import { web } from "../../helpers";
import { md, qz, quizBlock as Qb } from "../mulakat/kit";

const dogrulama = md(
  "Bu modül, Docker ve GitHub Actions resmî dokümantasyonlarındaki kavramlara ve yaygın CI/CD pratiklerine dayanır; metinler özgündür. " +
    "Komut ve ayar ayrıntıları sürüme göre değişebilir; güncel bilgi için resmî dokümana bak.",
);

const dockerTemel = md(`
## Neden Docker?
"Bende çalışıyordu" sorununu çözer: uygulamayı **tüm bağımlılıklarıyla** bir paket (**imaj**) içine koyup her ortamda **aynı biçimde** çalıştırırsın.

## Temel kavramlar
- **İmaj (image):** salt okunur şablon (işletim sistemi katmanı + uygulama + bağımlılıklar).
- **Konteyner (container):** bir imajdan **çalışan örnek**; izole süreç.
- **Dockerfile:** imajı nasıl oluşturacağını anlatan tarif.
- **Registry:** imajların saklandığı yer (Docker Hub, AWS ECR vb.).
- **Volume:** konteyner silinse de kalan kalıcı veri.
- **Ağ ve port:** ¦-p 3000:3000¦ → ana makinenin 3000 portunu konteynerin 3000 portuna bağlar.

## Örnek Dockerfile (Node.js)
~~~js
FROM node:22-alpine
WORKDIR /app

# Önce bağımlılık dosyalarını kopyala: katman önbelleğinden yararlanmak için
COPY package*.json ./
RUN npm ci --omit=dev

COPY . .
ENV NODE_ENV=production
EXPOSE 3000
USER node
CMD ["node", "server.js"]
~~~

**Neden bu sıra?** Docker her talimatı **katman** olarak önbelleğe alır. Kaynak kod sık değişir, bağımlılıklar seyrek; ¦package.json¦ ayrı kopyalanırsa kod değişince **¦npm ci¦ katmanı yeniden çalışmaz**, derleme hızlanır.

## Sık kullanılan komutlar
~~~js
docker build -t benim-api:1.0 .           # imaj oluştur
docker run -d -p 3000:3000 --name api benim-api:1.0   # arka planda çalıştır
docker ps                                  # çalışan konteynerler
docker logs api                            # günlükler
docker exec -it api sh                     # içine gir
docker stop api && docker rm api           # durdur ve sil
~~~

## İyi pratikler
- **.dockerignore** ekle (node_modules, .git, .env) → imaj küçük ve güvenli olur.
- **Küçük taban imaj** (alpine/slim) ve **sabit sürüm etiketi**; ¦latest¦'e güvenme.
- **Root olmayan kullanıcı** ile çalıştır.
- **Sırları** imajın içine yazma; çalışma anında ortam değişkeni ya da gizli bilgi hizmetiyle ver.
- Konteyner **tek süreç/tek sorumluluk**; durumsuz (stateless) tasarla, kalıcı veriyi volume/DB'de tut.

## Kendini sına
${Qb("İmaj ile konteyner arasındaki fark nedir?", ["Aynı şeydir", "İmaj şablondur; konteyner o imajdan çalışan örnektir", "Konteyner şablondur, imaj çalışandır", "İmaj sadece veritabanıdır"], 1, "İmaj değişmez şablon; konteyner onun çalışan, izole örneğidir.")}

${Qb("Dockerfile'da ¦COPY package*.json ./¦ ve ¦RUN npm ci¦ neden kodu kopyalamadan önce yapılır?", ["Rastgele", "Katman önbelleği: kod değişince bağımlılık katmanı yeniden kurulmasın", "Güvenlik için", "Zorunluluk"], 1, "Seyrek değişen adımlar üste konur; böylece derleme önbellekten hızlanır.")}

${Qb("¦-p 8080:3000¦ ne yapar?", ["Konteynerin 8080'ini 3000'e verir", "Ana makinenin 8080 portunu konteynerin 3000 portuna bağlar", "İmajı siler", "Volume bağlar"], 1, "-p ana_port:konteyner_portu biçimindedir.")}
`);

const dockerIleri = md(`
## Çok aşamalı derleme (multi-stage)
Derleme araçları üretim imajında gerekmez. İlk aşamada derle, ikinci aşamaya yalnızca **çıktıyı** al:

~~~js
# Aşama 1: derle
FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Aşama 2: yalnızca çalışma zamanı
FROM node:22-alpine
WORKDIR /app
COPY --from=build /app/dist ./dist
COPY package*.json ./
RUN npm ci --omit=dev
USER node
CMD ["node", "dist/server.js"]
~~~
Sonuç: **daha küçük, daha güvenli** imaj (derleme araçları ve kaynak kod yok).

## Docker Compose
Birden çok servisi (uygulama + PostgreSQL + Redis) **tek dosyayla** ayağa kaldırır:

~~~js
services:
  api:
    build: .
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgres://app:sifre@db:5432/app
      REDIS_URL: redis://cache:6379
    depends_on: [db, cache]
  db:
    image: postgres:16
    environment:
      POSTGRES_PASSWORD: sifre
    volumes: ["dbdata:/var/lib/postgresql/data"]
  cache:
    image: redis:7
volumes:
  dbdata:
~~~
- Servisler birbirine **servis adıyla** erişir (¦db¦, ¦cache¦).
- ¦docker compose up -d¦ ile başlatılır, ¦docker compose down¦ ile durdurulur.
- Burada parola örnek içindir; gerçek ortamda **gizli bilgiyi dosyaya yazma**.
- ¦depends_on¦ başlama **sırasını** belirler; servisin **hazır** olduğunu garanti etmez (sağlık kontrolü gerekir).

## Kendini sına
${Qb("Çok aşamalı (multi-stage) derlemenin başlıca faydası nedir?", ["Daha çok katman", "Üretim imajını küçültmek ve derleme araçlarını dışarıda bırakmak", "Daha yavaş derleme", "Parola saklamak"], 1, "Yalnızca gerekli çıktı son imaja alınır; boyut ve saldırı yüzeyi azalır.")}

${Qb("Docker Compose'ta servisler birbirine nasıl erişir?", ["IP adresini elle yazarak", "Servis adıyla (ör. db, cache)", "Hiç erişemez", "Sadece localhost ile"], 1, "Compose ortak bir ağ oluşturur ve servis adlarını DNS adı olarak çözer.")}

${Qb("Konteyner silindiğinde veritabanı verisinin kaybolmaması için ne kullanılır?", ["Daha büyük imaj", "Volume", "EXPOSE", "CMD"], 1, "Volume, konteyner ömründen bağımsız kalıcı depolama sağlar.")}
`);

const cicd = md(`
## CI ve CD
- **Sürekli Entegrasyon (CI):** değişiklikler **sık sık** ana dala birleştirilir; her birleştirmede **otomatik derleme + test** çalışır → hata erken yakalanır.
- **Sürekli Teslimat (Continuous Delivery):** birleşen kod **her zaman yayına hazırdır**; yayın **bir onayla** yapılır.
- **Sürekli Dağıtım (Continuous Deployment):** testleri geçen değişiklik **otomatik** olarak üretime gider.

## Tipik pipeline aşamaları
1. **Çekme:** kodu al.
2. **Kurulum:** bağımlılıkları yükle (önbellek kullan).
3. **Lint + tip denetimi.**
4. **Test:** birim, entegrasyon (gerekirse test veritabanıyla).
5. **Derleme:** uygulama ya da Docker imajı.
6. **Güvenlik taraması:** bağımlılık zafiyetleri, sır taraması.
7. **Yayın:** önce **hazırlık (staging)**, sonra **üretim**; **geri alma** planı.

## GitHub Actions örneği
~~~js
name: CI
on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm test
      - run: npm run build
~~~
- **on:** tetikleyici (push, pull_request, zamanlama).
- **jobs / steps:** işler ve adımlar; **uses** hazır eylem, **run** kabuk komutu.
- **secrets:** parola/anahtar, deponun **Secrets** bölümünde saklanır ve ¦\${{ secrets.ADI }}¦ ile kullanılır; günlüğe yazılmaz.
- **Önbellek (cache)** bağımlılık kurulumunu hızlandırır.
- **Matrix:** aynı işi birden çok Node sürümünde çalıştırır.

## Dal koruma ve süreç
- **Branch protection:** ana dala doğrudan push yok; **PR + zorunlu CI başarısı + inceleme**.
- **Küçük, sık** PR'lar; **özellik bayrakları (feature flag)** ile yarım özellikler kapalı yayınlanır.
- **Aynı artefakt** (imaj) staging'de test edilip üretime **aynen** taşınır ("bir kez derle, her yere dağıt").

## Yayın stratejileri
- **Rolling:** örnekleri sırayla yenile.
- **Blue/Green:** yeni sürümü yanında kur, trafiği bir anda çevir; sorun olursa geri çevir.
- **Canary:** trafiğin küçük bir kısmını yeni sürüme yönlendir, izle, artır.
- **Geri alma:** önceki imaj/sürüme dönmek hızlı ve prova edilmiş olmalı; **veritabanı göçleri** geriye uyumlu yazılmalı.

## Kendini sına
${Qb("CI'ın temel amacı nedir?", ["Yalnızca yayın yapmak", "Sık birleştirme ve her birleştirmede otomatik derleme/test ile hataları erken yakalamak", "Kod yazmak", "Sunucu satın almak"], 1, "CI, entegrasyon sorunlarını erken ve küçük aşamada ortaya çıkarır.")}

${Qb("Continuous Delivery ile Continuous Deployment arasındaki fark nedir?", ["Hiçbir fark yok", "Delivery'de yayın onayla yapılır; Deployment'ta testleri geçen değişiklik otomatik üretime gider", "Delivery test içermez", "Deployment yalnızca staging'dir"], 1, "İkisi de yayına hazır kod üretir; fark üretime geçişin otomatik olup olmamasıdır.")}

${Qb("GitHub Actions'ta API anahtarı gibi sırlar nasıl verilir?", ["Workflow dosyasına düz yazı", "Depo Secrets bölümünde saklanıp secrets bağlamıyla kullanılır", "README'ye", "Commit mesajına"], 1, "Sırlar şifreli depolanır ve günlüklerde maskelenir; koda ya da yamlın içine yazılmaz.")}

${Qb("Blue/Green yayının avantajı nedir?", ["Daha az sunucu", "Yeni sürüm hazır olunca trafiği çevirmek ve sorun olursa hızla eskiye dönmek", "Test gerekmemesi", "Daha ucuz olması"], 1, "İki ortamdan biri canlıdır; geçiş ve geri dönüş trafik anahtarıyla hızlıdır.")}
`);

export const dockerCicdModule = extraModule({
  id: "ek-docker-cicd",
  title: "Docker ve CI/CD: Uygulamayı Paketleyip Otomatik Yayınlamak",
  tagline: "İmaj/konteyner, Dockerfile, multi-stage, Compose; CI/CD pipeline, GitHub Actions, dal koruma, yayın stratejileri",
  description:
    "Node.js/React uygulamasını Docker ile paketleme (Dockerfile, katman önbelleği, çok aşamalı derleme, Compose ile PostgreSQL ve Redis) ve CI/CD ile otomatik test, derleme ve yayın (GitHub Actions, sırlar, dal koruma, blue/green ve canary, geri alma). Her derste etkileşimli sorular, her ünite sonunda konu denemesi var.",
  source: {
    file: "Docker ve GitHub Actions resmî dokümantasyonu ve yaygın CI/CD pratikleri (kitap yüklemesi yok)",
    author: "Derleme",
    language: "Türkçe",
    readNote: "Resmî dokümantasyon temel alınarak özgün anlatım yazıldı; komutlar ve ayarlar sürüme göre değişebilir.",
  },
  resources: [
    web("Docker — Resmî Doküman", "https://docs.docker.com"),
    web("Dockerfile En İyi Uygulamalar", "https://docs.docker.com/build/building/best-practices/"),
    web("GitHub Actions — Doküman", "https://docs.github.com/en/actions"),
    web("Docker Compose — Doküman", "https://docs.docker.com/compose/"),
    web("The Twelve-Factor App", "https://12factor.net"),
  ],
  units: [
    {
      id: "dk1",
      title: "1. Docker temelleri",
      description: "İmaj, konteyner, Dockerfile, katman önbelleği, temel komutlar ve iyi pratikler.",
      lessons: [{ id: "dk-temel", title: "Docker: imaj, konteyner ve Dockerfile", summary: "Kavramlar, Node.js Dockerfile, katman önbelleği, temel komutlar, .dockerignore ve güvenlik pratikleri.", minutes: 30, body: dockerTemel, verification: dogrulama }],
      quiz: [
        qz("Konteyner nedir?", ["Bir Dockerfile", "Bir imajdan çalışan izole örnek", "Bir registry", "Bir volume"], 1, "Konteyner, imajın çalışan örneğidir."),
        qz("Dockerfile'da bağımlılıklar neden kaynak koddan önce kurulur?", ["Alfabetik sıra", "Katman önbelleğinden yararlanmak: kod değişince bağımlılık katmanı yeniden çalışmaz", "Güvenlik gereği", "Zorunluluk yok"], 1, "Sık değişenler sona, seyrek değişenler üste konarak derleme hızlanır."),
        qz("`.dockerignore` ne işe yarar?", ["İmajı şifreler", "Derleme bağlamına dahil edilmeyecek dosyaları (node_modules, .git, .env) belirler", "Konteyneri durdurur", "Port açar"], 1, "İmajı küçültür ve gizli dosyaların imaja sızmasını önler."),
        qz("`docker run -p 8080:3000` komutunda 8080 neyi gösterir?", ["Konteyner içi port", "Ana makinedeki port", "İmaj sürümü", "Volume yolu"], 1, "Biçim ana_port:konteyner_portu şeklindedir."),
        qz("Üretim imajında neden root olmayan kullanıcı tercih edilir?", ["Daha hızlı", "Saldırı halinde yetkiyi sınırlamak için", "Daha az bellek", "Zorunlu değildir"], 1, "En az ayrıcalık ilkesi: ele geçirilen süreç sınırlı yetkiyle çalışır."),
        qz("İmaj etiketi olarak sürekli `latest` kullanmak neden risklidir?", ["Hiç risk yok", "Hangi sürümün çalıştığı belirsizleşir; derlemeler tekrarlanamaz", "Daha yavaştır", "Daha pahalıdır"], 1, "Sabit sürüm etiketi, tekrarlanabilir ve izlenebilir dağıtım sağlar."),
        qz("Sırlar (parola, API anahtarı) Docker imajına nasıl verilmelidir?", ["Dockerfile'a yazılır", "İmaja gömülmez; çalışma anında ortam değişkeni ya da gizli bilgi hizmetiyle verilir", "README'de saklanır", "Imaja kopyalanır"], 1, "İmaj katmanlarında kalan sır sızabilir; çalışma anında verilmelidir."),
      ],
    },
    {
      id: "dk2",
      title: "2. Çok aşamalı derleme ve Compose",
      description: "Küçük üretim imajları, Compose ile uygulama + PostgreSQL + Redis, volume ve ağ.",
      lessons: [{ id: "dk-ileri", title: "Multi-stage ve Docker Compose", summary: "Çok aşamalı derleme, Compose servisleri, servis adıyla erişim, volume, depends_on sınırı.", minutes: 25, body: dockerIleri, verification: dogrulama }],
      quiz: [
        qz("Multi-stage derlemenin sonucu nedir?", ["Daha büyük imaj", "Yalnız çalışma zamanı dosyalarını içeren daha küçük imaj", "Daha yavaş uygulama", "Şifrelenmiş imaj"], 1, "Derleme araçları son imajda yer almaz."),
        qz("Compose'da `depends_on` neyi garanti eder?", ["Servisin hazır olduğunu", "Başlama sırasını (hazır olmayı değil)", "Yedeklemeyi", "Şifrelemeyi"], 1, "Hazır olmayı garanti etmez; sağlık kontrolü ya da yeniden deneme gerekir."),
        qz("Compose'ta uygulama veritabanına nasıl bağlanır?", ["localhost", "Servis adıyla (ör. db:5432)", "Rastgele IP", "Bağlanamaz"], 1, "Servis adları ortak ağda DNS adı olarak çözülür."),
        qz("Veritabanı verisini konteyner silinse bile korumak için?", ["Volume kullanmak", "EXPOSE yazmak", "CMD eklemek", "Etiket değiştirmek"], 0, "Volume kalıcı depolamadır."),
        qz("Compose dosyasındaki örnek parolalar için doğru yaklaşım?", ["Üretimde aynen kullanmak", "Yalnız örnek olarak kullanmak; gerçek sırları dosyaya yazmamak", "Git'e göndermek", "README'ye eklemek"], 1, "Gerçek sırlar gizli bilgi hizmeti ya da ortam değişkeniyle verilir."),
        qz("`docker compose up -d` ne yapar?", ["Servisleri arka planda başlatır", "İmajı siler", "Tüm verileri siler", "Sadece derler"], 0, "-d arka planda (detached) çalıştırır."),
        qz("Bir konteyner için 'durumsuz (stateless)' tasarım ne demektir?", ["Hiç veri yok", "Kalıcı durumu konteynerde değil DB/volume'de tutmak; konteyner yeniden oluşturulabilir", "Ağsız çalışmak", "Tek kullanıcı"], 1, "Durumsuz konteynerler kolay ölçeklenir ve yeniden başlatılır."),
      ],
    },
    {
      id: "dk3",
      title: "3. CI/CD ve yayın stratejileri",
      description: "Pipeline aşamaları, GitHub Actions, sırlar, dal koruma, blue/green ve canary.",
      lessons: [{ id: "dk-cicd", title: "CI/CD pipeline ve GitHub Actions", summary: "CI/Delivery/Deployment, pipeline aşamaları, workflow dosyası, secrets, cache, dal koruma, yayın stratejileri.", minutes: 35, body: cicd, verification: dogrulama }],
      quiz: [
        qz("Aşağıdakilerden hangisi tipik bir CI pipeline sırasıdır?", ["Dağıt → test → derle", "Kurulum → lint → test → derleme", "Sadece derle", "Test → parola yaz"], 1, "Önce hızlı kontroller (lint/test), sonra derleme ve yayın gelir."),
        qz("GitHub Actions'ta `on: pull_request` ne yapar?", ["Hiçbir şey", "PR açıldığında/güncellendiğinde iş akışını tetikler", "Ana dalı siler", "Paketi yayınlar"], 1, "on, iş akışını tetikleyen olayı tanımlar."),
        qz("Dal koruma (branch protection) neyi sağlar?", ["Ana dala doğrudan push; kontrol yok", "PR, zorunlu CI başarısı ve inceleme olmadan ana dala birleştirmeyi engeller", "Dalları siler", "Hız kazandırır"], 1, "Kalite kapısıdır."),
        qz("'Bir kez derle, her yere dağıt' ilkesi ne demektir?", ["Her ortamda yeniden derlemek", "Aynı imajı staging'de test edip üretime aynen taşımak", "Hiç test yapmamak", "Her gün yeniden yazmak"], 1, "Test edilen artefakt ile yayınlanan artefakt aynı olmalıdır."),
        qz("Canary yayın nedir?", ["Hepsini birden güncellemek", "Trafiğin küçük bir kısmını yeni sürüme yönlendirip izleyerek artırmak", "Eski sürümü silmek", "Sadece gece yayın"], 1, "Risk küçük bir kullanıcı kitlesiyle sınırlanır."),
        qz("Geri alma (rollback) güvenli olsun diye veritabanı göçleri nasıl yazılmalıdır?", ["Geriye uyumsuz", "Eski sürümle de çalışacak şekilde geriye uyumlu", "Hiç yazılmamalı", "Elle"], 1, "Eski kod yeni şemada da çalışabilmeli ki geri dönüş mümkün olsun."),
        qz("Secrets neden workflow dosyasına yazılmaz?", ["Yer kaplar", "Depoya girer ve sızar; depo Secrets bölümünde saklanıp maskelenir", "Daha yavaştır", "Zorunluluk"], 1, "Depo Secrets şifreli saklanır ve günlüklerde gizlenir."),
        qz("Feature flag'in yayın açısından faydası nedir?", ["Daha çok test", "Yarım/riskli özelliği kod yayında olsa da kapalı tutup kontrollü açmak", "Kod gizlemek", "Dosya sıkıştırmak"], 1, "Dağıtım ile özelliği açmayı ayırarak riski azaltır."),
      ],
    },
  ],
  notIncluded: "Kubernetes, Helm, Terraform ayrıntıları, Jenkins/GitLab CI özgü ayarlar ve konteyner güvenlik tarayıcıları bu modülde yoktur.",
});
