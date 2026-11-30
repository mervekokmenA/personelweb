"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import type { ItemState } from "@/lib/learning/practice";
import { saveLessonItem } from "@/app/kendi-egitimlerim/practice-actions";

interface Ctx {
  items: Record<string, ItemState>;
  report: (id: string, patch: ItemState) => void;
  persistent: boolean;
}

const LessonStateCtx = createContext<Ctx | null>(null);

/** Dersteki etkileşimli blokların durumunu tutar ve sunucuya kaydeder. Sağlayıcı yoksa bloklar yalnızca yerel çalışır. */
export function LessonStateProvider({
  moduleId,
  lessonId,
  initial,
  children,
}: {
  moduleId: string;
  lessonId: string;
  initial: Record<string, ItemState>;
  children: ReactNode;
}) {
  const [items, setItems] = useState(initial);
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  const report = useCallback(
    (id: string, patch: ItemState) => {
      setItems((cur) => {
        const prev = cur[id] ?? {};
        return { ...cur, [id]: { ...prev, ...patch, ok: prev.ok || patch.ok || undefined } };
      });
      // Kayıtları sıraya diz: eşzamanlı yazma yarışını önler.
      queue.current = queue.current.then(() => saveLessonItem(moduleId, lessonId, id, patch).catch(() => undefined));
    },
    [moduleId, lessonId]
  );

  const value = useMemo<Ctx>(() => ({ items, report, persistent: true }), [items, report]);
  return <LessonStateCtx.Provider value={value}>{children}</LessonStateCtx.Provider>;
}

const LOCAL: Ctx = { items: {}, report: () => undefined, persistent: false };

export function useLessonState(): Ctx {
  return useContext(LessonStateCtx) ?? LOCAL;
}
