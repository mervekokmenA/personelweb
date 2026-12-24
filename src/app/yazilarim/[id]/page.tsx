import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma, hasDatabaseUrl } from "@/lib/prisma";
import { DbSetupNotice } from "@/components/ui/db-setup-notice";
import { WritingEditor } from "@/components/yazilarim/writing-editor";
import { DeleteWritingButton } from "@/components/yazilarim/delete-writing-button";

export const dynamic = "force-dynamic";

export default async function YaziDetayPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!hasDatabaseUrl) return <DbSetupNotice />;
  if (!/^[A-Za-z0-9]+$/.test(id)) notFound();
  const w = await prisma.writing.findUnique({ where: { id } });
  if (!w) notFound();
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href="/yazilarim" className="inline-flex w-fit items-center gap-1 text-sm text-muted hover:text-foreground">
          <ArrowLeft size={14} /> Yazılarım
        </Link>
        <DeleteWritingButton id={w.id} title={w.title} />
      </div>
      <WritingEditor id={w.id} initialTitle={w.title} initialContent={w.content} initialPageSize={w.pageSize} initialGoalType={w.goalType} initialGoalValue={w.goalValue} initialNote={w.note} initialUpdatedAt={w.updatedAt.toISOString()} />
    </div>
  );
}
