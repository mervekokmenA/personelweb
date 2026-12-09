/**
 * Kaynak PDF'nin (kullanıcının "Lirvian notları" kitabı) astroloji bölümünü başlıklarına göre parçalar.
 * Saf işlevdir; metin veritabanından (kitap bölümleri) gelir, depoda tutulmaz.
 */

export interface AstroSection { key: string; title: string; text: string }

/** Sırayla: [anahtar, görünen başlık, metindeki başlangıç ifadesi]. */
const MARKERS: [string, string, string][] = [
  ["temel", "11. Temel astroloji bilgileri", "11. Temel astroloji bilgileri"],
  ["zodyak", "Zodyak Burçları (Tavır ve Enerji Türü)", "1. Zodyak Burçları"],
  ["gezegenler", "Gezegenler ve Işıklar (Arketipler ve Aktörler)", "2. Gezegenler ve Işıklar"],
  ["evler", "Astrolojik Evler (Deneyim Alanları ve Sahne)", "3. Astrolojik Evler"],
  ["acilar", "Açılar (Geometrik Dinamikler ve Enerji Akışı)", "4. Açılar"],
  ["major", "Majör Göstergeler (Büyük Üçlü)", "5. Majör Göstergeler"],
  ["ezoterik", "12. Ezoterik astroloji", "12. Ezoterik astroloji"],
  ["isiklar", "Işıkların ve Yükselenin Dönüşümü", "Işıkların ve Yükselenin Dönüşümü"],
  ["yedi", "Yedi Işın (The Seven Rays) Doktrini", "Yedi Işın (The Seven Rays) Doktrini"],
  ["yonet", "Ezoterik Gezegen Yöneticilikleri", "Ezoterik Gezegen Yöneticilikleri"],
  ["hac", "Üç Evrimsel Haç", "Üç Evrimsel Haç"],
  ["okult", "13. Okült astroloji, Ay ve ritüel zamanları", "13. Okült astroloji, ay ile ilgili bilgiler, ritüel zamanları saatlerini hesaplama"],
  ["ayhuni", "Okült Astroloji ve Ay'ın Kozmik Huni İşlevi", "Okült Astroloji ve Ay'ın Kozmik Huni İşlevi"],
  ["fazlar", "Ay Fazlarının Majikal Nitelikleri", "Ay Fazlarının Majikal Nitelikleri"],
  ["konak", "28 Ay Konağı (Mansiones Lunae)", "28 Ay Konağı"],
  ["saat", "Majikal Zamanlama: Gezegen Saatleri ve Keldani Sırası", "Majikal Zamanlama: Gezegen Saatleri ve Keldani Sırası"],
  ["voc", "Boşluktaki Ay (Void of Course Moon)", "Boşluktaki Ay"],
];
const END_MARK = "14. Eter";

/** PDF'den çıkan düz metni Markdown'a yaklaştırır: madde işaretleri satıra, başlık kalın. */
export function tidy(text: string, heading: string): string {
  let t = text.replace(/[​‌‍]/g, "");
  t = t.replace(/\s*[●○▪•]\s+/g, "\n- ").replace(/\s+(\d{1,2})\.\s+(?=[A-ZÇĞİÖŞÜ])/g, "\n$1. ");
  t = t.replace(/\n{3,}/g, "\n\n").trim();
  // başlangıçtaki başlığı ayrı satıra al
  const i = t.indexOf(heading);
  if (i === 0) t = `**${heading}**\n\n${t.slice(heading.length).trim()}`;
  return t;
}

/** Metindeki bölümleri anahtara göre döndürür; bulunamayanlar atlanır. "tum-temel" = 11. bölümün tamamı. */
export function extractAstroSections(source: string): Record<string, AstroSection> {
  const found = MARKERS
    .map(([key, title, needle]) => ({ key, title, needle, pos: source.indexOf(needle) }))
    .filter((m) => m.pos >= 0)
    .sort((a, b) => a.pos - b.pos);
  const endPos = source.indexOf(END_MARK, found.length ? found[0].pos : 0);
  const out: Record<string, AstroSection> = {};
  found.forEach((m, i) => {
    const next = found[i + 1]?.pos ?? (endPos > m.pos ? endPos : source.length);
    const raw = source.slice(m.pos, next);
    if (raw.trim().length > 20) out[m.key] = { key: m.key, title: m.title, text: tidy(raw, m.needle) };
  });
  const t0 = found.find((m) => m.key === "temel");
  const e0 = found.find((m) => m.key === "ezoterik");
  if (t0 && e0 && e0.pos > t0.pos) {
    out["tum-temel"] = { key: "tum-temel", title: "11. Temel astroloji bilgileri (bölümün tamamı)", text: tidy(source.slice(t0.pos, e0.pos), "11. Temel astroloji bilgileri") };
  }
  return out;
}
