import Link from "next/link";
import { Markdown } from "./markdown";
import { getPdfSections } from "@/lib/learning/astro-source";
import sources from "@/data/learning/astrology-sources.json";

interface SourceEntry { pdf?: string[]; notes?: string; links?: { t: string; u: string }[] }
const DATA = sources as unknown as Record<string, SourceEntry>;

function safeUrl(u: string): string | null {
  return /^https?:\/\//.test(u) || /^\/kendi-egitimlerim\//.test(u) ? u : null;
}

/** "Kaynak okuma"da anılan bilgileri sitede verir: kaynak PDF bölümleri (giriş korumalı kitap), Türkçe kaynak notları ve bağlantılar. */
export async function AstroReadings({ n }: { n: number }) {
  const entry = DATA[String(n)];
  if (!entry) return null;
  const { sections, locked } = await getPdfSections(entry.pdf ?? []);
  const links = (entry.links ?? []).filter((l) => safeUrl(l.u));

  return (
    <div className="flex flex-col gap-4">
      {entry.notes && (
        <details open className="ag-iblock">
          <summary className="cursor-pointer text-sm font-medium">Kaynaklarda öne çıkanlar (Türkçe özet)</summary>
          <div className="mt-3"><Markdown source={entry.notes} /></div>
          <p className="mt-3 text-xs ag-muted">Bu bölüm, anılan yazarların yaklaşımlarının kendi cümlelerimizle yapılmış özetidir; kitaplardan birebir alıntı ya da çeviri değildir. Ayrıntı için aşağıdaki bağlantılara bak.</p>
        </details>
      )}
      {sections.map((s) => (
        <details key={s.key} open className="ag-iblock">
          <summary className="cursor-pointer text-sm font-medium">Kaynak PDF bölümü: {s.title}</summary>
          <div className="mt-3"><Markdown source={s.text} /></div>
        </details>
      ))}
      {locked && (entry.pdf?.length ?? 0) > 0 && (
        <p className="text-xs ag-muted">Kaynak PDF bölümü yalnızca giriş korumalı sitede gösterilir.</p>
      )}
      {links.length > 0 && (
        <div className="ag-iblock">
          <p className="mb-2 text-sm font-medium">Çevrimiçi okuma / daha fazlası</p>
          <ul className="ag-ul flex list-disc flex-col gap-1 pl-5 text-sm">
            {links.map((l, i) => (
              <li key={i}>
                {l.u.startsWith("/") ? (
                  <Link href={l.u} className="underline">{l.t} <span className="ag-muted">(sitede)</span></Link>
                ) : (
                  <a href={safeUrl(l.u)!} target="_blank" rel="noreferrer noopener" className="underline">{l.t}</a>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
