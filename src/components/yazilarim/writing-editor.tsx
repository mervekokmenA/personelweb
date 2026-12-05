"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import TextAlign from "@tiptap/extension-text-align";
import Placeholder from "@tiptap/extension-placeholder";
import {
  ChevronDown, StickyNote, Save, Download, Bold, Italic, Underline as UnderlineIcon, Strikethrough, Heading1, Heading2, Heading3,
  List, ListOrdered, Quote, AlignLeft, AlignCenter, AlignRight, AlignJustify, Undo2, Redo2, Minus, FileText, Printer, FileType,
} from "lucide-react";
import { saveWriting, type SaveInput } from "@/app/yazilarim/actions";
import { activeEditors, clearDraft, isNetworkError, loadDraft, saveDraft, type Draft } from "@/lib/writing-drafts";
import {
  GOAL_LABELS, GOAL_TYPES, PAGE_SIZES, buildDocumentHtml, countSentences, countWords, pageContentPx, pageSizeOf, safeFileName, MAX_CONTENT_CHARS, CONTENT_WARN_RATIO } from "@/lib/writing";

const AUTOSAVE_MS = 5 * 60 * 1000;

interface Props {
  id: string;
  initialTitle: string;
  initialContent: string;
  initialPageSize: string;
  initialGoalType: string;
  initialGoalValue: number;
  initialNote: string;
  /** Sunucudaki son kayıt zamanı (ISO): yerel taslağın güncel olup olmadığını anlamak için */
  initialUpdatedAt: string;
}

function download(name: string, mime: string, data: string) {
  const url = URL.createObjectURL(new Blob([data], { type: mime }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

function printHtml(html: string) {
  const iframe = document.createElement("iframe");
  iframe.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
  document.body.appendChild(iframe);
  const doc = iframe.contentDocument!;
  doc.open();
  doc.write(html);
  doc.close();
  setTimeout(() => {
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    setTimeout(() => iframe.remove(), 60_000);
  }, 300);
}

function ToolBtn({ label, active, onClick, children, disabled }: { label: string; active?: boolean; onClick: () => void; children: React.ReactNode; disabled?: boolean }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`grid size-8 place-items-center rounded-lg transition-colors disabled:opacity-30 ${active ? "bg-black text-white" : "hover:bg-black/10"}`}
    >
      {children}
    </button>
  );
}

export function WritingEditor({ id, initialTitle, initialContent, initialPageSize, initialGoalType, initialGoalValue, initialNote, initialUpdatedAt }: Props) {
  const [title, setTitle] = useState(initialTitle);
  const [pageSize, setPageSize] = useState(pageSizeOf(initialPageSize).id);
  const [stats, setStats] = useState({ pages: 1, words: 0, sentences: 0, chars: 0 });
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<Date | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [goalType, setGoalType] = useState(GOAL_TYPES.includes(initialGoalType) ? initialGoalType : "");
  const [note, setNote] = useState(initialNote);
  const [noteOpen, setNoteOpen] = useState(initialNote.trim() !== ""); // notu olan yazıda açık başlar
  const [goalValue, setGoalValue] = useState(initialGoalValue > 0 ? String(initialGoalValue) : "");
  const [goalNotice, setGoalNotice] = useState<string | null>(null);
  const wasReached = useRef<boolean | null>(null);
  const [ready, setReady] = useState(false);

  const mirror = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [barH, setBarH] = useState(0);
  const latest = useRef({ title, pageSize, stats, goalType, goalValue, note });
  const dirtyRef = useRef(false);
  const editVersion = useRef(0); // her düzenlemede artar; kayıt sürerken yazılan değişiklik "kaydedildi" sayılmasın
  const savingRef = useRef(false);
  const [offline, setOffline] = useState(false); // son kayıt bağlantı yüzünden gitmedi; bağlantı gelince otomatik denenir
  const [conflictDraft, setConflictDraft] = useState<Draft | null>(null); // sunucuda daha yeni sürüm varken bulunan yerel taslak
  const baseRef = useRef(initialUpdatedAt); // bilinen son sunucu sürümü
  const draftOkRef = useRef(true); // son değişiklik yerel taslağa yazıldı mı
  const draftAtRef = useRef(0);
  const draftTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchRef = useRef<() => void>(() => {});
  const restoreRef = useRef<(ed: Editor) => void>(() => {});
  const saveRef = useRef<(auto?: boolean) => Promise<void>>(async () => {});

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3] } }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder: "Yazmaya başla…" }),
    ],
    content: initialContent,
    editorProps: { attributes: { class: "yz-prose yz-surface", "aria-label": "Yazı alanı" } },
    onUpdate: () => {
      touchRef.current();
      measure();
    },
    onCreate: ({ editor: ed }) => restoreRef.current(ed),
  });

  /** Sayım: metinden kelime/cümle; sayfa: aynı yazı tipiyle, seçili sayfa genişliğinde gizli bir kopyanın yüksekliğinden. */
  const measure = useCallback(() => {
    if (!editor) return;
    const text = editor.getText({ blockSeparator: "\n" });
    const el = mirror.current;
    let pages = 1;
    const html = editor.getHTML();
    if (el) {
      el.innerHTML = html;
      const { height } = pageContentPx(pageSizeOf(latest.current.pageSize));
      pages = Math.max(1, Math.ceil((el.scrollHeight - 1) / height));
    }
    setStats({ pages, words: countWords(text), sentences: countSentences(text), chars: html.length });
    setReady(true);
  }, [editor]);

  useEffect(() => { latest.current = { title, pageSize, stats, goalType, goalValue, note }; }, [title, pageSize, stats, goalType, goalValue, note]);

  const buildInput = useCallback((): SaveInput | null => {
    if (!editor) return null;
    const { title: t, pageSize: ps, stats: s, goalType: gt, goalValue: gv, note: nt } = latest.current;
    return { title: t, content: editor.getHTML(), pageSize: ps, pages: s.pages, words: s.words, sentences: s.sentences, goalType: gt, goalValue: parseInt(gv, 10) || 0, note: nt };
  }, [editor]);

  /** Değişiklikleri hemen tarayıcıya yedekler (internet gitse / sekme kapansa kaybolmasın). */
  const writeDraft = useCallback(() => {
    const input = buildInput();
    if (!input) return;
    const at = Date.now();
    draftOkRef.current = saveDraft(id, { input, baseUpdatedAt: baseRef.current, at });
    draftAtRef.current = at;
  }, [buildInput, id]);

  /** Her düzenlemede çağrılır: kirli işaretler, yerel taslağı kısa gecikmeyle yazar. */
  const touch = useCallback(() => {
    editVersion.current++;
    dirtyRef.current = true;
    draftOkRef.current = false;
    setDirty(true);
    if (draftTimer.current) clearTimeout(draftTimer.current);
    draftTimer.current = setTimeout(writeDraft, 800);
  }, [writeDraft]);
  useEffect(() => { touchRef.current = touch; }, [touch]);

  // Hedef: sayaç ve tamamlanınca bildirim (yalnızca "ulaşılmadı → ulaşıldı" geçişinde; sayfa açılışında tekrar göstermez)
  const goalNum = Math.max(0, parseInt(goalValue, 10) || 0);
  const current = goalType === "pages" ? stats.pages : goalType === "sentences" ? stats.sentences : goalType === "words" ? stats.words : 0;
  const reached = !!goalType && goalNum > 0 && current >= goalNum;
  const measured = ready;
  const nearLimit = stats.chars >= MAX_CONTENT_CHARS * CONTENT_WARN_RATIO;
  const overLimit = stats.chars > MAX_CONTENT_CHARS;
  useEffect(() => {
    if (!measured) return;
    if (wasReached.current === null) { wasReached.current = reached; return; }
    if (reached && !wasReached.current) setGoalNotice(`Tebrikler! ${goalNum} ${GOAL_LABELS[goalType]} hedefine ulaştın.`);
    wasReached.current = reached;
  }, [reached, measured, goalNum, goalType]);

  useEffect(() => { if (editor) measure(); }, [editor, pageSize, measure]);

  // Üstte sabit duran hedef çubuğunun yüksekliği: araç çubuğu onun hemen altında yapışsın
  useEffect(() => {
    const el = barRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBarH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const save = useCallback(async (auto = false) => {
    if (!editor || savingRef.current) return;
    if (editor.getHTML().length > MAX_CONTENT_CHARS) {
      setMessage("Yazı sınırı aştı, kaydedilemez. Bir bölümü ayrı yazıya taşı.");
      setTimeout(() => setMessage(null), 5000);
      return;
    }
    const input = buildInput();
    if (!input) return;
    savingRef.current = true;
    const versionAtStart = editVersion.current;
    setSaving(true);
    let res: Awaited<ReturnType<typeof saveWriting>> | null = null;
    try {
      res = await saveWriting(id, input);
    } catch (e) {
      // Sunucuya ulaşılamadı (çevrimdışı vb.): yazı kaybolmasın, yerel taslakta kalsın, bağlantı gelince tekrar denenir
      if (isNetworkError(e)) res = null;
      else res = { ok: false, error: "Kaydedilemedi" };
    }
    savingRef.current = false; // her durumda bırak: aksi halde bağlantı gelse de bir daha kaydedilemezdi
    setSaving(false);
    if (res === null) {
      if (draftTimer.current) clearTimeout(draftTimer.current);
      writeDraft();
      setOffline(true);
      setMessage(draftOkRef.current ? "Bağlantı yok: yazın bu cihazda saklandı, bağlantı gelince otomatik kaydedilecek" : "Bağlantı yok ve yerel yedek alınamadı. Sekmeyi kapatma, bağlantı gelince tekrar kaydet");
    } else if (res.ok) {
      // Kayıt sürerken yazmaya devam edildiyse değişiklikler henüz kaydedilmedi: kirli kalsın, sonraki kayıtta gider
      const editedMeanwhile = editVersion.current !== versionAtStart;
      dirtyRef.current = editedMeanwhile;
      setDirty(editedMeanwhile);
      setOffline(false);
      if (res.at) baseRef.current = res.at;
      if (!editedMeanwhile) { if (draftTimer.current) clearTimeout(draftTimer.current); clearDraft(id); draftOkRef.current = true; }
      setSavedAt(new Date(res.at ?? Date.now()));
      setMessage(auto ? "Otomatik kaydedildi" : "Kaydedildi");
    } else {
      setMessage(res.error ?? "Kaydedilemedi");
    }
    setTimeout(() => setMessage(null), res === null ? 6000 : 3500);
  }, [editor, id, buildInput, writeDraft]);
  useEffect(() => { saveRef.current = save; }, [save]);

  /** Yerel taslağı editöre yükler (sayfa açılışında ya da "taslağı yükle" ile). */
  const applyDraft = useCallback((ed: Editor, d: Draft) => {
    ed.commands.setContent(d.input.content);
    setTitle(d.input.title);
    setPageSize(pageSizeOf(d.input.pageSize).id);
    setGoalType(GOAL_TYPES.includes(d.input.goalType) ? d.input.goalType : "");
    setGoalValue(d.input.goalValue > 0 ? String(d.input.goalValue) : "");
    setNote(d.input.note ?? "");
    if ((d.input.note ?? "").trim()) setNoteOpen(true);
    latest.current = { ...latest.current, title: d.input.title, pageSize: pageSizeOf(d.input.pageSize).id, goalType: d.input.goalType, goalValue: String(d.input.goalValue || ""), note: d.input.note ?? "" };
    touch();
    measure();
  }, [touch, measure]);

  // Editör kurulunca: bu cihazda kaydedilmemiş taslak varsa geri yükle (sunucuda daha yeni sürüm varsa üzerine yazmadan sor)
  useEffect(() => {
    restoreRef.current = (ed: Editor) => {
      const d = loadDraft(id);
      if (!d) return;
      if (Date.parse(initialUpdatedAt) > Date.parse(d.baseUpdatedAt)) { setConflictDraft(d); return; }
      applyDraft(ed, d);
      setMessage("Kaydedilmemiş yerel taslağın geri yüklendi, kaydediliyor…");
      setTimeout(() => { if (navigator.onLine !== false) void saveRef.current(true); else setOffline(true); }, 400);
    };
  }, [id, initialUpdatedAt, applyDraft]);

  // Açık editör: arka plan senkronu bu yazıya dokunmasın
  useEffect(() => {
    activeEditors.add(id);
    return () => { activeEditors.delete(id); if (draftTimer.current) { clearTimeout(draftTimer.current); } };
  }, [id]);

  // Bağlantı gelince bekleyen değişikliği hemen gönder; çevrimdışıyken 15 sn'de bir dene
  useEffect(() => {
    const onOnline = () => { if (dirtyRef.current) void save(true); };
    const onOffline = () => setOffline(true);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    const t = offline ? setInterval(() => { if (dirtyRef.current) void save(true); }, 15_000) : null;
    return () => { window.removeEventListener("online", onOnline); window.removeEventListener("offline", onOffline); if (t) clearInterval(t); };
  }, [save, offline]);

  // 5 dakikada bir otomatik kayıt (yalnızca değişiklik varsa)
  useEffect(() => {
    const t = setInterval(() => { if (dirtyRef.current) void save(true); }, AUTOSAVE_MS);
    return () => clearInterval(t);
  }, [save]);

  // Ctrl/⌘ + S ve sayfadan ayrılırken uyarı
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); void save(false); }
    };
    const onUnload = (e: BeforeUnloadEvent) => { if (dirtyRef.current && !draftOkRef.current) { e.preventDefault(); e.returnValue = ""; } }; // yerel yedek alındıysa kaybolmaz, sorma
    window.addEventListener("keydown", onKey);
    window.addEventListener("beforeunload", onUnload);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("beforeunload", onUnload); };
  }, [save]);

  function exportAs(kind: "doc" | "pdf" | "txt" | "html") {
    if (!editor) return;
    setMenu(false);
    const size = pageSizeOf(pageSize);
    const name = safeFileName(title);
    if (kind === "txt") download(name + ".txt", "text/plain;charset=utf-8", editor.getText({ blockSeparator: "\n\n" }));
    else if (kind === "html") download(name + ".html", "text/html;charset=utf-8", buildDocumentHtml(title, editor.getHTML(), size));
    else if (kind === "doc") download(name + ".doc", "application/msword", "﻿" + buildDocumentHtml(title, editor.getHTML(), size, true));
    else printHtml(buildDocumentHtml(title, editor.getHTML(), size));
  }

  const size = pageSizeOf(pageSize);
  const px = pageContentPx(size);
  const isActive = (name: string, attrs?: Record<string, unknown>) => !!editor?.isActive(name, attrs);

  return (
    <div className="flex flex-col gap-4">
      {goalNotice && reached && (
        <div role="alert" className="flex items-center justify-between gap-3 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
          <span>🎉 {goalNotice}</span>
          <button type="button" onClick={() => setGoalNotice(null)} className="text-xs underline">Kapat</button>
        </div>
      )}
      <input
        value={title}
        onChange={(e) => { setTitle(e.target.value); touch(); }}
        placeholder="Başlık"
        aria-label="Yazı başlığı"
        maxLength={200}
        className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-2xl font-semibold outline-none focus:border-black/40"
      />

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <label className="flex flex-col gap-1 rounded-xl border border-black/10 bg-white px-3 py-2 text-xs text-muted">
          Sayfa boyutu
          <select
            value={pageSize}
            onChange={(e) => { setPageSize(e.target.value); latest.current.pageSize = e.target.value; touch(); }}
            className="bg-transparent text-sm font-medium text-foreground outline-none"
          >
            {PAGE_SIZES.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
          </select>
        </label>
        <div className="flex flex-col gap-1 rounded-xl border border-black/10 bg-white px-3 py-2 text-xs text-muted">
          Sayfa sayısı
          <span className="text-lg font-semibold leading-none text-foreground" aria-live="polite">{stats.pages}</span>
        </div>
        <div className="flex flex-col gap-1 rounded-xl border border-black/10 bg-white px-3 py-2 text-xs text-muted">
          Cümle sayısı
          <span className="text-lg font-semibold leading-none text-foreground" aria-live="polite">{stats.sentences}</span>
        </div>
        <div className="flex flex-col gap-1 rounded-xl border border-black/10 bg-white px-3 py-2 text-xs text-muted">
          Kelime sayısı
          <span className="text-lg font-semibold leading-none text-foreground" aria-live="polite">{stats.words}</span>
        </div>
      </div>
      {conflictDraft && editor && (
        <div role="alert" className="flex flex-col gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900">
          <p>Bu yazının sunucuda daha yeni bir sürümü var, ama bu cihazda internet yokken yazdığın kaydedilmemiş bir taslak da duruyor.</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => { applyDraft(editor, conflictDraft); setConflictDraft(null); }} className="rounded-lg bg-black px-3 py-1 text-xs font-medium text-white">Taslağı yükle (sunucudakinin üzerine yazılır)</button>
            <button type="button" onClick={() => { clearDraft(id); setConflictDraft(null); }} className="rounded-lg border border-black/20 px-3 py-1 text-xs">Taslağı sil</button>
          </div>
        </div>
      )}
      <div className="rounded-xl border border-black/10 bg-white">
        <button
          type="button"
          onClick={() => setNoteOpen((v) => !v)}
          aria-expanded={noteOpen}
          aria-controls="yazi-notu"
          className="flex w-full items-center gap-2 px-3 py-2 text-left text-xs text-muted"
        >
          <StickyNote size={14} />
          <span className="font-medium">Not</span>
          {!noteOpen && note.trim() && <span className="min-w-0 flex-1 truncate text-foreground/70">{note.trim().replace(/\s+/g, " ")}</span>}
          <ChevronDown size={14} className={`ml-auto shrink-0 transition-transform ${noteOpen ? "rotate-180" : ""}`} />
        </button>
        {noteOpen && (
          <textarea
            id="yazi-notu"
            value={note}
            onChange={(e) => { setNote(e.target.value); touch(); }}
            maxLength={2000}
            rows={3}
            placeholder="Bu yazı için kısa not (kaynak, yapılacaklar, hatırlatma…)"
            aria-label="Yazı notu"
            className="block w-full resize-y rounded-b-xl border-t border-black/5 bg-transparent px-3 py-2 text-sm outline-none"
          />
        )}
      </div>
      <div ref={barRef} className="z-30 -mx-1 bg-background px-1 pb-2 pt-2 md:sticky md:top-0 md:-mt-2">
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-black/10 bg-white px-3 py-2">
        <span className="text-xs text-muted">Hedef</span>
        <input
          type="number"
          min={0}
          inputMode="numeric"
          value={goalValue}
          onChange={(e) => { setGoalValue(e.target.value); touch(); }}
          placeholder="örn. 70"
          aria-label="Hedef sayısı"
          className="w-24 rounded-lg border border-black/10 bg-transparent px-2 py-1 text-sm outline-none focus:border-black/40"
        />
        <select
          value={goalType}
          onChange={(e) => { setGoalType(e.target.value); touch(); }}
          aria-label="Hedef türü"
          className="rounded-lg border border-black/10 bg-transparent px-2 py-1 text-sm outline-none"
        >
          <option value="">Hedef yok</option>
          {GOAL_TYPES.map((g) => <option key={g} value={g}>{GOAL_LABELS[g]}</option>)}
        </select>
        {goalType && goalNum > 0 ? (
          <div className="flex min-w-[10rem] flex-1 items-center gap-3" aria-live="polite">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-black/10" role="progressbar" aria-valuemin={0} aria-valuemax={goalNum} aria-valuenow={Math.min(current, goalNum)}>
              <div className={`h-full rounded-full ${reached ? "bg-emerald-500" : "bg-black"}`} style={{ width: `${Math.min(100, Math.round((current / goalNum) * 100))}%` }} />
            </div>
            <span className="whitespace-nowrap text-xs text-muted"><strong className="text-foreground">{current}</strong> / {goalNum} {GOAL_LABELS[goalType]}{reached ? " ✓" : ""}</span>
          </div>
        ) : (
          <span className="text-xs text-muted">Örn. “70” + “cümle” ya da “10” + “sayfa”; ulaşınca üstte bildirim çıkar.</span>
        )}
      </div>
      </div>
      {goalType && goalNum > 0 && (
        <div className="sticky top-[3.7rem] z-30 -mx-1 -mt-2 flex items-center gap-3 bg-background px-1 py-1.5 md:hidden" aria-hidden>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-black/10">
            <div className={`h-full rounded-full ${reached ? "bg-emerald-500" : "bg-black"}`} style={{ width: `${Math.min(100, Math.round((current / goalNum) * 100))}%` }} />
          </div>
          <span className="whitespace-nowrap text-xs text-muted"><strong className="text-foreground">{current}</strong> / {goalNum} {GOAL_LABELS[goalType]}</span>
        </div>
      )}

      <div className="rounded-2xl border border-black/10 bg-white">
        <div className="z-20 flex flex-wrap items-center gap-1 rounded-t-2xl md:sticky md:top-[var(--bar-h)] border-b border-black/10 bg-white/95 px-2 py-1.5 backdrop-blur"
          style={{ "--bar-h": `${barH}px` } as React.CSSProperties}>
          <ToolBtn label={saving ? "Kaydediliyor…" : "Kaydet (Ctrl+S)"} onClick={() => void save(false)} disabled={saving}><Save size={17} /></ToolBtn>
          <div className="relative">
            <ToolBtn label="İndir" onClick={() => setMenu((v) => !v)} active={menu}><Download size={17} /></ToolBtn>
            {menu && (
              <div role="menu" className="absolute left-0 top-9 z-20 w-52 rounded-xl border border-black/10 bg-white p-1 shadow-lg">
                {[
                  { k: "doc" as const, icon: <FileType size={15} />, t: "Word (.doc)" },
                  { k: "pdf" as const, icon: <Printer size={15} />, t: "PDF (yazdır → PDF olarak kaydet)" },
                  { k: "txt" as const, icon: <FileText size={15} />, t: "Düz metin (.txt)" },
                  { k: "html" as const, icon: <FileText size={15} />, t: "HTML (.html)" },
                ].map((o) => (
                  <button key={o.k} role="menuitem" type="button" onClick={() => exportAs(o.k)} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-black/5">
                    {o.icon} {o.t}
                  </button>
                ))}
              </div>
            )}
          </div>
          <span className="mx-1 h-5 w-px bg-black/10" aria-hidden />
          <ToolBtn label="Geri al" onClick={() => editor?.chain().focus().undo().run()} disabled={!editor?.can().undo()}><Undo2 size={16} /></ToolBtn>
          <ToolBtn label="Yinele" onClick={() => editor?.chain().focus().redo().run()} disabled={!editor?.can().redo()}><Redo2 size={16} /></ToolBtn>
          <span className="mx-1 h-5 w-px bg-black/10" aria-hidden />
          <ToolBtn label="Kalın" active={isActive("bold")} onClick={() => editor?.chain().focus().toggleBold().run()}><Bold size={16} /></ToolBtn>
          <ToolBtn label="İtalik" active={isActive("italic")} onClick={() => editor?.chain().focus().toggleItalic().run()}><Italic size={16} /></ToolBtn>
          <ToolBtn label="Altı çizili" active={isActive("underline")} onClick={() => editor?.chain().focus().toggleUnderline().run()}><UnderlineIcon size={16} /></ToolBtn>
          <ToolBtn label="Üstü çizili" active={isActive("strike")} onClick={() => editor?.chain().focus().toggleStrike().run()}><Strikethrough size={16} /></ToolBtn>
          <span className="mx-1 h-5 w-px bg-black/10" aria-hidden />
          <ToolBtn label="Başlık 1" active={isActive("heading", { level: 1 })} onClick={() => editor?.chain().focus().toggleHeading({ level: 1 }).run()}><Heading1 size={16} /></ToolBtn>
          <ToolBtn label="Başlık 2" active={isActive("heading", { level: 2 })} onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}><Heading2 size={16} /></ToolBtn>
          <ToolBtn label="Başlık 3" active={isActive("heading", { level: 3 })} onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}><Heading3 size={16} /></ToolBtn>
          <span className="mx-1 h-5 w-px bg-black/10" aria-hidden />
          <ToolBtn label="Madde listesi" active={isActive("bulletList")} onClick={() => editor?.chain().focus().toggleBulletList().run()}><List size={16} /></ToolBtn>
          <ToolBtn label="Numaralı liste" active={isActive("orderedList")} onClick={() => editor?.chain().focus().toggleOrderedList().run()}><ListOrdered size={16} /></ToolBtn>
          <ToolBtn label="Alıntı" active={isActive("blockquote")} onClick={() => editor?.chain().focus().toggleBlockquote().run()}><Quote size={16} /></ToolBtn>
          <ToolBtn label="Yatay çizgi" onClick={() => editor?.chain().focus().setHorizontalRule().run()}><Minus size={16} /></ToolBtn>
          <span className="mx-1 h-5 w-px bg-black/10" aria-hidden />
          <ToolBtn label="Sola hizala" active={editor?.isActive({ textAlign: "left" })} onClick={() => editor?.chain().focus().setTextAlign("left").run()}><AlignLeft size={16} /></ToolBtn>
          <ToolBtn label="Ortala" active={editor?.isActive({ textAlign: "center" })} onClick={() => editor?.chain().focus().setTextAlign("center").run()}><AlignCenter size={16} /></ToolBtn>
          <ToolBtn label="Sağa hizala" active={editor?.isActive({ textAlign: "right" })} onClick={() => editor?.chain().focus().setTextAlign("right").run()}><AlignRight size={16} /></ToolBtn>
          <ToolBtn label="İki yana yasla" active={editor?.isActive({ textAlign: "justify" })} onClick={() => editor?.chain().focus().setTextAlign("justify").run()}><AlignJustify size={16} /></ToolBtn>

          <span className="ml-auto pr-2 text-xs text-muted" role="status">
            {message ?? (saving ? "Kaydediliyor…" : offline && dirty ? "Çevrimdışı · değişiklikler bu cihazda saklanıyor, bağlantı gelince kaydedilecek" : dirty ? "Kaydedilmemiş değişiklik · her 5 dakikada otomatik kayıt" : savedAt ? `Kaydedildi ${savedAt.toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })}` : "Değişiklik yok · her 5 dakikada otomatik kayıt")}
          </span>
        </div>

        <div className="yz-editor px-4 py-4 sm:px-8 sm:py-6">
          <EditorContent editor={editor} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-b-2xl border-t border-black/10 px-4 py-2 text-xs text-muted">
          <span className={overLimit ? "font-medium text-red-600" : "font-medium text-amber-700"} role={nearLimit ? "alert" : undefined}>
            {nearLimit
              ? overLimit
                ? "Sınır aşıldı: bu yazı kaydedilemez. Bir bölümü ayrı bir yazıya taşı."
                : "Yazı boyut sınırına yaklaşıyor. Uzun yazıyı bölümlere ayırmayı düşün."
              : ""}
          </span>
          <span className={overLimit ? "font-medium text-red-600" : nearLimit ? "font-medium text-amber-700" : ""}>
            <strong>{stats.chars.toLocaleString("tr-TR")}</strong> / {MAX_CONTENT_CHARS.toLocaleString("tr-TR")} karakter
          </span>
        </div>
      </div>

      {/* Sayfa sayısı ölçümü için gizli kopya: seçili sayfanın yazı alanı genişliğinde */}
      <div
        ref={mirror}
        aria-hidden
        className="yz-prose"
        style={{ position: "absolute", left: -99999, top: 0, width: px.width, visibility: "hidden", pointerEvents: "none" }}
      />
    </div>
  );
}
