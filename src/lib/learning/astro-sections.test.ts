import { test } from "node:test";
import assert from "node:assert/strict";
import { extractAstroSections, tidy } from "./astro-sections";

const SRC = [
  "önceki konu. 11. Temel astroloji bilgileri Astroloji bir dildir.",
  "1. Zodyak Burçları (Tavır ve Enerji Türü) Zodyak 12 parçadır. ●​ Koç: başlatır. ●​ Boğa: sürdürür.",
  "2. Gezegenler ve Işıklar (Arketipler ve Aktörler) Gezegenler aktörlerdir.",
  "12. Ezoterik astroloji Ezoterik anlam taşır.",
  "Üç Evrimsel Haç Üç haç vardır.",
  "14. Eter, eter alan ... başka konu",
].join("\n\n");

test("bölümler başlığa göre ayrılır, sonraki konu dahil edilmez", () => {
  const s = extractAstroSections(SRC);
  assert.ok(s.zodyak.text.includes("Zodyak 12 parçadır") && !s.zodyak.text.includes("Gezegenler aktörlerdir"));
  assert.ok(s.gezegenler.text.includes("aktörlerdir"));
  assert.ok(s.hac.text.includes("Üç haç vardır") && !s.hac.text.includes("başka konu"));
});

test("tum-temel: 11. bölümün tamamı, ezoterik hariç", () => {
  const s = extractAstroSections(SRC);
  assert.ok(s["tum-temel"].text.includes("Koç") && s["tum-temel"].text.includes("aktörlerdir"));
  assert.ok(!s["tum-temel"].text.includes("Ezoterik anlam"));
});

test("tidy: madde işaretleri satıra, başlık kalın, görünmez karakter temiz", () => {
  const t = tidy("1. Zodyak Burçları Giriş ●​ Koç: a ●​ Boğa: b", "1. Zodyak Burçları");
  assert.ok(t.startsWith("**1. Zodyak Burçları**"));
  assert.ok(t.includes("\n- Koç: a") && t.includes("\n- Boğa: b"));
  assert.ok(!/​/.test(t));
});

test("eksik başlıklar atlanır", () => {
  assert.deepEqual(Object.keys(extractAstroSections("hiçbir başlık yok")), []);
});

import sources from "@/data/learning/astrology-sources.json";
import lessons from "@/data/learning/astrology-lessons.json";

const VALID_KEYS = new Set(["tum-temel", "temel", "zodyak", "gezegenler", "evler", "acilar", "major", "ezoterik", "isiklar", "yedi", "yonet", "hac", "okult", "ayhuni", "fazlar", "konak", "saat", "voc"]);

test("astroloji kaynak verisi: her derste not var, PDF anahtarları geçerli, bağlantılar güvenli", () => {
  const data = sources as unknown as Record<string, { pdf?: string[]; notes?: string; links?: { t: string; u: string }[] }>;
  for (const l of lessons as { n: number }[]) {
    const e = data[String(l.n)];
    assert.ok(e, `ders ${l.n} için kayıt yok`);
    assert.ok(e.notes && e.notes.length > 80, `ders ${l.n} notu kısa`);
    for (const k of e.pdf ?? []) assert.ok(VALID_KEYS.has(k), `ders ${l.n}: geçersiz anahtar ${k}`);
    for (const x of e.links ?? []) assert.ok(/^https?:\/\//.test(x.u) || /^\/kendi-egitimlerim\//.test(x.u), `ders ${l.n}: güvensiz bağlantı ${x.u}`);
  }
});
