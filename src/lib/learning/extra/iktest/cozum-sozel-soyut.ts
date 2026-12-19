/** Sözel ve soyut/mantık soruların adım adım çözümleri. */
export const COZUM_SOZEL: Record<string, string> = {
  "SOZEL.p1a": `1) İfadedeki anahtar: "tamamen uzaktan çalışma modeline geçmiştir", "çoğu".
2) Paragrafta ilgili cümle: "Şirketlerin çoğu bugün tamamen uzaktan değil … karma bir model uyguluyor."
3) İfade bu cümlenin TERSİNİ söylüyor → Yanlış.
✗ Doğru → paragraf tam tersini anlatıyor.
✗ Verilemez → konuya değiniyor; bilgi var, bu yüzden "verilemez" değil.`,
  "SOZEL.p1b": `1) Anahtar: "yolculuk süresinden tasarruf", "çalışanlarca belirtilen avantaj".
2) Paragraf: "Çalışanların büyük kısmı yolculuk süresinden tasarruf ettiklerini belirtiyor."
3) İfade bu bilgiyi aynen destekliyor → Doğru.
✗ Verilemez → bilgi açıkça yazıyor.`,
  "SOZEL.p1c": `1) Anahtar: "şirketlerin maliyetlerini azaltmıştır".
2) Paragrafı tara: yolculuk süresi, uyum, karma model var; MALİYET hakkında hiçbir cümle yok.
3) Paragraf ne destekliyor ne çürütüyor → Verilemez.
✗ Doğru → "mantıklı geliyor" diye cevaplamak kendi bilgindir; testte yalnızca metin sayılır.`,
  "SOZEL.p2a": `1) Anahtar: "ceza borcu olan üye", "referans kitaplarını da kullanamaz".
2) Paragraf: borçlu üye "yeni kitap alamaz" (ödünç alma). Referans kitapları ise "yalnızca kütüphane içinde kullanılabilir".
3) Borçlunun kütüphane içinde referans kitabı kullanıp kullanamayacağı yazmıyor → Verilemez.
✗ Doğru → "yeni kitap alamaz" yalnızca ödünç almayı kısıtlar, kullanmayı değil.
✗ Yanlış → paragraf bunun tersini de söylemiyor.`,
  "SOZEL.p2b": `1) Anahtar: "aynı anda altı kitap".
2) Paragraf: "aynı anda en fazla beş kitap alabilir."
3) Altı > beş → ifade kurala aykırı → Yanlış.
✗ Verilemez → sayı açıkça verilmiş.`,
  "SOZEL.analoji1": `1) Çiftin ilişkisini cümleyle söyle: "Doktor hastanede çalışır."
2) Aynı cümleyi ikinci çifte uygula: "Öğretmen ___ çalışır."
3) Okul.
✗ Ders / Tahta → çalışma yeri değil, işin parçaları.
✗ Öğrenci → öğretmenin muhatabı; yer değil.`,
  "SOZEL.analoji2": `1) İlişki: "Kalem ile yazılır" (aracın işlevi).
2) "Bıçak ile ___ yapılır." → kesmek.
✗ Mutfak → yer; Keskin → özellik; Ekmek → kesilen nesne; işlevin kendisi değil.`,
  "SOZEL.analoji3": `1) Soğuk ↔ Sıcak: zıt anlamlılar.
2) Zayıf'ın zıddı: güçlü.
✗ İnce → "zayıf"ın başka bir bağlamda yakın anlamlısı olabilir ama zıttı değil.
✗ Hasta / Hızlı → zıt anlamlı değil.`,
  "SOZEL.aykiri": `1) Üç seçeneğin ortak özelliğini bul: kedi, köpek, at → hayvan.
2) Mercek bir optik araç; hayvan değil.
3) Farklı olan: Mercek.`,
  "SOZEL.esAnlam": `1) Muğlak = ne anlatıldığı net olmayan, açık seçik olmayan.
2) Eş anlamlısı: belirsiz.
✗ Kesin → zıt anlamlısı. ✗ Gizli → saklı demek, anlamı belirsiz demek değil.`,
  "SOZEL.baslik": `1) Paragrafın anahtar cümlesi: "gelecekteki ihtiyaçları da düşünerek bugünkü kararları almak."
2) Son cümle sonucu söylüyor: israf yarının da sorunu.
3) Ana düşünce: kaynak kullanımı geleceği gözeten bir sorumluluktur.
✗ "Tasarruf her zaman zordur" → metinde zorluktan söz edilmiyor.
✗ "İsraf yalnızca bugünün sorunudur" → metin "yarının da sorunu" diyor.`,
  "SOZEL.cumle": `1) Cümlenin akışı: toplantı ERTELENDİ — bunun nedeni katılımcıların çoğunun durumu.
2) Mantıklı neden: katılamayacak olmaları → "izinde".
3) Boşlukta cümlenin anlamı bozulmuyor.
✗ "işe başlamış" / "mutlu" / "uzun" → erteleme nedeni olarak anlam kurmuyor.`,
  "SOZEL.p3a": `1) Anahtar: "ortalama ilk yanıt süresi kısalmıştır".
2) Paragraf: "ortalama ilk yanıt süresi 8 saatten 3 saate düştü."
3) 8 → 3 kısalma demektir → Doğru.`,
  "SOZEL.p3b": `1) Anahtar: "TÜM müşteriler memnun kalmıştır".
2) Paragraf: "robotla görüşen müşterilerin bir kısmı … memnun kalmadı."
3) Bir kısmı memnun değilse "tüm" yanlıştır → Yanlış.`,
  "SOZEL.p3c": `1) Anahtar: "puanlama sistemi TEK BAŞINA 5 saat kısaltmıştır".
2) Paragraf iki uygulamanın BİRLİKTE etkisini (8 → 3 saat) söylüyor; puanlama sisteminin ayrı payı yok.
3) Yazmayan bilgiyi doğru/yanlış sayma → Verilemez.`,
  "SOZEL.p3d": `1) Anahtar: "iki uygulama devreye almıştır".
2) Paragraf: sohbet robotu + puanlama sistemi = iki uygulama.
3) Doğru.`,
  "SOZEL.analoji4": `1) İlişki: "kitap OKUNUR".
2) "Müzik ___" → dinlenir.
✗ Çalmak → müziğin kaynağı yapma eylemi; "okumak"ın karşılığı alıcı eylemdir (dinlemek).
✗ Gürültü / Nota → eylem değil.`,
  "SOZEL.analoji5": `1) İlişki: "çiftçi tarlada çalışır".
2) "Balıkçı ___ çalışır" → denizde.
✗ Balık → ürün; Olta → araç; Gemi → araç; yer değil.`,
  "SOZEL.analoji6": `1) İlişki: "termometre sıcaklığı ölçer".
2) "Barometre ___ ölçer" → basıncı.
✗ Nem → higrometre ölçer; Rüzgâr → anemometre; Yağmur → yağış ölçer.`,
  "SOZEL.analoji7": `1) İlişki: hızlı ↔ yavaş (zıt anlam).
2) Geniş'in zıddı: dar.
✗ Uzun / Büyük / Kalın → farklı kavramların uçları; "geniş"in zıddı değil.`,
  "SOZEL.anlam2": `1) Titiz: her ayrıntıya özen gösteren, ihmale gelmeyen.
2) En yakın karşılığı: özenli.
✗ Tembel / Aceleci → zıt yönlü; Sert → ilgisiz.`,
  "SOZEL.anlam3": `1) Kısıtlamak: sınır koymak, daraltmak.
2) Eş anlamlı: sınırlamak.
✗ Genişletmek / Serbest bırakmak → zıt anlamlı.`,
  "SOZEL.anlam4": `1) Tutarlı: sözleri ve davranışları birbirini tutan.
2) Eş anlamlı: çelişkisiz.
✗ Değişken / Belirsiz → tutarlılığın zıttına yakın.`,
  "SOZEL.aykiri2": `1) Elma, armut, muz → meyve.
2) Havuç → kök sebzesi.
3) Farklı olan: havuç.`,
  "SOZEL.cumle2": `1) İki yargı arasındaki ilişki: "ertelendi" × "çalışmaya devam etti" → karşıtlık (zıtlık).
2) Karşıtlık bağlacı: ancak.
✗ Çünkü → neden; "bu yüzden" → sonuç; "yani" → açıklama. Hiçbiri karşıtlık kurmaz.`,
  "SOZEL.cumle3": `1) "Paylaşıldıkça" → paylaşma ile birlikte bir değişim anlatılıyor.
2) Bilgi paylaşılınca azalmaz, artar → çoğalır.
✗ Azalır / Bozulur / Eskir → bilginin paylaşımla ilişkisiyle uyuşmuyor.`,
  "SOZEL.ex1": `1) İfade: "Yeni ofis çalışanların çoğu tarafından beğenilmiştir."
2) Paragraf ofisin açılış yılını (2025) ve çalışanların toplu taşımayla geldiğini söylüyor; BEĞENİ hakkında hiçbir cümle yok.
3) Metin ne destekliyor ne çürütüyor → Verilemez.
✗ Doğru → "çalışanların çoğu" ifadesi ulaşım için kullanılmış, beğeni için değil.
✗ Yanlış → paragraf beğenilmediğini de söylemiyor.`,
  "SOZEL.ex2": `1) İlişki cümlesi: "Doktor, reçete düzenler/yazar" (uzmanın hazırladığı belge).
2) Aynı cümle: "Mimar ___ hazırlar" → proje.
✗ Bina → mimarın ürünü sayılsa da ilişki "uzmanın hazırladığı belge"dir; doktorun ürünü "iyileşme", belgesi reçetedir.
✗ Tuğla / Şantiye → malzeme / yer; belge değil.`,
};

export const COZUM_SOYUT: Record<string, string> = {
  "SOYUT.nokta": `1) Kutulardaki nokta sayıları: 1, 2, 3.
2) Her adımda 1 artıyor.
3) Sıradaki: 3 + 1 = 4.`,
  "SOYUT.ok": `1) Ok yönleri: yukarı (0°), sağa (90°), aşağı (180°).
2) Her adım saat yönünde 90°.
3) Sonraki: 270° → sola.`,
  "SOYUT.cokgen": `1) Kenar sayıları: 3 (üçgen), 4 (kare), 5 (beşgen).
2) Her adımda +1.
3) Sonraki: 6 kenar → altıgen.`,
  "SOYUT.desen": `1) İki kuralı AYRI AYRI izle.
2) Şekil kuralı: daire, kare, üçgen, daire, kare → 3'lü döngü; 6. şekil üçgen.
3) Renk kuralı: dolu, boş, dolu, boş, dolu → sırayla değişir; 6. renk boş.
4) İkisini birleştir: boş üçgen.
✗ Dolu üçgen → şekil doğru ama renk kuralı 6. adımda "boş" der.
✗ Boş kare / Dolu daire → şekil döngüsüne uymaz.`,
  "SOYUT.sira": `1) Verilenler: Ali > Veli, Veli > Can, Deniz > Ali.
2) Birleştir: Deniz > Ali > Veli > Can.
3) En kısa: Can.`,
  "SOYUT.silojizm1": `1) Venn ile düşün: mühendisler ⊂ analitik düşünenler.
2) "Bazı analitik düşünenler yönetici" → yöneticiler, analitik düşünenlerin bir kısmı; bu kısım mühendisleri içerebilir de içermeyebilir de.
3) "Bazı mühendisler yöneticidir" kesin sonuç değildir.
✗ Kesinlikle doğru → çıkarım zorlanıyor ("bazı" + "bazı").
✗ Kesinlikle yanlış → olabilir de.`,
  "SOYUT.silojizm2": `1) Hiçbir kedi köpek değil → kediler ve köpekler ayrık kümeler.
2) Bazı köpekler siyah → en az bir siyah köpek var.
3) Bu siyah köpek kedi değildir (kümeler ayrık).
4) Demek ki "kedi olmayan siyah hayvan" vardır → ifade kesin doğrudur.`,
  "SOYUT.kosul": `1) Koşul: yağmur → erteleme.
2) Erteleme olmadı.
3) Olumsuzlama kuralı: sonuç yoksa neden de yoktur → yağmur yağmamıştır.
✗ Yağmur yağmıştır → o zaman maç ertelenirdi.
✗ Belirsiz → koşul olumsuzlaması kesin sonuç verir.`,
  "SOYUT.kod": `1) Kural: her harf alfabede bir sonrakine kayar (ELMA → FMNB: E→F, L→M, M→N, A→B).
2) KALEM: K→L, A→B, L→M, E→F, M→N.
3) LBMFN.`,
  "SOYUT.matris": `1) 1. satır: 2 × 3 = 6.
2) 2. satır: 4 × 5 = 20.
3) Kural: üçüncü sayı ilk ikisinin çarpımı.
4) 3. satır: 6 × 7 = 42.`,
  "SOYUT.takvim": `1) 100 gün sonra → 100'ü 7'ye böl: 100 = 14 × 7 + 2.
2) 14 tam hafta aynı günü verir; kalan 2 gün önemlidir.
3) Salı + 2 gün = Perşembe.`,
  "SOYUT.aykiri": `1) 2, 4, 8, 16, 32 → her biri bir öncekinin 2 katı (2'nin kuvvetleri).
2) 24 bu çizgiye uymaz (16'dan sonra 32 gelirdi).
3) Dışta kalan: 24.`,
  "SOYUT.ok45": `1) Ok yönleri: yukarı (0°), sağ-yukarı çapraz (45°), sağ (90°).
2) Her adım saat yönünde +45°.
3) Sonraki: 135° → sağ-aşağı çapraz.`,
  "SOYUT.cizgi": `1) Çizgi sayıları: 2, 4, 6.
2) Her adımda +2.
3) Sonraki: 8 çizgi.`,
  "SOYUT.farkli": `1) Şekiller: üçgen, üçgen, kare, üçgen.
2) Üçü aynı (üçgen), biri farklı (kare).
3) Kare 3. sırada → 3. şekil.`,
  "SOYUT.sirala2": `1) A > B.
2) C < A ve C > B → A > C > B.
3) En küçük: B.`,
  "SOYUT.kutu": `1) Kırmızı, mavinin solunda: K ... M.
2) Yeşil bu ikisinin arasında: K Y M.
3) Soldan sağa: kırmızı, yeşil, mavi.`,
  "SOYUT.takvim2": `1) 15 Mart'tan 30 Mart'a 15 gün var.
2) 15 = 2 × 7 + 1 → 2 hafta + 1 gün.
3) Pazartesi + 1 = Salı.`,
  "SOYUT.saat": `1) Saat kadranı 12 eşit dilime bölünür; her dilim 360 ÷ 12 = 30°.
2) 3:00'de yelkovan 12'de, akrep 3'te: 3 dilim.
3) 3 × 30° = 90°.`,
  "SOYUT.silo3": `1) Hiçbir A, B değil → A ve B ayrık kümeler.
2) Tüm C, A'dır → C kümesi A'nın içinde.
3) C ⊂ A ve A, B ile ayrık → C de B ile ayrık.
4) "Hiçbir C, B değildir" kesin doğrudur.`,
  "SOYUT.kosul2": `1) "P ise Q" koşulunda Q'nun doğru olması P'nin doğru olduğunu garanti etmez.
2) Q başka nedenlerle de doğru olabilir.
3) P hakkında kesin bir şey söylenemez.
✗ P doğrudur → "ise" yönü tersine çevrilmez.
✗ P yanlıştır → o da çıkarılamaz.`,
  "SOYUT.sira2": `1) Ece baştan 7. → önünde 6 kişi var.
2) Ece sondan 12. → arkasında 11 kişi var.
3) Toplam = 6 + 1 (Ece) + 11 = 18.
4) Kısa yol: 7 + 12 − 1 = 18.`,
  "SOYUT.yas2": `1) Ali = 20.
2) Ali Veli'den 2 büyük → Veli = 18.
3) Veli Can'dan 3 büyük → Can = 15.`,
  "SOYUT.venn": `1) Sınıf 30; hiçbirini bilmeyen 5 → en az bir dil bilen 25.
2) İngilizce + Almanca = 18 + 15 = 33 (ikisini bilen iki kez sayılır).
3) Fazla sayılan = 33 − 25 = 8 → ikisini de bilen 8.`,
  "SOYUT.kod2": `1) 3 → 7, 5 → 11, 8 → 17.
2) Kuralı bul: 2 × 3 + 1 = 7 ✓, 2 × 5 + 1 = 11 ✓, 2 × 8 + 1 = 17 ✓.
3) 10 → 2 × 10 + 1 = 21.`,
  "SOYUT.aykiriSayi": `1) 4 = 2², 9 = 3², 16 = 4², 25 = 5², 36 = 6².
2) 30 tam kare değil (5² = 25, 6² = 36 arasında).
3) Dışta kalan: 30.`,
  "SOYUT.ucgenSayi": `1) Farklar: 3 − 1 = 2, 6 − 3 = 3, 10 − 6 = 4, 15 − 10 = 5.
2) Farklar 1'er artıyor → sonraki fark 6.
3) 15 + 6 = 21.`,

  "SOYUT.ex1": `1) Terimleri numarala: 1.:2, 2.:4, 3.:3, 4.:6, 5.:4, 6.:8, 7.:?
2) Tek sıradakiler: 2, 3, 4 → +1.
3) Çift sıradakiler: 4, 6, 8 → +2.
4) 7. terim tek sıradadır → 4 + 1 = 5.
✗ 6 / 10 / 12 → çift sıranın devamını (10) ya da iki diziyi karıştırmak.`,
  "SOYUT.ex2": `1) Kediler hayvanlar kümesinin İÇİNDE.
2) Evcil olanlar da hayvanlar kümesinin bir parçası; kedilerle kesişebilir de kesişmeyebilir de.
3) "Bazı + bazı" kesin sonuç vermez → "Bazı kediler evcildir" doğru olabilir ama kesin değildir.
✗ Kesinlikle doğru → kesişim garanti değil.
✗ Kesinlikle yanlış → kesişim olması da mümkün.`,
};
