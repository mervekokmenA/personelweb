"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { FACTORS, ITEMS, SCALE, score } from "@/lib/ik/kisilik";

const PAGE = 10;

/** 50 maddelik kişilik envanteri denemesi. Yanıtlar kaydedilmez; sonuç yalnızca bu sayfada, tarayıcıda hesaplanır. */
export function KisilikDeneme() {
  const [answers, setAnswers] = useState<(number | null)[]>(() => ITEMS.map(() => null));
  const [page, setPage] = useState(0);
  const [done, setDone] = useState(false);

  const answered = answers.filter((a) => a !== null).length;
  const pages = Math.ceil(ITEMS.length / PAGE);
  const pageAnswered = answers.slice(page * PAGE, page * PAGE + PAGE).every((a) => a !== null);
  const result = useMemo(() => (done ? score(answers) : null), [done, answers]);

  function reset() { setAnswers(ITEMS.map(() => null)); setPage(0); setDone(false); window.scrollTo({ top: 0 }); }

  if (done && result) {
    return (
      <div className="flex flex-col gap-4">
        <div className="ag-panel flex flex-col gap-1">
          <h2 className="text-lg font-medium">Sonucun (Büyük Beşli)</h2>
          <p className="text-sm ag-muted">Yüzde, o faktörde puanının olası aralıktaki yerini gösterir. Düşük/yüksek iyi ya da kötü değildir; roller farklı profilleri ister. Kayıt tutulmaz.</p>
        </div>
        {FACTORS.map((f) => {
          const r = result.factors.find((x) => x.id === f.id)!;
          return (
            <section key={f.id} className="ag-panel flex flex-col gap-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-medium">{f.name}</h3>
                <span className="text-sm tabular-nums"><strong>%{r.percent}</strong> · {r.level}</span>
              </div>
              <div className="ag-progress" aria-label={`${f.name} %${r.percent}`}><span style={{ width: `${r.percent}%` }} /></div>
              <p className="text-sm">{r.level === "yüksek" ? f.high : r.level === "düşük" ? f.low : f.mid}</p>
              <p className="text-xs ag-muted">İş ortamında: {f.work}</p>
            </section>
          );
        })}
        <div className={`ag-panel text-sm ${result.consistency.ok ? "" : "border-amber-300"}`}>
          <p className="font-medium">Tutarlılık göstergesi: {result.consistency.ok ? "tutarlı görünüyor ✓" : "bazı yanıtlar birbiriyle çelişiyor"}</p>
          <p className="ag-muted">Aynı konuyu farklı sözcüklerle soran 5 madde çiftinde yanıtların ortalama farkı {result.consistency.gap} (1,6 ve üzeri tutarsızlık işareti sayılır). Gerçek envanterler benzer kontrolleri çok daha kapsamlı yapar; hızlı ama dikkatli ve dürüst yanıtla.</p>
        </div>
        <p className="text-xs ag-muted">Bu deneme resmî bir envanterin yerine geçmez ve klinik değerlendirme değildir; ifadeler kamuya açık IPIP madde havuzundan Türkçeye serbest uyarlanmıştır.</p>
        <button onClick={reset} className="ag-btn ag-btn-dark w-fit"><RotateCcw size={14} /> Yeniden başla</button>
      </div>
    );
  }

  const slice = ITEMS.slice(page * PAGE, page * PAGE + PAGE);
  return (
    <div className="flex flex-col gap-4">
      <div className="ag-panel flex flex-col gap-2 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <strong>Sayfa {page + 1} / {pages}</strong>
          <span className="ag-muted">{answered}/{ITEMS.length} yanıtlandı</span>
        </div>
        <div className="ag-progress"><span style={{ width: `${Math.round((answered / ITEMS.length) * 100)}%` }} /></div>
        <p className="ag-muted">Her ifadenin sende <strong>genellikle iş ortamında</strong> ne kadar geçerli olduğunu işaretle. Doğru ya da yanlış yok; ilk akla gelene güven, çok düşünme.</p>
      </div>

      {slice.map((it, k) => {
        const gi = page * PAGE + k;
        return (
          <fieldset key={it.id} className="ag-panel flex flex-col gap-3">
            <legend className="px-1 text-sm font-medium"><span className="ag-muted">{gi + 1}. </span>{it.text}</legend>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={it.text}>
              {SCALE.map((label, v) => {
                const val = v + 1;
                const sel = answers[gi] === val;
                return (
                  <button
                    key={val}
                    type="button"
                    role="radio"
                    aria-checked={sel}
                    onClick={() => setAnswers((a) => a.map((x, i) => (i === gi ? val : x)))}
                    className={`ag-pill ${sel ? "ag-pill-green" : ""}`}
                  >
                    {val} · {label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        );
      })}

      <div className="flex items-center justify-between gap-2">
        <button onClick={() => { setPage((p) => Math.max(p - 1, 0)); window.scrollTo({ top: 0 }); }} disabled={page === 0} className="ag-btn ag-btn-outline">Önceki</button>
        {page < pages - 1 ? (
          <button onClick={() => { setPage((p) => p + 1); window.scrollTo({ top: 0 }); }} disabled={!pageAnswered} className="ag-btn ag-btn-dark">Sonraki sayfa</button>
        ) : (
          <button onClick={() => { setDone(true); window.scrollTo({ top: 0 }); }} disabled={answered < ITEMS.length} className="ag-btn ag-btn-dark">Sonucu göster</button>
        )}
      </div>
      {!pageAnswered && <p className="text-xs ag-muted">Devam etmek için bu sayfadaki tüm ifadeleri işaretle.</p>}
    </div>
  );
}
