import Link from "next/link";
import { localizedPath } from "@/lib/locale";
import type { RequestContext } from "@/lib/request";
import type { ArticlePage, ArticlesListBlock } from "@/lib/types";
import "./multi-articles-list.css";

function updated(pubDate: string | undefined) {
  const date = pubDate ? new Date(pubDate) : undefined;
  if (!date || Number.isNaN(date.getTime()) || date.getUTCFullYear() < 2019) return undefined;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(date.getUTCMonth() + 1)}/${pad(date.getUTCDate())}/${date.getUTCFullYear()}`;
}

export function ArticleLink({
  ctx,
  article,
  updatedLabel,
}: {
  ctx: RequestContext;
  article: ArticlePage;
  updatedLabel?: string;
}) {
  const date = updatedLabel ? updated(article.article?.pub_date) : undefined;
  return (
    <li>
      <Link href={localizedPath(ctx, article.url ?? "/")}>
        <h3 {...article.article?.$?.articletitle}>
          {article.article?.articletitle || article.title}
          {date ? ` - ${updatedLabel} ${date}` : null}
        </h3>
        <p className="subtitle" {...article.article?.$?.articlesubtitle}>
          {article.article?.articlesubtitle}
        </p>
      </Link>
    </li>
  );
}

export function ArticlesList({ ctx, block }: { ctx: RequestContext; block: ArticlesListBlock }) {
  return (
    <div className="articles-list">
      <div className="option active" id={block.cat_name}>
        <div className="prod-list-links">
          <ul {...block.$?.items}>
        {(block.items ?? []).map((item, i) => {
          const article = item.page_path?.[0];
          return article?.url ? (
            <ArticleLink key={i} ctx={ctx} article={article} updatedLabel={block.i18n?.cs_updated ?? "Updated"} />
          ) : null;
        })}
          </ul>
        </div>
      </div>
    </div>
  );
}
