import Link from "next/link";
import { PenLine, Plus, FileText } from "lucide-react";
import { prisma, hasDatabaseUrl } from "@/lib/prisma";
import { DbSetupNotice } from "@/components/ui/db-setup-notice";
import { DeleteButton } from "@/components/ui/delete-button";
import { GOAL_LABELS, htmlToPlainText, pageSizeOf } from "@/lib/writing";
import { createWriting, deleteWriting } from "./actions";

export const dynamic = "force-dynamic";

const fmt = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Istanbul" });

export default async function YazilarimPage() {
  if (!hasDatabaseUrl) {
    return (
      <div className="flex flex-col gap-6">
        <h1 className="text-2xl font-semibold">Yazılarım</h1>
        <DbSetupNotice />
      </div>
    );
  }
  const writings = await prisma.writing.findMany({ orderBy: { updatedAt: "desc" } });
  const totals = writings.reduce((a, w) => ({ pages: a.pages + w.pages, words: a.words + w.words }), { pages: 0, words: 0 });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-semibold"><PenLine size={22} /> Yazılarım</h1>
          <p className="text-sm text-muted">
            {writings.length > 0 ? `${writings.length} yazı · toplam ${totals.pages} sayfa · ${totals.words.toLocaleString("tr-TR")} kelime` : "Henüz yazı yok."}
          </p>
        </div>
        <form action={createWriting}>
          <button className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2 text-sm font-medium text-white hover:bg-black/80">
            <Plus size={16} /> Yeni yazı
          </button>
        </form>
      </div>

      {writings.length === 0 ? (
        <div className="card flex flex-col items-center gap-3 p-10 text-center">
          <FileText size={32} className="text-muted" />
          <p className="text-sm text-muted">İlk yazını oluştur: başlık, sayfa boyutu ve zengin metin alanıyla yaz; sayfa ve cümle sayısı otomatik hesaplanır.</p>
        </div>
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {writings.map((w) => {
            const snippet = htmlToPlainText(w.content).replace(/\s+/g, " ").slice(0, 180);
            return (
              <li key={w.id} className="card flex flex-col gap-2 p-4">
                <div className="flex items-start justify-between gap-2">
                  <Link href={`/yazilarim/${w.id}`} className="min-w-0 flex-1">
                    <h2 className="truncate text-lg font-semibold hover:underline">{w.title.trim() || "Başlıksız yazı"}</h2>
                  </Link>
                  <DeleteButton action={deleteWriting} hidden={{ id: w.id }} label="Yazıyı sil" />
                </div>
                <Link href={`/yazilarim/${w.id}`} className="text-sm text-muted">
                  {snippet || "Boş yazı — açıp yazmaya başla."}
                  {snippet.length >= 180 && "…"}
                </Link>
                <div className="mt-auto flex flex-wrap gap-x-3 gap-y-1 pt-1 text-xs text-muted">
                  <span><strong className="text-foreground">{w.pages}</strong> sayfa ({pageSizeOf(w.pageSize).id})</span>
                  <span><strong className="text-foreground">{w.sentences}</strong> cümle</span>
                  <span><strong className="text-foreground">{w.words}</strong> kelime</span>
                  {w.goalType && w.goalValue > 0 && (() => {
                    const cur = w.goalType === "pages" ? w.pages : w.goalType === "sentences" ? w.sentences : w.words;
                    return <span className={cur >= w.goalValue ? "font-medium text-emerald-700" : ""}>Hedef: {Math.min(cur, w.goalValue)}/{w.goalValue} {GOAL_LABELS[w.goalType]}{cur >= w.goalValue ? " ✓" : ""}</span>;
                  })()}
                  <span className="ml-auto">{fmt.format(w.updatedAt)}</span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
