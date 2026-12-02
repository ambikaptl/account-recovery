import Link from "next/link";
import { aemLink, image, relFor } from "@/lib/links";
import type { RequestContext } from "@/lib/request";
import type { SupportArticleResourcesBlock } from "@/lib/types";
import "./support-article-resources.css";

const RETIRED_ICON = "resource-chat-icon.png";

export function SupportArticleResources({ ctx, block }: { ctx: RequestContext; block: SupportArticleResourcesBlock }) {
  const items = (block.items ?? []).filter((item) => item.icon_image?.filename !== RETIRED_ICON);
  return (
    <>
      <div className="article-resource-section-header">
        <h2 {...block.i18n?.$?.cs_looking_for_more_help}>{block.i18n?.cs_looking_for_more_help}</h2>
      </div>
      <div className="article-resource-section">
        <ul {...block.$?.items}>
          {items.map((item, i) => {
            const link = aemLink(ctx, item.url, item.url_ext, item.separate_tab);
            return (
              <li key={i} className="article-resource-block">
                <Link href={link?.href ?? "#"} target={link?.target} rel={link && relFor(link)}>
                  <div
                    className="myIcon"
                    role="img"
                    aria-label={item.alt}
                    style={item.icon_image ? { backgroundImage: `url(${image(item.icon_image)})` } : undefined}
                    {...item.$?.icon_image}
                  ></div>
                  <p dangerouslySetInnerHTML={{ __html: item.icon_title ?? "" }} {...item.$?.icon_title} />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
