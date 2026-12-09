import { test } from "node:test";
import assert from "node:assert/strict";
import { answerDigest, leadText, lessonDigest, stripInline } from "./digest";

test("stripInline: biçim işaretlerini temizler", () => {
  assert.equal(stripInline("**kalın** `kod` [bağ](https://x.com)"), "kalın kod bağ");
});

test("leadText: kod, tablo ve başlığı atlar; ilk cümleyi alır", () => {
  const md = "```js\nconst x = 1;\n```\n\n| a | b |\n|---|---|\n| 1 | 2 |\n\nClosure, dış değişkeni hatırlar. İkinci cümle.";
  assert.equal(leadText(md), "Closure, dış değişkeni hatırlar.");
});

test("leadText: 'Terim: açıklama' listesi kısaltılarak birleştirilir", () => {
  const t = leadText("- **List**: sıralı, tekrarlı.\n- **Set**: tekrarsız.\n- **Map**: anahtar-değer.");
  assert.ok(t.includes("List: sıralı, tekrarlı") && t.includes("Set: tekrarsız") && t.includes(" · "));
});

test("leadText: cümle maddelerinde ilk cümleyi verir, kısaltmada bölmez", () => {
  assert.equal(leadText("- Liste, dizi vb. yapılar sıralıdır. Ek not."), "Liste, dizi vb. yapılar sıralıdır.");
});

test("leadText: uzun metin kesilir", () => {
  const long = "kelime ".repeat(100);
  assert.ok(leadText(long, 100).length <= 101);
  assert.ok(leadText(long, 100).endsWith("…"));
});

test("lessonDigest: yalnızca metni olan bölümler, başlıklarıyla", () => {
  const body = "## Giriş\nBu bir giriştir.\n\nİkinci paragraf.\n\nÜçüncü paragraf.\n\nDördüncü paragraf.\n\n## Sınav\n```quiz\nSoru?\n- a\n+ b\n```\n\n## Özet\nKısaca: bitti.";
  const d = lessonDigest(body);
  assert.deepEqual(d.map((x) => x.title), ["Giriş", "Özet"]);
  assert.ok(d[0].text.startsWith("Bu bir giriştir."));
});

test("answerDigest: boş / yalnız kod cevapta boş döner", () => {
  assert.equal(answerDigest(""), "");
  assert.equal(answerDigest("```sql\nSELECT 1;\n```"), "");
});
