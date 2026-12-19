import { md } from "../mulakat/kit";
import { blk, it } from "./soru";
import { cozumle } from "./soru";
import { COZUM_ING } from "./cozum-ing";

export const KISILIK = {
  ex1: it("Zorunlu seçimde (iki ifadeden birini seçme) ikisi de sana tam uymuyorsa ne yaparsın?", "İş ortamında seni daha çok tanımlayan ifadeyi seçer, fazla düşünmezsin", ["Hiçbirini işaretlemezsin", "Rastgele seçersin", "Daha beğenileceğini düşündüğünü seçersin"], "x"),
  q1: it("Kişilik envanterinde en doğru yaklaşım hangisidir?", "Dürüst ve tutarlı yanıtlamak; soruyu 'iş ortamında genellikle nasıl davranırım?' diye okumak", ["Her soruda 'ideal çalışan' ne derse onu işaretlemek", "Uç seçenekleri (tamamen katılıyorum / hiç katılmıyorum) hep işaretlemek", "Her soruda orta seçeneği işaretlemek"], "Envanterler yanıtların tutarlılığını ve abartıyı ölçer. Dürüst, iş bağlamında ve tutarlı yanıt hem güvenilir profil üretir hem seni pozisyona doğru uyarlar."),
  q2: it("Aşağıdakilerden hangisi kişilik envanterlerinde 'tutarlılık' kontrolünün amacını en iyi anlatır?", "Aynı konuyu farklı sözcüklerle soran maddelere benzer yanıt verilip verilmediğini ve abartı olup olmadığını görmek", ["Doğru cevabı bulup puanlamak", "Süreyi ölçmek", "Zekâ düzeyini belirlemek"], "Kişilik envanterinde doğru/yanlış cevap yoktur. Tutarlılık göstergeleri, yanıtların güvenilirliğini değerlendirmek için kullanılır."),
  q3: it("Big Five (Beş Faktör) modelinde 'Sorumluluk (Conscientiousness)' faktörü neyi ifade eder?", "Düzenli, planlı, hedef ve görev odaklı olma", ["Kalabalıkta enerji bulma", "Başkalarının duygularına duyarlılık", "Yeni deneyimlere açıklık"], "Sorumluluk: düzen, planlama, disiplin, güvenilirlik. Dışadönüklük kalabalıkta enerji bulmayı, Uyumluluk başkalarına duyarlılığı, Deneyime açıklık yeniliğe merakı gösterir."),
};

cozumle("KISILIK", KISILIK, COZUM_ING);

const orn = (k: keyof typeof KISILIK) => blk(KISILIK[k]);

export const kisilikDers = md(`
**Kişilik envanteri**, doğru/yanlış cevabı olan bir test değil; **tipik davranış ve tercihlerini** ölçen bir ankettir. HRPeak'in kişilik envanteri sayfasına göre ölçülen boyutlar **kişilik faktörleri, kişisel algı, değerler, potansiyel yetkinlikler, pozisyona uygunluk ve tutarlılık**tır; yaklaşık **80 soru, 2 form, ~20 dakika** sürer (sürüm ve sayı kuruma göre değişebilir).

## Nasıl çalışır?
- Genellikle **katılma derecesi** (hiç katılmıyorum … tamamen katılıyorum) veya **iki ifadeden birini seçme** (zorunlu seçim) biçimindedir.
- Aynı özellik **farklı cümlelerle birkaç kez** sorulur; ters çevrilmiş (zıt) maddeler bulunur.
- **Tutarlılık / sosyal beğenirlik** göstergeleri "kendini olduğundan iyi gösterme" eğilimini işaretler.
- Sonuç, kurumun belirlediği **yetkinlik profiline** göre yorumlanır; sonuçları yalnızca kurum görür.

## Beş faktör modeli (Big Five) — sık kullanılan çerçeve
| Faktör | Yüksek puan nasıl görünür? | Düşük puan nasıl görünür? |
|---|---|---|
| **Dışadönüklük** | Sosyal, enerjik, konuşkan | Sakin, içe dönük, yalnız çalışmayı sever |
| **Uyumluluk** | İşbirlikçi, empatik, güven veren | Doğrudan, rekabetçi, mesafeli |
| **Sorumluluk** | Planlı, düzenli, güvenilir | Esnek, spontane, ayrıntıda gevşek |
| **Duygusal dengesizlik (nörotizm)** | Kaygı ve stresi daha yoğun yaşar | Sakin, dayanıklı, stres altında dengeli |
| **Deneyime açıklık** | Meraklı, yaratıcı, yeniliğe açık | Pratik, geleneksel, bilineni tercih eder |

Hiçbir uç **kendi başına iyi ya da kötü** değildir; roller farklı profilleri ister. Analist/geliştirici rollerinde sorumluluk, uyumluluk ve duygusal dengenin yanında analitik merak (deneyime açıklık) sık aranır, ama hedef profil kuruma göre değişir.

## Nasıl yaklaşmalı?
1. **Dürüst ol:** "ideal profil"i tahmin etmeye çalışma; envanterler tutarsızlığı yakalar.
2. **İş ortamını düşün:** "Çoğu zaman işte nasıl davranıyorum?" sorusuyla oku.
3. **Hızlı ve içgüdüsel yanıtla:** ilk akla gelen genellikle en tutarlı olandır; bir maddede 20 saniyeden fazla düşünme.
4. **Orta seçeneğe sığınma:** tercihleri belirgin olan profiller daha güvenilir okunur; ama uçları da gerekçesiz seçme.
5. **Yorulmadan çöz:** sakin bir ortamda, tek oturumda bitir.
6. **Her madde ayrı:** bir önceki yanıtı hatırlamak için geri dönüp bakma; sonuna kadar kendi ritminde ilerle.

${orn("q1")}

${orn("q2")}

${orn("q3")}

Evet: **Kendi Eğitimlerim → Mülakatlar → İK Değerlendirme Testleri → Kişilik envanteri denemesi**. 50 maddelik, kamuya açık **IPIP** Büyük Beşli ifadelerinden uyarlanmış (kendi çevirimiz) bir alıştırmadır; sonuçları **kaydedilmez**, yalnızca tarayıcında hesaplanır. Gerçek envanterin **yerine geçmez**; format ve tempo alışkanlığı kazandırır.

Evet: **Kendi Eğitimlerim → Mülakatlar → İK Değerlendirme Testleri → Kişilik envanteri denemesi**. 50 maddelik, kamuya açık **IPIP** Büyük Beşli ifadelerinden uyarlanmış (kendi çevirimiz) bir alıştırmadır; sonuçları **kaydedilmez**, yalnızca tarayıcında hesaplanır. Gerçek envanterin **yerine geçmez**; format ve tempo alışkanlığı kazandırır.

## Uyarı
Bu içerik bilgilendirme ve alıştırma amaçlıdır; klinik bir değerlendirme değildir. Kişilik envanteri sonuçları bir kişinin değerini veya başarısını belirlemez; yalnızca belirli bir role olan **davranışsal uyumu** inceler.
`);
