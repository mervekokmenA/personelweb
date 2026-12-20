"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check, ListChecks, RotateCcw, LayoutList, Layers } from "lucide-react";
import { Markdown } from "./markdown";
import { LessonStateProvider, useLessonState } from "./lesson-state";
import { scanItems, splitSteps } from "@/lib/learning/blocks";
import type { ItemState } from "@/lib/learning/practice";
import { resetLessonPractice, saveLessonStep } from "@/app/kendi-egitimlerim/practice-actions";

interface Props {
  moduleId: string;
  lessonId: string;
  body: string;
  initialItems: Record<string, ItemState>;
  initialStep: number;
  /** Son adımda gösterilecek sunucu içeriği (hedefler, görevler, kaynaklar, notlar vb.) */
  finale: ReactNode;
}

function Player({ moduleId, lessonId, body, initialStep, finale }: Omit<Props, "initialItems">) {
  const steps = useMemo(() => splitSteps(body), [body]);
  const stepItems = useMemo(() => steps.map((s) => scanItems(s.source)), [steps]);
  const totalSteps = steps.length + 1; // +1: özet
  const { items } = useLessonState();
  const [step, setStep] = useState(Math.min(Math.max(initialStep, 0), totalSteps - 1));
  const [classic, setClassic] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  const allItems = stepItems.flat();
  const done = (id: string) => !!items[id]?.ok;
  const totalDone = allItems.filter((i) => done(i.id)).length;
  const isSummary = step === steps.length;
  const cur = !isSummary ? stepItems[step] : [];
  const curDone = cur.filter((i) => done(i.id)).length;

  function go(n: number) {
    const t = Math.min(Math.max(n, 0), totalSteps - 1);
    setStep(t);
    void saveLessonStep(moduleId, lessonId, t);
  }

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step, classic]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "TEXTAREA" || tag === "INPUT" || tag === "SELECT" || (e.target as HTMLElement)?.isContentEditable) return;
      if (e.key === "ArrowRight") go(step + 1);
      if (e.key === "ArrowLeft") go(step - 1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (classic) {
    return (
      <div ref={top} className="flex flex-col gap-4">
        <div className="flex items-center justify-between text-xs ag-muted">
          <span>Klasik görünüm: tüm ders tek sayfada</span>
          <button type="button" className="inline-flex items-center gap-1 font-medium underline" onClick={() => setClassic(false)}><Layers size={13} /> Adım adım göster</button>
        </div>
        <Markdown source={body} />
        <div className="mt-2">{finale}</div>
      </div>
    );
  }

  const pct = Math.round((Math.min(step, steps.length) / steps.length) * 100);
  const missing = allItems.length - totalDone;
  // Çözülmemiş bir şey olan, şu anki adımdan sonra gelen (yoksa baştan ilk) adım.
  const hasOpen = (i: number) => stepItems[i].some((x) => !done(x.id));
  let nextOpen = -1;
  for (let k = 1; k <= steps.length; k++) { const i = (Math.max(step, -1) + k) % steps.length; if (hasOpen(i)) { nextOpen = i; break; } }

  return (
    <div ref={top} className="flex flex-col gap-4 scroll-mt-4">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 text-xs ag-muted">
          <span>{isSummary ? "Özet ve kaynaklar" : `Adım ${step + 1} / ${steps.length}`}
            {allItems.length > 0 && <> · etkileşim {totalDone}/{allItems.length}</>}
          </span>
          <button type="button" className="inline-flex items-center gap-1 underline" onClick={() => setClassic(true)}><LayoutList size={13} /> Klasik görünüm</button>
        </div>
        <div className="ag-progress" aria-label="Ders ilerlemesi"><span style={{ width: `${isSummary ? 100 : pct}%` }} /></div>
        <ol className="flex gap-1.5 overflow-x-auto pb-1" aria-label="Adımlar">
          {steps.map((s, i) => {
            const its = stepItems[i];
            const complete = its.length > 0 && its.every((x) => done(x.id));
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-current={i === step ? "step" : undefined}
                  title={s.title}
                  className={`flex max-w-[11rem] items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs transition-colors ${
                    i === step ? "border-black bg-black text-white" : "border-black/15 bg-white hover:bg-black/5"
                  }`}
                >
                  {complete ? <Check size={12} /> : <span className="opacity-60">{i + 1}</span>}
                  <span className="truncate">{s.title}</span>
                  {its.length > 0 && !complete && i !== step && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" aria-label="çözülmemiş soru var" />}
                </button>
              </li>
            );
          })}
          <li>
            <button type="button" onClick={() => go(steps.length)} aria-current={isSummary ? "step" : undefined}
              className={`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs ${isSummary ? "border-black bg-black text-white" : "border-black/15 bg-white hover:bg-black/5"}`}>
              <ListChecks size={12} /> Özet
            </button>
          </li>
        </ol>
      </div>

      {missing > 0 && nextOpen >= 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900">
          <span>Bu derste <strong>{missing}</strong> çözülmemiş soru/alıştırma var.</span>
          <button type="button" className="font-medium underline" onClick={() => go(nextOpen)}>Eksik olana git: {steps[nextOpen].title}</button>
        </div>
      )}

      {!isSummary ? (
        <>
          <h2 className="text-xl font-medium">{steps[step].title}</h2>
          <Markdown key={step} source={steps[step].source} />
          {cur.length > 0 && (
            <p className={`rounded-lg px-3 py-2 text-sm ${curDone === cur.length ? "bg-emerald-50 text-emerald-900" : "bg-amber-50 text-amber-900"}`}>
              {curDone === cur.length ? "Bu adımdaki tüm etkileşimleri tamamladın. " : `Bu adımda ${cur.length} etkileşim var (${curDone}/${cur.length} tamam). Devam etmeden önce çözmeni öneririz. `}
            </p>
          )}
        </>
      ) : (
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-medium">Özet ve kaynaklar</h2>
          {allItems.length > 0 ? (
            <div className="ag-iblock">
              <p className="mb-2 text-sm font-medium">Bu derste kendini sınadıkların: {totalDone}/{allItems.length}</p>
              <ul className="flex flex-col gap-1 text-sm">
                {steps.map((s, i) => stepItems[i].length > 0 && (
                  <li key={i} className="flex items-center justify-between gap-2">
                    <button type="button" className="text-left underline" onClick={() => go(i)}>{s.title}</button>
                    <span className="ag-muted">{stepItems[i].filter((x) => done(x.id)).length}/{stepItems[i].length}</span>
                  </li>
                ))}
              </ul>
              {totalDone < allItems.length && <p className="mt-2 text-xs ag-muted">Eksik kalanlara adım başlığından dönebilirsin.</p>}
              <button
                type="button"
                className="mt-3 inline-flex items-center gap-1 text-xs underline"
                onClick={async () => { if (confirm("Bu dersteki tüm cevaplarını ve kodlarını sıfırlayıp baştan çalışmak istiyor musun?")) { await resetLessonPractice(moduleId, lessonId); location.reload(); } }}
              >
                <RotateCcw size={12} /> Bu dersin etkileşimlerini sıfırla
              </button>
            </div>
          ) : (
            <p className="text-sm ag-muted">Bu derste henüz etkileşimli soru yok. Aşağıdaki &quot;Kendini sına&quot; bölümünü kullan veya notlarına kendi sorularını yaz.</p>
          )}
          {finale}
        </div>
      )}

      <div className="flex items-center justify-between gap-2 pt-1">
        <button type="button" className="ag-btn ag-btn-outline" disabled={step === 0} onClick={() => go(step - 1)}><ArrowLeft size={14} /> Önceki</button>
        {!isSummary && (
          <button type="button" className={`ag-btn ${cur.length === 0 || curDone === cur.length ? "ag-btn-dark" : "ag-btn-soft"}`} onClick={() => go(step + 1)}>
            {step === steps.length - 1 ? "Özete geç" : "Sonraki adım"} <ArrowRight size={14} />
          </button>
        )}
      </div>
    </div>
  );
}

export function LessonPlayer(props: Props) {
  return (
    <LessonStateProvider moduleId={props.moduleId} lessonId={props.lessonId} initial={props.initialItems}>
      <Player {...props} />
    </LessonStateProvider>
  );
}
