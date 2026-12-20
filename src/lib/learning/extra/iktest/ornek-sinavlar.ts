import { md } from "../mulakat/kit";
import { cozumle, fmt, it } from "./soru";

/* Örnek sınavlar: herkese açık ücretsiz yetenek testlerinin soru tiplerinden uyarlanmış ve bu site için yeniden yazılmıştır.
   Eski ünitelerde (k2–k9) bulunan soru türlerinin tekrarından kaçınmak için sorular yeni tiplerdendir;
   sayısal cevaplar kodla hesaplanır. Derste kaynak bağlantısı verilmez. */

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const lcm = (a: number, b: number) => (a * b) / gcd(a, b);

/* ===== Örnek Sınav 1 ===== */
const ekok = lcm(12, 18);
const ebob = gcd(84, 126);
const kdvHaric = 590 / 1.18;
const direk = 120 / 8 + 1;
const tokalas = (12 * 11) / 2;
const ort3 = 87 / 3;
const ayVeri = [40, 55, 33, 72, 60];
const dusus = ayVeri.slice(1).map((v, i) => ayVeri[i] - v);

export const SINAV1 = {
  x1: it("İki otobüs hattından biri her 12 dakikada, diğeri her 18 dakikada bir duraktan kalkıyor. İkisi 08:00'de aynı anda kalktıysa tekrar aynı anda kalkacakları saat kaçtır?", `08:${ekok}`, ["08:30", "08:42", "09:00"], "x"),
  x2: it("84 kırmızı ve 126 mavi bilye, her kutuda aynı sayıda ve tek renkte bilye olacak biçimde kutulara konacaktır. Bir kutuya en çok kaç bilye konabilir?", String(ebob), ["21", "14", "12"], "x"),
  x3: it("Bir torbada 5 kırmızı, 3 mavi ve 2 yeşil top vardır. Rastgele çekilen bir topun mavi ya da yeşil olma olasılığı kaçtır?", "1/2", ["3/10", "1/5", "3/5"], "x"),
  x4: it("Bir anketteki memnuniyet oranı %60'tan %75'e çıkmıştır. Aşağıdakilerden hangisi doğrudur?", "15 yüzde puanlık artış vardır; göreli artış %25'tir", ["15 yüzde puanlık artış vardır; göreli artış %15'tir", "25 yüzde puanlık artış vardır; göreli artış %15'tir", "75 yüzde puanlık artış vardır"], "x"),
  x5: it("KDV dahil fiyatı 590 TL olan bir ürüne %18 KDV uygulanmıştır. KDV hariç fiyatı kaç TL'dir?", `${fmt(kdvHaric)} TL`, ["483,8 TL", "531 TL", "572 TL"], "x"),
  x6: it("120 metrelik düz bir yolun iki ucuna da dahil olmak üzere her 8 metrede bir direk dikilecektir. Toplam kaç direk gerekir?", String(direk), ["15", "14", "17"], "x"),
  x7: it("12 kişi bir toplantıda birbiriyle tam birer kez tokalaşıyor. Toplam kaç tokalaşma yapılır?", String(tokalas), ["132", "144", "72"], "x"),
  x8: it("Toplamı 87 olan üç ardışık sayının en büyüğü kaçtır?", String(ort3 + 1), ["28", "29", "31"], "x"),
  x9: it("Bir ürünün 500 g'lık paketi 45 TL, 750 g'lık paketi 63 TL, 1 kg'lık paketi 80 TL'dir. Hangi paket kilogram başına en ucuzdur?", "1 kg'lık paket", ["500 g'lık paket", "750 g'lık paket", "Üçünün birim fiyatı eşittir"], "x"),
  x10: it("Bir su deposunun 2/5'i doludur. Depoya 18 ton su eklenince depo tam yarı dolu oluyor. Deponun kapasitesi kaç tondur?", "180 ton", ["90 ton", "120 ton", "360 ton"], "x"),
  m1: it("12 voltluk bir kaynağa bağlı, direnci 4 Ω olan bir devreden geçen akım kaç amperdir?", "3 A", ["48 A", "0,33 A", "8 A"], "x"),
  m2: it("Direnci 6 Ω olan iki özdeş direnç birbirine paralel bağlanırsa eşdeğer direnç kaç Ω olur?", "3 Ω", ["12 Ω", "6 Ω", "1,5 Ω"], "x"),
  m3: it("Sürtünmesi ve ağırlığı ihmal edilen tek bir hareketli makara ile 600 N'luk yük kaldırılıyor. Gereken kuvvet kaç N'dur?", "300 N", ["600 N", "150 N", "1200 N"], "x"),
  g1: it("A: \"B yalan söylüyor.\" B: \"C yalan söylüyor.\" C: \"A da B de yalan söylüyor.\" Her kişi ya hep doğru ya hep yalan söylüyorsa kim doğru söylüyor?", "Yalnız B", ["Yalnız A", "Yalnız C", "A ve C"], "x"),
  g2: it("Ayşe, Burak ve Cem muhasebe, satış ve yazılım bölümlerinde (her biri farklı bölümde) çalışıyor. Ayşe satışta ya da yazılımda çalışmıyor. Cem yazılımda çalışmıyor. Burak hangi bölümde çalışıyor?", "Yazılım", ["Muhasebe", "Satış", "Belirlenemez"], "x"),
  g3: it("A (1 saat), B (2 saat) ve C (1 saat) toplantıları aralıksız olarak 09:00'dan itibaren aynı salonda sırayla yapılacaktır. B ilk toplantı olamaz, C son toplantı olamaz, A son toplantı olamaz ve A ile B art arda yapılmalıdır. B kaçta başlar?", "11:00", ["09:00", "10:00", "12:00"], "x"),
  g4: it("\"Yeni eğitim programına katılanların satışları %15 arttı; bu yüzden programı tüm ekibe zorunlu kılmalıyız.\" Bu görüşün dayandığı gizli varsayım hangisidir?", "Satış artışı büyük olasılıkla eğitimden kaynaklanmıştır ve diğer çalışanlarda da benzer etki beklenir", ["Eğitim programı ücretsizdir", "Satışlar her dönem kendiliğinden artar", "Tüm çalışanlar eğitimi sever"], "x"),
  g5: it("I. Dolayısıyla konu satırı kısa ve içeriği açıkça anlatan bir cümle olmalıdır. II. Günde onlarca e-posta alan biri hepsini ayrıntılı okuyamaz. III. Bu nedenle çoğu zaman yalnızca konu satırına bakarak e-postayı açıp açmayacağına karar verir. IV. Ayrıca mesajın amacı, açıldığında ilk satırda belirtilmelidir. Bu cümleler anlamlı bir paragraf oluşturacak biçimde nasıl sıralanmalıdır?", "II – III – I – IV", ["III – II – IV – I", "I – II – III – IV", "II – I – III – IV"], "x"),
  g6: it(`Bir ürünün aylık satışları (bin adet): Ocak ${ayVeri[0]}, Şubat ${ayVeri[1]}, Mart ${ayVeri[2]}, Nisan ${ayVeri[3]}, Mayıs ${ayVeri[4]}. Hangi ayda satışlar önceki aya göre en çok düşmüştür?`, "Mart", ["Şubat", "Nisan", "Mayıs"], "x"),
  a9: it("A, C, F, J, O, ? dizisinde (26 harfli İngiliz alfabesine göre) soru işareti yerine hangi harf gelmelidir?", "U", ["T", "V", "W"], "x"),
  k2: it("795 dakika kaç saat eder?", "13,25 saat (13 saat 15 dakika)", ["7,95 saat", "13,15 saat", "13,20 saat"], "x"),
};

export const COZUM1: Record<string, string> = {
  "SINAV1.x1": `1) Birlikte kalkış, iki sürenin ortak katında olur; ilk ortak kat EKOK'tur.
2) 12 = 2²·3, 18 = 2·3² → EKOK = 2²·3² = ${ekok}.
3) 08:00 + ${ekok} dakika = 08:${ekok}.
✗ 08:30 → 6'nın katı (EBOB) gibi düşünmek. ✗ 08:42 ve 09:00 → ortak kat değil ya da 60'ı almak.`,
  "SINAV1.x2": `1) Her kutuda aynı sayı ve tek renk → kutu başına sayı hem 84'ü hem 126'yı bölmeli.
2) En çok bilye = EBOB(84, 126).
3) 84 = 2²·3·7, 126 = 2·3²·7 → EBOB = 2·3·7 = ${ebob}.
4) Kontrol: 84 ÷ 42 = 2 kutu, 126 ÷ 42 = 3 kutu ✓
✗ 21, 14, 12 → ortak bölendir ama en büyüğü değildir.`,
  "SINAV1.x3": `1) Toplam top: 5 + 3 + 2 = 10.
2) İstenen top: mavi veya yeşil = 3 + 2 = 5.
3) Olasılık = 5 ÷ 10 = 1/2.
✗ 3/10 → yalnız mavi. ✗ 1/5 → yalnız yeşil. ✗ 3/5 → paydaya yanlış sayı koymak.`,
  "SINAV1.x4": `1) Yüzde puan farkı = 75 − 60 = 15 yüzde puan.
2) Göreli (yüzde) artış = 15 ÷ 60 = 0,25 → %25.
3) İki kavram farklıdır: puan mutlak farktır, yüzde ise eski değere göre orandır.
✗ Göreli %15 → puanı yüzde sanmak. ✗ 25 puan ve 75 puan → iki değeri karıştırmak.`,
  "SINAV1.x5": `1) KDV dahil fiyat = KDV hariç fiyat × 1,18.
2) KDV hariç = 590 ÷ 1,18 = ${fmt(kdvHaric)} TL.
3) Kontrol: 500 × 1,18 = 590 ✓
✗ 483,8 TL → 590 × 0,82 (%18'i dahil fiyattan düşmek). ✗ 531 TL → %10 düşmek. ✗ 572 TL → 18 TL çıkarmak.`,
  "SINAV1.x6": `1) Aralık sayısı = 120 ÷ 8 = ${120 / 8}.
2) İki uç da dahil olduğu için direk sayısı aralık sayısından bir fazladır.
3) ${120 / 8} + 1 = ${direk}.
✗ 15 → uçları saymamak (yalnız aralık sayısı). ✗ 14 ve 17 → yanlış sayım.`,
  "SINAV1.x7": `1) Her tokalaşma iki kişiyi eşler; sıralı değil, ikili seçimdir: C(12, 2).
2) C(12, 2) = 12 × 11 ÷ 2 = ${tokalas}.
✗ 132 → 12 × 11 (her çifti iki kez saymak). ✗ 144 → 12². ✗ 72 → 12 × 6.`,
  "SINAV1.x8": `1) Ardışık üç sayının ortası ortalamadır: 87 ÷ 3 = ${ort3}.
2) Sayılar ${ort3 - 1}, ${ort3}, ${ort3 + 1}.
3) En büyüğü ${ort3 + 1}. Kontrol: ${ort3 - 1} + ${ort3} + ${ort3 + 1} = 87 ✓
✗ 29 → ortadaki sayı. ✗ 28 → en küçük. ✗ 31 → yanlış toplam.`,
  "SINAV1.x9": `1) Birim fiyat = fiyat ÷ ağırlık (kg).
2) 500 g: 45 ÷ 0,5 = 90 TL/kg. 750 g: 63 ÷ 0,75 = 84 TL/kg. 1 kg: 80 TL/kg.
3) En ucuz: 80 TL/kg → 1 kg'lık paket.
✗ 500 g ve 750 g → kilogram fiyatı daha yüksek. ✗ Eşit → değerler farklı.`,
  "SINAV1.x10": `1) Dolu kısım 2/5 = 4/10; yarı = 5/10. Eklenen su 5/10 − 4/10 = 1/10 kapasitedir.
2) 1/10 kapasite = 18 ton → kapasite = 18 × 10 = 180 ton.
3) Kontrol: 180 × 2/5 = 72; 72 + 18 = 90 = 180 ÷ 2 ✓
✗ 90 ton → yarı doluluk miktarını kapasite sanmak. ✗ 120 ton → 18 ÷ 0,15 gibi yanlış kesir farkı. ✗ 360 ton → kapasiteyi iki katına çıkarmak.`,
  "SINAV1.m1": `1) Ohm yasası: V = I × R → I = V ÷ R.
2) I = 12 ÷ 4 = 3 A.
✗ 48 A → V × R. ✗ 0,33 A → R ÷ V. ✗ 8 A → V − R.`,
  "SINAV1.m2": `1) Paralel bağlı iki özdeş dirençte eşdeğer direnç yarıya iner.
2) Formül: 1/R = 1/6 + 1/6 = 2/6 → R = 3 Ω.
✗ 12 Ω → seri bağlama. ✗ 6 Ω → tek direnç. ✗ 1,5 Ω → yarıya iki kez bölmek.`,
  "SINAV1.m3": `1) İdeal tek hareketli makarada yük iki ipe dağılır; kuvvet yükün yarısı olur.
2) 600 ÷ 2 = 300 N.
3) Karşılığında ip iki kat uzun çekilir (iş korunur).
✗ 600 N → sabit makara. ✗ 150 N → iki hareketli makara. ✗ 1200 N → mantık dışı.`,
  "SINAV1.g1": `1) Üç durumu dene.
2) A doğru olsaydı B yalancı → C doğru → C "A da B de yalan" der; A doğru olduğundan çelişki.
3) C doğru olsaydı A ve B yalancı; B yalancıysa "C yalan söylüyor" yanlış, yani C doğru ✓; ama A yalancıysa "B yalan söylüyor" yanlış, yani B doğru → B'nin yalancı olmasıyla çelişir.
4) B doğru: C yalancı; C'nin sözü ("A ve B yalancı") yanlış ✓; A yalancı: "B yalancı" yanlış ✓. Tutarlı.
✗ Yalnız A, yalnız C → çelişki. ✗ A ve C → çelişki.`,
  "SINAV1.g2": `1) Ayşe satış ve yazılımda değil → Ayşe muhasebe.
2) Cem yazılımda değil, muhasebe Ayşe'de → Cem satış.
3) Kalan bölüm yazılım → Burak.
✗ Muhasebe → Ayşe. ✗ Satış → Cem. ✗ Belirlenemez → ipuçları yeterli.`,
  "SINAV1.g3": `1) Olası sıralar: B ilk olamaz, C son olamaz, A son olamaz. Son toplantı yalnız B olabilir (C ve A olamaz).
2) A ile B art arda → A, B'den hemen önce: ... A, B. İlk toplantı C olur: C, A, B.
3) Saatler: C 09:00–10:00, A 10:00–11:00, B 11:00–13:00.
4) B 11:00'de başlar.
✗ 09:00 → C'nin başlangıcı. ✗ 10:00 → A'nın başlangıcı. ✗ 12:00 → B'nin ortası.`,
  "SINAV1.g4": `1) İddia: eğitim alanların satışı arttı → eğitimi herkese zorunlu yap.
2) Bu sonuca ulaşmak için iki şey kabul edilmelidir: artışın nedeni eğitimdir, ve etki başkalarında da görülür.
3) Bu gizli varsayımdır; açıkça söylenmemiş ama sonuç buna dayanır.
✗ Ücretsizlik, kendiliğinden artış, çalışanların sevmesi → sonucu doğrudan desteklemez.`,
  "SINAV1.g5": `1) II giriş cümlesidir (sorun: çok e-posta).
2) III onun sonucudur ("bu nedenle").
3) I bir sonuç/öneridir ("dolayısıyla"), IV ek öneridir ("ayrıca").
4) Sıra: II – III – I – IV.
✗ Diğer sıralarda "bu nedenle/dolayısıyla" bağlaçları kendinden önceki gerekçeden kopar.`,
  "SINAV1.g6": `1) Önceki aya göre farkları bul: Şubat +15, Mart −22, Nisan +39, Mayıs −12.
2) Düşüşler: Mart 22, Mayıs 12. En büyük düşüş Mart.
✗ Şubat ve Nisan → artış. ✗ Mayıs → düşüş küçüktür.`,
  "SINAV1.a9": `1) Harflerin sırası (A=1): 1, 3, 6, 10, 15.
2) Farklar: +2, +3, +4, +5 → sıradaki fark +6.
3) 15 + 6 = 21 → 21. harf U.
✗ T (20) → fark +5. ✗ V (22) → fark +7. ✗ W (23) → fark +8.`,
  "SINAV1.k2": `1) 795 ÷ 60 = 13 tam saat ve kalan 795 − 780 = 15 dakika.
2) 15 dakika = 0,25 saat → 13,25 saat.
✗ 13,15 → dakikayı yüzlük sistemle yazmak. ✗ 7,95 → ondalık kaydırma.`,
};
cozumle("SINAV1", SINAV1, COZUM1);

/* ===== Örnek Sınav 2 ===== */
const harfSayi = [..."REASON"].reduce((s, c) => s + (c.charCodeAt(0) - 64), 0);
const ziyaret = [18, 24, 15, 30, 28, 21];
const ziyaretOrt = ziyaret.reduce((a, b) => a + b, 0) / ziyaret.length;
const ustu = ziyaret.filter((v) => v > ziyaretOrt).length;
const gelir = 80, gider = 62;
const marj = ((gelir - gider) / gelir) * 100;
const agirlik = (20 * 70 + 30 * 80) / 50;

export const SINAV2 = {
  p1: it("İki basamaklı bir sayının rakamları toplamı 11'dir. Rakamlarının yeri değiştirilince sayı 27 artıyor. Bu sayı kaçtır?", "47", ["74", "56", "38"], "x"),
  p2: it("3 elma 2 portakala denktir (ağırlıkça). Bir portakal 90 g ise 4 elma kaç gramdır?", "240 g", ["360 g", "180 g", "270 g"], "x"),
  p3: it("100'den küçük ve 7'ye bölündüğünde 3 kalanını veren en büyük doğal sayı kaçtır?", "94", ["93", "97", "98"], "x"),
  p4: it("5 farklı kitap bir rafa kaç farklı sırayla dizilebilir?", "120", ["25", "60", "24"], "x"),
  p5: it("İki zar birlikte atılıyor. Üstteki yüzlerin toplamının 7 olma olasılığı kaçtır?", "1/6", ["1/12", "7/36", "1/9"], "x"),
  p6: it("8 kişilik bir gruptan 3 kişilik bir komite kaç farklı biçimde seçilebilir?", "56", ["24", "336", "112"], "x"),
  p7: it("f(x) = 3x − 2 fonksiyonu için f(f(2)) kaçtır?", "10", ["4", "8", "12"], "x"),
  q1: it("\"Hiçbir öğrenci sınavı geçemedi.\" önermesinin olumsuzu (değili) hangisidir?", "En az bir öğrenci sınavı geçti", ["Tüm öğrenciler sınavı geçti", "Bazı öğrenciler sınavı geçemedi", "Hiçbir öğrenci sınava girmedi"], "x"),
  q2: it("Ali, Bora, Ceren ve Deniz bir apartmanın 1'den 4'e numaralı katlarında (her birinde biri) oturuyor. Deniz 2. kattadır. Ali, Bora'nın üstünde oturuyor. Ceren en üst katta oturmuyor ve Bora 1. katta oturmuyor. Ceren kaçıncı katta oturuyor?", "1. kat", ["2. kat", "3. kat", "4. kat"], "x"),
  q3: it("Aşağıdaki 3×3 tabloda her satır, sütun ve köşegenin toplamı aynıdır. Satırlar: (8, ?, 6), (3, 5, 7), (4, 9, 2). Soru işareti kaçtır?", "1", ["2", "3", "7"], "x"),
  q4: it("x + y = 10 ve x − y = 4 ise x · y kaçtır?", "21", ["24", "28", "40"], "x"),
  q5: it("Alanı 48 cm² olan bir dikdörtgenin kısa kenarı 6 cm'dir. Çevresi kaç cm'dir?", "28 cm", ["14 cm", "24 cm", "56 cm"], "x"),
  q6: it("Çevresi 36 cm olan bir karenin alanı kaç cm²'dir?", "81 cm²", ["72 cm²", "324 cm²", "18 cm²"], "x"),
  q7: it("Bir üçgenin iki iç açısı 50° ve 65° ise üçüncü iç açısı kaç derecedir?", "65°", ["115°", "75°", "55°"], "x"),
  s1: it("\"Belirsiz\" sözcüğünün anlamca karşıtı hangisidir?", "Kesin", ["Muğlak", "Karışık", "Olası"], "x"),
  s2: it("I. Sonuçta ekip, projeyi planlanan tarihten bir hafta önce bitirdi. II. Önce görevler küçük parçalara bölündü. III. Her parça için sorumlu kişi ve bitiş tarihi belirlendi. IV. Haftalık kısa toplantılarla ilerleme izlendi. Bu cümleler anlamlı bir paragraf oluşturacak biçimde nasıl sıralanmalıdır?", "II – III – IV – I", ["III – II – I – IV", "I – II – III – IV", "II – IV – III – I"], "x"),
  v1: it(`Bir web sitesinin altı haftalık ziyaretçi sayıları (bin): ${ziyaret.join(", ")}. Kaç haftada ziyaretçi sayısı altı haftalık ortalamanın üzerindedir?`, String(ustu), ["2", "4", "5"], "x"),
  v2: it("200 kişinin katıldığı bir ankette katılımcıların %35'i A'yı, %45'i B'yi seçmiş, kalanı C'yi seçmiştir. C'yi seçen kaç kişidir?", "40", ["20", "60", "80"], "x"),
  v3: it(`Bir şirketin geliri ${gelir} bin TL, gideri ${gider} bin TL'dir. Kâr, gelirin yüzde kaçıdır?`, `%${fmt(marj)}`, ["%29", "%18", "%77,5"], "x"),
  v4: it("Bir sınıfta 20 öğrencinin not ortalaması 70, 30 öğrencinin not ortalaması 80'dir. 50 öğrencinin genel ortalaması kaçtır?", String(agirlik), ["75", "74", "77"], "x"),
  c1: it("Bir mağaza, sabah saatlerinde indirim yaparak ciro artırabileceğini düşünüyor. Aşağıdakilerden hangisi bu düşünceyi en çok güçlendirir?", "Mağazanın müşterilerinin çoğu sabahları alışveriş yapmayı tercih ediyor ama yüksek fiyatlar yüzünden vazgeçiyor", ["Mağazada yeni bir kasa sistemi kuruldu", "Mağaza iki yıldır aynı yerde faaliyet gösteriyor", "Akşam saatlerinde mağaza kalabalık oluyor"], "x"),
  c2: it("\"Bu ürünü ünlü bir sporcu kullanıyor; o hâlde ürün kalitelidir.\" Bu akıl yürütmedeki yanılgı hangisidir?", "Uygun olmayan otoriteye başvurma", ["Aceleci genelleme", "Çoğunluğa başvurma", "Korkuya başvurma"], "x"),
  c3: it("\"Herkes bu yazılımı kullanıyor; o hâlde bizim için de en iyisidir.\" Bu akıl yürütmedeki yanılgı hangisidir?", "Çoğunluğa başvurma", ["Uygun olmayan otoriteye başvurma", "Aceleci genelleme", "Yanlış ikilem"], "x"),
  c4: it("\"Yeni çalışan toplantıya bir kez geç kaldı; demek ki hep geç kalan biri.\" Bu akıl yürütmedeki yanılgı hangisidir?", "Aceleci genelleme", ["Çoğunluğa başvurma", "Uygun olmayan otoriteye başvurma", "Çember argüman"], "x"),
  b19: it("A = 1, B = 2, … Z = 26 (İngiliz alfabesi) ise REASON sözcüğünün harf değerleri toplamı kaçtır?", String(harfSayi), ["67", "70", "75"], "x"),
  b24: it("Bir kurye başlangıç noktasından 9 km kuzeye, sonra 12 km doğuya gidiyor. Başlangıç noktasına düz çizgi uzaklığı kaç km'dir?", "15 km", ["17 km", "19 km", "21 km"], "x"),
};

export const COZUM2: Record<string, string> = {
  "SINAV2.p1": `1) Sayı 10a + b; rakam toplamı a + b = 11.
2) Yer değişince 10b + a; fark (10b + a) − (10a + b) = 9(b − a) = 27 → b − a = 3.
3) a + b = 11 ve b − a = 3 → b = 7, a = 4. Sayı 47.
4) Kontrol: 74 − 47 = 27 ✓
✗ 74 → yer değiştirmiş hali. ✗ 56 ve 38 → rakam toplamı 11 olsa da fark 27 olmaz.`,
  "SINAV2.p2": `1) 3 elma = 2 portakal = 2 × 90 = 180 g.
2) 1 elma = 180 ÷ 3 = 60 g.
3) 4 elma = 4 × 60 = 240 g.
✗ 360 g → 4 portakal. ✗ 180 g → 3 elma. ✗ 270 g → yanlış oran.`,
  "SINAV2.p3": `1) Sayı 7k + 3 biçimindedir.
2) 7k + 3 < 100 → k < 13,86 → en büyük k = 13.
3) 7 × 13 + 3 = 94.
✗ 93 (kalan 2), 97 (kalan 6), 98 (kalan 0) → kalan 3 değil.`,
  "SINAV2.p4": `1) Sıralı dizilişte permütasyon: 5! = 5 × 4 × 3 × 2 × 1.
2) 5! = 120.
✗ 25 → 5². ✗ 60 → 5 × 4 × 3. ✗ 24 → 4!.`,
  "SINAV2.p5": `1) İki zarın tüm sonuçları 6 × 6 = 36.
2) Toplamı 7 olanlar: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6 durum.
3) Olasılık = 6 ÷ 36 = 1/6.
✗ 1/12 → yalnız 3 durum saymak. ✗ 7/36 → 7 durum saymak. ✗ 1/9 → 4 durum saymak.`,
  "SINAV2.p6": `1) Komitede sıra önemli değil → kombinasyon C(8, 3).
2) C(8, 3) = 8 × 7 × 6 ÷ (3 × 2 × 1) = 56.
✗ 336 → sıra önemli (permütasyon 8 × 7 × 6). ✗ 24 ve 112 → hatalı bölme.`,
  "SINAV2.p7": `1) f(2) = 3 × 2 − 2 = 4.
2) f(4) = 3 × 4 − 2 = 10.
✗ 4 → yalnız f(2). ✗ 8 → 3 × 2 + 2. ✗ 12 → 3 × 4.`,
  "SINAV2.q1": `1) Önerme: "Hiçbir öğrenci geçemedi" = tüm öğrenciler kaldı.
2) Bunun değili, "tüm öğrenciler kaldı" ifadesinin yanlış olmasıdır: en az bir öğrenci geçti.
✗ Tüm öğrenciler geçti → aşırı güçlü olumsuzlama. ✗ Bazı öğrenciler geçemedi → ilk önermeyle çelişmez. ✗ Girmedi → konu dışı.`,
  "SINAV2.q2": `1) Deniz 2. kat.
2) Kalan katlar 1, 3, 4; Ali, Bora, Ceren bunları paylaşır.
3) Ceren 4 olamaz, Bora 1 olamaz; Ali Bora'nın üstünde.
4) Bora 3 olsa Ali 4 olur, Ceren 1. Bora 4 olsa Ali üstte olamaz → Bora 3, Ali 4, Ceren 1.
✗ 2. kat → Deniz. ✗ 3. kat → Bora. ✗ 4. kat → Ali.`,
  "SINAV2.q3": `1) Satır toplamı: 3 + 5 + 7 = 15, yani her satır 15.
2) Birinci satır: 8 + ? + 6 = 15 → ? = 15 − 14 = 1.
3) Kontrol: ilk sütun 8 + 3 + 4 = 15, ikinci sütun 1 + 5 + 9 = 15 ✓
✗ 2, 3, 7 → toplamı 15 yapmaz.`,
  "SINAV2.q4": `1) İki denklemi topla: 2x = 14 → x = 7.
2) y = 10 − 7 = 3.
3) x · y = 7 × 3 = 21.
✗ 24, 28, 40 → x ve y yanlış alınmış.`,
  "SINAV2.q5": `1) Alan = kısa × uzun → 48 = 6 × uzun → uzun = 8.
2) Çevre = 2 × (6 + 8) = 28 cm.
✗ 14 cm → yalnız yarı çevre. ✗ 24 cm → 6 + 6 + 6 + 6. ✗ 56 cm → 2 × 28.`,
  "SINAV2.q6": `1) Kare çevresi 4 × kenar → kenar = 36 ÷ 4 = 9.
2) Alan = 9² = 81.
✗ 72 → 9 × 8. ✗ 324 → 18². ✗ 18 → yarı çevre.`,
  "SINAV2.q7": `1) Üçgenin iç açıları toplamı 180°.
2) Üçüncü açı = 180 − 50 − 65 = 65°.
✗ 115° → iki açının toplamı. ✗ 75°, 55° → toplam 180° etmez.`,
  "SINAV2.s1": `1) "Belirsiz" net olmayan, kesinleşmemiş demektir.
2) Zıttı: kesin (net, belli).
✗ Muğlak → eş anlamlısı. ✗ Karışık, olası → karşıt değil.`,
  "SINAV2.s2": `1) II başlangıçtır ("önce").
2) III onun devamı (her parça için sorumlu).
3) IV süreci izlemeyi anlatır.
4) I sonuçtur ("sonuçta").
5) Sıra: II – III – IV – I.
✗ Diğer sıralarda sonuç cümlesi başa gelir ya da süreç sırası bozulur.`,
  "SINAV2.v1": `1) Toplam = ${ziyaret.join(" + ")} = ${ziyaret.reduce((a, b) => a + b, 0)}.
2) Ortalama = ${ziyaret.reduce((a, b) => a + b, 0)} ÷ 6 ≈ ${fmt(ziyaretOrt)}.
3) Ortalamanın üzerindekiler: 24, 30, 28 → ${ustu} hafta.
✗ 2, 4, 5 → bir değeri atlamak ya da ortalamayı yanlış hesaplamak.`,
  "SINAV2.v2": `1) A ve B toplamı: %35 + %45 = %80.
2) C: %100 − %80 = %20.
3) 200 × 0,20 = 40 kişi.
✗ 20 → yüzdeyi kişi sanmak. ✗ 60, 80 → yanlış yüzde.`,
  "SINAV2.v3": `1) Kâr = ${gelir} − ${gider} = ${gelir - gider} bin TL.
2) Kâr oranı = kâr ÷ gelir = ${gelir - gider} ÷ ${gelir} = ${fmt((gelir - gider) / gelir)}.
3) %${fmt(marj)}.
✗ %29 → kârı giderle (62) kıyaslamak. ✗ %18 → kâr rakamını yüzde sanmak. ✗ %77,5 → giderin gelire oranı.`,
  "SINAV2.v4": `1) Ağırlıklı ortalama: (kişi × ortalama) toplamı ÷ toplam kişi.
2) (20 × 70 + 30 × 80) ÷ 50 = (1400 + 2400) ÷ 50 = ${agirlik}.
3) Basit ortalama (75) olmaz: 30 kişilik grup daha ağır basar.
✗ 75 → iki ortalamanın düz ortalaması. ✗ 74, 77 → hatalı hesap.`,
  "SINAV2.c1": `1) Güçlendirmek için, indirimin sabah satışını artıracağına dair bir engel/talep gösteren bilgi aranır.
2) "Müşteriler sabah almayı tercih ediyor ama fiyat yüzünden vazgeçiyor" → indirim engeli kaldırır.
✗ Kasa sistemi, aynı yerde olmak, akşam kalabalığı → sabah indiriminin etkisiyle ilgisiz.`,
  "SINAV2.c2": `1) Ünlü bir sporcunun kullanması, ürünün kalitesinin kanıtı değildir (spor, ürün kalitesinde uzman değil).
2) Bu, uygun olmayan otoriteye başvurmadır.
✗ Aceleci genelleme → az örnekten genel sonuç. ✗ Çoğunluğa başvurma → "herkes" der. ✗ Korkuya başvurma → tehdit yok.`,
  "SINAV2.c3": `1) "Herkes kullanıyor" demek yaygın olduğunu gösterir, iyi olduğunu değil.
2) Bu, çoğunluğa başvurma yanılgısıdır.
✗ Otorite, genelleme, yanlış ikilem → burada kullanılan argüman türü değil.`,
  "SINAV2.c4": `1) Tek bir gözleme (bir kez geç kalmak) dayanarak genel bir sonuca ("hep geç kalıyor") varılıyor.
2) Bu, aceleci genellemedir.
✗ Çoğunluğa başvurma, otorite, çember argüman → bu argümanda yok.`,
  "SINAV2.b19": `1) R=18, E=5, A=1, S=19, O=15, N=14.
2) Toplam: 18 + 5 + 1 + 19 + 15 + 14 = ${harfSayi}.
✗ 67, 70, 75 → toplama hatası.`,
  "SINAV2.b24": `1) Kuzey ve doğu dik yönlerdir; Pisagor: uzaklık² = 9² + 12² = 81 + 144 = 225.
2) Uzaklık = 15 km.
✗ 17, 19, 21 → toplam 21 olurdu (9 + 12), düz çizgi daha kısa.`,
};
cozumle("SINAV2", SINAV2, COZUM2);

const KAYNAK1 = `Bu sınavdaki sorular, herkese açık ücretsiz yetenek testlerindeki soru tiplerinden **bu site için yeniden yazılmış uyarlamalardır**; soru cümleleri ve çözümler bize aittir. Sorular, eski ünitelerde bulunmayan **yeni tiplere** (EKOK/EBOB, olasılık, kombinasyon, elektrik, mantık bulmacaları, planlama vb.) ağırlık verir.`;
const KAYNAK2 = `Bu sınavdaki sorular, herkese açık ücretsiz analitik akıl yürütme testlerindeki soru tiplerinden **bu site için yeniden yazılmış uyarlamalardır**; soru cümleleri ve çözümler bize aittir. Sorular, eski ünitelerde bulunmayan **yeni tiplere** (permütasyon-kombinasyon, olasılık, geometri, olumsuzlama, mantık yanılgıları, veri yorumlama vb.) ağırlık verir.`;

const NASIL = `
## Nasıl çözülür?
1. Sayfanın üstündeki **Süreli çöz** düğmelerinden süreyi seç (öneri: soru başına yaklaşık 1 dakika) ya da süresiz çalış.
2. Takıldığın soruyu işaretleyip geç; süre dolunca test otomatik kontrol edilir.
3. Sonuçta yanlışlarını incele; her sorunun adım adım çözümü vardır.
4. İstediğin zaman **Bu denemeyi sıfırla** ile baştan başlayabilirsin.`;

export const sinav1Ders = md(`
**Örnek Sınav 1: Yetenek testi (EKOK/EBOB, olasılık, kombinasyon, elektrik ve makara, mantık bulmacaları, planlama; 21 soru).**

${KAYNAK1}
${NASIL}
`);

export const sinav2Ders = md(`
**Örnek Sınav 2: Analitik akıl yürütme (permütasyon-kombinasyon, olasılık, geometri, olumsuzlama, mantık yanılgıları, veri yorumlama; 26 soru).**

${KAYNAK2}
${NASIL}
`);
