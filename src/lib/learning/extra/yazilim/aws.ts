import { extraModule } from "../builder";
import { web } from "../../helpers";
import { md, qz, quizBlock as Qb } from "../mulakat/kit";

const dogrulama = md(
  "Bu modül, AWS resmî dokümantasyonundaki (docs.aws.amazon.com) hizmet tanımlarına ve genel bulut mimarisi ilkelerine dayanır; metinler özgündür. " +
    "Hizmet adları, sınırlar, fiyatlar ve ücretsiz katman koşulları değişebilir; güncel bilgi için resmî dokümana ve fiyat sayfasına bak.",
);

const temel = md(`
## Bulut ve AWS
**Amazon Web Services (AWS)**, sunucu, depolama, veritabanı, ağ ve onlarca hizmeti **kullandıkça öde** modeliyle sunar. Bir Node.js/React uygulamasını yayına almak için sunucu satın almak yerine yönetilen hizmetleri kullanırsın.

## Temel kavramlar
- **Bölge (Region):** AWS'nin coğrafi bölgesi (ör. Frankfurt, İrlanda). Veri konumu, gecikme ve yasal gereklilik için seçilir.
- **Erişilebilirlik Alanı (Availability Zone, AZ):** bir bölge içindeki ayrı veri merkezi grupları. **Birden çok AZ** kullanmak dayanıklılık sağlar.
- **Edge location:** CDN (CloudFront) önbelleğinin bulunduğu uç noktalar.
- **Paylaşılan sorumluluk modeli:** AWS **bulutun kendisini** (donanım, veri merkezi, hizmet altyapısı) güvence altına alır; **sen bulut içindeki** konfigürasyonu (IAM, güvenlik grupları, veri şifreleme, uygulama güvenliği) güvence altına alırsın.

## IAM: kimlik ve erişim yönetimi
- **Kullanıcı (user), grup (group), rol (role), politika (policy)**.
- **Politika:** JSON; hangi işleme (Action), hangi kaynağa (Resource), izin/ret (Effect).
- **En az ayrıcalık:** yalnızca gereken izinleri ver.
- **Root hesabı** günlük işte kullanılmaz; **MFA** aç, erişim anahtarı oluşturma.
- Uygulamalar (EC2, Lambda) uzun ömürlü anahtar yerine **rol** kullanır.

~~~js
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject"],
    "Resource": "arn:aws:s3:::benim-kovam/*"
  }]
}
~~~

## Maliyet farkındalığı
**Bütçe uyarısı (AWS Budgets)** ve faturalama alarmı kur; kullanılmayan kaynakları (durdurulmuş sunucu diskleri, boşta NAT, eski anlık görüntüler) kapat. Ücretsiz katman koşulları değişir; güncel kurallara bak.

## Kendini sına
${Qb("AWS'de en az ayrıcalık ilkesi ne demektir?", ["Herkese tam yetki vermek", "Kullanıcı/rol'e yalnızca işi için gereken izinleri vermek", "Hiç IAM kullanmamak", "Root hesabını paylaşmak"], 1, "Yetkiler en dar şekilde verilir; hata veya sızıntıda zarar sınırlı kalır.")}

${Qb("Paylaşılan sorumluluk modelinde hangisi müşterinin sorumluluğundadır?", ["Veri merkezinin fiziksel güvenliği", "IAM yapılandırması ve veri şifreleme", "Sunucu donanımı", "Hipervizör"], 1, "AWS 'bulutun güvenliği'nden, müşteri 'bulut içindeki güvenlik'ten sorumludur.")}

${Qb("Birden çok Availability Zone kullanmanın amacı nedir?", ["Daha ucuz olması", "Bir veri merkezi kesintisinde uygulamanın ayakta kalması", "Daha çok bölge seçmek", "Gecikmeyi artırmak"], 1, "AZ'ler birbirinden yalıtılmıştır; dağıtım dayanıklılığı artırır.")}
`);

const hesaplama = md(`
## Hesaplama seçenekleri
- **EC2:** sanal makineler. İşletim sistemi, güncellemeler ve ölçekleme senin sorumluluğunda. **AMI** (makine imajı), **instance türü** (CPU/bellek), **güvenlik grubu**, **Auto Scaling** ile.
- **Lambda:** **sunucusuz** fonksiyon; olay (HTTP, S3 yüklemesi, kuyruk) gelince çalışır; **çalışma süresi ve çağrı sayısı** kadar ödersin. **Soğuk başlangıç (cold start)** ve **zaman aşımı sınırı** vardır. API Gateway ile HTTP uç noktası olur.
- **ECS / Fargate:** **konteyner** çalıştırma; Fargate ile sunucu yönetmeden. **EKS** ise yönetilen Kubernetes.
- **Elastic Beanstalk / App Runner / Amplify:** daha az yapılandırmayla uygulama dağıtım hizmetleri.

| İhtiyaç | Seçim eğilimi |
|---|---|
| Tam kontrol, uzun süre çalışan servis | EC2 |
| Olay tetiklemeli kısa işler, düşük/dalgalı trafik | Lambda |
| Docker imajını yönetmeden çalıştırmak | ECS + Fargate |

## Depolama
- **S3 (Simple Storage Service):** **nesne depolama**; **bucket** içinde **anahtar–nesne**. Çok yüksek dayanıklılık (11 dokuz), **sürümleme (versioning)**, **yaşam döngüsü kuralları**, **depolama sınıfları** (sık/seyrek erişim, arşiv).
  - **Varsayılan özel**dir; herkese açık yapmadan önce düşün. Geçici erişim için **presigned URL**.
  - **Statik site barındırma** ve **CloudFront** ile birlikte React (build çıktısı) dağıtımı için yaygın.
- **EBS:** EC2'ye bağlanan **blok depolama** (disk). **EFS:** paylaşılan dosya sistemi.

~~~js
// Presigned URL fikri: yükleme/indirme için süreli bağlantı (AWS SDK v3)
import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3 = new S3Client({ region: "eu-central-1" });
const url = await getSignedUrl(s3, new GetObjectCommand({ Bucket: "benim-kovam", Key: "rapor.pdf" }), { expiresIn: 300 });
~~~

## Kendini sına
${Qb("Olay tetiklemeli, kısa süreli ve dalgalı trafiğe sahip bir iş için hangisi uygundur?", ["Her zaman açık EC2", "Lambda", "EBS", "IAM"], 1, "Lambda sunucu yönetimi gerektirmez ve kullandığın kadar ödersin.")}

${Qb("S3 nedir?", ["İlişkisel veritabanı", "Nesne depolama hizmeti", "Sanal makine", "DNS hizmeti"], 1, "S3, bucket içinde nesneleri anahtarlarla saklayan nesne depolamadır.")}

${Qb("Özel bir S3 nesnesine geçici erişim vermek için ne kullanılır?", ["Bucket'ı herkese açmak", "Presigned URL", "Root anahtarı paylaşmak", "Parolayı e-postayla göndermek"], 1, "Presigned URL süreli, imzalı bir bağlantıdır; bucket açık olmak zorunda değildir.")}
`);

const veriAg = md(`
## Veritabanı hizmetleri
- **RDS:** yönetilen ilişkisel veritabanı (**PostgreSQL**, MySQL, MariaDB, SQL Server, Oracle). Otomatik yedek, yama, **Multi-AZ** (yüksek erişilebilirlik), **okuma kopyaları (read replica)**. **Aurora**, AWS'nin yüksek performanslı uyumlu motorudur.
- **DynamoDB:** yönetilen **NoSQL** anahtar–değer/belge; çok yüksek ölçek, milisaniye gecikme; erişim kalıplarına göre tasarlanır.
- **ElastiCache:** yönetilen **Redis/Valkey/Memcached** önbellek.

## Ağ: VPC
**VPC**, AWS'de kendi **sanal ağın**dır:
- **Alt ağ (subnet):** **genel (public)** (internet çıkışı olan) ve **özel (private)** (internete doğrudan kapalı; veritabanları burada).
- **Internet Gateway:** genel alt ağın internet erişimi. **NAT Gateway:** özel alt ağdaki kaynakların **dışarı** çıkışı (içeri girişe kapalı).
- **Güvenlik grubu (Security Group):** örnek düzeyinde **durumlu (stateful)** güvenlik duvarı, yalnızca izin kuralları.
- **NACL:** alt ağ düzeyinde **durumsuz (stateless)** kural listesi.
- **Tipik güvenli mimari:** ALB (genel alt ağ) → uygulama (özel alt ağ) → RDS (özel alt ağ, yalnızca uygulamadan erişim).

## Yük dengeleme, DNS, CDN
- **ELB:** **ALB** (HTTP/HTTPS, L7, yol/host tabanlı yönlendirme), **NLB** (TCP/UDP, L4).
- **Route 53:** DNS ve sağlık kontrollü yönlendirme.
- **CloudFront:** CDN; statik içeriği kullanıcıya yakın uçlardan sunar, HTTPS ve önbellek sağlar.

## Kendini sına
${Qb("Bir PostgreSQL veritabanı AWS'de yönetilen olarak hangi hizmetle çalıştırılır?", ["S3", "RDS", "Lambda", "Route 53"], 1, "RDS, PostgreSQL dâhil birçok motoru yönetilen biçimde sunar.")}

${Qb("Güvenli bir mimaride veritabanı nereye yerleştirilir?", ["Genel (public) alt ağ, herkese açık", "Özel (private) alt ağ; yalnızca uygulamadan erişim", "İnternete doğrudan açık EC2", "S3 içine"], 1, "Veritabanı internete kapalı özel alt ağda, güvenlik grubuyla yalnızca uygulamaya açık tutulur.")}

${Qb("Güvenlik grubu ile NACL arasındaki fark nedir?", ["Hiçbiri", "Güvenlik grubu durumlu ve örnek düzeyinde, NACL durumsuz ve alt ağ düzeyindedir", "NACL durumludur", "Güvenlik grubu alt ağ düzeyindedir"], 1, "Güvenlik grubu stateful; NACL stateless'tır ve alt ağ düzeyinde çalışır.")}
`);

const dagitim = md(`
## Mesajlaşma ve olay
- **SQS:** mesaj **kuyruğu**; üretici ve tüketiciyi ayırır, ani yükü dengeler.
- **SNS:** **yayın–abone** bildirimi; bir mesajı birden çok hedefe (SQS, e-posta, Lambda) yollar.
- **EventBridge:** olay yönlendirme ve zamanlama.

## Gizli bilgi ve yapılandırma
- **Secrets Manager** / **SSM Parameter Store:** parola, anahtar, bağlantı dizesi gibi sırları **kodun dışında** saklar; uygulama rolüyle okur.
- **KMS:** şifreleme anahtarı yönetimi.
- Gizli bilgiyi **koda ya da Git'e koyma**.

## İzleme ve denetim
- **CloudWatch:** **metrikler, günlükler (logs), alarmlar**, panolar.
- **CloudTrail:** hesaptaki **API çağrılarının denetim kaydı** (kim, ne zaman, ne yaptı).

## Kod olarak altyapı (IaC)
**CloudFormation**, **AWS CDK** ve **Terraform** ile altyapı kodla tanımlanır: tekrarlanabilir, sürümlenebilir, gözden geçirilebilir.

## Tipik web uygulaması dağıtımı
| Parça | AWS |
|---|---|
| React derleme çıktısı (statik) | S3 + CloudFront |
| Node.js API | ECS/Fargate, EC2 veya Lambda (+ API Gateway) |
| PostgreSQL | RDS (özel alt ağ) |
| Önbellek/oturum | ElastiCache (Redis) |
| Dosya yükleme | S3 (presigned URL) |
| Gizli bilgiler | Secrets Manager |
| Günlük/izleme | CloudWatch |

## İyi pratikler
- **Birden çok AZ**, otomatik yedek, **MFA**, en az ayrıcalık, **şifreleme**, bütçe alarmı.
- Çalışma ortamlarını (geliştirme/test/üretim) **ayrı hesap ya da VPC** ile ayır.
- Her şeyi konsoldan elle kurma; **IaC** kullan.

## Kendini sına
${Qb("Parola ve API anahtarları AWS'de nerede saklanmalıdır?", ["Kaynak kodunda", "Secrets Manager veya SSM Parameter Store", "S3'te herkese açık dosyada", "README'de"], 1, "Sırlar kodun dışında, erişimi IAM ile kısıtlanmış bir hizmette tutulur.")}

${Qb("SQS ile SNS arasındaki temel fark nedir?", ["Aynıdır", "SQS mesaj kuyruğudur (tüketici çeker); SNS yayın–abonedir (birden çok hedefe iter)", "SNS depolama hizmetidir", "SQS yalnız e-posta atar"], 1, "SQS kuyruk; SNS yayın–abone (fan-out) bildirim hizmetidir.")}

${Qb("Hesapta kimin hangi API çağrısını yaptığını denetlemek için hangi hizmet kullanılır?", ["CloudWatch Metrics", "CloudTrail", "Route 53", "EBS"], 1, "CloudTrail, API çağrılarının denetim kaydını tutar.")}
`);

export const awsModule = extraModule({
  id: "ek-aws",
  title: "AWS Temelleri: Bir Web Uygulamasını Bulutta Çalıştırmak",
  tagline: "IAM, EC2/Lambda/ECS, S3, RDS, ElastiCache, VPC, ALB, CloudFront, SQS/SNS, CloudWatch ve IaC",
  description:
    "Bir Node.js/React uygulamasının AWS'de çalışması için gereken temel kavramlar: bölge/AZ, IAM ve en az ayrıcalık, hesaplama seçenekleri (EC2, Lambda, ECS/Fargate), S3, RDS (PostgreSQL), ElastiCache (Redis), VPC ve güvenlik grupları, yük dengeleme ve CDN, mesajlaşma, gizli bilgi yönetimi, izleme ve kod olarak altyapı. Her derste etkileşimli sorular, her ünite sonunda konu denemesi var.",
  source: {
    file: "AWS resmî dokümantasyonu ve genel bulut mimarisi ilkeleri (kitap yüklemesi yok)",
    author: "Derleme",
    language: "Türkçe",
    readNote: "Resmî hizmet tanımları temel alınarak özgün anlatım yazıldı; hizmet ayrıntıları ve fiyatlar değişebilir.",
  },
  resources: [
    web("AWS — Dokümantasyon", "https://docs.aws.amazon.com"),
    web("AWS — İyi Tasarlanmış Çerçeve (Well-Architected)", "https://aws.amazon.com/architecture/well-architected/"),
    web("AWS Skill Builder (ücretsiz kurslar)", "https://skillbuilder.aws"),
    web("AWS — Cloud Practitioner Sınav Rehberi", "https://aws.amazon.com/certification/certified-cloud-practitioner/"),
    web("AWS SDK for JavaScript v3", "https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/"),
  ],
  units: [
    {
      id: "aw1",
      title: "1. Temeller: bölge, IAM, güvenlik",
      description: "Bölge/AZ, paylaşılan sorumluluk, IAM, en az ayrıcalık, maliyet farkındalığı.",
      lessons: [{ id: "aw-temel", title: "Bulut temelleri ve IAM", summary: "Region, AZ, paylaşılan sorumluluk modeli, IAM kullanıcı/rol/politika, en az ayrıcalık, maliyet.", minutes: 25, body: temel, verification: dogrulama }],
      quiz: [
        qz("Region ve Availability Zone arasındaki ilişki nedir?", ["Aynı şeydir", "Bir bölge birden çok AZ içerir; AZ'ler ayrı veri merkezi gruplarıdır", "AZ bölgeden büyüktür", "Bölge yalnız bir binadır"], 1, "AZ'ler bölge içindeki yalıtılmış veri merkezleridir; çoklu AZ dayanıklılık sağlar."),
        qz("IAM'de rol (role) neden tercih edilir?", ["Daha ucuz", "Uygulamalara uzun ömürlü anahtar vermeden geçici kimlik sağlar", "Parolayı gizler", "Hız kazandırır"], 1, "EC2/Lambda gibi hizmetler rol üstlenerek geçici kimlik bilgisiyle çalışır."),
        qz("Root hesabı için doğru yaklaşım hangisidir?", ["Günlük işte kullanmak", "MFA açıp günlük işte kullanmamak", "Parolasını paylaşmak", "Erişim anahtarı oluşturmak"], 1, "Root çok yetkilidir; MFA zorunlu, günlük kullanım yok."),
        qz("IAM politikasında hangi alanlar bulunur?", ["Effect, Action, Resource", "Sadece Resource", "Parola ve e-posta", "Bölge ve fiyat"], 0, "Politika izin/ret (Effect), işlem (Action) ve kaynağı (Resource) tanımlar."),
        qz("Paylaşılan sorumluluk modelinde AWS neyden sorumludur?", ["IAM kullanıcılarından", "Fiziksel altyapı ve hizmet altyapısının güvenliği", "Uygulama kodunun güvenliği", "Veri şifreleme tercihlerinden"], 1, "AWS 'bulutun güvenliği'nden; müşteri 'bulut içindeki güvenlik'ten sorumludur."),
        qz("Beklenmedik faturayı önlemek için ne yapılmalıdır?", ["Hiçbir şey", "Bütçe/faturalama alarmı kurup kullanılmayan kaynakları kapatmak", "Tüm hizmetleri açık bırakmak", "Root kullanmak"], 1, "AWS Budgets ve alarmlar maliyeti izler; kullanılmayan kaynaklar kapatılmalıdır."),
        qz("Veri konumu yasal olarak sınırlıysa ne seçilir?", ["Rastgele bölge", "Yasal gerekliliğe uygun bölge", "En ucuz hizmet", "En çok AZ"], 1, "Bölge seçimi gecikme, maliyet ve yasal gereklilikten etkilenir."),
      ],
    },
    {
      id: "aw2",
      title: "2. Hesaplama ve depolama",
      description: "EC2, Lambda, ECS/Fargate; S3, EBS; presigned URL.",
      lessons: [{ id: "aw-hesap", title: "Hesaplama seçenekleri ve S3", summary: "EC2, Lambda, ECS/Fargate; S3 bucket/nesne, sürümleme, yaşam döngüsü, presigned URL.", minutes: 30, body: hesaplama, verification: dogrulama }],
      quiz: [
        qz("Lambda'nın temel özelliği nedir?", ["Sürekli açık sunucu", "Sunucusuz, olay tetiklemeli; çalışma süresi ve çağrı kadar ücret", "Veritabanı", "DNS"], 1, "Lambda sunucu yönetimi gerektirmez; kullanım kadar ödenir."),
        qz("Lambda için bilinmesi gereken bir sınırlama hangisidir?", ["Sınırsız süre çalışır", "Zaman aşımı sınırı ve soğuk başlangıç gecikmesi vardır", "Kod çalıştırmaz", "Yalnızca Java"], 1, "Lambda'nın azami çalışma süresi ve cold start gecikmesi vardır."),
        qz("Docker imajını sunucu yönetmeden çalıştırmak için hangisi uygundur?", ["EC2 elle", "ECS + Fargate", "S3", "IAM"], 1, "Fargate, konteynerleri sunucu yönetmeden çalıştırır."),
        qz("S3 nesneleri varsayılan olarak nasıldır?", ["Herkese açık", "Özel (private)", "Silinemez", "Şifresiz ve açık"], 1, "S3 varsayılanı özeldir; açıkça izin vermedikçe erişilemez."),
        qz("S3'te yanlışlıkla silinen/değişen dosyayı geri getirmek için hangi özellik kullanılır?", ["Sürümleme (versioning)", "NAT", "ELB", "SNS"], 0, "Versioning, nesnenin önceki sürümlerini saklar."),
        qz("React build çıktısını (statik) yayınlamak için tipik çözüm hangisidir?", ["Lambda", "S3 + CloudFront", "RDS", "SQS"], 1, "Statik dosyalar S3'te, CDN olarak CloudFront ile sunulur."),
        qz("EBS nedir?", ["Nesne depolama", "EC2'ye bağlanan blok depolama (disk)", "Veritabanı", "CDN"], 1, "EBS, sanal makineler için kalıcı blok depolamadır."),
        qz("Kullanıcıya özel bir dosyayı kısa süreli paylaşmak için en iyi yol?", ["Bucket'ı herkese açmak", "Süreli presigned URL üretmek", "Dosyayı e-postayla göndermek", "Parola paylaşmak"], 1, "Presigned URL, süreli ve imzalı erişimdir; bucket kapalı kalır."),
      ],
    },
    {
      id: "aw3",
      title: "3. Veri, ağ ve dağıtım mimarisi",
      description: "RDS, DynamoDB, ElastiCache; VPC, güvenlik grubu; ELB, CloudFront; SQS/SNS; gizli bilgi, izleme, IaC.",
      lessons: [
        { id: "aw-veri-ag", title: "Veritabanı ve ağ: RDS, VPC, güvenlik grupları", summary: "RDS/DynamoDB/ElastiCache, VPC alt ağlar, IGW/NAT, güvenlik grubu ve NACL, ELB, Route 53, CloudFront.", minutes: 30, body: veriAg, verification: dogrulama },
        { id: "aw-dagitim", title: "Mesajlaşma, gizli bilgi, izleme ve tipik dağıtım", summary: "SQS/SNS, Secrets Manager, CloudWatch/CloudTrail, IaC; web uygulaması için örnek mimari.", minutes: 30, body: dagitim, verification: dogrulama },
      ],
      quiz: [
        qz("RDS'in avantajı nedir?", ["Veritabanını elle kurup yönetmek", "Yedek, yama ve yüksek erişilebilirliği yönetilen sunması", "Sadece NoSQL olması", "Ücretsiz olması"], 1, "RDS, ilişkisel veritabanı işletim yükünü azaltır."),
        qz("Multi-AZ RDS ne sağlar?", ["Daha çok depolama", "Başka bir AZ'de eşzamanlı yedek örnek ve otomatik failover", "Daha ucuz fiyat", "Okuma-yazma ayrımı"], 1, "Multi-AZ, yüksek erişilebilirlik için hazır yedek örnek ve otomatik geçiş sağlar."),
        qz("NAT Gateway ne yapar?", ["Dışarıdan özel alt ağa giriş", "Özel alt ağdaki kaynakların internete çıkışını sağlar (içeri girişe kapalı)", "DNS çözer", "Disk yedekler"], 1, "NAT, özel alt ağın dışarı bağlantılarını mümkün kılar."),
        qz("ALB hangi katmanda çalışır?", ["L2", "L4 yalnızca", "L7 (HTTP/HTTPS) ve yol/host tabanlı yönlendirme", "L1"], 2, "ALB uygulama katmanı yük dengeleyicisidir."),
        qz("SQS'in temel kullanım amacı nedir?", ["Dosya saklamak", "Üretici ve tüketiciyi ayırıp ani yükü kuyrukla dengelemek", "DNS", "Şifreleme"], 1, "Kuyruk, gevşek bağlı ve dayanıklı iş akışları kurar."),
        qz("Gizli bilgi ve parolalar için hangisi doğrudur?", ["Kod içinde tutmak", "Secrets Manager/SSM'de saklayıp rol ile okumak", "Git'e yazmak", "Herkese açık dosya"], 1, "Sırlar kodun dışında ve IAM ile korunarak saklanır."),
        qz("IaC (CloudFormation/Terraform) neden kullanılır?", ["Altyapıyı elle kurmak için", "Altyapıyı kodla tanımlayıp tekrarlanabilir ve sürümlenebilir yapmak için", "Fatura kesmek için", "Parola saklamak için"], 1, "IaC, değişiklikleri gözden geçirilebilir ve tekrarlanabilir kılar."),
        qz("CloudWatch ve CloudTrail farkı nedir?", ["Aynıdırlar", "CloudWatch metrik/günlük/alarm; CloudTrail API çağrılarının denetim kaydı", "CloudTrail metrik üretir", "CloudWatch faturadır"], 1, "İzleme ile denetim farklı amaçlara hizmet eder."),
      ],
    },
  ],
  notIncluded: "Kubernetes/EKS ayrıntıları, AWS sertifika sınav soruları, fiyatlandırma tabloları, bölgelere özgü hizmet varlığı ve gelişmiş ağ (Transit Gateway, PrivateLink) bu modülde yoktur.",
});
