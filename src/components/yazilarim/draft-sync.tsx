"use client";

import { useEffect } from "react";
import { saveWriting } from "@/app/yazilarim/actions";
import { activeEditors, clearDraft, isNetworkError, listDraftIds, loadDraft } from "@/lib/writing-drafts";

let running = false;
const conflicted = new Set<string>(); // sunucuda daha yeni sürümü olan taslaklar: yazı açılınca kullanıcıya sorulur

/** Çevrimdışıyken ya da sekme kapanırken kaydedilememiş yerel taslakları, bağlantı varken sunucuya gönderir. */
async function flushDrafts() {
  if (running || (typeof navigator !== "undefined" && navigator.onLine === false)) return;
  running = true;
  try {
    for (const id of listDraftIds()) {
      if (activeEditors.has(id) || conflicted.has(id)) continue; // açık editör kendi kaydını yönetir
      const d = loadDraft(id);
      if (!d) { clearDraft(id); continue; }
      try {
        const res = await saveWriting(id, d.input, d.baseUpdatedAt);
        if (res.ok || res.gone) clearDraft(id, d.at);
        else if (res.conflict) conflicted.add(id);
      } catch (e) {
        if (isNetworkError(e)) break; // bağlantı yok: sonra tekrar denenir
      }
    }
  } finally {
    running = false;
  }
}

export function DraftSync() {
  useEffect(() => {
    const t0 = setTimeout(() => void flushDrafts(), 3000);
    const onOnline = () => void flushDrafts();
    window.addEventListener("online", onOnline);
    const t = setInterval(() => void flushDrafts(), 30_000);
    return () => { clearTimeout(t0); window.removeEventListener("online", onOnline); clearInterval(t); };
  }, []);
  return null;
}
