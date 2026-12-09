"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Headphones, Pause, Play, SkipBack, SkipForward, Square } from "lucide-react";
import { rankVoices, type SpeechChunk } from "@/lib/learning/speech";

interface Props {
  /** Seslendirilecek anlatı parçaları (adım değişince yenilenir). */
  chunks: SpeechChunk[];
  /** Sonraki adıma geçilebiliyorsa çağrılır (otomatik devam açıkken). */
  onNext?: () => void;
  canNext: boolean;
}

type Status = "idle" | "playing" | "paused";

const PREF_KEY = "ag-lesson-audio-v1";
const RATES = [0.8, 0.9, 1, 1.1, 1.25, 1.5];

interface Prefs { rate: number; voiceURI: string; autoNext: boolean }

const DEFAULT_PREFS: Prefs = { rate: 0.9, voiceURI: "", autoNext: false };

function loadPrefs(): Prefs {
  try {
    const p = JSON.parse(localStorage.getItem(PREF_KEY) ?? "{}") as Partial<Prefs>;
    return {
      rate: RATES.includes(Number(p.rate)) ? Number(p.rate) : DEFAULT_PREFS.rate,
      voiceURI: typeof p.voiceURI === "string" ? p.voiceURI.slice(0, 300) : "",
      autoNext: p.autoNext === true,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

// Tercihler: tarayıcıda (localStorage) saklanan küçük dış depo — SSR ile uyumlu okunur.
let prefCache: Prefs | null = null;
const prefListeners = new Set<() => void>();
const getPrefs = () => (prefCache ??= loadPrefs());
const subscribePrefs = (l: () => void) => { prefListeners.add(l); return () => { prefListeners.delete(l); }; };
function storePrefs(p: Prefs) {
  prefCache = p;
  try { localStorage.setItem(PREF_KEY, JSON.stringify(p)); } catch { /* özel pencere / kapalı depolama: sessizce geç */ }
  prefListeners.forEach((l) => l());
}

// Destek ve ses listesi (voiceschanged ile gelir)
const supportsSpeech = () => "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
const noopSubscribe = () => () => {};
const NO_VOICES: SpeechSynthesisVoice[] = [];
let voiceCache: SpeechSynthesisVoice[] = [];
let voiceKey = "";
function getVoiceList(): SpeechSynthesisVoice[] {
  if (!supportsSpeech()) return voiceCache;
  const list = rankVoices(window.speechSynthesis.getVoices());
  const key = list.map((v) => v.voiceURI).join("|");
  if (key !== voiceKey) { voiceKey = key; voiceCache = list; }
  return voiceCache;
}
const subscribeVoices = (l: () => void) => {
  if (!supportsSpeech()) return () => {};
  window.speechSynthesis.addEventListener?.("voiceschanged", l);
  return () => window.speechSynthesis.removeEventListener?.("voiceschanged", l);
};

export function LessonAudio({ chunks, onNext, canNext }: Props) {
  const support = useSyncExternalStore(noopSubscribe, () => (supportsSpeech() ? "yes" : "no"), () => "pending");
  const synth = support === "yes" ? window.speechSynthesis : null;
  const prefs = useSyncExternalStore(subscribePrefs, getPrefs, () => DEFAULT_PREFS);
  const voices = useSyncExternalStore(subscribeVoices, getVoiceList, () => NO_VOICES);
  const [status, setStatus] = useState<Status>("idle");
  const [idx, setIdx] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const run = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const utt = useRef<SpeechSynthesisUtterance | null>(null); // Chrome: başvuru tutulmazsa onend tetiklenmeyebilir
  const chunksRef = useRef(chunks);
  const prefsRef = useRef(prefs);
  const idxRef = useRef(0);
  const pendingAuto = useRef(false);
  const onNextRef = useRef(onNext);
  const canNextRef = useRef(canNext);

  useEffect(() => {
    chunksRef.current = chunks;
    prefsRef.current = prefs;
    onNextRef.current = onNext;
    canNextRef.current = canNext;
  });

  const halt = useCallback(() => {
    run.current++;
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    try { synth?.cancel(); } catch { /* yoksay */ }
  }, [synth]);

  const speakFrom = useCallback((start: number) => {
    if (!synth) return;
    halt();
    setError(null);
    const token = run.current;
    const play = (n: number) => {
      if (token !== run.current) return;
      const list = chunksRef.current;
      if (n >= list.length) {
        setStatus("idle");
        setIdx(0);
        idxRef.current = 0;
        if (prefsRef.current.autoNext && canNextRef.current && onNextRef.current) {
          pendingAuto.current = true;
          onNextRef.current();
        }
        return;
      }
      idxRef.current = n;
      setIdx(n);
      const u = new SpeechSynthesisUtterance(list[n].text);
      u.lang = "tr-TR";
      u.rate = prefsRef.current.rate;
      const v = synth.getVoices().find((x) => x.voiceURI === prefsRef.current.voiceURI) ?? rankVoices(synth.getVoices())[0];
      if (v) u.voice = v;
      u.onend = () => {
        if (token !== run.current) return;
        timer.current = setTimeout(() => play(n + 1), Math.round(list[n].pause / Math.max(prefsRef.current.rate, 0.5)));
      };
      u.onerror = (e) => {
        if (token !== run.current) return;
        if (e.error === "canceled" || e.error === "interrupted") return;
        console.error("Seslendirme hatası:", e.error);
        halt();
        setStatus("idle");
        setError("Seslendirme başlatılamadı. Tarayıcı sesi engellemiş olabilir; sayfaya bir kez dokunup tekrar dene.");
      };
      utt.current = u;
      try { synth.speak(u); } catch (err) {
        console.error("Seslendirme hatası:", err);
        setStatus("idle");
        setError("Bu tarayıcı seslendirmeyi başlatamadı.");
      }
    };
    setStatus("playing");
    // Chrome: cancel() hemen ardından speak() bazen yutulur; kısa bir bekleme güvenilir.
    timer.current = setTimeout(() => play(start), 60);
  }, [synth, halt]);

  // Adım değişince: otomatik devam bekleniyorsa baştan oku, değilse sustur
  useEffect(() => {
    if (pendingAuto.current) {
      pendingAuto.current = false;
      speakFrom(0);
    } else {
      halt();
      setStatus("idle");
      setIdx(0);
      idxRef.current = 0;
    }
  }, [chunks, speakFrom, halt]);

  // Sayfadan çıkınca / bileşen kalkınca sustur
  useEffect(() => {
    const stop = () => { try { synth?.cancel(); } catch { /* yoksay */ } };
    window.addEventListener("pagehide", stop);
    return () => { window.removeEventListener("pagehide", stop); halt(); };
  }, [synth, halt]);

  function update(next: Partial<Prefs>) {
    const p = { ...prefs, ...next };
    prefsRef.current = p;
    storePrefs(p);
    if (status === "playing" && ("rate" in next || "voiceURI" in next)) speakFrom(idxRef.current);
  }

  if (support === "pending") return null;
  if (!synth) {
    return (
      <p className="flex items-center gap-2 rounded-lg bg-black/5 px-3 py-2 text-xs ag-muted">
        <Headphones size={14} /> Bu tarayıcı sesli anlatımı desteklemiyor. Chrome, Edge veya Safari&apos;de dene.
      </p>
    );
  }

  const total = chunks.length;
  const playing = status === "playing";
  const trVoice = voices.length > 0;

  return (
    <section className="ag-iblock flex flex-col gap-2" aria-label="Sesli anlatım">
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-sm font-medium"><Headphones size={15} /> Dinle</span>
        <button
          type="button"
          className={`ag-btn ${playing ? "ag-btn-soft" : "ag-btn-dark"}`}
          onClick={() => (playing ? (halt(), setStatus("paused")) : speakFrom(status === "paused" ? idxRef.current : 0))}
          disabled={total === 0}
        >
          {playing ? <><Pause size={14} /> Duraklat</> : <><Play size={14} /> {status === "paused" ? "Devam et" : prefs.autoNext && canNext ? "Baştan sona dinle" : "Bu bölümü dinle"}</>}
        </button>
        <button type="button" className="ag-btn ag-btn-outline" disabled={status === "idle"} onClick={() => { halt(); setStatus("idle"); setIdx(0); idxRef.current = 0; }} aria-label="Durdur"><Square size={13} /></button>
        <button type="button" className="ag-btn ag-btn-outline" disabled={status === "idle"} onClick={() => speakFrom(Math.max(idxRef.current - 1, 0))} aria-label="Önceki cümle"><SkipBack size={13} /></button>
        <button type="button" className="ag-btn ag-btn-outline" disabled={status === "idle"} onClick={() => speakFrom(Math.min(idxRef.current + 1, total - 1))} aria-label="Sonraki cümle"><SkipForward size={13} /></button>
        <button
          type="button"
          role="switch"
          aria-checked={prefs.autoNext}
          onClick={() => update({ autoNext: !prefs.autoNext })}
          title="Açıkken bölüm bitince sonraki adıma geçer ve anlatmaya devam eder (son adımda durur)"
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs ${prefs.autoNext ? "border-black bg-black text-white" : "border-black/15 bg-white"}`}
        >
          <span className={`inline-block h-3 w-6 rounded-full p-0.5 ${prefs.autoNext ? "bg-emerald-400" : "bg-black/20"}`}>
            <span className={`block h-2 w-2 rounded-full bg-white transition-transform ${prefs.autoNext ? "translate-x-3" : ""}`} />
          </span>
          Otomatik geç: {prefs.autoNext ? "Açık" : "Kapalı"}
        </button>
        <label className="ml-auto flex items-center gap-1 text-xs ag-muted">
          Hız
          <select className="rounded-md border border-black/15 bg-white px-1.5 py-1 text-xs" value={prefs.rate} onChange={(e) => update({ rate: Number(e.target.value) })}>
            {RATES.map((r) => <option key={r} value={r}>{r}×</option>)}
          </select>
        </label>
      </div>

      {status !== "idle" && total > 0 && (
        <>
          <div className="ag-progress" aria-label="Anlatım ilerlemesi"><span style={{ width: `${Math.round(((idx + 1) / total) * 100)}%` }} /></div>
          <p className="text-sm leading-relaxed" aria-live="polite">{chunks[idx]?.text}</p>
        </>
      )}

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs ag-muted">
        {trVoice && (
          <label className="flex items-center gap-1">
            Ses
            <select className="max-w-[14rem] rounded-md border border-black/15 bg-white px-1.5 py-1 text-xs" value={prefs.voiceURI || voices[0].voiceURI} onChange={(e) => update({ voiceURI: e.target.value })}>
              {voices.map((v) => <option key={v.voiceURI} value={v.voiceURI}>{v.name}</option>)}
            </select>
          </label>
        )}
      </div>
      {!trVoice && <p className="text-xs text-amber-800">Cihazında Türkçe ses bulunamadı; varsayılan ses kullanılır, telaffuz bozuk olabilir. Telefon/bilgisayar ayarlarından Türkçe ses paketi ekleyebilirsin.</p>}
      {error && <p role="alert" className="text-xs text-red-700">{error}</p>}
      <p className="text-[11px] ag-muted">Ekran kilitlenirse veya sekme arka plana giderse anlatım durabilir. Kod ve çizimler okunmaz, ekrana yönlendirilir.</p>
    </section>
  );
}
