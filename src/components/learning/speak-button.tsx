"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Square, Volume2 } from "lucide-react";
import type { SpeechChunk } from "@/lib/learning/speech";
import { claimSpeech, onSpeechClaimed, playChunks, useSpeechEnv } from "./speech-engine";

/** Tek bir metin için küçük hoparlör düğmesi: tıklayınca anlatır, tekrar tıklayınca durdurur. */
export function SpeakButton({ build, label = "Sesli dinle", onError }: { build: () => SpeechChunk[]; label?: string; onError?: (m: string) => void }) {
  const { support } = useSpeechEnv();
  const owner = useId();
  const [playing, setPlaying] = useState(false);
  const stopRef = useRef<(() => void) | null>(null);

  const halt = () => { stopRef.current?.(); stopRef.current = null; setPlaying(false); };

  useEffect(() => onSpeechClaimed(owner, () => { stopRef.current?.(); stopRef.current = null; setPlaying(false); }), [owner]);
  useEffect(() => () => { stopRef.current?.(); }, []);

  if (support !== "yes") return null;

  function toggle() {
    if (playing) { halt(); return; }
    const chunks = build();
    if (!chunks.length) return;
    claimSpeech(owner);
    setPlaying(true);
    stopRef.current = playChunks(chunks, 0, {
      onEnd: () => { stopRef.current = null; setPlaying(false); },
      onError: (m) => { stopRef.current = null; setPlaying(false); onError?.(m); },
    });
  }

  return (
    <button type="button" onClick={toggle} className="ag-btn ag-btn-outline" aria-pressed={playing} aria-label={playing ? "Anlatımı durdur" : label} title={playing ? "Durdur" : label}>
      {playing ? <Square size={14} /> : <Volume2 size={14} />}
    </button>
  );
}
