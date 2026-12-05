import type { SaveInput } from "@/app/yazilarim/actions";

/**
 * Yerel taslaklar: yazarken her değişiklik tarayıcıda (localStorage) yedeklenir; sunucuya kayıt başarılı olunca silinir.
 * İnternet gidince veya sekme kapanınca yazı kaybolmaz; bağlantı gelince otomatik gönderilir.
 */
export interface Draft {
  input: SaveInput;
  /** Taslağın dayandığı sunucu sürümü (updatedAt, ISO). Sunucuda daha yeni bir sürüm varsa taslak üzerine yazmaz. */
  baseUpdatedAt: string;
  /** Taslağın yazıldığı an (ms) */
  at: number;
}

const PREFIX = "writing-draft:";

/** Şu an açık olan editörler: kendi kaydını kendisi yönetir, arka plan senkronu bunlara dokunmaz. */
export const activeEditors = new Set<string>();

export function saveDraft(id: string, draft: Draft): boolean {
  try { localStorage.setItem(PREFIX + id, JSON.stringify(draft)); return true; } catch { return false; } // kota dolu / depolama kapalı
}

export function loadDraft(id: string): Draft | null {
  try {
    const raw = localStorage.getItem(PREFIX + id);
    if (!raw) return null;
    const d = JSON.parse(raw) as Draft;
    return d && typeof d.input?.content === "string" ? d : null;
  } catch { return null; }
}

/** `at` verilirse yalnızca o taslak hâlâ güncel ise siler (silme sırasında yeni bir taslak yazıldıysa dokunmaz). */
export function clearDraft(id: string, at?: number) {
  try {
    if (at !== undefined && loadDraft(id)?.at !== at) return;
    localStorage.removeItem(PREFIX + id);
  } catch { /* yok say */ }
}

export function listDraftIds(): string[] {
  try {
    const ids: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(PREFIX)) ids.push(k.slice(PREFIX.length));
    }
    return ids;
  } catch { return []; }
}

/** Bağlantı hatası mı (çevrimdışı, sunucuya ulaşılamadı) — doğrulama hatalarından ayırmak için. */
export function isNetworkError(e: unknown): boolean {
  if (typeof navigator !== "undefined" && navigator.onLine === false) return true;
  const msg = e instanceof Error ? e.message : String(e);
  return /failed to fetch|networkerror|load failed|network request failed|fetch failed|timeout|aborted/i.test(msg);
}
