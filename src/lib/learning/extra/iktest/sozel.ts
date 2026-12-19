import { md, reveal } from "../mulakat/kit";
import { blk, it } from "./soru";

const P1 = "Uzaktan çalışma, birçok şirkette salgın döneminde zorunlu olarak başladı ve sonrasında bir bölümü bu düzeni kalıcı hâle getirdi. Çalışanların büyük kısmı yolculuk süresinden tasarruf ettiklerini belirtiyor. Öte yandan bazı yöneticiler, yeni başlayanların ekibe uyum sağlamasının uzaktan daha zor olduğunu söylüyor. Şirketlerin çoğu bugün tamamen uzaktan değil, haftanın belirli günlerinde ofise gelmeyi gerektiren karma bir model uyguluyor.";

const P2 = "Bir kütüphanenin ödünç verme kurallarına göre üyeler aynı anda en fazla beş kitap alabilir. Kitaplar 21 gün içinde iade edilmelidir. Süresinde iade edilmeyen her kitap için gün başına ceza uygulanır ve ceza borcu olan üye, borcunu ödeyene kadar yeni kitap alamaz. Referans kitapları ise yalnızca kütüphane içinde kullanılabilir.";

const P3 = "Bir yazılım şirketi, müşteri destek taleplerinin yanıt süresini kısaltmak için iki yeni uygulama başlattı. Birincisi, sık sorulan soruları otomatik yanıtlayan bir sohbet robotu; ikincisi, taleplerin öncelik sırasını belirleyen bir puanlama sistemi. Uygulamalar başladıktan sonraki üç ayda ortalama ilk yanıt süresi 8 saatten 3 saate düştü. Ancak memnuniyet anketinde, robotla görüşen müşterilerin bir kısmı sonuçtan memnun kalmadı ve insan temsilciyle konuşmak istedi.";

export const SOZEL = {
  p1a: it(`PARAGRAF 1: "${P1}"\n\nİfade: "Şirketlerin çoğu tamamen uzaktan çalışma modeline geçmiştir."`, "Yanlış", ["Doğru", "Verilemez"], "Paragraf, çoğunun tamamen uzaktan değil KARMA model uyguladığını söylüyor; ifade bunun tersidir."),
  p1b: it(`PARAGRAF 1 için: "Yolculuk süresinden tasarruf, uzaktan çalışmanın çalışanlarca belirtilen bir avantajıdır."`, "Doğru", ["Yanlış", "Verilemez"], "Paragrafta 'çalışanların büyük kısmı yolculuk süresinden tasarruf ettiklerini belirtiyor' deniyor."),
  p1c: it(`PARAGRAF 1 için: "Uzaktan çalışma, şirketlerin maliyetlerini azaltmıştır."`, "Verilemez", ["Doğru", "Yanlış"], "Maliyetten hiç söz edilmiyor. Paragrafta yazmayanı kendi bilginle 'doğru' sayma: bu testlerde bilgi paragraftan gelir."),
  p2a: it(`PARAGRAF 2: "${P2}"\n\nİfade: "Ceza borcu olan üye, borcunu kapatana kadar referans kitaplarını da kütüphanede kullanamaz."`, "Verilemez", ["Doğru", "Yanlış"], "Kurala göre borçlu üye 'yeni kitap alamaz'; referans kitapları kütüphane içinde kullanma durumu borç açısından belirtilmemiş."),
  p2b: it(`PARAGRAF 2 için: "Bir üye aynı anda altı kitap ödünç alabilir."`, "Yanlış", ["Doğru", "Verilemez"], "Üyeler aynı anda EN FAZLA beş kitap alabilir."),
  analoji1: it("Doktor : Hastane :: Öğretmen : ?", "Okul", ["Ders", "Öğrenci", "Tahta"], "İlişki 'çalıştığı yer'dir: doktor hastanede, öğretmen okulda çalışır."),
  analoji2: it("Kalem : Yazmak :: Bıçak : ?", "Kesmek", ["Mutfak", "Keskin", "Ekmek"], "İlişki 'aracın işlevi'dir: kalemle yazılır, bıçakla kesilir."),
  analoji3: it("Soğuk : Sıcak :: Zayıf : ?", "Güçlü", ["İnce", "Hasta", "Hızlı"], "İlişki 'zıt anlam'dır."),
  aykiri: it("Aşağıdakilerden hangisi diğerlerinden farklı gruba aittir?", "Mercek", ["Kedi", "Köpek", "At"], "Kedi, köpek ve at hayvandır; 'mercek' hayvan değildir. Önce ortak özelliği bul, sonra uymayanı seç."),
  esAnlam: it("'Muğlak' sözcüğünün anlamca en yakın karşılığı aşağıdakilerden hangisidir?", "Belirsiz", ["Kesin", "Gizli", "Önemli"], "Muğlak = anlamı açık olmayan, belirsiz."),
  baslik: it(`Aşağıdaki paragrafın ana düşüncesi hangisidir?\n\n"Kaynakları verimli kullanmak, yalnızca tasarruf demek değildir. Aynı zamanda gelecekteki ihtiyaçları da düşünerek bugünkü kararları almak anlamına gelir. Bu yüzden israf, sadece bugünün değil, yarının da sorunudur."`, "Kaynak kullanımı geleceği de gözeten bir sorumluluktur.", ["Tasarruf yapmak her zaman zordur.", "İsraf yalnızca bugünün sorunudur.", "Gelecekteki ihtiyaçları öngörmek mümkün değildir."], "Paragraf, verimli kullanımı 'yarını da düşünmek' olarak tanımlıyor; ana düşünce bu sorumluluk fikridir."),
  cumle: it("'Toplantı, katılımcıların çoğu ______ olduğu için ertelendi.' cümlesindeki boşluğa en uygun ifade hangisidir?", "izinde", ["işe başlamış", "mutlu", "uzun"], "Toplantının ertelenme nedeni katılımcıların çoğunun toplantıya katılamamasıdır: 'izinde olmaları' anlam bütünlüğünü sağlar."),
  p3a: it(`PARAGRAF 3: "${P3}"\n\nİfade: "Uygulamaların başlamasından sonra ortalama ilk yanıt süresi kısalmıştır."`, "Doğru", ["Yanlış", "Verilemez"], "Paragraf, süresinin 8 saatten 3 saate düştüğünü açıkça söylüyor."),
  p3b: it(`PARAGRAF 3 için: "Tüm müşteriler sohbet robotundan memnun kalmıştır."`, "Yanlış", ["Doğru", "Verilemez"], "Robotla görüşen müşterilerin BİR KISMI memnun kalmamış; 'tüm' ifadesi paragrafla çelişir."),
  p3c: it(`PARAGRAF 3 için: "Puanlama sistemi, yanıt süresini tek başına 5 saat kısaltmıştır."`, "Verilemez", ["Doğru", "Yanlış"], "5 saatlik toplam düşüş iki uygulamanın birlikte etkisidir; puanlama sisteminin payı ayrı belirtilmemiştir."),
  p3d: it(`PARAGRAF 3 için: "Şirket yanıt sürelerini kısaltmak için iki uygulama devreye almıştır."`, "Doğru", ["Yanlış", "Verilemez"], "Sohbet robotu ve puanlama sistemi: iki uygulama."),
  analoji4: it("Kitap : Okumak :: Müzik : ?", "Dinlemek", ["Çalmak", "Gürültü", "Nota"], "İlişki 'ne ile yapılan eylem'dir: kitap okunur, müzik dinlenir."),
  analoji5: it("Çiftçi : Tarla :: Balıkçı : ?", "Deniz", ["Balık", "Olta", "Gemi"], "İlişki 'çalıştığı yer': çiftçi tarlada, balıkçı denizde çalışır."),
  analoji6: it("Termometre : Sıcaklık :: Barometre : ?", "Basınç", ["Nem", "Rüzgâr", "Yağmur"], "İlişki 'aracın ölçtüğü şey'dir."),
  analoji7: it("Hızlı : Yavaş :: Geniş : ?", "Dar", ["Uzun", "Büyük", "Kalın"], "İlişki 'zıt anlam'dır."),
  anlam2: it("'Titiz' sözcüğünün anlamca en yakın karşılığı hangisidir?", "Özenli", ["Tembel", "Aceleci", "Sert"], "Titiz = her ayrıntıya özen gösteren."),
  anlam3: it("'Kısıtlamak' sözcüğünün anlamca en yakın karşılığı hangisidir?", "Sınırlamak", ["Genişletmek", "Serbest bırakmak", "Çoğaltmak"], "Kısıtlamak = sınırlamak, daraltmak."),
  anlam4: it("'Tutarlı' sözcüğünün anlamca en yakın karşılığı hangisidir?", "Çelişkisiz", ["Değişken", "Belirsiz", "Aceleci"], "Tutarlı = söz ve davranışları birbiriyle çelişmeyen."),
  aykiri2: it("Yiyecekler arasında aşağıdakilerden hangisi diğerlerinden farklı gruba aittir?", "Havuç", ["Elma", "Armut", "Muz"], "Elma, armut ve muz meyvedir; havuç sebzedir."),
  cumle2: it("'Proje ertelendi ______ ekip kararlılıkla çalışmaya devam etti.' cümlesinde boşluğa hangisi gelir?", "ancak", ["çünkü", "bu yüzden", "yani"], "İki cümle zıtlık ilişkisindedir (ertelenmeye rağmen çalışmaya devam): 'ancak' karşıtlık bağlacıdır."),
  cumle3: it("'Bilgi, paylaşıldıkça ______.' cümlesindeki boşluğa hangisi en uygun düşer?", "çoğalır", ["azalır", "bozulur", "eskir"], "Atasözü benzeri bir anlam: bilgi paylaşılınca çoğalır."),
};

const orn = (k: keyof typeof SOZEL) => blk(SOZEL[k]);

export const sozelDers = md(`
Sözel bölüm; **paragraf anlama**, **doğru/yanlış/verilemez**, **analoji (kelime ilişkisi)**, **anlam bilgisi** ve **cümle tamamlama** sorularından oluşur. Başarının anahtarı, cevabı **kendi bilginle değil, metinle** vermektir.

## Doğru / Yanlış / Verilemez yöntemi
1. İfadeyi oku, **anahtar sözcükleri** işaretle (sayı, "en fazla", "çoğu", "her", "yalnızca").
2. Paragrafta ilgili cümleyi bul.
3. **Doğru:** Paragraf ifadeyi açıkça destekliyor. **Yanlış:** Paragraf ifadenin tersini söylüyor. **Verilemez:** Paragraf bu konuya hiç değinmiyor ya da kesin bir şey söylemiyor.
4. "Doğru gibi görünüyor ama paragrafta yok" → **Verilemez**.
5. Mutlak sözcükler ("hiçbir", "her zaman", "yalnızca") çoğu zaman tuzaktır; metindeki kapsama dikkat et.

## Paragraf 1 (uzaktan çalışma)
> ${"Uzaktan çalışma, birçok şirkette salgın döneminde zorunlu olarak başladı ve sonrasında bir bölümü bu düzeni kalıcı hâle getirdi. Çalışanların büyük kısmı yolculuk süresinden tasarruf ettiklerini belirtiyor. Öte yandan bazı yöneticiler, yeni başlayanların ekibe uyum sağlamasının uzaktan daha zor olduğunu söylüyor. Şirketlerin çoğu bugün tamamen uzaktan değil, haftanın belirli günlerinde ofise gelmeyi gerektiren karma bir model uyguluyor."}

${orn("p1a")}

${orn("p1b")}

${orn("p1c")}

## Paragraf 2 (kütüphane kuralları)
> ${"Bir kütüphanenin ödünç verme kurallarına göre üyeler aynı anda en fazla beş kitap alabilir. Kitaplar 21 gün içinde iade edilmelidir. Süresinde iade edilmeyen her kitap için gün başına ceza uygulanır ve ceza borcu olan üye, borcunu ödeyene kadar yeni kitap alamaz. Referans kitapları ise yalnızca kütüphane içinde kullanılabilir."}

${orn("p2a")}

${orn("p2b")}

## Analoji (kelime ilişkisi)
Önce **iki kelime arasındaki ilişkiyi** bir cümleyle söyle ("X, Y'nin ..."), sonra aynı cümleyi ikinci çifte uygula. Sık ilişkiler: zıt anlam, işlev, parça-bütün, çalıştığı yer, neden-sonuç, tür-cins.

${orn("analoji1")}

${orn("analoji2")}

${orn("analoji3")}

## Anlam, aykırı olan ve ana düşünce
${orn("aykiri")}

${orn("esAnlam")}

${orn("baslik")}

${orn("cumle")}

## Paragraf 3 (destek hizmetleri)
> ${P3}

${orn("p3a")}

${orn("p3b")}

${orn("p3c")}

${orn("p3d")}

## Daha fazla analoji
${orn("analoji4")}

${orn("analoji5")}

${orn("analoji6")}

${orn("analoji7")}

## Daha fazla anlam, aykırı olan ve cümle tamamlama
${orn("anlam2")}

${orn("anlam3")}

${orn("anlam4")}

${orn("aykiri2")}

${orn("cumle2")}

${orn("cumle3")}

## Çözümlü örnek: paragrafta "verilemez" nasıl yakalanır?
${reveal("**Paragraf:** 'Şirket yeni ofisini 2025'te açtı; çalışanların çoğu ofise toplu taşımayla geliyor.' — **İfade:** 'Şirketin çalışanları ofise araçla geliyor.' (Doğru / Yanlış / Verilemez?)", "Paragraf 'çoğu toplu taşımayla geliyor' diyor; kalan çalışanların nasıl geldiği yazmıyor ve 'araç' kavramı toplu taşımayı kapsıyor da kapsamıyor da olabilir (özel araç mı?). İfade paragrafla kesin çelişmiyor, kesin destek de görmüyor → **Verilemez**. Kural: 'çoğu' yalnızca çoğunluğu anlatır, geri kalan için bilgi vermez.")}

${reveal("**Analoji:** 'Doktor : Reçete :: Mimar : ?' — İlişki cümlesi kur.", "'Doktor reçete **yazar/düzenler**.' → 'Mimar **proje çizer**.' Cevap: **Proje**. Şıklarda 'bina' varsa onu seçme: bina mimarın çıktısı olabilir ama doktor-reçete ilişkisi 'uzmanın hazırladığı belge'dir; ilişkiyi tam karşılayan 'proje'dir.")}

## Özet
- **Metne sadık kal**; dünyayı bildiğin için değil, metin söylediği için cevapla.
- Paragraf sorularında önce **soruyu**, sonra paragrafı oku; aranacak bilgiyi bilirsin.
- Bilmediğin sözcükte kökten ve yan sözcüklerden **bağlamdan** çıkarım yap; seçenekleri elerken olumsuz-olumlu uyumuna bak.
`);
