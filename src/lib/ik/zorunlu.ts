/**
 * Kişilik envanteri — Form B: zorunlu seçim.
 * Aday her çiftte kendisini daha çok tanımlayan ifadeyi seçer; doğru/yanlış yoktur.
 * Her ifade tek bir Büyük Beşli faktörünün yüksek ucunu anlatır (kendi yazdığımız, iş bağlamlı ifadeler).
 */
import { FACTORS, type Factor } from "./kisilik";

const STATEMENTS: Record<Factor, string[]> = {
  E: [
    "Yeni bir ekibe girince ilk günden insanlarla sohbet etmeye başlarım.",
    "Toplantılarda fikrimi sesli söylemeyi, sessiz kalmaya tercih ederim.",
    "Gün boyu insanlarla birlikte çalışmak bana enerji verir.",
    "Tanımadığım biriyle tanışmak için ilk adımı ben atarım.",
    "Sunum yapmak ya da söz almak beni heyecanlandırır, rahatsız etmez.",
    "İş arkadaşlarımla öğle yemeğine çıkmayı severim.",
    "Kalabalık bir ortamda kendimi rahat ve enerjik hissederim.",
    "Bir konu tartışılırken çoğunlukla konuşmayı ben başlatırım.",
    "Takımda ortamı hareketlendiren kişi olurum.",
    "Bir konuyu yazışmak yerine yüz yüze konuşarak çözmeyi tercih ederim.",
    "Yeni insanlarla ağ kurmak (networking) benim için kolaydır.",
    "Birlikte beyin fırtınası yapmak, tek başıma düşünmekten daha verimli gelir.",
  ],
  A: [
    "Bir iş arkadaşım zorlanıyorsa kendi işimi bırakıp yardım ederim.",
    "Anlaşmazlıkta çoğunlukla ortak bir orta yol ararım.",
    "Başkalarının fikri benimkine uymasa bile saygıyla dinlerim.",
    "Ekibin uyumu bozulmasın diye bazen kendi isteğimden vazgeçerim.",
    "İnsanların duygularını ses tonundan kolayca fark ederim.",
    "Eleştirimi nazik ve yapıcı bir dille iletirim.",
    "Başkalarının başarısına içtenlikle sevinirim.",
    "Karşımdakine önce iyi niyet varsayarak yaklaşırım.",
    "Zor bir müşteriye bile sabırlı ve anlayışlı davranırım.",
    "İş paylaşırken herkesin görüşünü almaya özen gösteririm.",
    "Yeni gelen birine ortama alışması için kendiliğimden destek olurum.",
    "Gerginlik çıktığında ortamı yumuşatmaya çalışırım.",
  ],
  C: [
    "Bir işe başlamadan önce yapılacakları listelerim.",
    "Verdiğim sözü ve teslim tarihini tutarım.",
    "Çalışma alanımı ve dosyalarımı düzenli tutarım.",
    "İşi teslim etmeden önce ayrıntıları bir kez daha kontrol ederim.",
    "Dikkatim dağılsa da hedefi bitirene kadar işe dönerim.",
    "Günümü önceden planlar, plana büyük ölçüde uyarım.",
    "Başladığım işi yarım bırakmam.",
    "Zamanımı önceliklere göre kullanırım.",
    "Toplantıya hazırlıklı gelir, notlarımı önceden çıkarırım.",
    "Hata yapma ihtimaline karşı işimi iki kez gözden geçiririm.",
    "Kendime net haftalık hedefler koyarım.",
    "Küçük bir iş bile olsa özenle ve eksiksiz yaparım.",
  ],
  N: [
    "Önemli bir teslim öncesi içimde belirgin bir gerginlik hissederim.",
    "Eleştirilince bunu uzun süre aklımdan çıkaramam.",
    "Beklenmedik değişiklikler beni kolayca tedirgin eder.",
    "Hata yapınca kendime çok kızarım.",
    "Zor bir günün ardından işi eve taşır, düşünmeye devam ederim.",
    "Belirsiz durumlarda aklıma önce kötü senaryolar gelir.",
    "Baskı altında ruh halim hızla değişebilir.",
    "Başkalarının beni nasıl değerlendirdiği konusunda endişelenirim.",
    "Yoğun dönemlerde uykum kolayca bozulur.",
    "Beklenmedik bir soru karşısında heyecanlanıp bocalayabilirim.",
    "İşler ters gidince moralim bir süre bozuk kalır.",
    "Önemli bir karar öncesinde defalarca tereddüt ederim.",
  ],
  O: [
    "Yeni bir yöntem ya da araç öğrenmek için can atarım.",
    "Bir sorunu alışılmadık yollarla çözmeyi denemeyi severim.",
    "Soyut ve kuramsal konular üzerinde düşünmek hoşuma gider.",
    "Farklı alanlardan fikirleri birleştirmeyi severim.",
    "Rutin bir işi daha iyi yapmanın yeni yollarını ararım.",
    "Sanat, kitap ve yeni fikirlerle ilgilenirim.",
    "Bilmediğim bir konuyu merakla araştırırım.",
    "\"Neden böyle?\" diye sorup varsayımları sorgularım.",
    "Değişen iş ve teknolojilere hızla uyum sağlamaktan hoşlanırım.",
    "Hayal gücümü kullanıp yeni fikirler üretmeyi severim.",
    "Farklı kültür ve bakış açılarından öğrenmekten keyif alırım.",
    "Denenmemiş bir yaklaşımı denemek bana cazip gelir.",
  ],
};

export interface Choice { text: string; factor: Factor }
export interface Pair { id: number; a: Choice; b: Choice }

const ORDER: Factor[] = ["E", "A", "C", "N", "O"];
const SPREAD = [0, 5, 1, 6, 2, 7, 3, 8, 4, 9];

function build(): Pair[] {
  const combos: [Factor, Factor][] = [];
  for (let i = 0; i < ORDER.length; i++) for (let j = i + 1; j < ORDER.length; j++) combos.push([ORDER[i], ORDER[j]]);
  const out: Pair[] = [];
  for (let r = 0; r < 3; r++) {
    const used: Record<Factor, number> = { E: 0, A: 0, C: 0, N: 0, O: 0 };
    const round = combos.map(([f1, f2], c) => {
      const x: Choice = { factor: f1, text: STATEMENTS[f1][r * 4 + used[f1]++] };
      const y: Choice = { factor: f2, text: STATEMENTS[f2][r * 4 + used[f2]++] };
      return (r + c) % 2 ? { a: y, b: x } : { a: x, b: y };
    });
    for (const c of SPREAD) out.push({ id: out.length, ...round[c] });
  }
  return out;
}

export const PAIRS_B: Pair[] = build();
export const PER_FACTOR = 12; // her faktör 30 çiftin 12'sinde yer alır

export interface ForcedResult { factors: { id: Factor; chosen: number; percent: number; level: "yüksek" | "orta" | "düşük" }[]; answered: number }

/** Seçimler: çift sırasına göre 0 (a) / 1 (b) / null. Yüzde = seçilen ifade sayısı ÷ 12. */
export function scoreForced(picks: (0 | 1 | null)[]): ForcedResult {
  const count: Record<Factor, number> = { E: 0, A: 0, C: 0, N: 0, O: 0 };
  PAIRS_B.forEach((p, i) => {
    const v = picks[i];
    if (v === 0) count[p.a.factor]++;
    else if (v === 1) count[p.b.factor]++;
  });
  const factors = FACTORS.map((f) => {
    const percent = Math.round((count[f.id] / PER_FACTOR) * 100);
    return { id: f.id, chosen: count[f.id], percent, level: percent >= 62 ? ("yüksek" as const) : percent <= 38 ? ("düşük" as const) : ("orta" as const) };
  });
  return { factors, answered: picks.filter((p) => p !== null).length };
}
