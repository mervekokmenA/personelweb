import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">Sayfa bulunamadı</h1>
      <p className="text-sm text-muted">Aradığın sayfa yok ya da silinmiş olabilir.</p>
      <Link href="/" className="rounded-xl bg-black px-4 py-2 text-sm font-medium text-white hover:bg-black/80">Ana sayfaya dön</Link>
    </div>
  );
}
