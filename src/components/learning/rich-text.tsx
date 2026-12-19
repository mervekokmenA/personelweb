import type { ReactNode } from "react";

/** Çözüm/açıklama metni için minik biçimlendirici: **kalın**, `kod`, satır sonları. HTML kabul etmez (düz metin → güvenli). */
export function RichText({ text, className = "" }: { text: string; className?: string }) {
  const lines = text.split("\n");
  return (
    <div className={`whitespace-pre-line ${className}`}>
      {lines.map((line, li) => (
        <span key={li} className="block">{inline(line)}</span>
      ))}
    </div>
  );
}

function inline(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index));
    const t = m[0];
    out.push(t.startsWith("**") ? <strong key={i++}>{t.slice(2, -2)}</strong> : <code key={i++} className="ag-code">{t.slice(1, -1)}</code>);
    last = m.index + t.length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

/**
 * Yanlış denemeden sonra gösterilecek ipucu: çözümün yalnızca İLK adımı. Cevabı açan satırlar ("Cevap:", "✗ …") dahil edilmez.
 * Çözüm biçimi yoksa (eski sorular) ilk cümle döner.
 */
export function solutionHint(explain: string): string {
  const lines = explain.split("\n").map((l) => l.trim()).filter(Boolean);
  const step = lines.find((l) => /^\d+\)/.test(l));
  if (step) return step;
  const first = lines.find((l) => !/^\*\*(Çözüm|Cevap)/.test(l) && !l.startsWith("✗")) ?? "";
  return first.split(/(?<=[.!?])\s/)[0] ?? first;
}
