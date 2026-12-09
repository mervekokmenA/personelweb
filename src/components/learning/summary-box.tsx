import type { ReactNode } from "react";

/** Başlangıçta KAPALI, istenince açılan özet kutusu (yerel <details>; betik gerektirmez). */
export function SummaryBox({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={`ag-panel ${className}`}>
      <details>
        <summary className="cursor-pointer text-sm font-medium">{title}</summary>
        <div className="mt-3 flex flex-col gap-2 text-sm">{children}</div>
      </details>
    </section>
  );
}

/** "Başlık — metin" satırları. */
export function DigestList({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="ag-ul flex list-disc flex-col gap-1.5 pl-5">
      {items.map((d, i) => (
        <li key={i}><strong>{d.title}:</strong> {d.text}</li>
      ))}
    </ul>
  );
}
