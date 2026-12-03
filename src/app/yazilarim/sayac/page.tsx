import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CounterCheck } from "@/components/yazilarim/counter-check";

export default function SayacKontrolPage() {
  return (
    <div className="flex flex-col gap-4">
      <Link href="/yazilarim" className="inline-flex w-fit items-center gap-1 text-sm text-muted hover:text-foreground">
        <ArrowLeft size={14} /> Yazılarım
      </Link>
      <div>
        <h1 className="text-2xl font-semibold">Sayaç kontrolü</h1>
        <p className="text-sm text-muted">
          Yapıştırdığın metin, cümle sayacıyla aynı kurallarla cümlelere bölünür ve sırayla numaralandırılır. Sayının neden öyle çıktığını buradan görebilirsin.
          Noktasız başlık satırları (&quot;Seviye:&quot;) altındaki cümleyle birlikte tek cümle olarak gösterilir.
        </p>
      </div>
      <CounterCheck />
    </div>
  );
}
