"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Eye, EyeOff, Layers, List, Pencil, Plus, RotateCcw, Shuffle, StickyNote, Trash2, X } from "lucide-react";
import { Markdown } from "@/components/learning/markdown";
import { LessonAudio } from "@/components/learning/lesson-audio";
import { SpeakButton } from "@/components/learning/speak-button";
import { narrateQuestion, narrateQuestions } from "@/lib/learning/speech";
import {
  addCustomQuestion, deleteCustomQuestion, resetTopicProgress, saveQuestionNote, setQuestionStatus, updateCustomQuestion,
} from "@/app/kendi-egitimlerim/mulakat/actions";
import type { CustomQuestion, ProgressEntry } from "@/lib/interview/server";
import type { InterviewStatus } from "@/lib/interview/limits";
import { DEFAULT_CUSTOM_CATEGORY, MAX_ANSWER, MAX_CATEGORY, MAX_NOTE, MAX_QUESTION } from "@/lib/interview/limits";

export interface StudyQuestion { id: string; q: string; a: string; tip?: string; level: 1 | 2 | 3 }
export interface StudyTopic {
  id: string;
  title: string;
  description: string;
  categories: { id: string; title: string; area?: string; questions: StudyQuestion[] }[];
}

interface Item {
  key: string;
  categoryId: string;
  categoryTitle: string;
  area?: string;
  q: string;
  a: string;
  tip?: string;
  level: 1 | 2 | 3;
  customId?: string;
}

type StatusFilter = "all" | "new" | "review" | "known";
type Mode = "list" | "card";

const LEVELS: Record<number, string> = { 1: "Temel", 2: "Orta", 3: "İleri" };
const STATUS_FILTERS: { id: StatusFilter; label: string }[] = [
  { id: "all", label: "Hepsi" },
  { id: "new", label: "Çalışılmadı" },
  { id: "review", label: "Tekrar" },
  { id: "known", label: "Biliyorum" },
];

/** Basit, tohumlu karıştırma (render sırasında Math.random kullanmamak için). */
function shuffled<T>(arr: T[], seed: number): T[] {
  const a = [...arr];
  let s = seed >>> 0 || 1;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

const norm = (s: string) => s.toLocaleLowerCase("tr");

export function InterviewStudy({
  topic, initialProgress, initialCustom, degraded, initialFilter = "all", initialMode = "list",
}: {
  topic: StudyTopic;
  initialProgress: Record<string, ProgressEntry>;
  initialCustom: CustomQuestion[];
  degraded: boolean;
  initialFilter?: StatusFilter;
  initialMode?: Mode;
}) {
  const [progress, setProgress] = useState(initialProgress);
  const [custom, setCustom] = useState(initialCustom);
  const [mode, setMode] = useState<Mode>(initialMode);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(initialFilter);
  const [areaFilter, setAreaFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [levelFilter, setLevelFilter] = useState<0 | 1 | 2 | 3>(0);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [noteOpen, setNoteOpen] = useState<Set<string>>(new Set());
  const [seed, setSeed] = useState(1);
  const [cardIdx, setCardIdx] = useState(0);
  const [msg, setMsg] = useState<{ text: string; error: boolean } | null>(null);
  const [form, setForm] = useState<{ id?: string; category: string; question: string; answer: string } | null>(null);
  const [busy, setBusy] = useState(false);

  const notify = useCallback((text: string, error = false) => {
    setMsg({ text, error });
    setTimeout(() => setMsg((m) => (m?.text === text ? null : m)), error ? 6000 : 2500);
  }, []);

  const items: Item[] = useMemo(() => {
    const fixed = topic.categories.flatMap((c) =>
      c.questions.map((q) => ({ key: `${topic.id}/${q.id}`, categoryId: c.id, categoryTitle: c.title, area: c.area, q: q.q, a: q.a, tip: q.tip, level: q.level })),
    );
    const own = custom
      .filter((c) => c.topicId === topic.id)
      .map((c) => ({ key: `custom:${c.id}`, categoryId: `c:${c.category}`, categoryTitle: c.category, q: c.question, a: c.answer, level: 2 as const, customId: c.id }));
    return [...fixed, ...own];
  }, [topic, custom]);

  const statusOf = useCallback((key: string): "new" | InterviewStatus => progress[key]?.status ?? "new", [progress]);

  const areas = useMemo(() => {
    const map = new Map<string, number>();
    for (const it of items) if (it.area) map.set(it.area, (map.get(it.area) ?? 0) + 1);
    return [...map.entries()].map(([name, count]) => ({ name, count }));
  }, [items]);

  const categories = useMemo(() => {
    const map = new Map<string, { id: string; title: string; count: number }>();
    for (const it of items) {
      if (areaFilter !== "all" && it.area !== areaFilter) continue;
      const c = map.get(it.categoryId) ?? { id: it.categoryId, title: it.categoryTitle, count: 0 };
      c.count++;
      map.set(it.categoryId, c);
    }
    return [...map.values()];
  }, [items, areaFilter]);

  const counts = useMemo(() => {
    let known = 0, review = 0;
    for (const it of items) { const s = progress[it.key]?.status; if (s === "known") known++; else if (s === "review") review++; }
    return { known, review, fresh: items.length - known - review, total: items.length };
  }, [items, progress]);

  const filtered = useMemo(() => {
    const q = norm(search.trim());
    return items.filter((it) => {
      if (areaFilter !== "all" && it.area !== areaFilter) return false;
      if (categoryFilter !== "all" && it.categoryId !== categoryFilter) return false;
      if (levelFilter && it.level !== levelFilter) return false;
      if (statusFilter !== "all" && statusOf(it.key) !== statusFilter) return false;
      if (q && !norm(`${it.q} ${it.a} ${progress[it.key]?.note ?? ""}`).includes(q)) return false;
      return true;
    });
  }, [items, areaFilter, categoryFilter, levelFilter, statusFilter, search, statusOf, progress]);

  const cardList = useMemo(() => (seed > 1 ? shuffled(filtered, seed) : filtered), [filtered, seed]);
  const idx = Math.min(cardIdx, Math.max(0, cardList.length - 1));
  const current = cardList[idx];
  const listChunks = useMemo(() => narrateQuestions(mode === "list" ? filtered : []), [filtered, mode]);
  const cardChunks = useMemo(() => (mode === "card" && current ? narrateQuestion(current) : []), [current, mode]);

  async function mark(key: string, status: InterviewStatus) {
    const prev = progress[key];
    setProgress((p) => ({ ...p, [key]: { status, note: p[key]?.note ?? "" } }));
    const res = await setQuestionStatus(key, status).catch(() => ({ ok: false as const, error: "Bağlantı yok: durum kaydedilemedi." }));
    if (!res.ok) {
      setProgress((p) => { const n = { ...p }; if (prev) n[key] = prev; else delete n[key]; return n; });
      notify(res.error, true);
    }
  }

  async function saveNote(key: string, note: string) {
    if ((progress[key]?.note ?? "") === note) return;
    const prev = progress[key];
    setProgress((p) => ({ ...p, [key]: { status: p[key]?.status ?? "review", note } }));
    const res = await saveQuestionNote(key, note).catch(() => ({ ok: false as const, error: "Bağlantı yok: not kaydedilemedi." }));
    if (res.ok) notify("Not kaydedildi");
    else {
      setProgress((p) => { const n = { ...p }; if (prev) n[key] = prev; else delete n[key]; return n; });
      notify(res.error, true);
    }
  }

  const toggle = (set: Set<string>, key: string) => { const n = new Set(set); if (n.has(key)) n.delete(key); else n.add(key); return n; };

  async function submitForm() {
    if (!form) return;
    setBusy(true);
    try {
      if (form.id) {
        const res = await updateCustomQuestion(form.id, form);
        if (!res.ok) return notify(res.error, true);
        setCustom((list) => list.map((c) => (c.id === form.id ? { ...c, category: form.category.trim() || DEFAULT_CUSTOM_CATEGORY, question: form.question.trim(), answer: form.answer.trim() } : c)));
        notify("Soru güncellendi");
      } else {
        const res = await addCustomQuestion({ topicId: topic.id, ...form });
        if (!res.ok || !res.data) return notify(res.ok ? "Kaydedilemedi" : res.error, true);
        setCustom((list) => [...list, { id: res.data!.id, topicId: topic.id, category: form.category.trim() || DEFAULT_CUSTOM_CATEGORY, question: form.question.trim(), answer: form.answer.trim() }]);
        notify("Soru eklendi");
      }
      setForm(null);
    } catch {
      notify("Bağlantı yok: soru kaydedilemedi. Metni kaybetmemek için formu açık bıraktım, tekrar dene.", true);
    } finally {
      setBusy(false);
    }
  }

  async function removeCustom(id: string) {
    if (!confirm("Bu sorun silinsin mi?")) return;
    const res = await deleteCustomQuestion(id).catch(() => ({ ok: false as const, error: "Bağlantı yok: silinemedi." }));
    if (!res.ok) return notify(res.error, true);
    setCustom((l) => l.filter((c) => c.id !== id));
    setProgress((p) => { const n = { ...p }; delete n[`custom:${id}`]; return n; });
  }

  async function resetAll() {
    if (!confirm(`${topic.title}: tüm "biliyorum/tekrar" durumları ve notların silinsin mi? (Kendi eklediğin sorular silinmez.)`)) return;
    const res = await resetTopicProgress(topic.id).catch(() => ({ ok: false as const, error: "Bağlantı yok: sıfırlanamadı." }));
    if (!res.ok) return notify(res.error, true);
    setProgress((p) => Object.fromEntries(Object.entries(p).filter(([k]) => !k.startsWith(`${topic.id}/`))));
    notify("Sıfırlandı");
  }

  // Kart modunda klavye kısayolları: ← → gezin, Boşluk/Enter cevabı göster, K biliyorum, R tekrar
  useEffect(() => {
    if (mode !== "card" || !current) return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "ArrowRight") setCardIdx(Math.min(idx + 1, cardList.length - 1));
      else if (e.key === "ArrowLeft") setCardIdx(Math.max(idx - 1, 0));
      else if (e.key === " " || e.key === "Enter") { e.preventDefault(); setOpen((o) => toggle(o, current.key)); }
      else if (e.key.toLowerCase() === "k") void mark(current.key, "known").then(() => setCardIdx(Math.min(idx + 1, cardList.length - 1)));
      else if (e.key.toLowerCase() === "r") void mark(current.key, "review").then(() => setCardIdx(Math.min(idx + 1, cardList.length - 1)));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const pct = counts.total ? Math.round((counts.known / counts.total) * 100) : 0;

  const renderQuestion = (it: Item, big = false) => {
    const st = statusOf(it.key);
    const isOpen = open.has(it.key);
    const note = progress[it.key]?.note ?? "";
    const noteShown = noteOpen.has(it.key) || note !== "";
    return (
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <span className="ag-pill">{it.categoryTitle}</span>
          <span className="ag-pill">{LEVELS[it.level]}</span>
          {st === "known" && <span className="ag-pill ag-pill-green">Biliyorum</span>}
          {st === "review" && <span className="ag-pill" style={{ background: "#fde9c9", color: "#6b4510" }}>Tekrar</span>}
        </div>
        <h3 className={`${big ? "text-xl" : "text-base"} font-medium leading-snug`}>{it.q}</h3>

        {isOpen ? (
          <div className="flex flex-col gap-3">
            <div className="ag-quote-box">{it.a ? <Markdown source={it.a} /> : <p className="text-sm ag-muted">Bu soru için henüz cevap yazmadın.</p>}</div>
            {it.tip && <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900"><strong>İpucu:</strong> {it.tip}</p>}
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-2">
          <SpeakButton build={() => narrateQuestion(it)} label="Soruyu ve cevabı sesli dinle" onError={(m) => notify(m, true)} />
          <button onClick={() => setOpen((o) => toggle(o, it.key))} className="ag-btn ag-btn-dark">
            {isOpen ? <><EyeOff size={14} /> Cevabı gizle</> : <><Eye size={14} /> Cevabı göster</>}
          </button>
          <button onClick={() => void mark(it.key, "known")} className={`ag-btn ${st === "known" ? "ag-btn-dark" : "ag-btn-outline"}`} aria-pressed={st === "known"}><Check size={14} /> Biliyorum</button>
          <button onClick={() => void mark(it.key, "review")} className={`ag-btn ${st === "review" ? "ag-btn-dark" : "ag-btn-outline"}`} aria-pressed={st === "review"}><RotateCcw size={14} /> Tekrar çalış</button>
          <button onClick={() => setNoteOpen((o) => toggle(o, it.key))} className="ag-btn ag-btn-outline"><StickyNote size={14} /> {note ? "Notum" : "Not ekle"}</button>
          {it.customId && (
            <>
              <button onClick={() => setForm({ id: it.customId, category: it.categoryTitle, question: it.q, answer: it.a })} className="ag-btn ag-btn-outline" aria-label="Soruyu düzenle"><Pencil size={14} /></button>
              <button onClick={() => void removeCustom(it.customId!)} className="ag-btn ag-btn-outline" aria-label="Soruyu sil"><Trash2 size={14} /></button>
            </>
          )}
        </div>

        {noteShown && (
          <textarea
            key={`${it.key}:${note}`}
            defaultValue={note}
            maxLength={MAX_NOTE}
            rows={3}
            placeholder="Kendi cümlelerinle cevabını / örneğini yaz (bırakınca kaydedilir)…"
            aria-label="Kişisel not"
            onBlur={(e) => void saveNote(it.key, e.target.value)}
            className="ag-textarea"
          />
        )}
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-5">
      {degraded && (
        <p role="alert" className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900">
          Veritabanına şu an ulaşılamıyor: sorular ve cevaplar açılıyor ama <strong>durum, not ve kendi sorular kaydedilmeyebilir</strong>. Sayfayı biraz sonra yenile.
        </p>
      )}

      <section className="ag-panel flex flex-col gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="text-sm"><strong className="text-lg">%{pct}</strong> hazır · {counts.known}/{counts.total} soru biliniyor</p>
          <p className="text-xs ag-muted">{counts.review} tekrar · {counts.fresh} çalışılmadı</p>
        </div>
        <div className="ag-progress"><span style={{ width: `${pct}%` }} /></div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex overflow-hidden rounded-full border border-[var(--ag-border)]" role="group" aria-label="Çalışma modu">
            <button onClick={() => setMode("list")} className={`flex items-center gap-1.5 px-3 py-1.5 text-sm ${mode === "list" ? "bg-[#111812] text-white" : ""}`} aria-pressed={mode === "list"}><List size={14} /> Liste</button>
            <button onClick={() => setMode("card")} className={`flex items-center gap-1.5 px-3 py-1.5 text-sm ${mode === "card" ? "bg-[#111812] text-white" : ""}`} aria-pressed={mode === "card"}><Layers size={14} /> Kart</button>
          </div>
          {mode === "card" && (
            <button onClick={() => { setSeed((Date.now() % 100000) + 2); setCardIdx(0); }} className="ag-btn ag-btn-outline"><Shuffle size={14} /> Karıştır</button>
          )}
          <button onClick={() => setForm({ category: DEFAULT_CUSTOM_CATEGORY, question: "", answer: "" })} className="ag-btn ag-btn-outline"><Plus size={14} /> Kendi sorumu ekle</button>
          <button onClick={() => void resetAll()} className="ml-auto text-xs ag-muted underline">Konuyu sıfırla</button>
        </div>
      </section>

      {form && (
        <form
          onSubmit={(e) => { e.preventDefault(); void submitForm(); }}
          className="ag-panel flex flex-col gap-3"
          aria-label={form.id ? "Soruyu düzenle" : "Yeni soru ekle"}
        >
          <div className="flex items-center justify-between">
            <h2 className="font-medium">{form.id ? "Soruyu düzenle" : "Kendi sorunu ekle"}</h2>
            <button type="button" onClick={() => setForm(null)} aria-label="Kapat" className="ag-icon-btn"><X size={14} /></button>
          </div>
          <label className="flex flex-col gap-1 text-sm">Kategori
            <input list="mulakat-kategoriler" value={form.category} maxLength={MAX_CATEGORY} onChange={(e) => setForm({ ...form, category: e.target.value })} className="ag-input" />
            <datalist id="mulakat-kategoriler">{categories.map((c) => <option key={c.id} value={c.title} />)}</datalist>
          </label>
          <label className="flex flex-col gap-1 text-sm">Soru *
            <input required value={form.question} maxLength={MAX_QUESTION} onChange={(e) => setForm({ ...form, question: e.target.value })} className="ag-input" placeholder="Örn. Mendix'te scheduled event nasıl çalışır?" />
          </label>
          <label className="flex flex-col gap-1 text-sm">Cevap (isteğe bağlı; **kalın**, - liste kullanabilirsin)
            <textarea value={form.answer} maxLength={MAX_ANSWER} rows={6} onChange={(e) => setForm({ ...form, answer: e.target.value })} className="ag-textarea" />
          </label>
          <div className="flex gap-2">
            <button disabled={busy || !form.question.trim()} className="ag-btn ag-btn-dark">{busy ? "Kaydediliyor…" : form.id ? "Güncelle" : "Ekle"}</button>
            <button type="button" onClick={() => setForm(null)} className="ag-btn ag-btn-outline">Vazgeç</button>
          </div>
        </form>
      )}

      <section className="flex flex-col gap-3" aria-label="Filtreler">
        {areas.length > 1 && (
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Alan">
            <span className="text-xs ag-muted">Alan:</span>
            <button onClick={() => { setAreaFilter("all"); setCategoryFilter("all"); setCardIdx(0); }} className={`ag-pill ${areaFilter === "all" ? "ag-pill-green" : ""}`}>Hepsi ({items.length})</button>
            {areas.map((a) => (
              <button key={a.name} onClick={() => { setAreaFilter(a.name); setCategoryFilter("all"); setCardIdx(0); }} className={`ag-pill ${areaFilter === a.name ? "ag-pill-green" : ""}`}>{a.name} ({a.count})</button>
            ))}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setCategoryFilter("all")} className={`ag-pill ${categoryFilter === "all" ? "ag-pill-green" : ""}`}>Tüm kategoriler ({areaFilter === "all" ? items.length : areas.find((a) => a.name === areaFilter)?.count ?? 0})</button>
          {categories.map((c) => (
            <button key={c.id} onClick={() => { setCategoryFilter(c.id); setCardIdx(0); }} className={`ag-pill ${categoryFilter === c.id ? "ag-pill-green" : ""}`}>{areaFilter !== "all" ? c.title.replace(`${areaFilter}: `, "") : c.title} ({c.count})</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {STATUS_FILTERS.map((f) => (
            <button key={f.id} onClick={() => { setStatusFilter(f.id); setCardIdx(0); }} className={`ag-pill ${statusFilter === f.id ? "ag-pill-green" : ""}`}>{f.label}</button>
          ))}
          <select value={levelFilter} onChange={(e) => { setLevelFilter(Number(e.target.value) as 0 | 1 | 2 | 3); setCardIdx(0); }} aria-label="Seviye" className="ag-input w-auto">
            <option value={0}>Tüm seviyeler</option>
            <option value={1}>Temel</option>
            <option value={2}>Orta</option>
            <option value={3}>İleri</option>
          </select>
          <input type="search" value={search} onChange={(e) => { setSearch(e.target.value); setCardIdx(0); }} placeholder="Soru, cevap veya notlarda ara…" aria-label="Ara" className="ag-input min-w-[12rem] flex-1" />
        </div>
        <p className="text-xs ag-muted">{filtered.length} soru gösteriliyor{mode === "card" ? " · Kısayollar: ← → gezin, Boşluk cevabı göster, K biliyorum, R tekrar" : ""}</p>
      </section>

      {filtered.length > 0 && (mode === "list" ? (
        <LessonAudio chunks={listChunks} canNext={false} playLabel="Listeyi baştan sona dinle" hint="Her sorunun yanındaki hoparlör simgesi yalnızca o soruyu anlatır." />
      ) : (
        <LessonAudio chunks={cardChunks} canNext={idx < cardList.length - 1} onNext={() => setCardIdx(idx + 1)} playLabel="Bu kartı dinle" hint="“Otomatik geç” açıkken kartlar arka arkaya anlatılır; tercih ettiğin zaman kapat." />
      ))}

      {filtered.length === 0 ? (
        <p className="ag-panel text-sm ag-muted">Bu filtreyle soru yok. Filtreleri temizle ya da kendi sorunu ekle.</p>
      ) : mode === "list" ? (
        <ol className="flex flex-col gap-3">
          {filtered.map((it, i) => (
            <li key={it.key} className="ag-panel flex gap-3">
              <span className="w-7 shrink-0 pt-0.5 text-right text-sm tabular-nums ag-muted">{i + 1}.</span>
              <div className="min-w-0 flex-1">{renderQuestion(it)}</div>
            </li>
          ))}
        </ol>
      ) : current ? (
        <section className="ag-panel flex flex-col gap-4" aria-label="Soru kartı">
          <p className="text-xs ag-muted">Kart {idx + 1} / {cardList.length}</p>
          {renderQuestion(current, true)}
          <div className="flex items-center justify-between gap-2 border-t border-[var(--ag-border)] pt-3">
            <button onClick={() => setCardIdx(Math.max(idx - 1, 0))} disabled={idx === 0} className="ag-btn ag-btn-outline"><ChevronLeft size={14} /> Önceki</button>
            <button onClick={() => setCardIdx(Math.min(idx + 1, cardList.length - 1))} disabled={idx >= cardList.length - 1} className="ag-btn ag-btn-dark">Sonraki <ChevronRight size={14} /></button>
          </div>
        </section>
      ) : null}

      {msg && (
        <div role={msg.error ? "alert" : "status"} className={`fixed bottom-4 left-1/2 z-50 max-w-[90vw] -translate-x-1/2 rounded-xl px-4 py-2 text-sm shadow-lg ${msg.error ? "bg-red-600 text-white" : "bg-[#111812] text-white"}`}>
          {msg.text}
        </div>
      )}
    </div>
  );
}
