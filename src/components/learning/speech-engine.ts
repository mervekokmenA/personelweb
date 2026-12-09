"use client";

/** Seslendirme için ortak yardımcılar: tercihler (tarayıcıda saklanır), destek/ses listesi ve tek seferlik oynatıcı. */
import { useSyncExternalStore } from "react";
import { rankVoices, type SpeechChunk } from "@/lib/learning/speech";

const PREF_KEY = "ag-lesson-audio-v1";
export const RATES = [0.8, 0.9, 1, 1.1, 1.25, 1.5];

export interface Prefs { rate: number; voiceURI: string; autoNext: boolean }

export const DEFAULT_PREFS: Prefs = { rate: 0.9, voiceURI: "", autoNext: false };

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
export const getPrefs = () => (prefCache ??= loadPrefs());
export const subscribePrefs = (l: () => void) => { prefListeners.add(l); return () => { prefListeners.delete(l); }; };
export function storePrefs(p: Prefs) {
  prefCache = p;
  try { localStorage.setItem(PREF_KEY, JSON.stringify(p)); } catch { /* özel pencere / kapalı depolama: sessizce geç */ }
  prefListeners.forEach((l) => l());
}

// Destek ve ses listesi (voiceschanged ile gelir)
export const supportsSpeech = () => "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
export const noopSubscribe = () => () => {};
export const NO_VOICES: SpeechSynthesisVoice[] = [];
let voiceCache: SpeechSynthesisVoice[] = [];
let voiceKey = "";
export function getVoiceList(): SpeechSynthesisVoice[] {
  if (!supportsSpeech()) return voiceCache;
  const list = rankVoices(window.speechSynthesis.getVoices());
  const key = list.map((v) => v.voiceURI).join("|");
  if (key !== voiceKey) { voiceKey = key; voiceCache = list; }
  return voiceCache;
}
export const subscribeVoices = (l: () => void) => {
  if (!supportsSpeech()) return () => {};
  window.speechSynthesis.addEventListener?.("voiceschanged", l);
  return () => window.speechSynthesis.removeEventListener?.("voiceschanged", l);
};


export type SpeechSupport = "pending" | "yes" | "no";
/** Tarayıcı desteği (SSR'de "pending"), tercihler ve Türkçe ses listesi. */
export function useSpeechEnv() {
  const support = useSyncExternalStore<SpeechSupport>(noopSubscribe, () => (supportsSpeech() ? "yes" : "no"), () => "pending");
  const prefs = useSyncExternalStore(subscribePrefs, getPrefs, () => DEFAULT_PREFS);
  const voices = useSyncExternalStore(subscribeVoices, getVoiceList, () => NO_VOICES);
  return { support, prefs, voices };
}

/** Aynı anda tek anlatım çalışsın: biri başlayınca diğerleri kendini durdurur. */
const CLAIM = "ag-speech-claim";
export function claimSpeech(owner: string) {
  window.dispatchEvent(new CustomEvent(CLAIM, { detail: owner }));
}
export function onSpeechClaimed(owner: string, fn: () => void): () => void {
  const h = (e: Event) => { if ((e as CustomEvent<string>).detail !== owner) fn(); };
  window.addEventListener(CLAIM, h);
  return () => window.removeEventListener(CLAIM, h);
}

export interface PlayCallbacks {
  onIndex?: (i: number) => void;
  onEnd?: () => void;
  onError?: (message: string) => void;
}

/** Parçaları sırayla okur (parçalar arası bekleme dahil). Dönen işlev anlatımı durdurur. */
export function playChunks(chunks: SpeechChunk[], from: number, cb: PlayCallbacks = {}): () => void {
  const synth = window.speechSynthesis;
  let alive = true;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let keep: SpeechSynthesisUtterance | null = null; // Chrome: başvuru tutulmazsa onend tetiklenmeyebilir
  const stop = () => {
    alive = false;
    if (timer) clearTimeout(timer);
    try { synth.cancel(); } catch { /* yoksay */ }
  };
  const play = (n: number) => {
    if (!alive) return;
    if (n >= chunks.length) { alive = false; cb.onEnd?.(); return; }
    cb.onIndex?.(n);
    const prefs = getPrefs();
    const u = new SpeechSynthesisUtterance(chunks[n].text);
    u.lang = "tr-TR";
    u.rate = prefs.rate;
    const v = synth.getVoices().find((x) => x.voiceURI === prefs.voiceURI) ?? rankVoices(synth.getVoices())[0];
    if (v) u.voice = v;
    u.onend = () => { if (alive) timer = setTimeout(() => play(n + 1), Math.round(chunks[n].pause / Math.max(prefs.rate, 0.5))); };
    u.onerror = (e) => {
      if (!alive || e.error === "canceled" || e.error === "interrupted") return;
      console.error("Seslendirme hatası:", e.error);
      stop();
      cb.onError?.("Seslendirme başlatılamadı. Tarayıcı sesi engellemiş olabilir; sayfaya bir kez dokunup tekrar dene.");
    };
    keep = u;
    try { synth.speak(keep); } catch (err) {
      console.error("Seslendirme hatası:", err);
      stop();
      cb.onError?.("Bu tarayıcı seslendirmeyi başlatamadı.");
    }
  };
  try { synth.cancel(); } catch { /* yoksay */ }
  // Chrome: cancel() hemen ardından speak() bazen yutulur; kısa bir bekleme güvenilir.
  timer = setTimeout(() => play(from), 60);
  return stop;
}
