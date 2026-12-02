/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { aemLink, image, relFor } from "@/lib/links";
import { isEnglishRegion } from "@/lib/locale";
import type { RequestContext } from "@/lib/request";
import type { FeaturedCtaBlock } from "@/lib/types";
import "./featured-cta.css";

export function FeaturedCta({ ctx, block }: { ctx: RequestContext; block: FeaturedCtaBlock }) {
  if (!block.is_active || !isEnglishRegion(ctx.locale)) return null;
  const link = aemLink(ctx, block.url, block.ext_url, block.separate_tab);

  return (
    <div className="featured-cta">
      <div className="product-2k16">
        <div className="art-mod">
          <div className="art-container">
            <div className="article">
              <div className="cont">
                <h3 {...block.$?.title}>{block.title}</h3>
                <p dangerouslySetInnerHTML={{ __html: block.entry_text2 ?? "" }} {...block.$?.entry_text2} />
                <Link href={link?.href ?? "#"} target={link?.target} rel={link && relFor(link)} {...block.$?.cta_txt}>
                  {block.cta_txt}
                </Link>
              </div>
              <div className="article-bg">
                <img src={image(block.image, { height: 720 })} alt={block.alt ?? ""} loading="lazy" {...block.$?.image} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
