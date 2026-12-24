"use client";

import { Trash2 } from "lucide-react";
import { useTransition } from "react";
import { deleteWritingAndGo } from "@/app/yazilarim/actions";
import { clearDraft } from "@/lib/writing-drafts";

/** Yazıyı kalıcı siler; önce onay ister. Silinince yazı listesine döner. */
export function DeleteWritingButton({ id, title }: { id: string; title: string }) {
  const [pending, startTransition] = useTransition();
  return (
    <form
      action={(fd) => startTransition(() => deleteWritingAndGo(fd))}
      onSubmit={(e) => {
        const ad = title.trim() || "Başlıksız yazı";
        if (!window.confirm(`"${ad}" yazısı kalıcı olarak silinecek. Bu işlem geri alınamaz. Silmek istediğine emin misin?`)) e.preventDefault();
        else clearDraft(id); // silinen yazının yerel taslağı geri gelmesin
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button type="submit" disabled={pending} className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm text-red-700 hover:bg-red-50 disabled:opacity-40">
        <Trash2 size={14} /> {pending ? "Siliniyor…" : "Yazıyı sil"}
      </button>
    </form>
  );
}
