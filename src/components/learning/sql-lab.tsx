"use client";

import { useEffect, useRef, useState } from "react";
import { Check, X, Lightbulb, Play, RotateCcw, Eye, Loader2, Database } from "lucide-react";
import type { SqlLabData } from "@/lib/learning/blocks";
import { useLessonState } from "./lesson-state";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Row = Record<string, unknown>;
interface Res { fields: string[]; rows: Row[] }

const cell = (v: unknown) => (v === null || v === undefined ? "NULL" : typeof v === "object" ? JSON.stringify(v) : String(v));

/** Sonuç kümesi karşılaştırma anahtarı: sütun sayısı + satırlar (sıra önemsizse sıralanır). */
function signature(r: Res, ordered: boolean): string {
  const rows = r.rows.map((row) => r.fields.map((f) => cell(row[f]).replace(/\.0+$/, "")).join("\u0001"));
  if (!ordered) rows.sort();
  return r.fields.length + "|" + rows.join("\u0002");
}

async function createDb(setup: string): Promise<any> {
  const { PGlite } = await import("@electric-sql/pglite");
  const db = new PGlite();
  await db.waitReady;
  await db.exec(setup);
  return db;
}

/** İzole çalıştır: kullanıcı SQL'i bir işlem içinde yürütülür ve geri alınır (veri bozulmaz). */
async function execute(db: any, sql: string): Promise<Res> {
  let result: Res = { fields: [], rows: [] };
  await db.transaction(async (tx: any) => {
    const out = await tx.exec(sql);
    const last = [...out].reverse().find((r: any) => r.fields && r.fields.length > 0) ?? out[out.length - 1];
    if (last) result = { fields: (last.fields ?? []).map((f: any) => f.name), rows: last.rows ?? [] };
    await tx.rollback();
  });
  return result;
}

export function SqlLabBlock({ id, data }: { id: string; data: SqlLabData }) {
  const { items, report } = useLessonState();
  const saved = items[id];
  const [sql, setSql] = useState(saved?.code ?? "");
  const [res, setRes] = useState<Res | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [verdict, setVerdict] = useState<null | { ok: boolean; msg: string }>(null);
  const [busy, setBusy] = useState(false);
  const [hint, setHint] = useState(false);
  const [sol, setSol] = useState(false);
  const [tries, setTries] = useState(saved?.tries ?? 0);
  const dbRef = useRef<any>(null);

  useEffect(() => () => { void dbRef.current?.close?.(); dbRef.current = null; }, []);

  async function run() {
    if (!sql.trim()) return;
    setBusy(true);
    setErr(null);
    setVerdict(null);
    try {
      if (!dbRef.current) dbRef.current = await createDb(data.setup);
      const db = dbRef.current;
      const mine = await execute(db, sql);
      setRes(mine);
      const ref = await execute(db, data.solution);
      const ok = signature(mine, data.ordered) === signature(ref, data.ordered);
      const t = tries + 1;
      setTries(t);
      const msg = ok
        ? "Sonuç beklenenle aynı. Harika!"
        : mine.fields.length !== ref.fields.length
        ? `Sütun sayısı farklı: ${mine.fields.length} (beklenen ${ref.fields.length}).`
        : mine.rows.length !== ref.rows.length
        ? `Satır sayısı farklı: ${mine.rows.length} (beklenen ${ref.rows.length}).`
        : "Satır sayısı doğru ama değerler farklı. Koşulu/sıralamayı/hesabı kontrol et.";
      setVerdict({ ok, msg });
      report(id, { code: sql, tries: t, ...(ok ? { ok: true } : {}) });
    } catch (e) {
      setErr(e instanceof Error ? e.message : "SQL çalıştırılamadı");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="ag-iblock">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-sm font-medium"><Database size={16} /> SQL laboratuvarı: {data.title} <span className="ag-pill">PostgreSQL (tarayıcıda)</span></p>
        {(saved?.ok || verdict?.ok) && <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-800"><Check size={12} /> Çözüldü</span>}
      </div>
      {data.task && <p className="mb-2 text-sm">{data.task.replace(/`/g, "")}</p>}
      <details className="mb-2 text-xs">
        <summary className="cursor-pointer ag-muted">Veritabanı şemasını ve örnek veriyi göster</summary>
        <pre className="ag-editor mt-1 whitespace-pre-wrap">{data.setup}</pre>
      </details>
      <textarea
        value={sql}
        onChange={(e) => setSql(e.target.value)}
        onKeyDown={(e) => { if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); void run(); } }}
        rows={5}
        spellCheck={false}
        placeholder="SELECT ... sorgunu buraya yaz"
        aria-label="SQL sorgusu"
        className="ag-editor"
      />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button type="button" className="ag-btn ag-btn-dark" onClick={run} disabled={busy}>
          {busy ? <Loader2 size={14} className="animate-spin" /> : <Play size={14} />} Çalıştır ve kontrol et
        </button>
        <button type="button" className="ag-btn ag-btn-soft" onClick={() => { setSql(""); setRes(null); setVerdict(null); setErr(null); }}><RotateCcw size={14} /> Temizle</button>
        {data.hint && <button type="button" className="ag-btn ag-btn-soft" onClick={() => setHint((v) => !v)}><Lightbulb size={14} /> İpucu</button>}
        <button
          type="button"
          className="ag-btn ag-btn-soft"
          onClick={() => { if (sol || tries >= 2 || confirm("Çözümü görmeden önce birkaç kez denemeni öneririz. Yine de göster?")) setSol((v) => !v); }}
        >
          <Eye size={14} /> Çözüm
        </button>
        <span className="ml-auto text-[11px] ag-muted">Ctrl/⌘ + Enter</span>
      </div>
      {hint && data.hint && <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">{data.hint}</p>}
      {sol && <pre className="ag-editor mt-2 whitespace-pre-wrap">{data.solution}</pre>}
      {err && <p role="status" className="mt-3 rounded-lg bg-rose-50 px-3 py-2 font-mono text-xs text-rose-900">{err}</p>}
      {verdict && (
        <p role="status" className={`mt-3 flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${verdict.ok ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`}>
          {verdict.ok ? <Check size={15} /> : <X size={15} />} {verdict.msg}
        </p>
      )}
      {res && res.fields.length > 0 && (
        <div className="mt-3 overflow-x-auto rounded-lg border border-black/10 bg-white">
          <table className="ag-table">
            <thead><tr>{res.fields.map((f) => <th key={f}>{f}</th>)}</tr></thead>
            <tbody>
              {res.rows.slice(0, 50).map((r, i) => <tr key={i}>{res.fields.map((f) => <td key={f}>{cell(r[f])}</td>)}</tr>)}
            </tbody>
          </table>
          <p className="px-3 py-1 text-[11px] ag-muted">{res.rows.length} satır{res.rows.length > 50 ? " (ilk 50 gösterildi)" : ""}</p>
        </div>
      )}
    </div>
  );
}
