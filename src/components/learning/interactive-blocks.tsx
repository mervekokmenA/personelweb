"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Check, X, Lightbulb, Play, RotateCcw, Eye, HelpCircle, Loader2, PencilLine } from "lucide-react";
import type { ExerciseData, QuizData } from "@/lib/learning/blocks";
import { runInSandbox, tsToJs, type RunOutput } from "@/lib/learning/run-js";
import { useLessonState } from "./lesson-state";
import { RichText, solutionHint } from "./rich-text";

/** `kod` parçalarını <code> olarak gösteren minik satır içi çözümleyici. */
function Txt({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("`") && p.endsWith("`") && p.length > 2 ? (
          <code key={i} className="ag-code">{p.slice(1, -1)}</code>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}

function Badge({ ok }: { ok: boolean }) {
  return ok ? (
    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-800">
      <Check size={12} /> Çözüldü
    </span>
  ) : null;
}

/* ─────────── Çoktan seçmeli soru ─────────── */
export function QuizBlock({ id, data }: { id: string; data: QuizData }) {
  const { items, report } = useLessonState();
  const saved = items[id];
  const [picked, setPicked] = useState<number | null>(null);
  // Elenen (yanlış denenen) şıklar bu oturumda tutulur; kırmızıyla değil soluk ve üstü çizili gösterilir.
  const [out, setOut] = useState<number[]>([]);
  const [sessionTries, setSessionTries] = useState(0);
  const answered = picked !== null;
  const correct = answered && picked === data.answer;
  const solvedBefore = !!saved?.ok && !answered;

  function choose(i: number) {
    if (correct) return;
    setPicked(i);
    if (i !== data.answer) setOut((o) => (o.includes(i) ? o : [...o, i]));
    const t = sessionTries + 1;
    setSessionTries(t);
    // Kalıcı sayaç önceki oturumlara eklenir; ipucu ise yalnızca bu oturumdaki yanlışlara göre açılır.
    report(id, { tries: (saved?.tries ?? 0) + 1, ...(i === data.answer ? { ok: true } : {}) });
  }

  const wrongNow = answered && !correct;

  /** Yanlış denemeleri temizler: şıklar yeniden nötr, geri bildirim kalkar (ilerleme/çözüldü işareti etkilenmez). */
  function clearTries() {
    setPicked(null);
    setOut([]);
    setSessionTries(0);
  }
  return (
    <div className="ag-iblock" role="group" aria-label="Soru">
      <div className="mb-2 flex items-start justify-between gap-2">
        <p className="flex items-start gap-2 text-sm font-medium"><HelpCircle size={16} className="mt-0.5 shrink-0" /><span><Txt text={data.question} /></span></p>
        <Badge ok={!!saved?.ok || correct} />
      </div>
      <div className="flex flex-col gap-2">
        {data.options.map((o, i) => {
          const isRight = i === data.answer;
          const eliminated = out.includes(i) && !correct;
          const cls = correct && isRight ? "ag-opt-ok" : eliminated ? "ag-opt-out" : solvedBefore && isRight ? "ag-opt-ok" : "";
          return (
            <button
              key={i}
              type="button"
              onClick={() => choose(i)}
              disabled={correct}
              aria-pressed={picked === i}
              className={`ag-opt ${cls}`}
            >
              <span className="ag-opt-key">{String.fromCharCode(65 + i)}</span>
              <span className="text-left text-sm"><Txt text={o} /></span>
              {((correct && isRight) || (solvedBefore && isRight)) && <Check size={16} className="ml-auto shrink-0" />}
              {eliminated && <X size={14} className="ml-auto shrink-0 opacity-60" />}
            </button>
          );
        })}
      </div>
      {solvedBefore && <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-900">Bunu daha önce doğru çözdün; istersen yeniden dene.</p>}
      {answered && (
        <p role="status" className={`mt-3 rounded-lg px-3 py-2 text-sm ${correct ? "bg-emerald-50 text-emerald-900" : "bg-amber-50 text-amber-900"}`}>
          {correct ? "Doğru! " : "Bu şık değil, başka bir şık dene. "}
          {correct && data.explain && <RichText text={data.explain} className="mt-2" />}
          {wrongNow && out.length >= 2 && data.explain && <span className="block mt-1 text-xs opacity-80">İpucu — çözümün ilk adımı: <RichText text={solutionHint(data.explain)} /></span>}
          {wrongNow && <button type="button" onClick={clearTries} className="mt-2 block text-xs underline">Seçimleri temizle ve yeniden dene</button>}
        </p>
      )}
    </div>
  );
}

/* ─────────── Önce kendin cevapla, sonra aç ─────────── */
export function RevealBlock({ id, question, answer }: { id: string; question: ReactNode; answer: ReactNode }) {
  const { items, report } = useLessonState();
  const [text, setText] = useState("");
  const [open, setOpen] = useState(!!items[id]?.shown);
  return (
    <div className="ag-iblock">
      <p className="mb-2 flex items-start gap-2 text-sm font-medium"><PencilLine size={16} className="mt-0.5 shrink-0" /><span className="flex-1">{question}</span></p>
      {!open ? (
        <>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
            placeholder="Önce kendi cümlelerinle cevabını yaz (bu kutu kaydedilmez)…"
            className="ag-textarea"
          />
          <button
            type="button"
            className="ag-btn ag-btn-dark mt-2"
            onClick={() => { setOpen(true); report(id, { shown: true, ok: true }); }}
          >
            <Eye size={14} /> Cevabı göster
          </button>
        </>
      ) : (
        <div className="rounded-lg bg-black/[0.04] p-3 text-sm">
          {text.trim() && <p className="mb-2 text-xs ag-muted">Senin cevabın: {text}</p>}
          {answer}
          <p className="mt-2 text-xs ag-muted">Cevabın eksik kaldıysa bu adımı bir daha oku; hatırlamaya çalışmak öğrenmeyi güçlendirir.</p>
        </div>
      )}
    </div>
  );
}

/* ─────────── Kod alıştırması (otomatik testli) ─────────── */
export function ExerciseBlock({ id, data }: { id: string; data: ExerciseData }) {
  const { items, report } = useLessonState();
  const saved = items[id];
  const [code, setCode] = useState(saved?.code ?? data.starter);
  const [out, setOut] = useState<RunOutput | null>(null);
  const [running, setRunning] = useState(false);
  const [hint, setHint] = useState(false);
  const [sol, setSol] = useState(false);
  const [tries, setTries] = useState(saved?.tries ?? 0);
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (el) { el.style.height = "auto"; el.style.height = Math.min(el.scrollHeight + 2, 520) + "px"; }
  }, [code]);

  const passed = out ? out.results.length > 0 && out.results.every((r) => r.ok) && !out.error && !out.timeout : false;

  async function run() {
    setRunning(true);
    try {
      const js = data.lang === "ts" ? await tsToJs(code) : code;
      const r = await runInSandbox(js, data.tests);
      setOut(r);
      const t = tries + 1;
      setTries(t);
      const ok = r.results.length > 0 && r.results.every((x) => x.ok) && !r.error && !r.timeout;
      report(id, { code, tries: t, ...(ok ? { ok: true } : {}) });
    } catch (e) {
      setOut({ results: [], logs: [], error: e instanceof Error ? e.message : "Çalıştırılamadı" });
    } finally {
      setRunning(false);
    }
  }

  function onKey(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Tab") {
      e.preventDefault();
      const el = e.currentTarget;
      const s = el.selectionStart;
      const v = el.value;
      setCode(v.slice(0, s) + "  " + v.slice(el.selectionEnd));
      requestAnimationFrame(() => { el.selectionStart = el.selectionEnd = s + 2; });
    } else if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      void run();
    }
  }

  return (
    <div className="ag-iblock">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-sm font-medium"><PencilLine size={16} /> Alıştırma: {data.title} <span className="ag-pill">{data.lang === "ts" ? "TypeScript" : "JavaScript"}</span></p>
        <Badge ok={!!saved?.ok || passed} />
      </div>
      <textarea
        ref={ref}
        value={code}
        onChange={(e) => setCode(e.target.value)}
        onKeyDown={onKey}
        spellCheck={false}
        aria-label="Kod düzenleyici"
        className="ag-editor"
      />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button type="button" className="ag-btn ag-btn-dark" onClick={run} disabled={running}>
          {running ? <Loader2 size={14} className="animate-spin" /> : <Play size={14} />} Çalıştır ve test et
        </button>
        <button type="button" className="ag-btn ag-btn-soft" onClick={() => { setCode(data.starter); setOut(null); }}>
          <RotateCcw size={14} /> Sıfırla
        </button>
        {data.hint && (
          <button type="button" className="ag-btn ag-btn-soft" onClick={() => setHint((v) => !v)}>
            <Lightbulb size={14} /> İpucu
          </button>
        )}
        {data.solution && (
          <button
            type="button"
            className="ag-btn ag-btn-soft"
            onClick={() => { if (sol || tries >= 2 || confirm("Çözümü görmeden önce birkaç kez denemeni öneririz. Yine de göster?")) setSol((v) => !v); }}
          >
            <Eye size={14} /> Çözüm
          </button>
        )}
        <span className="ml-auto text-[11px] ag-muted">Ctrl/⌘ + Enter ile çalıştır</span>
      </div>
      {hint && data.hint && <p className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900"><Txt text={data.hint} /></p>}
      {sol && data.solution && <pre className="ag-editor mt-2 whitespace-pre-wrap">{data.solution}</pre>}
      {out && (
        <div className="mt-3 flex flex-col gap-1.5" role="status">
          {out.timeout && <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-900">Kod 3 saniyede bitmedi (sonsuz döngü olabilir).</p>}
          {out.error && <p className="rounded-lg bg-rose-50 px-3 py-2 font-mono text-xs text-rose-900">{out.error}</p>}
          {out.results.map((r, i) => (
            <p key={i} className={`flex items-start gap-2 rounded-lg px-3 py-1.5 text-sm ${r.ok ? "bg-emerald-50 text-emerald-900" : "bg-rose-50 text-rose-900"}`}>
              {r.ok ? <Check size={15} className="mt-0.5 shrink-0" /> : <X size={15} className="mt-0.5 shrink-0" />}
              <span><span className="font-medium">{r.name}</span>{r.msg && <span className="block font-mono text-xs opacity-80">{r.msg}</span>}</span>
            </p>
          ))}
          {out.logs.length > 0 && (
            <pre className="rounded-lg bg-black/[0.05] p-2 text-xs"><span className="ag-muted">konsol:</span>{"\n"}{out.logs.join("\n")}</pre>
          )}
          {passed && <p className="text-sm font-medium text-emerald-800">Tüm testler geçti. Çok güzel!</p>}
        </div>
      )}
    </div>
  );
}
