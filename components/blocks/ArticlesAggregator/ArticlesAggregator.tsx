import { getGameArticles } from "@/lib/contentstack";
import type { RequestContext } from "@/lib/request";
import type { ArticlesAggregatorBlock } from "@/lib/types";
import { ArticleLink } from "../ArticlesList/ArticlesList";
import { Pagination } from "./Pagination";
import "../ArticlesList/multi-articles-list.css";
import "./articles-aggregator.css";

const PAGE_SIZE = 12;

export async function ArticlesAggregator({
  ctx,
  block,
  pageUrl,
}: {
  ctx: RequestContext;
  block: ArticlesAggregatorBlock;
  pageUrl?: string;
}) {
  const game = block.game_selection || pageUrl?.split("/")[1];
  const articles = game ? await getGameArticles(ctx.stack, game, ctx.query) : [];
  const pages = Array.from({ length: Math.ceil(articles.length / PAGE_SIZE) }, (_, i) =>
    articles.slice(i * PAGE_SIZE, (i + 1) * PAGE_SIZE),
  );

  return (
    <div className="articles-aggregator">
      <div className="product-2k16">
        <div className="kc-center">
          <div className="kc-container">
            <div id="most-viewed" className="option active view-all-cont">
              <div className="prod-list-links">
                <Pagination
                  pages={pages.map((page) => page.map((article) => <ArticleLink key={article.uid} ctx={ctx} article={article} />))}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
