"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { CheckCircle2, XCircle, RotateCcw, Timer } from "lucide-react";
import { recordQuizAttempt, recordMistakeReview } from "@/app/kendi-egitimlerim/actions";
import type { QuizQuestion } from "@/lib/learning/types";

export interface QuizMeta { unitKey: string; h: string; label?: string }

const mmss = (sec: number) => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;

export function QuizRunner({ unitKey, questions: initialQuestions, meta: initialMeta, review, timeLimitMin }: { unitKey: string; questions: QuizQuestion[]; meta: QuizMeta[]; review?: boolean; timeLimitMin?: number }) {
  // Kontrol sonrası sunucu sayfayı yeniler (çözülen yanlışlar listeden düşer); oturum boyunca ilk soru listesi sabit kalır.
  const [questions] = useState(initialQuestions);
  const [meta] = useState(initialMeta);
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [checked, setChecked] = useState(false);
  const [pending, startTransition] = useTransition();
  // Süreli mod: kalan süre saniye cinsinden; süre dolunca cevaplar otomatik kontrol edilir (boşlar yanlış sayılır).
  const timed = !!timeLimitMin && !review;
  const startedAt = useRef(0);
  const [left, setLeft] = useState<number | null>(timed ? timeLimitMin! * 60 : null);
  const [usedSec, setUsedSec] = useState<number | null>(null);
  const answersRef = useRef(answers);
  useEffect(() => { answersRef.current = answers; }, [answers]);

  const score = answers.reduce<number>((s, a, i) => s + (a === questions[i].answer ? 1 : 0), 0);
  const pct = Math.round((score / questions.length) * 100);
  const allAnswered = answers.every((a) => a !== null);

  function check() {
    const cur = answersRef.current;
    const finalScore = cur.reduce<number>((n, a, i) => n + (a === questions[i].answer ? 1 : 0), 0);
    setChecked(true);
    if (timed) setUsedSec(Math.min(timeLimitMin! * 60, Math.round((Date.now() - startedAt.current) / 1000)));
    const results = questions.map((q, i) => ({ unitKey: meta[i].unitKey, h: meta[i].h, chosen: cur[i] ?? 0, ok: cur[i] === q.answer }));
    startTransition(() => (review ? recordMistakeReview(results) : recordQuizAttempt(unitKey, finalScore, questions.length, results)));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function reset() {
    setAnswers(questions.map(() => null));
    setChecked(false);
    setUsedSec(null);
    if (timed) { startedAt.current = Date.now(); setLeft(timeLimitMin! * 60); }
  }

  // Süre sayacı: yalnızca süreli modda ve kontrol edilmemişken çalışır.
  useEffect(() => {
    if (!timed || checked) return;
    if (!startedAt.current) startedAt.current = Date.now();
    const id = setInterval(() => {
      const remaining = Math.max(0, timeLimitMin! * 60 - Math.floor((Date.now() - startedAt.current) / 1000));
      setLeft(remaining);
      if (remaining === 0) { clearInterval(id); check(); }
    }, 1000);
    return () => clearInterval(id);
    // check, güncel yanıtları ref'ten okur; bağımlılık eklemek sayacı her seçimde sıfırlardı.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timed, checked, timeLimitMin]);

  return (
    <div className="flex flex-col gap-5">
      {timed && !checked && left !== null && (
        <div className={`sticky top-2 z-10 flex items-center gap-3 rounded-xl border px-4 py-2 text-sm shadow-sm ${left <= 60 ? "border-red-300 bg-red-50 text-red-800" : "border-[var(--ag-border)] bg-white"}`} role="timer" aria-live="off">
          <Timer size={16} /> <strong className="tabular-nums">{mmss(left)}</strong>
          <span className="ag-muted">kalan süre · {answers.filter((a) => a !== null).length}/{questions.length} yanıtlandı</span>
        </div>
      )}
      {checked && (
        <div className={`ag-panel flex flex-wrap items-center gap-4 ${pct >= 70 ? "border-[var(--ag-green-2)]" : ""}`}>
          <span className="text-3xl font-medium">%{pct}</span>
          <div className="text-sm">
            <p className="font-medium">{score}/{questions.length} doğru {pct >= 70 ? "— geçtin ✓" : "— geçme sınırı %70, ilgili parçaları tekrar okuyup yeniden dene"}</p>
            {usedSec !== null && <p className="ag-muted">Süre: {mmss(usedSec)} / {mmss(timeLimitMin! * 60)} · yanıtsız {answers.filter((a) => a === null).length} soru yanlış sayıldı</p>}
            <p className="ag-muted">{review ? "Doğru bildiklerin \"çözüldü\" sayıldı; yanlışların listede kalır." : "Sonuç kaydedildi; yanlışların \"Yanlışlarım\" listesine eklendi, en iyi puanın program sayfasında görünür."}</p>
          </div>
          <button onClick={reset} className="ag-btn ag-btn-dark ml-auto"><RotateCcw size={14} /> Yeniden dene</button>
        </div>
      )}

      {questions.map((q, qi) => (
        <section key={qi} className="ag-panel flex flex-col gap-3">
          {meta[qi].label && <p className="text-xs ag-muted">{meta[qi].label}</p>}
          <p className="font-medium"><span className="ag-muted">{qi + 1}. </span>{q.q}</p>
          <div className="flex flex-col gap-2">
            {q.options.map((o, oi) => {
              const selected = answers[qi] === oi;
              const isRight = oi === q.answer;
              const state = !checked ? (selected ? "ag-opt-sel" : "") : isRight ? "ag-opt-right" : selected ? "ag-opt-wrong" : "";
              return (
                <button
                  key={oi}
                  type="button"
                  disabled={checked}
                  onClick={() => setAnswers((a) => a.map((v, i) => (i === qi ? oi : v)))}
                  className={`ag-opt ${state}`}
                >
                  <span className="ag-opt-letter">{String.fromCharCode(65 + oi)}</span>
                  <span className="text-left">{o}</span>
                  {checked && isRight && <CheckCircle2 size={16} className="ml-auto shrink-0" />}
                  {checked && selected && !isRight && <XCircle size={16} className="ml-auto shrink-0" />}
                </button>
              );
            })}
          </div>
          {checked && q.explain && <p className="ag-quote-box text-sm">{q.explain}</p>}
        </section>
      ))}

      {!checked && (
        <div className="flex items-center gap-3">
          <button onClick={check} disabled={(!allAnswered && !timed) || pending} className="ag-btn ag-btn-dark">{timed ? "Testi bitir ve kontrol et" : "Cevapları kontrol et"}</button>
          {!allAnswered && !timed && <span className="text-xs ag-muted">{answers.filter((a) => a !== null).length}/{questions.length} soru yanıtlandı</span>}
        </div>
      )}
    </div>
  );
}
