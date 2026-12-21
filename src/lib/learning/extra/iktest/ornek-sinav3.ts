import { md } from "../mulakat/kit";
import { cozumle, fmt, it } from "./soru";

/* Örnek Sınav 3: genel yetenek (matematik ve tablo yorumu). Tüm sorular bu site için özgün yazılmıştır;
   sayısal cevaplar kodla hesaplanır. */

const tuz1 = (3 * 0.12) / (3 + 1) * 100;
const su2 = 5 * 0.2 / 0.1 - 5;
const alk3 = ((30 * 0.4 + 10 * 0.8) / 40) * 100;
const anne = 3 * ((48 - 8) / 4);
const buyuk = (40 + 12) / 2;
const sayi8 = (29 - 5) / 3;
const yol11 = 90 * (2 + 20 / 60);
const bulus = 360 / (70 + 50);
const ortHiz = (15 * 2 + 20 * 3) / 5;
const kalanSaat = (1 - 2 / 6) * 6;
const kap = 40 / (2 / 5);
const dk15 = (kap - 40) / 4;
const art16 = ((920 - 800) / 800) * 100;
const art17 = ((54 - 50) / 50) * 100;
const pay18 = (120 / (120 + 80 + 100)) * 100;
const ayVeri = [12, 15, 9, 18, 16];
const ayOrt = ayVeri.reduce((a, b) => a + b, 0) / ayVeri.length;
const ayUst = ayVeri.filter((v) => v > ayOrt).length;
const yonetici = 300 * 0.35 * 0.4;

export const SINAV3 = {
  s1: it("3 L %12 tuzlu suya 1 L saf su ekleniyor. Yeni karışımda tuz yüzde kaçtır?", `%${fmt(tuz1)}`, ["%10", "%8", "%12"], "x"),
  s2: it("5 kg %20 şekerli şuruba kaç kg su eklenirse şeker oranı %10 olur?", `${fmt(su2)} kg`, ["2,5 kg", "10 kg", "1 kg"], "x"),
  s3: it("30 L %40 alkollü karışıma 10 L %80 alkollü karışım ekleniyor. Yeni karışımın alkol oranı yüzde kaçtır?", `%${fmt(alk3)}`, ["%60", "%45", "%55"], "x"),
  s4: it("Fiyat %25 zamlanırsa aynı parayla alınabilecek ürün adedi yüzde kaç azalır?", "%20", ["%25", "%15", "%30"], "x"),
  s5: it("Fiyat %20 indirilirse aynı parayla alınabilecek ürün adedi yüzde kaç artar?", "%25", ["%20", "%15", "%30"], "x"),
  s6: it("Annenin yaşı kızının yaşının 3 katıdır. 4 yıl sonra ikisinin yaşları toplamı 48 olacaktır. Anne şimdi kaç yaşındadır?", String(anne), ["36", "34", "24"], "x"),
  s7: it("İki sayının toplamı 40, farkı 12'dir. Büyük sayı kaçtır?", String(buyuk), ["28", "14", "52"], "x"),
  s8: it("Bir sayının 3 katının 5 fazlası 29'dur. Bu sayı kaçtır?", String(sayi8), ["7", "10", "12"], "x"),
  s9: it("2, 5, 11, 23, ? dizisinde sıradaki sayı kaçtır?", "47", ["35", "46", "48"], "x"),
  s10: it("100, 90, 79, 67, 54, ? dizisinde sıradaki sayı kaçtır?", "40", ["39", "41", "42"], "x"),
  s11: it("Saatte 90 km hızla giden bir araç 2 saat 20 dakikada kaç km yol alır?", `${fmt(yol11)} km`, ["180 km", "200 km", "225 km"], "x"),
  s12: it("Aralarında 360 km olan iki şehirden iki araç aynı anda karşılıklı yola çıkıyor; hızları 70 km/sa ve 50 km/sa'tir. Kaç saat sonra karşılaşırlar?", `${fmt(bulus)} saat`, ["2 saat", "3,5 saat", "6 saat"], "x"),
  s13: it("Bir bisikletçi ilk 2 saat boyunca 15 km/sa, sonraki 3 saat boyunca 20 km/sa hızla gidiyor. Ortalama hızı kaç km/sa'tir?", fmt(ortHiz), ["17,5", "19", "17"], "x"),
  s14: it("Bir musluk boş havuzu 6 saatte doldurur. Musluk 2 saat açık kalıp kapatılıyorsa havuzun kalan kısmını doldurması için musluk kaç saat daha açık kalmalıdır?", `${fmt(kalanSaat)} saat`, ["2 saat", "3 saat", "5 saat"], "x"),
  s15: it("Bir deponun 2/5'i, yani 40 litresi doludur. Depo dakikada 4 litre dolduruluyorsa tamamen dolması kaç dakika sürer?", `${fmt(dk15)} dakika`, ["10 dakika", "25 dakika", "20 dakika"], "x"),
  s16: it("Bir mağazanın satışları 2023'te 800 adet, 2024'te 920 adettir. Satışlar yüzde kaç artmıştır?", `%${fmt(art16)}`, ["%12", "%13", "%20"], "x"),
  s17: it("Bir şirketin geliri 2022'de 50, 2023'te 45, 2024'te 54 milyon TL'dir. 2024 geliri 2022'ye göre yüzde kaç fazladır?", `%${fmt(art17)}`, ["%10", "%20", "%4"], "x"),
  s18: it("Bir şirkette A bölümünde 120, B bölümünde 80, C bölümünde 100 kişi çalışmaktadır. A bölümü tüm çalışanların yüzde kaçıdır?", `%${fmt(pay18)}`, ["%35", "%30", "%45"], "x"),
  s19: it(`Bir ürünün 5 aylık satışları (bin adet): ${ayVeri.join(", ")}. Kaç ayda satış, 5 aylık ortalamanın üzerindedir?`, String(ayUst), ["2", "4", "5"], "x"),
  s20: it("300 çalışanın %35'i kadındır. Kadınların %40'ı yöneticidir. Kaç kadın yöneticidir?", String(yonetici), ["60", "105", "120"], "x"),
};

export const COZUM3: Record<string, string> = {
  "SINAV3.s1": `1) Tuz miktarı sabittir: 3 × 0,12 = 0,36 L.
2) Yeni toplam: 3 + 1 = 4 L.
3) Oran = 0,36 ÷ 4 = 0,09 → %${fmt(tuz1)}.
✗ %12 → saf su eklenince oranın değişmediğini sanmak. ✗ %10 ve %8 → yanlış toplamla bölmek.`,
  "SINAV3.s2": `1) Şeker sabittir: 5 × 0,2 = 1 kg.
2) Oran %10 olacağı için yeni toplam = 1 ÷ 0,1 = 10 kg.
3) Eklenen su = 10 − 5 = ${fmt(su2)} kg.
✗ 10 kg → toplam kütleyi eklenen su sanmak. ✗ 2,5 kg ve 1 kg → yanlış oranla bölmek.`,
  "SINAV3.s3": `1) Alkol: 30 × 0,4 = 12 L ve 10 × 0,8 = 8 L → toplam 20 L.
2) Toplam karışım: 30 + 10 = 40 L.
3) Oran = 20 ÷ 40 = %${fmt(alk3)}.
✗ %60 → iki oranın aritmetik ortalaması (hacimleri hesaba katmamak). ✗ %45 ve %55 → yanlış hacim.`,
  "SINAV3.s4": `1) Aynı para: adet × fiyat sabit. Fiyat 1,25 katına çıkarsa adet 1 ÷ 1,25 = 0,8 katına iner.
2) 0,8 = %80 → adet %20 azalır.
✗ %25 → zam oranını doğrudan adede uygulamak (ters orantı tam simetrik değildir).`,
  "SINAV3.s5": `1) Fiyat %20 inince 0,8 katına iner; adet 1 ÷ 0,8 = 1,25 katına çıkar.
2) 1,25 → adet %25 artar.
✗ %20 → indirim oranını doğrudan adede uygulamak.`,
  "SINAV3.s6": `1) Kızın yaşı x, annenin yaşı 3x.
2) 4 yıl sonra: (x + 4) + (3x + 4) = 48 → 4x + 8 = 48 → x = 10.
3) Anne = 3 × 10 = ${anne}.
4) Kontrol: (10 + 4) + (30 + 4) = 48 ✓
✗ 36 → 4 yıl sonraki yaşı. ✗ 34 → kızın 4 yıl sonraki yaşı ile karışıklık.`,
  "SINAV3.s7": `1) x + y = 40 ve x − y = 12; taraf tarafa topla: 2x = 52.
2) x = ${buyuk}, y = ${40 - buyuk}.
✗ 28 → farkı 12'ye bölmek. ✗ 14 → küçük sayı.`,
  "SINAV3.s8": `1) Sayı x: 3x + 5 = 29.
2) 3x = 24 → x = ${sayi8}.
✗ 7, 10, 12 → denklemi sağlamaz.`,
  "SINAV3.s9": `1) 5 = 2×2 + 1, 11 = 5×2 + 1, 23 = 11×2 + 1.
2) Sıradaki: 23 × 2 + 1 = 47.
✗ 35, 46, 48 → kurala uymaz.`,
  "SINAV3.s10": `1) Farklar: −10, −11, −12, −13 → sıradaki fark −14.
2) 54 − 14 = 40.
✗ 39, 41, 42 → fark −15, −13, −12 gibi yanlış.`,
  "SINAV3.s11": `1) 2 saat 20 dakika = 2 + 20/60 = 7/3 saat.
2) Yol = 90 × 7/3 = ${fmt(yol11)} km.
✗ 180 km → 20 dakikayı hesaba katmamak. ✗ 200 km, 225 km → dakikayı yanlış çevirmek.`,
  "SINAV3.s12": `1) Karşılıklı harekette hızlar toplanır: 70 + 50 = 120 km/sa.
2) Süre = 360 ÷ 120 = ${fmt(bulus)} saat.
✗ 6 saat → tek hızla (60) bölmek. ✗ 2 ve 3,5 saat → hatalı hız.`,
  "SINAV3.s13": `1) İlk kısım: 15 × 2 = 30 km. İkinci kısım: 20 × 3 = 60 km.
2) Toplam yol 90 km, toplam süre 5 saat.
3) Ortalama hız = 90 ÷ 5 = ${fmt(ortHiz)} km/sa.
✗ 17,5 → iki hızın düz ortalaması (süreler eşit değil). ✗ 19, 17 → yanlış ağırlık.`,
  "SINAV3.s14": `1) Musluğun saatlik işi 1/6. 2 saatte 2/6 = 1/3 dolar.
2) Kalan 1 − 1/3 = 2/3.
3) Süre = (2/3) ÷ (1/6) = ${fmt(kalanSaat)} saat.
✗ 2 saat → 2 saat daha açık sanmak. ✗ 3 ve 5 saat → kalan oranı yanlış.`,
  "SINAV3.s15": `1) 2/5 → 40 L ise tamamı = 40 ÷ (2/5) = ${fmt(kap)} L.
2) Boş kısım = ${fmt(kap)} − 40 = ${fmt(kap - 40)} L.
3) Süre = ${fmt(kap - 40)} ÷ 4 = ${fmt(dk15)} dakika.
✗ 10 dakika → yalnız dolu 40 L'yi dakikaya bölmek. ✗ 25 dakika → tüm kapasiteyi 4'e bölmek. ✗ 20 dakika → yanlış kalan.`,
  "SINAV3.s16": `1) Değişim = 920 − 800 = 120 adet.
2) Yüzde = 120 ÷ 800 = 0,15 → %${fmt(art16)}.
✗ %12 → yeni değere bölmek (120 ÷ 920 ≈ 13). ✗ %20 → yanlış payda.`,
  "SINAV3.s17": `1) 2024 ile 2022 kıyaslanıyor (2023 dikkat dağıtıcı).
2) Değişim = 54 − 50 = 4 milyon TL; yüzde = 4 ÷ 50 = 0,08 → %${fmt(art17)}.
✗ %20 → 2023'e göre değişim. ✗ %10 → 2022→2023 düşüşü. ✗ %4 → milyon TL farkını yüzde sanmak.`,
  "SINAV3.s18": `1) Toplam = 120 + 80 + 100 = 300.
2) Pay = parça ÷ toplam = 120 ÷ 300 = %${fmt(pay18)}.
✗ %35, %30, %45 → toplamı yanlış almak.`,
  "SINAV3.s19": `1) Toplam = ${ayVeri.join(" + ")} = ${ayVeri.reduce((a, b) => a + b, 0)}; ortalama = ${ayVeri.reduce((a, b) => a + b, 0)} ÷ 5 = ${fmt(ayOrt)}.
2) Ortalamanın üstü: 15, 18, 16 → ${ayUst} ay.
✗ 2, 4, 5 → bir değeri atlamak ya da ortalamayı yanlış bulmak.`,
  "SINAV3.s20": `1) Kadın sayısı: 300 × 0,35 = 105.
2) Yönetici kadın: 105 × 0,40 = ${fmt(yonetici)}.
✗ 105 → tüm kadınlar. ✗ 60 ve 120 → yüzdeyi 300'e uygulamak.`,
};
cozumle("SINAV3", SINAV3, COZUM3);

export const sinav3Ders = md(`
**Örnek Sınav 3: Genel yetenek (karışım, zam–adet, denklem, dizi, yol, dolum ve tablo yorumu; 20 soru).**

Bu sınavdaki sorular bu site için **özgün** yazılmıştır. Karışım, yüzde, hız ve dolum problemlerinde kullanılacak formül ve yöntemler dersin sonundaki özette yer alır.

## Nasıl çözülür?
1. Sayfanın üstündeki **Süreli çöz** düğmelerinden süreyi seç (öneri: 20 dk) ya da süresiz çalış.
2. Takıldığın soruyu işaretleyip geç; süre dolunca test otomatik kontrol edilir.
3. Sonuçta yanlışlarını incele; her sorunun adım adım çözümü vardır.

## Formül ve yöntemler
- **Karışım:** madde miktarı = toplam × oran. Saf madde (su) eklenince madde sabit kalır; yeni oran = madde ÷ yeni toplam.
- **Zam–adet:** aynı parayla fiyat × adet sabittir. Fiyat k katına çıkarsa adet 1/k katına iner.
- **Denklem kurma:** bilinmeyene harf ver, koşulu eşitle; yaşlarda farkı sabit tut.
- **Hız:** yol = hız × zaman; karşılıklı hızlar toplanır; ortalama hız = toplam yol ÷ toplam süre.
- **Dolum:** birim zamanda dolan kısım = 1 ÷ süre; kalan süre = kalan kısım ÷ saatlik iş.
- **Tablo:** yüzde değişim = (yeni − eski) ÷ eski; pay = parça ÷ toplam; ortalama = toplam ÷ adet.
`);
