export interface HomeSection { id: string; label: string; half?: boolean }

/** Ana sayfadaki düzenlenebilir bölümler (varsayılan sıra). `half`: yan yana iki bölüm yarım genişlikte yerleşir. */
export const HOME_SECTIONS: HomeSection[] = [
  { id: "reading", label: "Kitap okuma borcu", half: true },
  { id: "routine", label: "Rutinim", half: true },
  { id: "daily", label: "Günlük işler", half: true },
  { id: "moon", label: "Bu haftanın Ay takvimi" },
  { id: "learning", label: "Kendi Eğitimlerim" },
  { id: "lang", label: "Yabancı Dil" },
  { id: "shortcuts", label: "Kısayol kartları" },
  { id: "trend", label: "Günlük tamamlanma grafiği" },
  { id: "habits", label: "Alışkanlık hedefleri" },
];

export interface HomeLayout { order: string[]; hidden: string[] }
export const HOME_LAYOUT_KEY = "settings:homeLayout";

/**
 * Kayıtlı düzeni bilinen bölümlerle birleştirir: bilinmeyenler atılır; kayıtta olmayan yeni bölümler
 * varsayılan sıradaki bir önceki bölümün hemen arkasına eklenir (böylece yeni kutu, komşusunun yanında çıkar).
 */
export function resolveHomeLayout(saved?: Partial<HomeLayout> | null): { order: string[]; hidden: Set<string> } {
  const known = new Set(HOME_SECTIONS.map((s) => s.id));
  const order = (saved?.order ?? []).filter((id) => known.has(id));
  HOME_SECTIONS.forEach((s, i) => {
    if (order.includes(s.id)) return;
    const prev = i > 0 ? HOME_SECTIONS[i - 1].id : null;
    const at = prev ? order.indexOf(prev) : -1;
    if (at >= 0) order.splice(at + 1, 0, s.id);
    else if (i === 0) order.unshift(s.id);
    else order.push(s.id);
  });
  return { order, hidden: new Set((saved?.hidden ?? []).filter((id) => known.has(id))) };
}
