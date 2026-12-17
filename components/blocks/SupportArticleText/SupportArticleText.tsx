import { localizedPath } from "@/lib/locale";
import type { RequestContext } from "@/lib/request";
import type { BasicArticleTextimageEntryBlock } from "@/lib/types";
import { BasicArticleTextimageEntry } from "../BasicArticleTextimageEntry/BasicArticleTextimageEntry";
import "./support-article-text.css";
//import "./basic-article-textimage-entry.css";

function localizeLinks(html: string, ctx: RequestContext) {
  return html.replace(/href=(["'])(.*?)\1/g, (attribute, quote: string, href: string) => {
    let path = href;
    if (path.startsWith("request/")) path = `/${path}`;
    path = path.replace(/^\/content\/atvi\/support\/web\/en(?=\/)/, "");
    if (!path.startsWith("/") || path.startsWith("//")) return attribute;
    return `href=${quote}${localizedPath(ctx, path)}${quote}`;
  });
}

export function SupportArticleText({
  block,
  ctx,
  className = "",
}: {
  block?: BasicArticleTextimageEntryBlock;
  ctx: RequestContext;
  className?: string;
}) {
  if (!block) return null;

  const localizedBlock: BasicArticleTextimageEntryBlock = {
    ...block,
    items: block.items?.map((item) => ({
      ...item,
      entry_text3: item.entry_text3 ? localizeLinks(item.entry_text3, ctx) : item.entry_text3,
    })),
  };

  return (
    <div
      className={`support-article-text ${className}`.trim()}
      data-entry-uid={block._metadata?.uid}
      {...block.$}
    >
      <BasicArticleTextimageEntry block={localizedBlock} />
    </div>
  );
}
