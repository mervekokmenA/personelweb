import type { QuizQuestion } from "../../types";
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

const vals = <T extends Record<string, QuizQuestion>>(o: T): QuizQuestion[] => Object.values(o);

/** Konu denemeleri (ünite sonu). */
export const quizSayisal = vals(SAYISAL);
export const quizTablo = [...vals(TABLO), ...vals(TABLO2), ...vals(TABLO3)];
export const quizSozel = vals(SOZEL);
/** Şekil içeren sorular yalnızca derste (SVG); denemede metin tabanlı olanlar kalır. */
export const quizSoyut = vals(SOYUT).filter((q) => !/Şekil dizisinde|Ok her adımda|Şekillerin kenar sayısı/.test(q.q));
export const quizIng = vals(ING);
export const quizKisilik = vals(KISILIK);
export const quizGenel = vals(GENEL);
export const quizSinav1 = vals(SINAV1);
export const quizSinav2 = vals(SINAV2);
export const quizSinav3 = vals(SINAV3);
export const quizEkIng = vals(ING2);
export const quizEk = [...vals(MEK), ...vals(DURUM), ...vals(ELESTIREL), ...vals(KAYIT), ...vals(SAYI2), ...vals(MANTIK2)];

/**
 * Örnek değerlendirme testi: tüm alanlardan karışık 32 soru; süreli çözmek için (≈ 30 dk).
 * Sıra: sayısal → tablo → sözel → soyut → İngilizce.
 */
export const quizOrnekTest: QuizQuestion[] = [
  SAYISAL.indirim, SAYISAL.artis, SAYISAL.isci, SAYISAL.ortHiz, SAYISAL.birlikte, SAYISAL.faiz, SAYISAL.dizi1, SAYISAL.yas,
  TABLO.degisim, TABLO.enYuksek, TABLO.artis, TABLO.pay,
  SOZEL.p1a, SOZEL.p1c, SOZEL.p2a, SOZEL.analoji1, SOZEL.baslik, SOZEL.esAnlam,
  SOYUT.sira, SOYUT.silojizm1, SOYUT.kosul, SOYUT.kod, SOYUT.matris, SOYUT.takvim,
  ING.g1, ING.g2, ING.g4, ING.g14, ING.v3, ING.v5, ING.v7, ING.r2,
];
