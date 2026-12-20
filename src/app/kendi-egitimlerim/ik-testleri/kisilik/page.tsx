import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { KisilikDeneme } from "@/components/ik/kisilik-deneme";
import { ZorunluSecim } from "@/components/ik/zorunlu-secim";

export default async function KisilikPage({ searchParams }: { searchParams: Promise<{ form?: string }> }) {
  const { form } = await searchParams;
  const b = form === "b";
  const tab = (active: boolean) => `rounded-full px-3 py-1 text-xs ${active ? "bg-[var(--ag-ink)] text-white" : "bg-black/[0.06]"}`;
  return (
    <div className="agro flex flex-col gap-6">
      <Link href="/kendi-egitimlerim/ik-testleri" className="ag-btn ag-btn-outline w-fit"><ArrowLeft size={14} /> İK Değerlendirme Testleri</Link>
      <header className="flex flex-col gap-2">
        <span className="ag-tag w-fit"><span className="ag-dot" /> Kişilik envanteri denemesi</span>
        <h1 className="ag-title">Kişilik envanteri: alıştırma</h1>
        <p className="max-w-2xl text-sm ag-muted">
          Sınavda sana yöneltilen, kendini anlattığın sorular: <strong>doğru ya da yanlış cevap yok</strong>. İki form var; gerçek envanterler bu iki biçimi de kullanır.
          Yanıtların <strong>kaydedilmez</strong>.
        </p>
        <nav className="flex flex-wrap gap-2" aria-label="Form seçimi">
          <Link href="/kendi-egitimlerim/ik-testleri/kisilik" className={tab(!b)}>Form A · katılma derecesi (50 madde)</Link>
          <Link href="/kendi-egitimlerim/ik-testleri/kisilik?form=b" className={tab(b)}>Form B · zorunlu seçim (30 çift)</Link>
        </nav>
        <p className="max-w-2xl text-sm ag-muted">
          {b
            ? "Her çiftte iki ifadeden seni daha çok tanımlayanı seçersin. 3 sayfa, yaklaşık 6–8 dakika."
            : "Her ifadenin sende ne kadar geçerli olduğunu 1–5 arasında işaretlersin; aynı konu farklı cümlelerle tekrar sorulur. 5 sayfa, yaklaşık 8–10 dakika."}
        </p>
      </header>
      {b ? <ZorunluSecim /> : <KisilikDeneme />}
    </div>
  );
}
