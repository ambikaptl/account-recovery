import type { TableBlock } from "@/lib/types";

export function Table({ block }: { block: TableBlock }) {
  return <div dangerouslySetInnerHTML={{ __html: block.table_data ?? "" }} {...block.$?.table_data} />;
}
