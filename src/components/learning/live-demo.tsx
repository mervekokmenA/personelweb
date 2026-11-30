"use client";

import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";

const BASE =
  "<!doctype html><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>" +
  "<style>*,*::before,*::after{box-sizing:border-box}body{margin:0;padding:14px;font:14px/1.5 system-ui,sans-serif;color:#1f2937;background:#fff}</style>";

/**
 * ```demo bloğu: HTML/CSS/JS örneği yalıtılmış (sandbox) bir çerçevede canlı çalışır ve DÜZENLENEBİLİR:
 * kodu değiştirdikçe sonuç anında güncellenir. Çerçeve kaynak kökeni olmadan çalışır (oturum verisine erişemez).
 */
export function LiveDemo({ code, height, caption }: { code: string; height?: number; caption?: string }) {
  const [src, setSrc] = useState(code);
  const [doc, setDoc] = useState(code);

  useEffect(() => {
    const t = setTimeout(() => setDoc(src), 450);
    return () => clearTimeout(t);
  }, [src]);

  const rows = Math.min(Math.max(src.split("\n").length + 1, 4), 18);
  return (
    <figure className="ag-figure">
      <iframe
        title={caption || "Canlı örnek"}
        sandbox="allow-scripts"
        srcDoc={BASE + doc}
        loading="lazy"
        className="w-full rounded-xl border border-black/10 bg-white"
        style={{ height: height ?? 200 }}
      />
      {caption && <figcaption>{caption}</figcaption>}
      <div className="flex items-center justify-between text-xs ag-muted">
        <span>✎ Kodu değiştir, sonuç anında güncellenir</span>
        <button type="button" className="inline-flex items-center gap-1 underline" onClick={() => setSrc(code)}>
          <RotateCcw size={12} /> Orijinale dön
        </button>
      </div>
      <textarea
        value={src}
        onChange={(e) => setSrc(e.target.value)}
        rows={rows}
        spellCheck={false}
        aria-label="Örnek kod"
        className="ag-editor"
      />
    </figure>
  );
}
