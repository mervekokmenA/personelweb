"use client";

import { useState } from "react";
import { countWords, splitSentences } from "@/lib/writing";

/** Sayaç kontrolü: yapıştırılan metni, sayaçla aynı kurallarla cümlelere böler ve sırayla numaralandırır. */
export function CounterCheck() {
  const [text, setText] = useState("");
  const sentences = splitSentences(text);

  return (
    <div className="flex flex-col gap-4">
      <label className="flex flex-col gap-2 text-sm">
        <span className="font-medium">Kontrol edilecek yazıyı yapıştır</span>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
          placeholder="Metni buraya yapıştır…"
          className="w-full resize-y rounded-xl border border-black/10 bg-white p-3 text-sm leading-relaxed outline-none focus:border-black/40"
        />
      </label>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm" aria-live="polite">
        <span><strong className="text-lg">{sentences.length}</strong> cümle</span>
        <span className="text-muted">{countWords(text).toLocaleString("tr-TR")} kelime</span>
        {text && <button type="button" onClick={() => setText("")} className="ml-auto text-xs text-muted underline hover:text-foreground">Temizle</button>}
      </div>

      {sentences.length > 0 && (
        <ol className="flex flex-col divide-y divide-black/5 rounded-xl border border-black/10 bg-white">
          {sentences.map((s, i) => (
            <li key={i} className="flex gap-3 px-3 py-2 text-sm leading-relaxed">
              <span className="w-8 shrink-0 text-right tabular-nums text-muted">{i + 1}.</span>
              <span className="min-w-0 flex-1 whitespace-pre-line break-words">{s}</span>
            </li>
          ))}
        </ol>
      )}
      {text.trim() && sentences.length === 0 && <p className="text-sm text-muted">Cümle bulunamadı.</p>}
    </div>
  );
}
