"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { resetQuiz } from "@/app/kendi-egitimlerim/actions";

/**
 * Tek bir konu denemesini sıfırlar: kayıtlı puanlar, o denemenin yanlış kayıtları ve bu tarayıcıdaki yarım çözüm taslağı silinir.
 * Diğer denemelere ve derslere dokunmaz.
 */
export function QuizResetButton({ unitKey, hardReload = false, label }: { unitKey: string; hardReload?: boolean; label?: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [msg, setMsg] = useState<string | null>(null);

  function reset() {
    if (!confirm("Bu konu denemesinin kayıtlı puanları ve yanlış kayıtları silinecek (taslak çözümün de temizlenir). Diğer denemelere dokunulmaz. Sıfırlansın mı?")) return;
    setMsg(null);
    startTransition(async () => {
      const res = await resetQuiz(unitKey);
      if (!res.ok) { setMsg(res.error ?? "Sıfırlanamadı."); return; }
      try {
        const prefix = `ag-quiz-draft:${unitKey}:`;
        for (let i = localStorage.length - 1; i >= 0; i--) {
          const k = localStorage.key(i);
          if (k && k.startsWith(prefix)) localStorage.removeItem(k);
        }
      } catch { /* depolama kapalıysa sessizce geç */ }
      setMsg("Sıfırlandı.");
      if (hardReload) window.location.reload();
      else router.refresh();
    });
  }

  return (
    <span className="inline-flex items-center gap-1.5">
      <button
        type="button"
        onClick={reset}
        disabled={pending}
        title="Bu konu denemesini sıfırla (puanlar, yanlışlar, taslak)"
        aria-label={label ?? "Bu konu denemesini sıfırla"}
        className="inline-flex items-center gap-1 rounded-full border border-black/15 bg-white px-2 py-1 text-xs hover:bg-black/5 disabled:opacity-50"
      >
        <RotateCcw size={12} /> {label ?? "Sıfırla"}
      </button>
      {msg && <span role="status" className="text-xs ag-muted">{msg}</span>}
    </span>
  );
}
