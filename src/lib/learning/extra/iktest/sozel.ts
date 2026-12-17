import { md } from "../mulakat/kit";
import { blk, it } from "./soru";

const P1 = "Uzaktan çalışma, birçok şirkette salgın döneminde zorunlu olarak başladı ve sonrasında bir bölümü bu düzeni kalıcı hâle getirdi. Çalışanların büyük kısmı yolculuk süresinden tasarruf ettiklerini belirtiyor. Öte yandan bazı yöneticiler, yeni başlayanların ekibe uyum sağlamasının uzaktan daha zor olduğunu söylüyor. Şirketlerin çoğu bugün tamamen uzaktan değil, haftanın belirli günlerinde ofise gelmeyi gerektiren karma bir model uyguluyor.";

const P2 = "Bir kütüphanenin ödünç verme kurallarına göre üyeler aynı anda en fazla beş kitap alabilir. Kitaplar 21 gün içinde iade edilmelidir. Süresinde iade edilmeyen her kitap için gün başına ceza uygulanır ve ceza borcu olan üye, borcunu ödeyene kadar yeni kitap alamaz. Referans kitapları ise yalnızca kütüphane içinde kullanılabilir.";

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

## Özet
- **Metne sadık kal**; dünyayı bildiğin için değil, metin söylediği için cevapla.
- Paragraf sorularında önce **soruyu**, sonra paragrafı oku; aranacak bilgiyi bilirsin.
- Bilmediğin sözcükte kökten ve yan sözcüklerden **bağlamdan** çıkarım yap; seçenekleri elerken olumsuz-olumlu uyumuna bak.
`);
