"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckSquare, History, Plus, Trash2 } from "lucide-react";
import { addDailyTask, deleteDailyTask, setDailyTaskDone } from "@/app/gunluk-isler/actions";
import { MAX_TASK_TITLE, msUntilTrMidnight, trDay, type DailyTaskDTO } from "@/lib/daily-tasks";

/** Ana sayfa: Günlük işler. Gece 12'de (Türkiye saati) liste yenilenir; önceki günün işleri pasif olur, yapılanlar geçmişte kalır. */
export function DailyTasksCard({ day, initial }: { day: string; initial: DailyTaskDTO[] }) {
  const router = useRouter();
  const [tasks, setTasks] = useState(initial);
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const input = useRef<HTMLInputElement>(null);

  // Sunucudan gelen liste (yenileme sonrası) yerel durumu eşitler.
  const [seen, setSeen] = useState(initial);
  if (seen !== initial) { setSeen(initial); setTasks(initial); }

  // Sayfa gece yarısını geçerse (açık kalmışsa) yeni güne geç.
  useEffect(() => {
    const check = () => { if (trDay() !== day) router.refresh(); };
    const t = setTimeout(check, msUntilTrMidnight() + 1500);
    document.addEventListener("visibilitychange", check);
    window.addEventListener("focus", check);
    return () => { clearTimeout(t); document.removeEventListener("visibilitychange", check); window.removeEventListener("focus", check); };
  }, [day, router]);

  const doneCount = tasks.filter((t) => t.done).length;

  function add(e: React.FormEvent) {
    e.preventDefault();
    const value = title.trim();
    if (!value) return;
    setError(null);
    startTransition(async () => {
      const res = await addDailyTask(value);
      if (res.ok && res.data) { setTasks((l) => [...l, res.data!]); setTitle(""); input.current?.focus(); }
      else if (!res.ok) setError(res.error);
    });
  }

  function toggle(t: DailyTaskDTO) {
    setError(null);
    setTasks((l) => l.map((x) => (x.id === t.id ? { ...x, done: !t.done } : x))); // iyimser güncelleme
    startTransition(async () => {
      const res = await setDailyTaskDone(t.id, !t.done);
      if (!res.ok) {
        setTasks((l) => l.map((x) => (x.id === t.id ? { ...x, done: t.done } : x)));
        setError(res.error);
        router.refresh();
      }
    });
  }

  function remove(t: DailyTaskDTO) {
    setError(null);
    const before = tasks;
    setTasks((l) => l.filter((x) => x.id !== t.id));
    startTransition(async () => {
      const res = await deleteDailyTask(t.id);
      if (!res.ok) { setTasks(before); setError(res.error); }
    });
  }

  return (
    <section className="card flex h-full flex-col gap-3 p-5" aria-label="Günlük işler">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-muted">
          <CheckSquare size={16} /> Günlük işler
        </h2>
        <span className="text-xs text-muted" aria-live="polite">{tasks.length > 0 ? `${doneCount}/${tasks.length} yapıldı` : "Bugün"}</span>
      </div>

      <form onSubmit={add} className="flex gap-2">
        <input
          ref={input}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={MAX_TASK_TITLE}
          placeholder="Aklına gelen işi yaz…"
          aria-label="Yeni iş"
          className="min-w-0 flex-1 rounded-lg border border-black/15 bg-white px-3 py-2 text-sm"
        />
        <button type="submit" disabled={pending || !title.trim()} className="flex items-center gap-1 rounded-lg bg-accent-mint px-3 py-2 text-sm font-medium disabled:opacity-50" aria-label="İş ekle">
          <Plus size={15} /> Ekle
        </button>
      </form>

      {error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>}

      {tasks.length === 0 ? (
        <p className="text-sm text-muted">Bugün için iş yok. Yukarıdan ekleyebilirsin.</p>
      ) : (
        <ul className="flex flex-col gap-1.5">
          {tasks.map((t) => (
            <li key={t.id} className="group flex items-start gap-2 text-sm">
              <label className="flex min-w-0 flex-1 cursor-pointer items-start gap-2">
                <input type="checkbox" checked={t.done} onChange={() => toggle(t)} className="mt-0.5 size-4 shrink-0 accent-[var(--accent-mint,#2f7d5b)]" />
                <span className={`break-words ${t.done ? "text-muted line-through" : ""}`}>{t.title}</span>
              </label>
              <button type="button" onClick={() => remove(t)} aria-label={`Sil: ${t.title}`} className="shrink-0 rounded p-1 text-muted opacity-60 hover:opacity-100">
                <Trash2 size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto flex items-center justify-between gap-2 pt-1 text-xs text-muted">
        <span>Gece 12&apos;de liste sıfırlanır; yapılanlar geçmişte kalır.</span>
        <Link href="/gunluk-isler" className="flex shrink-0 items-center gap-1 underline"><History size={12} /> Geçmiş</Link>
      </div>
    </section>
  );
}
