import type { AemBlock } from "@/lib/types";
import "./contact-us-banner.css";

export function ContactUsBanner({ block }: { block: AemBlock }) {
  return (
    <div className="contact-us-banner">
      <div className="contact-us-2k17">
        <div className="banner" style={block.banner_bg?.url ? { backgroundImage: `url(${block.banner_bg.url})` } : undefined} {...block.$?.banner_bg}>
          <div className="container content">
            <h1 {...block.i18n?.$?.cs_support_options}>{block.i18n?.cs_support_options}</h1>
          </div>
        </div>
      </div>
    </div>
  );
}
