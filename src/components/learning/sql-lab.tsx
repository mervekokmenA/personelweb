"use client";
import type { SqlLabData } from "@/lib/learning/blocks";
export function SqlLabBlock({ data }: { id: string; data: SqlLabData }) {
  return <pre className="ag-editor">{data.title}</pre>;
}
