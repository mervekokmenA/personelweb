import { isId } from "@/lib/validation";
import { allStaticKeys } from "./index";

const STATIC = allStaticKeys();

/** Hazır soru anahtarı ("mendix/domain-1") kodda tanımlı mı? */
export const isStaticKey = (key: string) => STATIC.has(key);

/** Kendi soru anahtarı ("custom:<id>") biçimi doğru mu? (varlık kontrolü ayrıca veritabanında yapılır) */
export function customIdOf(key: string): string | null {
  if (!key.startsWith("custom:")) return null;
  const id = key.slice(7);
  return isId(id) ? id : null;
}
