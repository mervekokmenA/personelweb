/** Sayısal ve tablo-grafik soruların adım adım çözümleri. Anahtar: "<AD>.<soru>". */
export const COZUM_SAYISAL: Record<string, string> = {
  "SAYISAL.indirim": `1) İndirimli fiyat, ilk fiyatın %80'idir (%100 − %20).
2) İlk fiyat × 0,80 = 240 → ilk fiyat = 240 ÷ 0,8.
3) 240 ÷ 0,8 = 300.
4) Kontrol: 300 × 0,8 = 240 ✓
✗ 288 → 240'a %20 ekleme hatası (240 × 1,2). İndirim ilk fiyattan alınmıştır.
✗ 260 → 240 + 20 yapmak; yüzdeyi TL gibi toplamak.`,
  "SAYISAL.zamIndirim": `1) Ardışık yüzde değişimleri çarpılır: ×1,25 (zam), ×0,80 (indirim).
2) 400 × 1,25 = 500.
3) 500 × 0,80 = 400.
4) Çarpan 1,25 × 0,8 = 1,00; fiyat değişmez.
✗ 380 → net %5 düşüş varsayımı (400 × 0,95); gerçek çarpan 1,25 × 0,80 = 1,00.
✗ 420 → net %5 artış varsayımı (400 × 1,05).`,
  "SAYISAL.artis": `1) Değişim = yeni − eski = 9,6 − 8 = 1,6 milyon.
2) Yüzde değişim = değişim ÷ ESKİ = 1,6 ÷ 8 = 0,20.
3) 0,20 × 100 = %20.
4) Kontrol: 8 × 1,2 = 9,6 ✓
✗ %16 → 1,6'yı eski değer (8) yerine yaklaşık 10'a bölmek; payda ESKİ değer olmalı.`,
  "SAYISAL.isci": `1) İşçi sayısı ve gün ters orantılıdır: işçi × gün = sabit iş.
2) Toplam iş = 5 × 12 = 60 işçi-gün.
3) 8 işçi → 60 ÷ 8 = 7,5 gün.
4) Kontrol: işçi arttı (5 → 8), gün azalmalı (12 → 7,5) ✓
✗ 8 gün → 8 işçi 8 günde 64 işçi-gün iş yapar; iş 60 işçi-gün.
✗ 9,5 gün → işçi %60 artarken gün yalnızca %21 azalmış olur; ters orantıya uymaz.`,
  "SAYISAL.oran": `1) Oran 3:2 → toplam 3 + 2 = 5 parça.
2) 1 parça = 45 ÷ 5 = 9.
3) A = 3 parça = 3 × 9 = 27 (B = 2 × 9 = 18).
4) Kontrol: 27 + 18 = 45 ✓
✗ 18 → B'nin değeri; A sorulmuş.
✗ 30 → 45 × 2/3; oranı toplamla karıştırmak.`,
  "SAYISAL.ortalama": `1) Ortalama × adet = toplam.
2) 5 sayının toplamı = 5 × 18 = 90.
3) Kalan 4 sayının toplamı = 4 × 16 = 64.
4) Çıkan sayı = 90 − 64 = 26.
✗ 22 → çıkan 22 olsaydı kalan toplam 68, ortalama 17 olurdu.
✗ 34 → çıkan 34 olsaydı kalan toplam 56, ortalama 14 olurdu.`,
  "SAYISAL.ortHiz": `1) Ortalama hız = toplam yol ÷ toplam süre (hızların ortalaması değil).
2) Yolu 180 km alalım (60 ve 90'ın ortak katı).
3) Gidiş: 180 ÷ 60 = 3 saat; dönüş: 180 ÷ 90 = 2 saat → toplam 5 saat.
4) Toplam yol = 2 × 180 = 360 km → 360 ÷ 5 = 72 km/s.
✗ 75 → (60 + 90) ÷ 2: aritmetik ortalama; yavaş hızda daha çok zaman geçtiği için ortalama 75'ten düşüktür.
✗ 70 / 80 → mantıklı görünse de hesapla uyuşmaz; yol uzunluğunu seçip süreleri hesapla.`,
  "SAYISAL.bulusma": `1) Karşılıklı gelen araçlar birbirine hızlarının TOPLAMIYLA yaklaşır: 50 + 70 = 120 km/s.
2) Süre = mesafe ÷ yaklaşma hızı = 240 ÷ 120.
3) = 2 saat.
4) Kontrol: 2 saatte 100 + 140 = 240 km ✓
✗ 3 saat → 3 saatte araçlar toplam 360 km yapar; mesafe 240 km.
✗ 4 saat → 4 saatte toplam 480 km yapılır; mesafe 240 km.`,
  "SAYISAL.birlikte": `1) A günde 1/12, B günde 1/6 iş yapar.
2) Birlikte günde 1/12 + 2/12 = 3/12 = 1/4 iş.
3) Bütün iş = 1 → süre = 1 ÷ (1/4) = 4 gün.
4) Kontrol: 4 günde A: 4/12, B: 4/6 = 8/12; toplam 12/12 ✓
✗ 9 gün → birlikte çalışmak tek başına en hızlı sürenin (6 gün) altına inmelidir.
✗ 3 gün → birlikte günde 1/4 iş yapılır; 3 günde 3/4 biter, iş tamamlanmaz.`,
  "SAYISAL.faiz": `1) Basit faiz = anapara × oran × süre.
2) 10.000 × 0,12 = 1.200 TL (1 yıllık faiz).
3) 2 yıl → 1.200 × 2 = 2.400 TL.
✗ 1.200 → yalnızca 1 yıllık faiz.
✗ 2.544 → bileşik faiz (10.000 × 1,12² − 10.000); soru BASİT faiz diyor.
✗ 3.600 → 3 yıllık faiz.`,
  "SAYISAL.yas": `1) x yıl sonra: baba 40 + x, oğul 10 + x.
2) Koşul: 40 + x = 2 × (10 + x).
3) 40 + x = 20 + 2x → 20 = x.
4) Kontrol: 20 yıl sonra baba 60, oğul 30 ✓
✗ 10 yıl → baba 50, oğul 20 (2,5 kat).
✗ 15 yıl → baba 55, oğul 25 (2,2 kat).`,
  "SAYISAL.kombin": `1) Her gömlek için 3 pantolon seçeneği var.
2) 4 gömlek × 3 pantolon = 12 kombin (çarpma kuralı).
✗ 7 → 4 + 3 toplamak; seçimler birbirinden bağımsızdır, çarpılır.`,
  "SAYISAL.kar": `1) Kâr maliyet üzerinden hesaplanır: satış = maliyet × (1 + kâr oranı).
2) 200 × 1,30 = 260.
3) Kâr = 60 TL = maliyetin %30'u ✓
✗ 250 → %25 kâr; 230 → %15 kâr; 240 → %20 kâr.`,
  "SAYISAL.dizi1": `1) Terimler: 2, 6, 12, 20, 30.
2) Farklar: 4, 6, 8, 10 (fark 2'şer artıyor).
3) Sonraki fark 12 → 30 + 12 = 42.
4) Kontrol: terimler n × (n + 1): 1×2, 2×3, 3×4, 4×5, 5×6, 6×7 = 42 ✓
✗ 40 → farkı 10'da bırakmak; 44 → farkı 14 yapmak.`,
  "SAYISAL.dizi2": `1) 6 ÷ 3 = 2, 12 ÷ 6 = 2, 24 ÷ 12 = 2: sabit çarpan 2.
2) Sonraki terim 24 × 2 = 48.
✗ 36 → 24 + 12 (farkı sabit sanmak); 30 → 24 + 6.`,
  "SAYISAL.dizi3": `1) Her terim önceki iki terimin toplamı: 1+1=2, 1+2=3, 2+3=5, 3+5=8.
2) Sonraki: 5 + 8 = 13.
✗ 11 / 12 / 15 → Fibonacci kuralıyla (5 + 8) uyuşmaz.`,
  "SAYISAL.yuzdeSayi": `1) Sayıya x dersek 0,30 × x = 45.
2) x = 45 ÷ 0,30 = 150.
3) Kontrol: 150'nin %30'u = 45 ✓
✗ 13,5 → 45 × 0,30 (yüzdeyi ters uygulamak).
✗ 135 → 45 × 3 (%30'u 3 ile çarpmak).`,
  "SAYISAL.sinif": `1) Kızlar %40 → erkekler %60.
2) Mevcudun %60'ı 18 → mevcut = 18 ÷ 0,6 = 30.
3) Kontrol: kızlar 12 (%40), erkekler 18 (%60); 12 + 18 = 30 ✓
✗ 24 → erkekler 18 ise 18 ÷ 24 = %75 olurdu; oysa erkekler %60.
✗ 45 → 18 ÷ 0,4: kızların yüzdesini erkeklere uygulamak.`,
  "SAYISAL.zam": `1) %10 zamla fiyat eski fiyatın %110'u olur.
2) Eski fiyat × 1,1 = 220 → eski fiyat = 220 ÷ 1,1.
3) = 200 TL. Kontrol: 200 × 1,1 = 220 ✓
✗ 198 → 220'den %10 çıkarmak: zam eski fiyat üzerindendir, 220 üzerinden değil.`,
  "SAYISAL.ardisik": `1) İlk indirim: 500 × 0,80 = 400 TL.
2) Ek %10, YENİ fiyat üzerinden: 400 × 0,90 = 360 TL.
3) Toplam indirim %28'dir (%30 değil).
✗ 350 → %20 + %10 = %30 toplayıp 500 × 0,70.
✗ 400 → yalnızca ilk indirimi uygulamak.`,
  "SAYISAL.oran2": `1) Oran 4:5 → toplam 9 parça.
2) 1 parça = 360 ÷ 9 = 40 TL.
3) Burak 5 parça = 5 × 40 = 200 TL (Ayşe 160 TL).
4) Kontrol: 160 + 200 = 360 ✓
✗ 160 → Ayşe'nin parası; soru Burak'ı soruyor.`,
  "SAYISAL.harita": `1) Ölçek doğru orantıdır: 1 cm → 5 km.
2) 7,5 cm → 7,5 × 5 = 37,5 km.
✗ 35 → 7 × 5 (7,5'u 7'ye yuvarlamak); 12,5 → 7,5 + 5 (toplamak).`,
  "SAYISAL.ort2": `1) 5 sınav ortalaması 75 → toplam 5 × 75 = 375.
2) İlk 4 sınavın toplamı 4 × 70 = 280.
3) Beşinci sınav = 375 − 280 = 95.
4) Kontrol: (280 + 95) ÷ 5 = 75 ✓
✗ 85 → toplam 365, ortalama 73.
✗ 90 → toplam 370, ortalama 74.
✗ 100 → toplam 380, ortalama 76.`,
  "SAYISAL.tren": `1) Süre = yol ÷ hız = 150 ÷ 90 saat.
2) 150 ÷ 90 = 1,666… saat.
3) Dakikaya çevir: 1,666… × 60 = 100 dakika.
✗ 90 dakika → 1,5 saatte 135 km gider (150 km değil).
✗ 110 dakika → 1,83 saatte 165 km gider.
✗ 120 dakika → 2 saatte 180 km gider.`,
  "SAYISAL.yetisme": `1) Aynı yönde giderken aradaki mesafe hızlar FARKIYLA kapanır: 90 − 60 = 30 km/s.
2) Süre = 120 ÷ 30 = 4 saat.
3) Kontrol: 4 saatte B 360 km, A 240 + 120 = 360 km ✓
✗ 2 saat → 2 saatte fark yalnızca 60 km kapanır, 120 gerekir.
✗ 3 saat → 3 saatte fark 90 km kapanır.
✗ 6 saat → 6 saatte fark 180 km kapanır (fazla).`,
  "SAYISAL.havuz": `1) Muslukla dolma hızı: saatte 1/10; boşaltma hızı: saatte 1/15.
2) Net hız = 1/10 − 1/15 = 3/30 − 2/30 = 1/30.
3) Havuz 1 ÷ (1/30) = 30 saatte dolar.
✗ 5 saat → net hız 1/5 olmalıydı; net hız yalnızca 1/30.
✗ 25 saat → 10 + 15: süreleri toplamak; hızlar (1/süre) çıkarılır.`,
  "SAYISAL.usta": `1) Usta sayısı ve gün ters orantılıdır: usta × gün = sabit.
2) 3 × 8 = 24 usta-gün.
3) 4 usta → 24 ÷ 4 = 6 gün.
✗ 10,5 gün → düz orantı kurmak (8 × 4 ÷ 3 gibi).`,
  "SAYISAL.sut": `1) Toplam tutar = 10 × 12 + 5 × 18 = 120 + 90 = 210 TL.
2) Toplam hacim = 10 + 5 = 15 L.
3) Karışımın litre fiyatı = 210 ÷ 15 = 14 TL.
✗ 15 → (12 + 18) ÷ 2: miktarlar eşit olmadığında basit ortalama alınmaz (ağırlıklı ortalama).`,
  "SAYISAL.bilesik": `1) 1. yıl sonu: 5.000 × 1,08 = 5.400.
2) 2. yıl sonu: 5.400 × 1,08 = 5.832 (faiz, dönem başındaki toplam paraya işler).
3) Kısa yol: 5.000 × 1,08² = 5.832.
✗ 5.800 → basit faiz (5.000 + 2 × 400).
✗ 5.864 → yanlış çarpan (1,0832 gibi).`,
  "SAYISAL.maliyet": `1) Satış = maliyet × 1,20 (kâr maliyet üzerinden).
2) 240 = maliyet × 1,2 → maliyet = 240 ÷ 1,2 = 200.
3) Kontrol: 200 × 1,2 = 240 ✓
✗ 192 → 240'tan %20 düşmek; kâr satış fiyatının değil maliyetin yüzdesidir.`,
  "SAYISAL.dizi4": `1) 5, 8, 13, 20, 29.
2) Farklar: 3, 5, 7, 9 (2'şer artıyor).
3) Sonraki fark 11 → 29 + 11 = 40.
✗ 38 / 37 → farkı 9 ya da 8 tutmak; 41 → farkı 12 yapmak.`,
  "SAYISAL.dizi5": `1) 2, 3, 5, 7, 11, 13 → hepsi asal sayı.
2) 13'ten sonraki asal sayı 17 (14, 15, 16 asal değildir).
✗ 15 = 3 × 5, 16 = 2⁴; 19 bir sonraki asal.`,
  "SAYISAL.dizi6": `1) 1 = 1², 4 = 2², 9 = 3², 16 = 4², 25 = 5².
2) Sonraki: 6² = 36.
✗ 30 / 35 / 49 → farklar 3, 5, 7, 9, 11 olmalı: 25 + 11 = 36.`,
  "SAYISAL.dizi7": `1) Terimleri sırayla numarala: 1.:3, 2.:10, 3.:6, 4.:20, 5.:9, 6.:30, 7.:?
2) Tek sıradakiler: 3, 6, 9 → her seferinde +3.
3) Çift sıradakiler: 10, 20, 30 → her seferinde +10.
4) 7. terim tek sıradadır → 9 + 3 = 12.
✗ 40 → çift sıranın devamı (8. terim olurdu).`,
  "SAYISAL.olasilik": `1) Olasılık = istenen durum sayısı ÷ tüm durum sayısı.
2) İstenen: 3 kırmızı; tüm durum: 3 + 5 = 8.
3) P = 3/8.
✗ 3/5 → kırmızıyı maviye oranlamak (3:5); 5/8 → mavi olma olasılığı.`,
  "SAYISAL.perm": `1) İlk sıraya 5, ikinciye 4, üçüncüye 3, dördüncüye 2, sonuncuya 1 kişi seçilebilir.
2) 5 × 4 × 3 × 2 × 1 = 5! = 120.
✗ 25 → 5 × 5; 60 → 5 × 4 × 3 (yalnızca 3 sıra).`,

  "TABLO.yil": `1) A Ürünü'nün dört çeyreği: 120, 150, 180, 210.
2) Toplam = 120 + 150 + 180 + 210 = 660.`,
  "TABLO.degisim": `1) B Ürünü: 1. çeyrek 200, 2. çeyrek 180.
2) Değişim = 180 − 200 = −20.
3) Yüzde değişim = −20 ÷ 200 (ESKİ değer) = −0,10 → %10 azalma.
✗ %10 artmıştır → yön yanlış (satış düşmüş).
✗ %11 azalma → 20'yi yeni değere (180) bölmek.`,
  "TABLO.enYuksek": `1) Her çeyrekte A + B: 120+200 = 320, 150+180 = 330, 180+160 = 340, 210+220 = 430.
2) En büyük 430 → 4. çeyrek.`,
  "TABLO.artis": `1) A: 1. çeyrek 120, 4. çeyrek 210.
2) Değişim = 210 − 120 = 90.
3) 90 ÷ 120 (ESKİ) = 0,75 → %75.
✗ %43 → 90'ı yeni değere (210) bölmek.`,
  "TABLO.ortalama": `1) B Ürünü toplamı = 200 + 180 + 160 + 220 = 760.
2) Ortalama = 760 ÷ 4 = 190.`,
  "TABLO.pay": `1) A'nın 3. çeyreği 180; yıllık toplam 660.
2) Pay = 180 ÷ 660 = 0,2727…
3) ≈ %27.
✗ %25 → 1/4 sanmak; çeyrek sayısı eşit olsa da satışlar eşit değildir.`,
  "TABLO2.toplam": `1) 40 + 120 + 30 + 10.
2) = 200 bin TL.`,
  "TABLO2.maasPay": `1) Pay = parça ÷ TOPLAM.
2) 120 ÷ 200 = 0,60 → %60.
✗ %50 / %55 / %65 → toplamı yanlış hesaplamak ya da 120'yi başka bir sayıya bölmek.`,
  "TABLO2.katSayi": `1) Kaç katı = büyük ÷ küçük.
2) 120 ÷ 40 = 3 katı.
✗ 4 katı → 160 ÷ 40; 2 katı → 80 ÷ 40.`,
  "TABLO2.oran": `1) Kira + ulaşım = 40 + 10 = 50.
2) Maaşa oranı = 50 ÷ 120 (payda MAAŞ).
3) = 0,4167 → yaklaşık %42.
✗ %25 → 50 ÷ 200 (toplama bölmek); soru maaşa oranı soruyor.`,
  "TABLO2.reklamZam": `1) Reklam gideri %50 artar: 30 × 1,5 = 45.
2) Diğer kalemler aynı: 40 + 120 + 10 = 170.
3) Yeni toplam = 170 + 45 = 215 bin TL.
✗ 210 → artışı 15 yerine 10 hesaplamak.`,
  "TABLO2.kiraPay": `1) Pay = 40 ÷ 200.
2) = 0,20 → %20.
✗ %25 → 40 ÷ 160 (yanlış toplam).`,
  "TABLO3.enBuyuk": `1) Yıllık yüzde artış = (yıl − önceki yıl) ÷ önceki yıl.
2) 2022: (100 − 80) ÷ 80 = %25.
3) 2023: (115 − 100) ÷ 100 = %15.
4) 2024: (138 − 115) ÷ 115 = %20.
5) En yüksek %25 → 2022.
✗ 2024 → en büyük MUTLAK artış (23 milyon) ama yüzde artış değil.`,
  "TABLO3.ortalama": `1) Toplam = 80 + 100 + 115 + 138 = 433.
2) Ortalama = 433 ÷ 4 = 108,25.`,
  "TABLO3.toplamArtis": `1) Toplam değişim = 138 − 80 = 58.
2) Yüzde = 58 ÷ 80 (ESKİ = 2021) = 0,725 → %72,5.
✗ %58 → artış miktarını (58 milyon) yüzde sanmak; yüzde için eski değere bölünür.`,
  "TABLO3.mutlak": `1) Mutlak artış = bir yıl − önceki yıl (milyon TL).
2) 2022: 100 − 80 = 20; 2023: 115 − 100 = 15; 2024: 138 − 115 = 23.
3) En büyük 23 → 2024.
✗ 2022 → yüzdede en yüksek yıl; soru mutlak artış soruyor. Soruda "yüzde" mi "mutlak" mı, önce oku.`,

  "SAYISAL.ex1": `1) İlk indirim %20: 150 × 0,80 = 120 TL.
2) Ek %10 indirim YENİ fiyat (120) üzerinden: 120 × 0,90 = 108 TL.
3) Ödenen: 108 TL. Toplam indirim = (150 − 108) ÷ 150 = %28 (%30 değil).
✗ 105 → %20 + %10 = %30 toplayıp 150 × 0,70; ardışık indirimler çarpılır.
✗ 120 → yalnızca ilk indirimi uygulamak.
✗ 112,5 → %25 indirim varsayımı (150 × 0,75).`,
  "SAYISAL.ex2": `1) Oran 3:2 → toplam 5 parça; 1 parça = 40 ÷ 5 = 8 kişi.
2) Erkek = 3 × 8 = 24, kadın = 2 × 8 = 16.
3) Toplam maaş = 24 × 30.000 + 16 × 35.000 = 720.000 + 560.000 = 1.280.000.
4) Ortalama = 1.280.000 ÷ 40 = 32.000 TL.
✗ 32.500 → (30.000 + 35.000) ÷ 2: gruplar eşit büyüklükte değil, ağırlıklı ortalama alınır.`,
  "SAYISAL.ex3": `1) İlk 2 saatte 100 × 2 = 200 km gidilir.
2) Kalan yol = 300 − 200 = 100 km; 50 km/s ile 100 ÷ 50 = 2 saat.
3) Toplam süre = 2 (ilk kısım) + 0,5 (mola) + 2 = 4,5 saat.
✗ 4 saat → molayı eklememek.
✗ 5 saat → molayı 1 saat saymak.
✗ 6 saat → tüm yolu 50 km/s ile gitmek (300 ÷ 50).`,
  "SAYISAL.ex4": `1) A günde 1/20, B günde 1/30 iş yapar.
2) Birlikte günde 1/20 + 1/30 = 3/60 + 2/60 = 5/60 = 1/12.
3) 6 günde 6 × 1/12 = 1/2 iş biter; kalan 1/2.
4) A tek başına günde 1/20: (1/2) ÷ (1/20) = 10 gün.
✗ 12 gün → ikisinin birlikte tüm işi bitireceği süre; soru kalan yarım işi A ile soruyor.`,
  "SAYISAL.ex5": `1) Tutar eşitliği: 6 × 40 + x × 25 = (6 + x) × 30.
2) 240 + 25x = 180 + 30x.
3) 60 = 5x → x = 12 litre.
4) Kontrol: (240 + 12 × 25) ÷ 18 = 540 ÷ 18 = 30 ✓
✗ 6 litre → eşit miktar katılsaydı karışım (40 + 25) ÷ 2 = 32,5 TL olurdu.`,
  "TABLO2.ornek": `1) Kira + reklam = 40 + 30 = 70 bin TL.
2) Toplam gider 200 bin TL.
3) Pay = 70 ÷ 200 = 0,35 → %35.
✗ %30 → yalnızca reklamın payı (30 ÷ 200 = %15) ya da yanlış toplama; %25 → kira + ulaşım (50 ÷ 200).`,
  "TABLO3.ornek": `1) 2022 geliri 100, 2023 geliri 115.
2) Değişim = 115 − 100 = 15.
3) 15 ÷ 100 (ESKİ yıl) = 0,15 → %15.
✗ %13 → 15 ÷ 115 (yeni değere bölmek).
✗ %20 → 2024'ün artışı; %25 → 2022'nin artışı.`,
};
