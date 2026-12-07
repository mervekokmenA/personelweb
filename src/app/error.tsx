"use client";

import Link from "next/link";
import { useEffect } from "react";

/** Sayfa/eylem hatası: ayrıntı (yığın, SQL) kullanıcıya gösterilmez; yalnızca sunucu günlüğündeki `digest` kodu verilir. */
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("[sayfa hatası]", error.digest ?? "", error.message);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">Bir şeyler ters gitti</h1>
      <p className="text-sm text-muted">
        Bu sayfa şu an açılamadı. Bağlantın kesilmiş ya da veritabanı geçici olarak yanıt vermiyor olabilir. Yazdıkların
        (Yazılarım) bu cihazda saklanır, kaybolmaz.
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <button onClick={reset} className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white hover:bg-black/80">Tekrar dene</button>
        <Link href="/" className="rounded-xl border border-black/15 px-4 py-2 text-sm hover:bg-black/5">Ana sayfa</Link>
      </div>
      {error.digest && <p className="text-[11px] text-muted">Hata kodu: {error.digest}</p>}
    </div>
  );
}
