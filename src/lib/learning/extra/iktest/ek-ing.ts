import { md } from "../mulakat/kit";
import { blk, cozumle, it } from "./soru";
import type { QuizQuestion } from "../../types";

/* Özgün İngilizce alıştırmaları: işverenlerin kullandığı CEFR düzeyli testlerde (Linguaskill, EnglishScore vb.) sık görülen
   soru tipleri (boşluk doldurma, hata bulma, iş yazışması, kısa okuma). Hiçbir yayıncının sorusu kopyalanmamıştır. */

const PASSAGE = "Delta Fresh, a regional food supplier, moved its order system online in March. Before the change, customers phoned their orders in, and staff typed them into a spreadsheet by hand. The new system sends each order straight to the warehouse, so mistakes have dropped sharply. However, some older customers still prefer to phone, and the company has decided to keep a small telephone team for them. Next quarter, Delta Fresh plans to add a mobile app, but only if the online system stays reliable for six months.";

export const ING2 = {
  e1: it("If we ___ the deadline, the client would have cancelled the contract.", "had missed", ["missed", "would miss", "have missed"], "x"),
  e2: it("She ___ be at the office; her light is on and her coat is on the chair.", "must", ["can't", "shouldn't", "needn't"], "x"),
  e3: it("We left early ___ we could avoid the traffic.", "so that", ["despite", "unless", "although"], "x"),
  e4: it("___ the heavy rain, the event went ahead as planned.", "Despite", ["Although", "However", "Because"], "x"),
  e5: it("I wish I ___ the report earlier; now I have to work all weekend.", "had finished", ["finished", "would finish", "have finished"], "x"),
  e6: it("The candidate ___ we interviewed yesterday has accepted the offer.", "whom", ["whose", "what", "where"], "x"),
  e7: it("She ___ in Izmir before she moved to Ankara.", "used to live", ["is used to living", "uses to live", "was used live"], "x"),
  e8: it("Could you ___ me a favour and send the file again?", "do", ["make", "give", "take"], "x"),
  h1: it("Find the mistake: \"Each of the employees have received a copy of the new policy.\"", "have received → has received", ["Each of → Every of", "the employees → the employee", "a copy → copies"], "x"),
  h2: it("Find the mistake: \"I am working here since three years.\"", "am working → have been working", ["here → there", "three years → the three years", "I → We"], "x"),
  h3: it("Find the mistake: \"The informations in this table are very useful.\"", "informations → information (sayılamaz)", ["table → tables", "are → be", "very → much"], "x"),
  m1: it("Which sentence is the most suitable for a formal email to a client?", "I would be grateful if you could confirm the delivery date.", ["Tell me the delivery date ASAP.", "Hey, any news about the delivery thing?", "You must send the delivery date today."], "x"),
  m2: it("Which phrase best fits the end of a formal email when you expect a reply?", "I look forward to hearing from you.", ["See you later alligator.", "Waiting for you reply.", "Write me back, please, quickly."], "x"),
  r1: it("According to the text, why did the number of mistakes fall?", "Orders now go directly to the warehouse without being typed by hand", ["The company hired more staff", "Customers started phoning more often", "The warehouse moved to a new building"], "x"),
  r2: it("What is true about customers who prefer the telephone?", "The company will keep a small telephone team for them", ["They are no longer served", "They must use the mobile app", "They are charged extra"], "x"),
  r3: it("Under which condition will Delta Fresh add a mobile app?", "If the online system remains reliable for six months", ["If the telephone team is closed", "If more customers phone in", "If the spreadsheet is updated"], "x"),
};

export const ING2_COZUM: Record<string, string> = {
  "ING2.e1": `1) Cümlenin ana yüklemi "would have cancelled" → üçüncü tip koşul (geçmişte gerçekleşmeyen).
2) Yapı: If + past perfect, would have + V3.
3) If bölümü: had missed.
✗ missed → ikinci tip. ✗ would miss → if bölümünde would kullanılmaz. ✗ have missed → present perfect, yapıya uymaz.`,
  "ING2.e2": `1) İpuçları (ışık yanıyor, mont sandalyede) kişinin büyük olasılıkla ofiste olduğunu gösterir.
2) Güçlü tahmin: must + V.
3) Cevap: must.
✗ can't → "ofiste olamaz" anlamı verir. ✗ shouldn't → yapmamalı. ✗ needn't → gerek yok.`,
  "ING2.e3": `1) Amaç bildirilir: erken çıktık → trafikten kaçınabilmek için.
2) Amaç bağlacı: so that + özne + can/could.
3) Cevap: so that.
✗ despite → karşıtlık. ✗ unless → "eğer ... değilse". ✗ although → karşıtlık.`,
  "ING2.e4": `1) Karşıtlık var: yağmura rağmen etkinlik yapıldı.
2) Cümle "the heavy rain" (isim grubu) ile başlıyor; isim grubundan önce despite kullanılır.
3) Although sonrası tam cümle (özne + fiil) gelir; burada isim grubu var.
✗ Although → özne-fiil ister. ✗ However → ayrı cümle başında, noktalama ister. ✗ Because → neden bildirir.`,
  "ING2.e5": `1) "Now I have to work all weekend" → geçmişte yapılmayan bir şeyden pişmanlık.
2) Geçmiş pişmanlığı: wish + past perfect.
3) Cevap: had finished.
✗ finished → şimdiki durum için wish. ✗ would finish → gelecek şikâyeti. ✗ have finished → wish ile kullanılmaz.`,
  "ING2.e6": `1) Boşluk, mülakat yapılan kişiyi (cümlenin nesnesini) tanımlayan ilgi zamiri.
2) Kişi nesnesi: whom (günlük dilde who/that da olur).
3) Whose aidiyet, where yer bildirir.
✗ whose → "kimin". ✗ what → ilgi zamiri olarak burada kullanılmaz. ✗ where → yer.`,
  "ING2.e7": `1) "Before she moved to Ankara" → geçmişte bırakılmış durum/alışkanlık.
2) Geçmişteki bırakılmış durum: used to + V.
3) Cevap: used to live.
✗ is used to living → alışkın olmak (şimdiki). ✗ uses to live → hatalı. ✗ was used live → hatalı yapı.`,
  "ING2.e8": `1) Kalıp: do someone a favour (bir iyilik yapmak).
2) make, give, take bu kalıpta kullanılmaz.
3) Cevap: do.
✗ make a favour, give a favour, take a favour → kalıp değil.`,
  "ING2.h1": `1) "Each of the employees" kalıbında özne "each"; tekildir.
2) Tekil özne ile has received kullanılır.
3) Hata: have received → has received.
✗ Diğer şıklar doğru kalıbı bozar.`,
  "ING2.h2": `1) "since three years" hatalı: since bir başlangıç noktası ister (since 2021); süre için for kullanılır.
2) Süren eylem için present perfect continuous: have been working for three years.
3) Hata: am working → have been working (ve since → for).
✗ here/there, article, özne değişimi → hata burada değildir.`,
  "ING2.h3": `1) "information" sayılamayan bir isimdir; çoğul eki almaz.
2) Doğrusu: The information in this table is very useful.
3) Hata: informations → information.
✗ table/tables, are/be, very/much → asıl hata değil.`,
  "ING2.m1": `1) Müşteriye yazılan resmî e-posta kibar, dolaylı ve saygılı olmalıdır.
2) "I would be grateful if you could …" resmî ve nazik bir rica kalıbıdır.
3) Diğerleri emir verir, aşırı samimidir ya da kısaltma (ASAP) kullanır.
✗ ASAP / emir / "Hey" → resmî değil.`,
  "ING2.m2": `1) Resmî e-postada cevap beklenirken "I look forward to hearing from you." standart kapanıştır.
2) look forward to sonrası V-ing gelir (hearing).
✗ Diğerleri argo, hatalı ("you reply") ya da emir.`,
  "ING2.r1": `1) Metin: "sends each order straight to the warehouse, so mistakes have dropped sharply".
2) Yani siparişler elle yazılmadan doğrudan depoya gidiyor; hatalar bu yüzden azaldı.
✗ Personel artışı, telefon artışı, depo taşınması → metinde yok.`,
  "ING2.r2": `1) Metin: "some older customers still prefer to phone, and the company has decided to keep a small telephone team".
2) Telefonu tercih eden müşteriler için küçük bir telefon ekibi korunacak.
✗ Hizmetten çıkarılmazlar, uygulamayı kullanmak zorunda değiller, ek ücret metinde yok.`,
  "ING2.r3": `1) Metin: "plans to add a mobile app, but only if the online system stays reliable for six months".
2) Koşul: online sistem altı ay güvenilir kalırsa.
✗ Diğer koşullar metinde geçmiyor.`,
};

cozumle("ING2", ING2, ING2_COZUM);

const mk = (k: keyof typeof ING2) => blk(ING2[k] as QuizQuestion);

export const ekIngDers = md(`
Aşağıdaki alıştırmalar işverenlerin kullandığı CEFR düzeyli İngilizce testlerinde (Linguaskill, EnglishScore gibi) sık görülen **soru tiplerinin özgün örnekleridir**: **boşluk doldurma, hata bulma, iş yazışması ve kısa okuma**. Hiçbir yayıncının sorusu değildir; hepsi çözümlüdür.

## Boşluk doldurma (B1–B2)
- **3. tip koşul:** If + past perfect, would have + V3. **Wish** + past perfect = geçmiş pişmanlığı.
- **Tahmin (modal):** must = büyük olasılıkla (evet), can't = büyük olasılıkla (hayır).
- **Amaç / karşıtlık:** so that (amaç), despite + isim grubu, although + cümle.
- **Kalıplar:** do someone a favour, used to + V (geçmişte bırakılmış), look forward to + V-ing.

${mk("e1")}

${mk("e2")}

${mk("e3")}

${mk("e4")}

${mk("e5")}

${mk("e6")}

${mk("e7")}

${mk("e8")}

## Hata bulma
Önce **özne–fiil uyumuna**, sonra **zamana** (since/for), sonra **sayılamayan isimlere** (information, advice, news) bak.

${mk("h1")}

${mk("h2")}

${mk("h3")}

## İş yazışması
Resmî e-postada: **kibar rica kalıbı** (I would be grateful if you could …), **kısaltma ve argo yok**, kapanışta **I look forward to hearing from you**.

${mk("m1")}

${mk("m2")}

## Kısa okuma
Metni oku, sonra soruları yanıtla. Cevap her zaman **metinde yazar**; kendi bilgini katma.

> ${PASSAGE}

${mk("r1")}

${mk("r2")}

${mk("r3")}

## Özet
- Koşul ve wish yapılarında zamanı kaydır: geçmiş pişmanlığı = past perfect.
- since = başlangıç noktası, for = süre; sayılamayan isim çoğul olmaz.
- Resmî dil: nazik, kısaltmasız; kapanış: look forward to hearing.
- Okuma: cevabı metinde işaretle.
`);
