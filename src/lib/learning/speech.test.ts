import { test } from "node:test";
import assert from "node:assert/strict";
import { narrateQuestion, narrateQuestions, narrateStep, narrateText, narrateLesson, plain, rankVoices, splitSentences, verbalize } from "./speech";

const texts = (s: string) => narrateText(s).map((c) => c.text);

test("verbalize: simgeleri okunur söze çevirir", () => {
  assert.equal(verbalize("a === b"), "a kesin eşittir b");
  assert.equal(verbalize("O(n^2) ve O(1)"), "O n kare ve O bir");
  assert.equal(verbalize("map()"), "map");
  assert.ok(!/[✓→]/.test(verbalize("✓ tamam → ileri")));
});

test("plain: biçim işaretlerini temizler", () => {
  assert.equal(plain("**kalın** ve `kod` ve [bağlantı](https://x.com)"), "kalın ve kod ve bağlantı");
});

test("splitSentences: kısaltmada bölmez, uzun cümleyi keser", () => {
  assert.deepEqual(splitSentences("Örneğin dizi, liste vb. yapılar var. Bu ikinci cümle."), ["Örneğin dizi, liste vb. yapılar var.", "Bu ikinci cümle."]);
  const long = Array.from({ length: 80 }, (_, i) => `kelime${i}`).join(", ");
  assert.ok(splitSentences(long).every((s) => s.length <= 205));
});

test("liste anlatıcı gibi sıralanır", () => {
  const t = texts("- elma\n- armut\n- kiraz");
  assert.equal(t[0], "Burada üç nokta var.");
  assert.ok(t[1].startsWith("Birincisi: elma"));
  assert.ok(t[2].startsWith("İkincisi: armut"));
  assert.ok(t[3].startsWith("Sonuncusu: kiraz"));
});

test("kod okunmaz, ekrana yönlendirilir; sadece notlar okunur", () => {
  const t = texts("```js\nconst x = 1; // burada değişken tanımlıyoruz\nfoo(x);\n```").join(" ");
  assert.ok(t.includes("ekrandaki kod örneğine"));
  assert.ok(t.includes("burada değişken tanımlıyoruz"));
  assert.ok(!t.includes("const x"));
});

test("quiz: soru, düşünme payı, cevap ve açıklama", () => {
  const cs = narrateText("```quiz\nHangisi doğru?\n- Yanlış\n+ Doğru\n> Çünkü böyle.\n```");
  const all = cs.map((c) => c.text).join(" | ");
  assert.ok(all.includes("Hangisi doğru?"));
  assert.ok(all.includes("Doğru cevap B şıkkı: Doğru"));
  assert.ok(all.includes("Çünkü böyle."));
  assert.ok(cs.some((c) => c.pause >= 4000), "düşünme payı olmalı");
});

test("reveal ve alıştırma", () => {
  const r = texts("```reveal\nNedir?\n--- cevap\nBudur.\n```").join(" ");
  assert.ok(r.includes("Nedir?") && r.includes("Cevap:") && r.includes("Budur."));
  const e = texts("```exercise js Toplama\n--- başlangıç\nfunction f(){}\n--- test\ntest('x',()=>{});\n```").join(" ");
  assert.ok(e.includes("kod alıştırması var: Toplama"));
});

test("tablo satırları başlıklarla okunur", () => {
  const t = texts("| Tür | Hız |\n|---|---|\n| Dizi | Hızlı |").join(" ");
  assert.ok(t.includes("karşılaştırma tablosu") && t.includes("Hız: Hızlı"));
});

test("narrateStep: ilk adımda selamlama, sonda kapanış; boş parça yok", () => {
  const first = narrateStep({ lessonTitle: "Closure", stepTitle: "Giriş", source: "Bir paragraf.", index: 0, total: 2 });
  assert.ok(first[0].text.startsWith("Merhaba!"));
  const last = narrateStep({ stepTitle: "Özet", source: "Son.", index: 1, total: 2 });
  assert.ok(last.map((c) => c.text).join(" ").includes("Dersin sonuna geldik"));
  assert.ok(last.every((c) => c.text.trim().length > 0 && c.text.length <= 205 && c.pause >= 0));
});

test("narrateLesson tüm adımları kapsar", () => {
  const cs = narrateLesson("Ders", [{ title: "A", source: "bir" }, { title: "B", source: "iki" }]);
  const all = cs.map((c) => c.text).join(" ");
  assert.ok(all.includes("bir") && all.includes("iki"));
});

test("rankVoices: yalnızca Türkçe, doğal sesler önde", () => {
  const v = rankVoices([
    { name: "English", lang: "en-US" },
    { name: "Tolga", lang: "tr-TR" },
    { name: "Microsoft Emel Online (Natural)", lang: "tr-TR" },
  ]);
  assert.equal(v.length, 2);
  assert.ok(v[0].name.includes("Natural"));
});

test("narrateQuestion: soru → düşünme → cevap → ipucu", () => {
  const cs = narrateQuestion({ q: "Mendix nedir?", a: "- Low-code platform\n- Hızlı teslimat", tip: "Tanımla başla." }, 3);
  const all = cs.map((c) => c.text).join(" | ");
  assert.ok(all.startsWith("Soru 3."));
  assert.ok(all.includes("Mendix nedir?") && all.includes("Cevap:") && all.includes("Birincisi: Low-code platform") && all.includes("Mülakat ipucu: Tanımla başla."));
  assert.ok(cs.some((c) => c.pause >= 2500));
  assert.ok(cs.every((c) => c.text.length <= 205));
});

test("narrateQuestion: cevapsız özel soru", () => {
  assert.ok(narrateQuestion({ q: "Soru?", a: "" }).map((c) => c.text).join(" ").includes("henüz cevap yazılmamış"));
});

test("narrateQuestions: sorular numaralanır ve arada ara bırakılır", () => {
  const cs = narrateQuestions([{ q: "A?", a: "b" }, { q: "C?", a: "d" }]);
  assert.ok(cs.some((c) => c.text === "Soru 2."));
  const idx = cs.findIndex((c) => c.text === "Soru 2.");
  assert.ok(cs[idx - 1].pause >= 1200);
});
