import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { KisilikDeneme } from "@/components/ik/kisilik-deneme";

export default function KisilikPage() {
  return (
    <div className="agro flex flex-col gap-6">
      <Link href="/kendi-egitimlerim/ik-testleri" className="ag-btn ag-btn-outline w-fit"><ArrowLeft size={14} /> İK Değerlendirme Testleri</Link>
      <header className="flex flex-col gap-2">
        <span className="ag-tag w-fit"><span className="ag-dot" /> Kişilik envanteri denemesi</span>
        <h1 className="ag-title">Kişilik envanteri: alıştırma</h1>
        <p className="max-w-2xl text-sm ag-muted">
          50 madde, 5 sayfa, yaklaşık 8–10 dakika. Gerçek bir envanterde olduğu gibi aynı konu farklı cümlelerle tekrar sorulur; sonunda Büyük Beşli profilini ve tutarlılık göstergesini görürsün.
          Yanıtların <strong>kaydedilmez</strong>.
        </p>
      </header>
      <KisilikDeneme />
    </div>
  );
}
