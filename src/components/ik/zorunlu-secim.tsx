"use client";

import { useMemo, useState } from "react";
import { RotateCcw } from "lucide-react";
import { FACTORS } from "@/lib/ik/kisilik";
import { PAIRS_B, scoreForced } from "@/lib/ik/zorunlu";

const PAGE = 10;

/** Kişilik envanteri Form B: zorunlu seçim. Yanıtlar kaydedilmez; sonuç tarayıcıda hesaplanır. */
export function ZorunluSecim() {
  const [picks, setPicks] = useState<(0 | 1 | null)[]>(() => PAIRS_B.map(() => null));
  const [page, setPage] = useState(0);
  const [done, setDone] = useState(false);
  const answered = picks.filter((p) => p !== null).length;
  const pages = Math.ceil(PAIRS_B.length / PAGE);
  const pageDone = picks.slice(page * PAGE, page * PAGE + PAGE).every((p) => p !== null);
  const result = useMemo(() => (done ? scoreForced(picks) : null), [done, picks]);

  function reset() { setPicks(PAIRS_B.map(() => null)); setPage(0); setDone(false); window.scrollTo({ top: 0 }); }

  if (done && result) {
    return (
      <div className="flex flex-col gap-4">
        <div className="ag-panel flex flex-col gap-1">
          <h2 className="text-lg font-medium">Sonucun (zorunlu seçim)</h2>
          <p className="text-sm ag-muted">Her faktör 30 çiftin 12&apos;sinde yer aldı; yüzde, o faktörü anlatan ifadeyi kaç kez seçtiğini gösterir. Zorunlu seçimde bir faktör yükselirse diğerleri göreli düşer; bu normaldir. Doğru ya da yanlış profil yoktur.</p>
        </div>
        {FACTORS.map((f) => {
          const r = result.factors.find((x) => x.id === f.id)!;
          return (
            <section key={f.id} className="ag-panel flex flex-col gap-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-medium">{f.name}</h3>
                <span className="text-sm tabular-nums"><strong>%{r.percent}</strong> ({r.chosen}/12) · {r.level}</span>
              </div>
              <div className="ag-progress" aria-label={`${f.name} %${r.percent}`}><span style={{ width: `${r.percent}%` }} /></div>
              <p className="text-sm">{r.level === "yüksek" ? f.high : r.level === "düşük" ? f.low : f.mid}</p>
              <p className="text-xs ag-muted">İş ortamında: {f.work}</p>
            </section>
          );
        })}
        <p className="text-xs ag-muted">Bu deneme resmî bir envanterin yerine geçmez ve klinik değerlendirme değildir; ifadeler bu site için yazılmış alıştırma ifadeleridir. Yanıtların kaydedilmedi.</p>
        <button onClick={reset} className="ag-btn ag-btn-dark w-fit"><RotateCcw size={14} /> Yeniden başla</button>
      </div>
    );
  }

  const slice = PAIRS_B.slice(page * PAGE, page * PAGE + PAGE);
  return (
    <div className="flex flex-col gap-4">
      <div className="ag-panel flex flex-col gap-2 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <strong>Sayfa {page + 1} / {pages}</strong>
          <span className="ag-muted">{answered}/{PAIRS_B.length} yanıtlandı</span>
        </div>
        <div className="ag-progress"><span style={{ width: `${Math.round((answered / PAIRS_B.length) * 100)}%` }} /></div>
        <p className="ag-muted">Her çiftte <strong>iş ortamında seni daha çok tanımlayan</strong> ifadeyi seç. İkisi de uymuyorsa ya da ikisi de uyuyorsa yine de birini seçmelisin; ilk akla gelene güven.</p>
      </div>
      {slice.map((p, k) => {
        const gi = page * PAGE + k;
        return (
          <fieldset key={p.id} className="ag-panel flex flex-col gap-2">
            <legend className="px-1 text-sm font-medium"><span className="ag-muted">{gi + 1}. </span>Hangisi seni daha çok tanımlıyor?</legend>
            {[p.a, p.b].map((c, side) => {
              const sel = picks[gi] === side;
              return (
                <button
                  key={side}
                  type="button"
                  role="radio"
                  aria-checked={sel}
                  onClick={() => setPicks((a) => a.map((x, i) => (i === gi ? (side as 0 | 1) : x)))}
                  className={`ag-opt ${sel ? "ag-opt-sel" : ""}`}
                >
                  <span className="ag-opt-key">{side === 0 ? "A" : "B"}</span>
                  <span className="text-left text-sm">{c.text}</span>
                </button>
              );
            })}
          </fieldset>
        );
      })}
      <div className="flex items-center justify-between gap-2">
        <button onClick={() => { setPage((p) => Math.max(p - 1, 0)); window.scrollTo({ top: 0 }); }} disabled={page === 0} className="ag-btn ag-btn-outline">Önceki</button>
        {page < pages - 1 ? (
          <button onClick={() => { setPage((p) => p + 1); window.scrollTo({ top: 0 }); }} disabled={!pageDone} className="ag-btn ag-btn-dark">Sonraki sayfa</button>
        ) : (
          <button onClick={() => { setDone(true); window.scrollTo({ top: 0 }); }} disabled={answered < PAIRS_B.length} className="ag-btn ag-btn-dark">Sonucu göster</button>
        )}
      </div>
      {!pageDone && <p className="text-xs ag-muted">Devam etmek için bu sayfadaki tüm çiftlerde seçim yap.</p>}
    </div>
  );
}
