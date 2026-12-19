import { md, reveal } from "../mulakat/kit";
import { blk, it } from "./soru";

const TEXT = "Nova Logistics started in 2019 as a small warehouse business with only eight employees. Over the years, the company has expanded to three countries and now employs more than two hundred people. Last year, it introduced a new tracking system that allows customers to follow their deliveries in real time. According to the manager, the system has reduced customer complaints by almost a third, although some older clients still prefer to call the support team.";

const TEXT2 = "Last month, Ceren joined a software company as a business analyst. During her first week, she attended several meetings to understand the team's projects. Her manager asked her to write a short report about the main customer problems, which she delivered in three days. Although she was nervous at first, she says the team has been very supportive, and she hopes to lead her own project by the end of the year.";

export const ING = {
  g1: it("She ___ in this company since 2019.", "has worked", ["worked", "works", "is working"], "'Since 2019' geçmişten şimdiye süren eylem ister: present perfect (has worked)."),
  g2: it("If I ___ more time, I would learn another language.", "had", ["have", "will have", "would have"], "İkinci tip koşul (şimdiki hayalî durum): If + past simple, would + fiil."),
  g3: it("He suggested ___ the meeting to Friday.", "moving", ["to move", "move", "moved"], "suggest + V-ing (gerund). Alternatif: suggested that we move."),
  g4: it("The report ___ by the team last week.", "was completed", ["completed", "has completing", "is complete"], "Eylemi yapan değil, eylemden etkilenen konuşuluyor ve zaman 'last week': past simple passive (was completed)."),
  g5: it("I look forward to ___ from you.", "hearing", ["hear", "heard", "be hearing"], "'look forward to' sonrası isim/fiil-ing gelir (to burada edat)."),
  g6: it("Neither of the candidates ___ the required experience.", "has", ["have", "are having", "were"], "'Neither of' kalıbı resmî dilde tekil fiille kullanılır: has."),
  g7: it("This laptop is ___ than that one.", "more expensive", ["most expensive", "expensiver", "expensive as"], "Üç heceli sıfatın karşılaştırması: more + sıfat + than."),
  g8: it("She asked me where ___.", "I worked", ["did I work", "do I work", "I am work"], "Dolaylı soruda özne-fiil sırası düzdür ve zaman bir adım geriye gider: where I worked."),
  g9: it("He is ___ honest man.", "an", ["a", "the", "— (no article)"], "'honest' sesli harfle (h okunmaz) başlar: an honest."),
  g10: it("We will meet ___ Monday morning.", "on", ["in", "at", "by"], "Günlerin önünde 'on' kullanılır (on Monday morning)."),
  g11: it("She is very good ___ solving problems.", "at", ["in", "on", "with"], "'good at' sabit kalıptır."),
  g12: it("You ___ wear a seat belt; it is the law.", "must", ["might", "could", "would"], "Yasal zorunluluk: must (ya da have to)."),
  g13: it("The manager ___ I spoke to was very helpful.", "whom", ["whose", "which", "what"], "Kişi nesnesi için 'whom' (günlük dilde who / that da kullanılır). Aidiyet olmadığı için whose değil."),
  g14: it("By the time we arrived, the film ___.", "had started", ["started", "has started", "was starting"], "Geçmişteki iki olaydan önce olan: past perfect (had started)."),
  g15: it("I wish I ___ taller.", "were", ["am", "will be", "would be"], "'wish' + hayalî şimdiki durum: past (were/was)."),
  g16: it("If she ___ the email earlier, she would have replied.", "had seen", ["saw", "has seen", "would see"], "Üçüncü tip koşul (geçmişte gerçekleşmeyen): If + past perfect, would have + V3."),
  g17: it("Despite ___ tired, he finished the project.", "being", ["he was", "been", "to be"], "'Despite' + isim/V-ing: Despite being tired. (Despite the fact that he was tired da olurdu.)"),
  g18: it("He is used to ___ early.", "getting up", ["get up", "got up", "getting at"], "'be used to' + V-ing (alışkın olmak)."),
  g19: it("Choose the correct sentence.", "He doesn't like coffee.", ["He don't like coffee.", "He not like coffee.", "He doesn't likes coffee."], "Üçüncü tekil kişide olumsuz: doesn't + yalın fiil."),
  v1: it("Please ___ the form and return it by Friday.", "complete", ["finish up of", "do out", "make in"], "'complete a form' (formu doldurmak) doğru kolokasyon."),
  v2: it("We need to ___ a decision by tomorrow.", "make", ["do", "have", "get"], "'make a decision' sabit kalıptır."),
  v3: it("The meeting was ___ because of the storm.", "called off", ["called on", "called in", "called up"], "'call off' = iptal etmek."),
  v4: it("Choose the word closest in meaning to 'reduce'.", "decrease", ["increase", "delay", "refuse"], "reduce = azaltmak = decrease."),
  v5: it("He is a very ___ person; he never forgets a deadline.", "reliable", ["rely", "reliably", "reliance"], "Boşluk 'person' isminin önünde sıfat bekler: reliable."),
  v6: it("Please find the report ___.", "attached", ["attaching", "attach", "to attach"], "E-posta kalıbı: 'Please find the report attached.'"),
  v7: it("I am writing ___ the position advertised on your website.", "to apply for", ["for apply", "applying to", "to applying"], "Amaç bildirir: I am writing to apply for the position."),
  v8: it("'Could you ___ me a favour?' cümlesindeki boşluğa hangisi gelir?", "do", ["make", "give", "have"], "'do someone a favour' sabit kalıptır."),
  r1: it(`Read the text.\n\n"${TEXT}"\n\nHow many countries does Nova Logistics operate in now?`, "Three", ["One", "Eight", "More than two hundred"], "Metin 'expanded to three countries' diyor. 'Eight' ilk çalışan sayısı, 'two hundred' bugünkü çalışan sayısıdır."),
  r2: it(`Read the text.\n\n"${TEXT}"\n\nWhat has the new tracking system achieved?`, "It has reduced customer complaints.", ["It has increased the number of employees.", "It has replaced the support team.", "It has opened three new warehouses."], "Metin sistemin şikâyetleri neredeyse üçte bir azalttığını söylüyor; destek ekibini kaldırdığı yazmıyor."),
  r3: it(`Read the text.\n\n"${TEXT}"\n\nWhich statement is TRUE according to the text?`, "Some older clients still call the support team.", ["All customers use the tracking system.", "The company started in three countries.", "Complaints dropped by half."], "Metinde 'some older clients still prefer to call' deniyor; tüm müşterilerin sistemi kullandığı, üç ülkede başlandığı ya da yarı yarıya düşüş yazmıyor."),
  h1: it("She usually ___ coffee in the morning, but today she is drinking tea.", "drinks", ["is drinking", "drank", "has drunk"], "Alışkanlık için present simple (usually + drinks); 'today ... is drinking' ise şu anki eylemdir."),
  h2: it("There isn't ___ milk left in the fridge.", "much", ["many", "a few", "few"], "'Milk' sayılamayan isimdir; olumsuz cümlede 'much' kullanılır (many: sayılabilir)."),
  h3: it("She has lived here ___ ten years.", "for", ["since", "during", "from"], "Süre belirtirken 'for' (ten years); başlangıç noktası için 'since' (since 2015)."),
  h4: it("I have never ___ to Japan.", "been", ["be", "was", "being"], "Present perfect: have + V3 (been)."),
  h5: it("This is the ___ book I have ever read.", "best", ["better", "good", "most good"], "Üstünlük derecesi: good → better → the best."),
  h6: it("The meeting will start ___ 9 o'clock.", "at", ["in", "on", "by"], "Saat önünde 'at' kullanılır (at 9 o'clock)."),
  h7: it("The new policy ___ by the board yesterday.", "was approved", ["approved", "is approving", "has approving"], "'Yesterday' + edilgen: past simple passive (was approved)."),
  h8: it("He said that he ___ the report the day before.", "had finished", ["finishes", "will finish", "has finished"], "Dolaylı anlatımda zaman bir adım geriye gider: finished → had finished."),
  h9: it("If it rains tomorrow, we ___ the picnic.", "will cancel", ["would cancel", "cancelled", "would have cancelled"], "Birinci tip koşul: If + present simple, will + fiil."),
  h10: it("She is ___ than her sister.", "taller", ["tallest", "more tall", "the taller"], "Tek heceli sıfat: tall + -er + than."),
  h11: it("You ___ submit the form today; the deadline is next week.", "don't have to", ["mustn't", "can't", "shouldn't"], "'don't have to' = zorunlu değil. 'mustn't' yasak anlamı verir."),
  h12: it("I'm not sure ___ he will come to the meeting.", "whether", ["that", "what", "which"], "'Not sure' + whether/if: emin olmadığın bir evet-hayır durumu."),
  h13: it("The book ___ I borrowed from you is very interesting.", "that", ["who", "whose", "where"], "Nesne için ilgi zamiri: that (ya da which). Kişi değil, nesne."),
  h14: it("She apologised ___ being late.", "for", ["of", "to", "about"], "'apologise for' sabit kalıptır."),
  h15: it("He enjoys ___ with his team.", "working", ["to work", "work", "worked"], "'enjoy' + V-ing."),
  h16: it("We ___ in this office for five years when the company moved.", "had worked", ["worked", "have worked", "were working"], "Geçmişteki bir olaydan (taşınma) önce süregelen durum: past perfect (had worked)."),
  w1: it("'Accurate' sözcüğünün en yakın anlamı hangisidir?", "correct", ["slow", "careless", "recent"], "accurate = doğru, hatasız."),
  w2: it("The team worked hard to ___ the project on time.", "deliver", ["receive", "forget", "borrow"], "'deliver a project' = projeyi teslim etmek."),
  w3: it("Please ___ me know if you have any questions.", "let", ["make", "tell", "say"], "Sabit kalıp: let me know."),
  w4: it("She was promoted ___ her excellent performance.", "because of", ["because", "although", "despite"], "'because of' + isim: nedenini bildirir."),
  w5: it("'Postpone' sözcüğünün anlamı hangisidir?", "ertelemek", ["iptal etmek", "başlatmak", "hızlandırmak"], "postpone = ertelemek (put off)."),
  w6: it("The company decided to ___ a new branch in Ankara.", "open", ["become", "run out", "go up"], "'open a branch' = şube açmak."),
  w7: it("He is very ___ ; he always arrives early.", "punctual", ["punctuate", "punctuality", "puncture"], "Boşluk sıfat bekler: punctual (dakik)."),
  w8: it("Choose the sentence with the correct word order.", "She always checks her emails first.", ["She checks always her emails first.", "Always she checks her emails first.", "She checks her emails always first."], "Sıklık zarfları (always) özneden sonra, ana fiilden önce gelir."),
  c1: it("Which one is correct?", "I have been working here since 2020.", ["I am working here since 2020.", "I work here since 2020.", "I have worked here for 2020."], "'Since + başlangıç noktası' ile present perfect (continuous) kullanılır."),
  c2: it("Which email closing is the most appropriate in a formal email?", "Kind regards", ["See ya", "Bye bye", "Cheers mate"], "Resmî e-postada 'Kind regards / Best regards / Sincerely' kullanılır."),
  r4: it(`Read the text.\n\n"${TEXT2}"\n\nWhat is Ceren's job?`, "Business analyst", ["Software developer", "Manager", "Customer"], "Metin 'joined a software company as a business analyst' diyor."),
  r5: it(`Read the text.\n\n"${TEXT2}"\n\nHow long did it take her to write the report?`, "Three days", ["One week", "Three months", "One day"], "'which she delivered in three days'."),
  r6: it(`Read the text.\n\n"${TEXT2}"\n\nWhich statement is NOT true according to the text?`, "She has already led her own project.", ["She attended several meetings in her first week.", "She was nervous at first.", "Her team has been supportive."], "Metinde liderlik hedefi var ('she hopes to lead her own project'); henüz yönetmiş değil."),
};

const orn = (k: keyof typeof ING) => blk(ING[k]);

export const ingilizceDers = md(`
İK dil testlerinde (ör. HRPeak dil testi) beceriler genellikle **kelime bilgisi, dil bilgisi (grammar), okuduğunu anlama ve dinleme** olarak ayrılır; sonuç **CEFR** düzeyine (A1–C2) göre raporlanır. İş başvurularında hedef genellikle **B1–B2** ve üstüdür. Bu derste her beceri için kısa yöntem ve örnek sorular var.

## Dil bilgisi: sık çıkan 8 konu
1. **Zamanlar:** present perfect (since/for), past perfect (iki geçmiş olaydan önce olan), future (will / going to)
2. **Koşul cümleleri:** 0 (genel doğru), 1 (gerçekçi), 2 (hayalî şimdiki), 3 (geçmişte gerçekleşmeyen)
3. **Edilgen çatı (passive):** be + V3
4. **Dolaylı anlatım (reported speech):** zaman bir adım geriye gider
5. **Gerund / infinitive:** suggest + V-ing, want + to V, look forward to + V-ing
6. **Edatlar (prepositions):** in / on / at ve sabit kalıplar (good at, interested in)
7. **Sıfat ve karşılaştırma:** -er than / more … than, the -est / the most …
8. **Belirteçler ve artikeller:** a / an / the

${orn("g1")}

${orn("g2")}

${orn("g3")}

${orn("g4")}

${orn("g5")}

${orn("g6")}

${orn("g7")}

${orn("g8")}

${orn("g9")}

${orn("g10")}

${orn("g11")}

${orn("g12")}

${orn("g13")}

${orn("g14")}

${orn("g15")}

${orn("g16")}

${orn("g17")}

${orn("g18")}

${orn("g19")}

## Kelime bilgisi ve iş İngilizcesi
- **Kolokasyon** (sabit eşleşme) çalış: make a decision, do a favour, take a break, run a meeting, meet a deadline, attend a meeting.
- **Phrasal verbs** (call off = iptal etmek, carry out = yürütmek, set up = kurmak, look into = incelemek, follow up = takip etmek).
- **Kelime türetme:** rely → reliable → reliability; manage → manager → management.
- **E-posta kalıpları:** *I am writing to apply for…*, *Please find the report attached.*, *I look forward to hearing from you.*, *Could you please confirm…?*

${orn("v1")}

${orn("v2")}

${orn("v3")}

${orn("v4")}

${orn("v5")}

${orn("v6")}

${orn("v7")}

${orn("v8")}

## Okuduğunu anlama (reading)
**Yöntem:** (1) Soruları önce oku, (2) metinde anahtar sözcüğü bul, (3) seçeneği **metindeki ifadeyle** doğrula (sayılar ve "all / some / only" ifadelerine dikkat).

${orn("r1")}

${orn("r2")}

${orn("r3")}

## Ek gramer alıştırmaları
${orn("h1")}

${orn("h2")}

${orn("h3")}

${orn("h4")}

${orn("h5")}

${orn("h6")}

${orn("h7")}

${orn("h8")}

${orn("h9")}

${orn("h10")}

${orn("h11")}

${orn("h12")}

${orn("h13")}

${orn("h14")}

${orn("h15")}

${orn("h16")}

${reveal("**Çözümlü örnek:** 'If she had studied harder, she ___ the exam.' hangi koşul tipidir, boşluğa ne gelir?", "Geçmişte gerçekleşmeyen durum → **3. tip koşul**: If + past perfect, would have + V3. Cevap: **would have passed**. Bakış: 'had studied' görürsen ana cümle 'would have + V3' olmalıdır.")}

${reveal("**Çözümlü örnek:** 'He has been working here ___ 2019.' / '... ___ five years.' boşluklara for/since nasıl yerleşir?", "**since 2019** (başlangıç noktası) / **for five years** (süre). Kural: tarihe/olaya bağlanıyorsa since, süre söylüyorsa for.")}

## Ek kelime ve iş İngilizcesi alıştırmaları
${orn("w1")}

${orn("w2")}

${orn("w3")}

${orn("w4")}

${orn("w5")}

${orn("w6")}

${orn("w7")}

${orn("w8")}

${orn("c1")}

${orn("c2")}

## İkinci okuma metni
> ${TEXT2}

${orn("r4")}

${orn("r5")}

${orn("r6")}

## Dinleme (listening) için not
Bu sitede sesli sınav yok; dinleme kısmı için günlük çalışma öner: 10–15 dakika kısa haber/podcast dinleyip **anahtar kelimeleri** not al, altyazıyı sonra kontrol et. Sınavda önce soruları oku, **sayılar, isimler, olumsuzlamalar** için dikkatli dinle.

## Sınav günü
- Bilmediğin kelimeyi atlamak yerine **bağlamdan** tahmin et; boş bırakma.
- Cevaplamadan önce **zaman ve özne** uyumunu kontrol et.
- Zaman yönetimi: dil bilgisi sorularına hızlı (≈ 30 sn), okuma metnine ayrı süre.
`);
