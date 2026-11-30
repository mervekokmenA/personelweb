"use client";

import { useFormStatus } from "react-dom";
import { Plus } from "lucide-react";

/** Gönderim sürerken kapanır: yavaş yanıtta ikinci kez basılıp yinelenen yazı oluşmasın. */
export function NewWritingButton() {
  const { pending } = useFormStatus();
  return (
    <button disabled={pending} className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2 text-sm font-medium text-white hover:bg-black/80 disabled:opacity-60">
      <Plus size={16} /> {pending ? "Açılıyor…" : "Yeni yazı"}
    </button>
  );
}
