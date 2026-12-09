/**
 * Ders ve mülakat cevaplarından otomatik "özet" üretir (saf, istemci-güvenli).
 * Metni yeniden yazmaz; mevcut içerikten ilk anlamlı cümleyi alır, kod ve etkileşimli blokları atlar.
 */
import { splitSteps } from "./blocks";

/** Satır içi Markdown işaretlerini temizler. */
export function stripInline(text: string): string {
  return text
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, "$1$2")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const ABBR = /\b(vb|vs|ör|bkz|yy|sn|dk|no)\.(?=\s)/gi;

function firstSentence(text: string): string {
  const t = text.replace(ABBR, (m) => m.replace(".", "\u0001"));
  const m = /^.*?[.!?…](?=\s|$)/.exec(t);
  return (m ? m[0] : t).replace(/\u0001/g, ".").trim();
}

function clip(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.lastIndexOf(" ", max - 1);
  return text.slice(0, cut > max * 0.6 ? cut : max - 1).replace(/[,;:\s]+$/, "") + "…";
}

interface Unit { t: string; li: boolean }

/** Markdown parçasındaki anlamlı metin birimleri: paragraflar ve liste maddeleri (kod, tablo, başlık, görsel hariç). */
function units(md: string): Unit[] {
  const out: Unit[] = [];
  let inFence = false;
  let para: string[] = [];
  const flush = () => { if (para.length) { out.push({ t: para.join(" "), li: false }); para = []; } };
  for (const raw of md.replace(/\r\n/g, "\n").split("\n")) {
    const line = raw.trimEnd();
    if (line.startsWith("```")) { flush(); inFence = !inFence; continue; }
    if (inFence) continue;
    if (!line.trim() || /^#{1,6}\s/.test(line) || /^---+$/.test(line.trim()) || /^!\[/.test(line.trim()) || line.includes("|")) { flush(); continue; }
    const item = /^\s*(?:[-*]|\d+[.)])\s+(.*)$/.exec(line);
    if (item) { flush(); out.push({ t: item[1], li: true }); continue; }
    para.push(line.replace(/^>\s?/, ""));
  }
  flush();
  return out.map((u) => ({ ...u, t: stripInline(u.t) })).filter((u) => u.t.length > 2);
}

const LABELED = /^[^:.!?]{2,40}:\s/;

/** Madde listesinin özeti: "Terim: açıklama" biçimindeyse maddelerin kısaltılmış hâli (A: … · B: …), değilse ilk maddenin ilk cümlesi. */
function listSummary(items: string[]): string {
  const labeled = items.filter((t) => LABELED.test(t)).length;
  if (items.length >= 2 && labeled / items.length >= 0.6) {
    return items.slice(0, 4).map((t) => clip(firstSentence(t), 80).replace(/[.]$/, "")).join(" · ");
  }
  let s = firstSentence(items[0]);
  if (s.length < 60 && items[1]) s += " " + firstSentence(items[1]);
  return s;
}

/** Bir parçanın "ne anlatıyor" özeti: ilk cümle; madde listesi varsa maddelerin kısa hâli. */
export function leadText(md: string, max = 220): string {
  const us = units(md);
  if (!us.length) return "";
  const list = (from: number) => { const l: string[] = []; for (let i = from; i < us.length && us[i].li; i++) l.push(us[i].t); return l; };
  if (us[0].li) return clip(listSummary(list(0)), max);
  let s = firstSentence(us[0].t);
  const l = us[1]?.li ? list(1) : [];
  if (l.length >= 2 && LABELED.test(l[0])) s += " " + listSummary(l);
  else if (s.length < 60 && us[1]) s += " " + firstSentence(us[1].t);
  return clip(s, max);
}

export interface DigestItem { title: string; text: string }

/** Dersin adım adım özeti: her bölümün başlığı ve ilk anlamlı cümlesi. */
export function lessonDigest(body: string, maxItems = 14): DigestItem[] {
  return splitSteps(body)
    .map((s) => ({ title: s.title, text: leadText(s.source) }))
    .filter((d) => d.text)
    .slice(0, maxItems);
}

/** Mülakat cevabının kısa hâli (hızlı tekrar satırı). */
export function answerDigest(answer: string, max = 320): string {
  return leadText(answer, max);
}
