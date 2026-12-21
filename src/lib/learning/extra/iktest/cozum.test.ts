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
