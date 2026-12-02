import { ArticlesList } from "../ArticlesList/ArticlesList";
import type { RequestContext } from "@/lib/request";
import type { SingleArticleListBlock } from "@/lib/types";

export function SingleArticleList({ ctx, block }: { ctx: RequestContext; block: SingleArticleListBlock }) {
  const fragment = block.fragment_path?.[0];
  return (
    <div className="single-article-list">
      <div className="product-2k16">
        <div className="k-center no-options">
          {block.heading ? <h2 {...block.$?.heading}>{block.heading}</h2> : null}
          <div className="kc-container main-prod">
            <section className="experience-fragment-container" {...fragment?.$?.responsivegrid}>
              {(fragment?.responsivegrid ?? []).map((component, i) =>
                "articles_list" in component ? <ArticlesList key={i} ctx={ctx} block={component.articles_list} /> : null,
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
