import test from "node:test";
import assert from "node:assert/strict";
import { countSentences, splitSentences } from "./writing";

const cases: [string, number][] = [
  ["34. sırada.", 1],
  ["Yarışta 34. sırada. İyiydi.", 2],
  ["Elma, armut vb. gibi meyveler.", 1],
  ["Elma, armut vb. Sonra eve gittim.", 2],
  ["Kalem, defter vs. aldım.", 1],
  ["Dr. Ayşe geldi. Prof. Ali de geldi.", 2],
  ["M.Ö. 500 yılında yaşadı. T.C. vatandaşıyım.", 2],
  ["5. Mayıs'ta gittik.", 1],
  ["XIX. yüzyılda oldu.", 1],
  ["1. Birinci madde.\n2. İkinci madde.", 2],
  ["Saat 10.30 da buluştuk. Fiyat 3.5 lira.", 2],
  ["Sitem www.ornek.com adresi. Bitti!", 2],
  ["Şey... sonra gittim. Evet.", 2],
  ["Gerçekten mi? Evet! Tamam.", 3],
  ["Merhaba. Nasılsın? İyiyim!", 3],
  ["A. Atatürk geldi.", 1],
  ["Sonuncu cümle noktasız", 1],
  ["", 0],
  ["Haber alabilir.Nihai noktada.", 2],
  ["Sitem www.ornek.com adresi.", 1],
  ["T.C. vatandaşıyım.", 1],
  ["Yıl 2020. Sonra 2021.", 2],
];

for (const [text, expected] of cases) {
  test(`cümle sayısı ${expected}: ${JSON.stringify(text).slice(0, 50)}`, () => {
    assert.equal(countSentences(text), expected);
  });
}

test("splitSentences, countSentences ile aynı sayıda parça döner", () => {
  const t = "Bir. İki? Üç!";
  assert.deepEqual(splitSentences(t), ["Bir.", "İki?", "Üç!"]);
});
