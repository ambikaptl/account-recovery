/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { aemLink, image, relFor } from "@/lib/links";
import type { RequestContext } from "@/lib/request";
import type { HeroBlock } from "@/lib/types";
import "./hero.css";

export function Hero({ ctx, block }: { ctx: RequestContext; block: HeroBlock }) {
  const background = image(block.blur_bg ?? block.hero_img, { width: 1200 });
  const link = block.cta_txt ? aemLink(ctx, block.url, block.ext_url, block.separate_tab) : undefined;

  return (
    <div className="hero">
      <div className="product-2k16">
        <div className="head-blk" id="prod-hero">
          <div className="head" style={background ? { backgroundImage: `url(${background})` } : undefined}></div>
          <div className="bg-trans"></div>
          <div className="container content">
            <img src={image(block.hero_img, { height: 550 })} alt={block.alt ?? ""} {...block.$?.hero_img} />
            <div className="server-status">
              <div className="server-status-inner"></div>
            </div>
            <div className="prod-info">
              <h1 {...block.$?.title}>{block.title}</h1>
              {block.cta_txt ? (
                <h3>
                  <Link href={link?.href ?? "#"} target={link?.target} rel={link && relFor(link)} {...block.$?.cta_txt}>
                    {block.cta_txt}
                  </Link>
                </h3>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
