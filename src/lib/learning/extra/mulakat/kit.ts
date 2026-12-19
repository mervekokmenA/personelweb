import { qz } from "../../helpers";
import { md } from "../../content/md";

export { qz, md };

/** Ders içi etkileşimli soru bloğu (doğru şık konumu soru metnine göre sabit karıştırılır). */
export function quizBlock(q: string, options: string[], answer: number, explain: string): string {
  const s = qz(q, options, answer, explain);
  return ["~~~quiz", s.q, ...s.options.map((o, i) => `${i === s.answer ? "+" : "-"} ${o}`), ...explain.split("\n").map((l) => `> ${l}`), "~~~"].join("\n");
}

/** "Önce kendin düşün, sonra cevaba bak" bloğu. */
export const reveal = (soru: string, cevap: string): string => `~~~reveal\n${soru}\n--- cevap\n${cevap}\n~~~`;

/** JS alıştırması (otomatik testli). */
export const exercise = (title: string, starter: string, tests: string, hint: string, solution: string): string =>
  `~~~exercise js ${title}\n--- başlangıç\n${starter}\n--- test\n${tests}\n--- ipucu\n${hint}\n--- çözüm\n${solution}\n~~~`;
