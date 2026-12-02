import "./atvi-article-post-layout.css";
import { Fragment } from "react";
import type { RequestContext } from "@/lib/request";
import { image } from "@/lib/links";
import type { ArticleBlock, ArticlePage } from "@/lib/types";
import { AtviHtml } from "../AtviHtml/AtviHtml";
import { BasicArticleTextimageEntry } from "../BasicArticleTextimageEntry/BasicArticleTextimageEntry";
import { SupportArticleAccordions } from "../SupportArticleAccordions/SupportArticleAccordions";
import { SupportArticleResources } from "../SupportArticleResources/SupportArticleResources";
import { Table } from "../Table/Table";

function formatDate(value: string | undefined, long: boolean) {
  const date = value ? new Date(value) : undefined;
  if (!date || Number.isNaN(date.getTime())) return undefined;
  if (long) {
    return date.toLocaleDateString("en-US", { month: "long", day: "2-digit", year: "numeric", timeZone: "UTC" });
  }
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(date.getUTCMonth() + 1)}/${pad(date.getUTCDate())}/${String(date.getUTCFullYear()).slice(2)}`;
}

const COLUMN = "aem-GridColumn aem-GridColumn--default--12";

function Component({ ctx, block }: { ctx: RequestContext; block: ArticleBlock }) {
  if ("basic_article_textimage_entry" in block)
    return <div className={`basic-article-textimage-entry ${COLUMN}`}><BasicArticleTextimageEntry block={block.basic_article_textimage_entry} /></div>;
  if ("support_article_accordions" in block)
    return <div className={`support-article-accordions ${COLUMN}`}><SupportArticleAccordions block={block.support_article_accordions} /></div>;
  if ("table" in block) return <div className={`table ${COLUMN}`}><Table block={block.table} /></div>;
  if ("support_article_resources" in block)
    return <div className={`support-article-resources ${COLUMN}`}><SupportArticleResources ctx={ctx} block={block.support_article_resources} /></div>;
  if ("atvi_html" in block) return <div className={`atvi-html ${COLUMN}`}><AtviHtml block={block.atvi_html} /></div>;
  return null;
}

export function ArticleLayout({ ctx, page }: { ctx: RequestContext; page: ArticlePage }) {
  const article = page.article ?? {};
  const $ = article.$;
  const desktop = image(article.dimg, { width: 1920 });
  const mobile = image(article.mimg, { width: 768 }) ?? desktop;

  return (
    <div className="atvi-article-post-layout">
      <div className={`blog-post-container ${article.game_selection ?? ""}`}>
        <div className="blog-header">
          <div className={`feature-img ${article.bg_alignment ?? ""}`}>
            <div className="d-img" style={desktop ? { backgroundImage: `url(${desktop})`, backgroundRepeat: "no-repeat", backgroundSize: "cover" } : undefined} {...$?.dimg}></div>
            <div className="m-img" style={mobile ? { backgroundImage: `url(${mobile})`, backgroundRepeat: "no-repeat", backgroundSize: "cover" } : undefined} {...$?.mimg}></div>
            <div className="feature-header">
              <div className="author-meta">
                {article.author_url ? (
                  <p>
                    by{" "}
                    <span className="author">
                      <a href={article.author_url} target="_blank" rel="noreferrer">{article.author}</a>
                    </span>{" "}
                    on <span className="pubdate" {...$?.pub_date}>{formatDate(article.pub_date, true)}</span>
                  </p>
                ) : (
                  <p>
                    <span className="pubdate" {...$?.pub_date}>{formatDate(article.pub_date, false)}</span>
                  </p>
                )}
              </div>
              <div className="feature-header-inner">
                <h1 {...$?.articletitle}>{article.articletitle}</h1>
                {article.articlesubtitle ? <h2 {...$?.articlesubtitle}>{article.articlesubtitle}</h2> : null}
              </div>
            </div>
          </div>
        </div>
        <div className="blog-body">
          <div>
            <div className="aem-Grid aem-Grid--12 aem-Grid--default--12">
              {(page.blogparsys ?? []).map((block, i) => (
                <Fragment key={i}>
                  <Component ctx={ctx} block={block} />
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
