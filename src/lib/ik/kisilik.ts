/**
 * Kişilik envanteri denemesi: Büyük Beşli (Big Five) faktör işaretleyicileri.
 * Maddeler, kamuya açık IPIP (International Personality Item Pool) madde havuzundan Türkçeye serbest uyarlanmıştır.
 * Klinik ya da resmî bir ölçek değildir; yalnızca format alıştırması ve kendini tanıma amaçlıdır.
 */
export type Factor = "E" | "A" | "C" | "N" | "O";

export const FACTORS: { id: Factor; name: string; high: string; mid: string; low: string; work: string }[] = [
  { id: "E", name: "Dışadönüklük", high: "Sosyal, enerjik, konuşkan; insanların arasında beslenirsin.", mid: "Duruma göre hem sosyal hem içe dönük olabilirsin.", low: "Sakin, içe dönük; yalnız ya da küçük grupta çalışmayı seversin.", work: "Müşteri/paydaş iletişimi, sunum, ekip koordinasyonu için enerji ya da sakin bir odak tarzı gösterir." },
  { id: "A", name: "Uyumluluk", high: "İşbirlikçi, empatik, güven veren bir yaklaşım.", mid: "Hem destekleyici hem açık sözlü olabilirsin.", low: "Doğrudan, rekabetçi ve mesafeli; fikrini açıkça savunursun.", work: "Ekip çalışması, çatışma çözme, müşteri ilişkilerinde yaklaşım tarzını gösterir." },
  { id: "C", name: "Sorumluluk", high: "Planlı, düzenli, hedef odaklı; güvenilirsin.", mid: "Düzen ve esneklik arasında dengelisin.", low: "Esnek ve spontane; ayrıntı ve düzende gevşek olabilirsin.", work: "Teslim tarihine uyum, ayrıntı takibi ve kalite için en sık aranan faktörlerden biridir." },
  { id: "N", name: "Duygusal dengesizlik (nörotizm)", high: "Stres ve kaygıyı daha yoğun yaşarsın; hassassın.", mid: "Stresle çoğunlukla baş edersin, bazen zorlanırsın.", low: "Sakin, dayanıklı; baskı altında dengeli kalırsın.", work: "Yüksek puan zararlı değildir; ama yoğun baskılı rollerde destek ve rutin önemli olabilir. Düşük puan baskı altında sakinliği gösterir." },
  { id: "O", name: "Deneyime açıklık", high: "Meraklı, yaratıcı, yeni fikirlere açık.", mid: "Yenilik ve alışılmış yöntemler arasında dengelisin.", low: "Pratik, somut ve alıştığın yöntemi tercih edersin.", work: "Analiz, problem çözme ve yenilik gerektiren rollerde merak ve soyut düşünme önemlidir." },
];

export interface Item { id: string; factor: Factor; text: string; reversed: boolean }

const RAW: Record<Factor, [string, boolean][]> = {
  E: [["Toplantılarda ve sosyal ortamlarda ortamı canlandıran kişiyim.", false], ["Fazla konuşmam.", true], ["İnsanların arasında rahat hissederim.", false], ["Arka planda kalmayı tercih ederim.", true], ["Sohbeti ben başlatırım.", false], ["Söyleyecek pek şeyim olmaz.", true], ["Birçok farklı insanla konuşurum.", false], ["Dikkat çekmekten hoşlanmam.", true], ["Dikkatin üzerimde olmasının bir sakıncası yok.", false], ["Yabancıların yanında sessiz olurum.", true]],
  A: [["Başkalarına karşı pek ilgi duymam.", true], ["İnsanlara ilgi duyarım.", false], ["İnsanlara kırıcı sözler söylerim.", true], ["Başkalarının duygularını anlar, onlarla empati kurarım.", false], ["Başkalarının sorunlarıyla ilgilenmem.", true], ["Yumuşak kalpliyim.", false], ["Gerçekte başkalarıyla ilgilenmem.", true], ["Başkaları için zaman ayırırım.", false], ["Başkalarının duygularını hissederim.", false], ["İnsanların kendini rahat hissetmesini sağlarım.", false]],
  C: [["Her zaman hazırlıklı olurum.", false], ["Eşyalarımı ortalıkta bırakırım.", true], ["Ayrıntılara dikkat ederim.", false], ["İşleri karıştırır, ortalığı dağıtırım.", true], ["Yapılacak işleri hemen bitiririm.", false], ["Eşyaları yerine koymayı sık unuturum.", true], ["Düzeni severim.", false], ["Görevlerimden kaçınırım.", true], ["Bir programa göre çalışırım.", false], ["İşimde titizimdir.", false]],
  N: [["Kolayca strese girerim.", false], ["Çoğu zaman rahatımdır.", true], ["Bir şeyler için endişelenirim.", false], ["Nadiren keyifsiz hissederim.", true], ["Kolay rahatsız olurum.", false], ["Çabuk üzülürüm.", false], ["Ruh halim çok değişir.", false], ["Sık sık ruh hali dalgalanmaları yaşarım.", false], ["Çabuk sinirlenirim.", false], ["Sık sık keyifsiz hissederim.", false]],
  O: [["Zengin bir kelime dağarcığım var.", false], ["Soyut fikirleri anlamakta zorlanırım.", true], ["Canlı bir hayal gücüm var.", false], ["Soyut fikirlerle ilgilenmem.", true], ["Harika fikirlerim olur.", false], ["İyi bir hayal gücüm yok.", true], ["Şeyleri çabuk kavrarım.", false], ["Zor sözcükler kullanırım.", false], ["Olaylar üzerine düşünerek zaman geçiririm.", false], ["Fikirlerle doluyumdur.", false]],
};

/** Faktörler iç içe sıralanır (alıştırma gerçek envanterlerde olduğu gibi konu atlayarak ilerler): 5 sayfa × 10 madde. */
export const ITEMS: Item[] = Array.from({ length: 10 }, (_, k) => (Object.keys(RAW) as Factor[]).map((f) => ({ id: `${f}${k + 1}`, factor: f, text: RAW[f][k][0], reversed: RAW[f][k][1] }))).flat();

/** Aynı konuyu farklı sözcüklerle soran maddeler: tutarlılık göstergesi için. */
const PAIRS: [string, string][] = [["E2", "E6"], ["A5", "A7"], ["C2", "C6"], ["N5", "N6"], ["O2", "O4"]];

export const SCALE = ["Hiç katılmıyorum", "Katılmıyorum", "Kararsızım", "Katılıyorum", "Tamamen katılıyorum"] as const;

export interface FactorResult { id: Factor; percent: number; level: "yüksek" | "orta" | "düşük" }
export interface Result { factors: FactorResult[]; consistency: { gap: number; ok: boolean }; answered: number }

/** Yanıtlar: madde sırasına göre 1–5 (boş = null). Her faktör 10 madde: ters maddeler 6 − x, yüzde = (toplam − 10) ÷ 40. */
export function score(answers: (number | null)[]): Result {
  const byId = new Map(ITEMS.map((it, i) => [it.id, answers[i]]));
  const factors = (Object.keys(RAW) as Factor[]).map((f) => {
    const its = ITEMS.filter((i) => i.factor === f);
    const sum = its.reduce((s, it) => {
      const a = byId.get(it.id);
      const v = a == null ? 3 : it.reversed ? 6 - a : a;
      return s + v;
    }, 0);
    const percent = Math.round(((sum - 10) / 40) * 100);
    return { id: f, percent, level: percent >= 62 ? ("yüksek" as const) : percent <= 38 ? ("düşük" as const) : ("orta" as const) };
  });
  // Eşleşen maddeler aynı yönde (ikisi de ters) olduğu için ham yanıtların birbirine yakın olması beklenir.
  const gaps = PAIRS.flatMap(([a, b]) => { const x = byId.get(a), y = byId.get(b); return x != null && y != null ? [Math.abs(x - y)] : []; });
  const gap = gaps.length ? gaps.reduce((s, g) => s + g, 0) / gaps.length : 0;
  return { factors, consistency: { gap: Math.round(gap * 10) / 10, ok: gap < 1.6 }, answered: answers.filter((a) => a != null).length };
}
