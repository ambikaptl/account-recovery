import { aemLink, image } from "@/lib/links";
import type { RequestContext } from "@/lib/request";
import type { CfCarouselBlock } from "@/lib/types";
import { HeroCarousel } from "./HeroCarousel";
import "./cf-carousel.css";

export function CfCarousel({ ctx, block }: { ctx: RequestContext; block: CfCarouselBlock }) {
  return (
    <HeroCarousel
      slides={(block.items ?? []).map((item) => ({
        heroImage: image(item.hero_image, { width: 2000, quality: 80 }),
        logoImage: image(item.logo_image),
        title: item.title,
        alt: item.alt,
        cslp: { item: item.$?.hero_image, logo: item.$?.logo_image, title: item.$?.title },
        ctas: [
          {
            enabled: item.first_cta,
            icon: item.first_cta_icon,
            text: item.first_cta_txt,
            cslp: item.$?.first_cta_txt,
            link: aemLink(ctx, item.first_cta_url, item.first_ext_url, item.first_sep_tab),
          },
          {
            enabled: item.second_cta,
            icon: item.second_cta_icon,
            text: item.second_cta_txt,
            cslp: item.$?.second_cta_txt,
            link: aemLink(ctx, item.second_cta_url, item.second_ext_url, item.second_sep_tab),
          },
        ]
          .filter((cta) => cta.enabled === "yes" && cta.link)
          .map((cta) => ({ ...cta.link!, icon: image(cta.icon, { height: 88 }), text: cta.text, cslp: cta.cslp })),
      }))}
    />
  );
}
