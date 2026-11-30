/**
 * Yoğun programlar: günlere bölünmüş ders + proje görevi planı.
 * Ders kimlikleri ilgili modüldeki derslere işaret eder; ilerleme derslerin kendi tamamlama durumundan okunur.
 * Görev işaretleri LearningProgress'te `plan:<planId>/d<gün>-<görev>` anahtarıyla saklanır.
 */
export interface PlanTask {
  id: string;
  text: string;
  minutes: number;
}
export interface PlanDay {
  no: number;
  title: string;
  goal: string;
  /** Önce öğren: modüldeki ders kimlikleri */
  lessons: string[];
  /** İsteğe bağlı derinleşme dersleri (zaman kalırsa) */
  optional?: string[];
  /** Sonra yap: projeye dönük görevler */
  tasks: PlanTask[];
  /** Gün sonu kendini yoklama sorusu */
  check: string;
}
export interface PlanProject {
  weeks: [number, number];
  title: string;
  projectId: string;
  summary: string;
}
export interface Plan {
  id: string;
  moduleId: string;
  title: string;
  intro: string;
  hoursPerDay: number;
  projects: PlanProject[];
  days: PlanDay[];
}

export const REACT_PLAN: Plan = {
  id: "react14",
  moduleId: "react",
  title: "2 haftada 2 proje (React → Next.js)",
  intro:
    "14 gün, günde yaklaşık 5 saat (toplam ≈ 70 saat). Hafta 1: React çekirdeğini öğrenip bir Görev Panosu (Kanban) çıkarırsın. Hafta 2: Next.js 16 ile kimlik doğrulamalı, veritabanlı bir Finans Takipçisi çıkarıp canlıya alırsın. Her gün: önce kısa dersler (soru ve alıştırmalarla), sonra projeye dönük görevler, en sonda kendini yokla. Geride kalırsan 'isteğe bağlı' dersleri at, proje kabul ölçütlerini koru.",
  hoursPerDay: 5,
  projects: [
    { weeks: [1, 1], title: "Proje 1 — Görev Panosu (Kanban)", projectId: "hizli-kanban", summary: "Vite + React 19 + TypeScript; reducer, form, sürükle-bırak, kalıcılık, test, canlı yayın." },
    { weeks: [2, 2], title: "Proje 2 — Finans Takipçisi (Next.js 16)", projectId: "hizli-finans", summary: "Next.js 16 + Prisma + Postgres; kayıt/giriş, işlemler, aylık özet, CSV, test, canlı yayın." },
  ],
  days: [
    {
      no: 1,
      title: "Modern JS ve TypeScript + Proje 1 iskeleti",
      goal: "ES6+ ve TypeScript'i React'e yetecek kadar bilmek; Kanban iskeletini ve veri modelini kurmak.",
      lessons: ["js-es6", "ts-basics", "ts-generics"],
      tasks: [
        { id: "t1", text: "Depoyu aç: Vite + React + TypeScript (strict), ESLint, Prettier; ilk commit", minutes: 45 },
        { id: "t2", text: "Veri modelini TypeScript tipleri olarak yaz: Board, Column, Card", minutes: 30 },
      ],
      check: "Değer tipi ile referans tipi farkını ve ayrımcı birleşimin (discriminated union) ne işe yaradığını bir örnekle anlat.",
    },
    {
      no: 2,
      title: "React'te düşünmek ve durum yönetimi",
      goal: "Bileşen hiyerarşisini çıkarmak, state'i doğru yere koymak, reducer yazmak.",
      lessons: ["react-thinking", "react-state"],
      optional: ["ts-react"],
      tasks: [
        { id: "t1", text: "Kanban'ın statik sürümünü (props ile, durumsuz) bileşenlere böl", minutes: 60 },
        { id: "t2", text: "boardReducer yaz: kart/sütun ekle, sil, taşı, düzenle (saf ve değişmez)", minutes: 90 },
      ],
      check: "Hangi veriyi state'te tutmazsın ve neden? (türetilebilir veri) Reducer'ın saf olması ne kazandırır?",
    },
    {
      no: 3,
      title: "Efektler, hook'lar ve formlar",
      goal: "useEffect'i doğru kullanmak, özel hook yazmak, doğrulamalı form kurmak.",
      lessons: ["react-effects", "react-forms"],
      optional: ["react-hooks-custom"],
      tasks: [
        { id: "t1", text: "useLocalStorage hook'u yaz; panoyu sayfa yenilense de korusun", minutes: 45 },
        { id: "t2", text: "Kart ekleme/düzenleme formu: React Hook Form + Zod, erişilebilir hata mesajları", minutes: 60 },
      ],
      check: "Bir efekt ne zaman GEREKSİZDİR? İki örnek ver ve nasıl düzelteceğini söyle.",
    },
    {
      no: 4,
      title: "Arayüz, stil ve erişilebilirlik",
      goal: "Tailwind ile tutarlı arayüz; klavyeyle tüm eylemlerin yapılabildiği sürükle-bırak.",
      lessons: ["styling", "a11y"],
      tasks: [
        { id: "t1", text: "Tailwind ile arayüz; token'larla açık/koyu tema", minutes: 60 },
        { id: "t2", text: "dnd-kit ile sürükle-bırak + klavye ile kart taşıma (odak ve duyuru)", minutes: 90 },
      ],
      check: "Yalnızca klavyeyle (Tab/Enter/Space/Escape) bütün panoyu kullanabiliyor musun? Bulduğun sorunları not et.",
    },
    {
      no: 5,
      title: "Test ve kalite",
      goal: "İş mantığını testle korumak; CI ile her değişikliği otomatik denetlemek.",
      lessons: ["test-unit", "quality"],
      tasks: [
        { id: "t1", text: "boardReducer için en az 8 birim testi + 2 bileşen testi (Testing Library)", minutes: 75 },
        { id: "t2", text: "GitHub Actions: lint → test → build; bir PR'ı lint hatasıyla bilerek kır", minutes: 45 },
      ],
      check: "Neden uygulama ayrıntısını (iç state adı) test etmeyiz? Davranış testi nasıl yazılır?",
    },
    {
      no: 6,
      title: "Performans, Git ve yayın",
      goal: "Ölçerek optimize etmek; düzgün commit/PR akışı; canlıya almak.",
      lessons: ["react-perf-basics", "git"],
      tasks: [
        { id: "t1", text: "Arama (debounce) + etiket filtresi ekle; 1.000 kartla Profiler ölçümü al", minutes: 60 },
        { id: "t2", text: "Vercel'e yayınla; README'ye ekran görüntüsü, kurulum ve 3 mimari karar (ADR) yaz", minutes: 60 },
      ],
      check: "Optimizasyona başlamadan önce ne yaparsın? Önce/sonra sayını söyleyebiliyor musun?",
    },
    {
      no: 7,
      title: "Proje 1'i bitir ve değerlendir",
      goal: "Kabul ölçütlerini tek tek doğrulayıp Proje 1'i teslim edilebilir hâle getirmek.",
      lessons: [],
      optional: ["react-suspense"],
      tasks: [
        { id: "t1", text: "Proje 1 kabul ölçütlerini tek tek doğrula (aşağıdaki proje sayfasındaki liste)", minutes: 60 },
        { id: "t2", text: "Boş / yükleniyor / hata durumlarını ve klavye akışını tamamla", minutes: 90 },
        { id: "t3", text: "Kendi PR'ını kontrol listesiyle incele ve birleştir", minutes: 45 },
        { id: "t4", text: "Retrospektif yaz: ne öğrendim, neyi yavaşlattı, hafta 2'de neyi farklı yapacağım", minutes: 20 },
      ],
      check: "Proje 1'i 3 cümleyle anlat: ne yapar, hangi teknik kararları verdin, neyi ölçtün? (CV'ne bu cümleler girecek)",
    },
    {
      no: 8,
      title: "Next.js'e geçiş ve Proje 2 planı",
      goal: "App Router mantığını kavramak; Finans Takipçisi'nin hikâye, veri modeli ve iskeletini hazırlamak.",
      lessons: ["next-app", "at-plan", "at-kurulum"],
      optional: ["nx-mimari"],
      tasks: [
        { id: "t1", text: "Kullanıcı hikâyelerini ve 3 tablolu veri modelini kendi cümlelerinle yaz", minutes: 30 },
        { id: "t2", text: "Next.js 16 + Prisma 7 iskeletini kur, ilk migrasyonu çalıştır", minutes: 60 },
      ],
      check: "Server Component ile Client Component farkı nedir? Bu projede hangi bileşenler istemci olmak zorunda?",
    },
    {
      no: 9,
      title: "Saf mantık ve doğrulama (önce test)",
      goal: "Para, doğrulama ve CSV mantığını saf fonksiyonlar olarak testle yazmak.",
      lessons: ["at-para", "at-zod"],
      optional: ["nx-rsc"],
      tasks: [
        { id: "t1", text: "parseTutar için kendi iki kenar durumunu ekle; testler yeşil", minutes: 20 },
        { id: "t2", text: "Zod şemalarını Türkçe, alan bazlı hata mesajlarıyla tamamla", minutes: 45 },
      ],
      check: "Neden kuruş (tam sayı)? İstemcide doğrulama varken sunucuda neden yine doğruluyoruz?",
    },
    {
      no: 10,
      title: "Veri katmanı ve kimlik doğrulama",
      goal: "Kullanıcıya bağlı sorgular; kayıt/giriş/çıkış ve oturum.",
      lessons: ["at-sorgu", "at-oturum"],
      optional: ["nx-data", "sec-xss"],
      tasks: [
        { id: "t1", text: "Kayıt, giriş ve çıkış çalışıyor; başka kullanıcının verisi görünmüyor (test et)", minutes: 60 },
      ],
      check: "Parola neden hash'lenir? Oturum çerezindeki httpOnly bayrağı neyi engeller?",
    },
    {
      no: 11,
      title: "Sunucu eylemleri ve işlem listesi",
      goal: "Form → sunucu eylemi → veritabanı akışı; URL'de duran filtre ve sayfalama.",
      lessons: ["at-eylem", "at-liste"],
      optional: ["nx-mutate"],
      tasks: [
        { id: "t1", text: "İşlem ekleme formu ve filtrelenebilir, sayfalanabilir liste çalışıyor", minutes: 45 },
      ],
      check: "Sunucu eylemi neden herkese açık bir uç nokta sayılır? Her eylemde hangi iki kontrolü yaparsın?",
    },
    {
      no: 12,
      title: "Özet, kategoriler, CSV ve yetki denetimi",
      goal: "Aylık özet, kategori yönetimi, CSV dışa aktarma ve yetkilendirme denetim listesi.",
      lessons: ["at-ozet", "at-csv"],
      optional: ["nx-cache", "nx-auth", "sec-csrf-cors"],
      tasks: [
        { id: "t1", text: "Aylık özet ve kategoriler çalışıyor; CSV indirilebiliyor", minutes: 45 },
        { id: "t2", text: "Yetkilendirme denetim listesiyle kendi kodunu tara; bulduklarını düzelt", minutes: 45 },
      ],
      check: "Proxy neden 'asıl güvenlik' değildir? Başka kullanıcının işlemine nasıl erişilemez kılıyorsun?",
    },
    {
      no: 13,
      title: "Uçtan uca test ve canlıya alma",
      goal: "Duman testi yazmak; Neon + Vercel ile yayınlamak.",
      lessons: ["at-e2e", "at-yayin"],
      optional: ["nx-hata", "nx-prod"],
      tasks: [
        { id: "t1", text: "3 kritik akış için duman testi (kayıt → işlem ekle → özet)", minutes: 45 },
        { id: "t2", text: "Neon veritabanı + Vercel: migrate deploy, ortam değişkenleri, canlı akış kontrolü", minutes: 60 },
      ],
      check: "Build betiği neden 'prisma migrate deploy && next build'? Üretimde neden migrate dev kullanılmaz?",
    },
    {
      no: 14,
      title: "Genişletme, portföy ve sonraki adım",
      goal: "Rehbersiz iki özellik ekleyip projeyi CV'ye dönüştürmek.",
      lessons: [],
      optional: ["at-genislet"],
      tasks: [
        { id: "t1", text: "Genişletme görevlerinden 2'sini bitir (liste için 'Kendi başına genişlet' dersini aç; ör. işlem düzenleme + bütçe limiti), testleriyle", minutes: 180 },
        { id: "t2", text: "İki projeyi README, canlı bağlantı ve ölçülebilir sonuçlarla GitHub ve CV'ne ekle", minutes: 40 },
        { id: "t3", text: "Retrospektif ve sonraki 2 haftalık planı yaz (ör. test derinliği, Next.js önbellek, GraphQL)", minutes: 30 },
      ],
      check: "İki projeyi birer cümleyle ve bir teknik zorluk + çözümüyle mülakatta anlatabiliyor musun?",
    },
  ],
};

export const PLANS: Record<string, Plan> = { react: REACT_PLAN };
export const planKey = (plan: Plan, day: number, task: string) => `plan:${plan.id}/d${day}-${task}`;
