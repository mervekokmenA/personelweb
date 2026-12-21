import { test } from "node:test";
import assert from "node:assert/strict";
import { SAYISAL } from "./sayisal";
import { TABLO, TABLO2, TABLO3 } from "./tablo";
import { SOZEL } from "./sozel";
import { SOYUT } from "./soyut";
import { ING } from "./ingilizce";
import { KISILIK } from "./kisilik-ders";
import { GENEL } from "./genel";
import { ING2 } from "./ek-ing";
import { SINAV1, SINAV2 } from "./ornek-sinavlar";
import { SINAV3 } from "./ornek-sinav3";
import { MEK, DURUM, ELESTIREL, KAYIT, SAYI2, MANTIK2 } from "./ek-tipler";
import { quizOrnekTest } from "./quizzes";
import { ikTestleriModule } from "../ik-testleri";

const SETS = { SAYISAL, TABLO, TABLO2, TABLO3, SOZEL, SOYUT, ING, KISILIK, GENEL, MEK, DURUM, ELESTIREL, KAYIT, SAYI2, MANTIK2, ING2, SINAV1, SINAV2, SINAV3 } as const;

test("İK testleri: her soru adım adım çözümlüdür (Çözüm, 1), Cevap)", () => {
  let n = 0;
  for (const [ad, kume] of Object.entries(SETS)) {
    for (const [k, q] of Object.entries(kume)) {
      n++;
      const e = q.explain ?? "";
      assert.ok(e.startsWith("**Çözüm:**"), `${ad}.${k}: çözüm başlığı yok`);
      assert.ok(/^1\)/m.test(e), `${ad}.${k}: adım yok`);
      assert.ok(e.includes(`**Cevap: ${q.options[q.answer]}**`), `${ad}.${k}: cevap satırı yok`);
      assert.ok(e.length >= 60, `${ad}.${k}: çözüm çok kısa`);
    }
  }
  assert.ok(n >= 280, `soru sayısı beklenenden az: ${n}`);
});

test("her soruda doğru şık geçerli ve şıklar tekrar etmez", () => {
  for (const [ad, kume] of Object.entries(SETS)) {
    for (const [k, q] of Object.entries(kume)) {
      assert.ok(q.answer >= 0 && q.answer < q.options.length, `${ad}.${k}`);
      assert.equal(new Set(q.options).size, q.options.length, `${ad}.${k}: tekrar eden şık`);
    }
  }
});

test("İK derslerinde elle yazı gerektiren 'önce kendin yaz' (reveal) bloğu yok", () => {
  const dersler = ikTestleriModule.tracks.flatMap((t) => t.units.flatMap((u) => u.lessons));
  assert.ok(dersler.length >= 8);
  for (const d of dersler) assert.ok(!/```reveal/.test(d.body ?? ""), `${d.id}: reveal bloğu var`);
});

test("karma örnek test 32 soru ve hepsi çözümlü", () => {
  assert.equal(quizOrnekTest.length, 32);
  for (const q of quizOrnekTest) assert.ok(q.explain?.startsWith("**Çözüm:**"));
});

import { D4_SORU_KUMELERI, quizD4 } from "./d4";

test("Değerlendirme 4: 8 konu, 125 soru, hepsi çözümlü ve benzersiz", () => {
  const kumeler = Object.entries(D4_SORU_KUMELERI);
  assert.equal(kumeler.length, 8);
  const gorulen = new Set<string>();
  for (const [ad, liste] of kumeler) {
    assert.equal(liste.length, ad === "ik-d4-yas" ? 20 : 15, `${ad}: soru sayısı`);
    for (const q of liste) {
      const e = q.explain ?? "";
      assert.ok(e.startsWith("**Çözüm:**") && /^1\)/m.test(e), `${ad}: çözüm biçimi`);
      assert.ok(e.includes(`**Cevap: ${q.options[q.answer]}**`), `${ad}: cevap satırı`);
      assert.equal(new Set(q.options).size, q.options.length, `${ad}: tekrar eden şık`);
      assert.ok(q.options.length === 4 && q.answer >= 0 && q.answer < 4, `${ad}: şık sayısı`);
      assert.ok(!gorulen.has(q.q), `${ad}: tekrarlanan soru metni ${q.q.slice(0, 40)}`);
      gorulen.add(q.q);
      assert.ok(!/NaN|undefined|Infinity|\d\.\d{4,}/.test(q.q + q.options.join(" ") + e), `${ad}: bozuk sayı/metin`);
    }
  }
  assert.equal(quizD4.length, 125);
  for (const ad of ["ik-d4-katlama", "ik-d4-oruntu"]) for (const q of D4_SORU_KUMELERI[ad]) assert.ok(q.figure?.startsWith("<svg"), `${ad}: şekil yok`);
});

import { D5_SORU_KUMELERI, quizD5 } from "./d4/d5";

test("Değerlendirme 5: 8 konu, 90 soru, hepsi çözümlü ve benzersiz", () => {
  const kumeler = Object.entries(D5_SORU_KUMELERI);
  assert.equal(kumeler.length, 8);
  const gorulen = new Set<string>(quizD4.map((q) => q.q));
  for (const [ad, liste] of kumeler) {
    assert.equal(liste.length, ad === "ik-d5-katlama" ? 20 : 10, `${ad}: soru sayısı`);
    for (const q of liste) {
      const e = q.explain ?? "";
      assert.ok(e.startsWith("**Çözüm:**") && /^1\)/m.test(e), `${ad}: çözüm biçimi`);
      assert.ok(e.includes(`**Cevap: ${q.options[q.answer]}**`), `${ad}: cevap satırı`);
      assert.equal(new Set(q.options).size, q.options.length, `${ad}: tekrar eden şık`);
      assert.ok(q.options.length === 4 && q.answer >= 0 && q.answer < 4, `${ad}: şık sayısı`);
      assert.ok(!gorulen.has(q.q), `${ad}: D4 ile ya da kendi içinde tekrar eden metin ${q.q.slice(0, 40)}`);
      gorulen.add(q.q);
      assert.ok(!/NaN|undefined|Infinity|\d\.\d{4,}|-\d+,\d+ TL/.test(q.q + q.options.join(" ") + e), `${ad}: bozuk sayı/metin`);
    }
  }
  assert.equal(quizD5.length, 90);
});
