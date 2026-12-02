import type { AemBlock } from "@/lib/types";
import "./privacy-banner.css";

export function PrivacyBanner({ block, lang }: { block: AemBlock; lang?: string }) {
  return (
    <div className="privacy-banner">
      <div
        className="privacy-header"
        style={block.banner?.url ? { backgroundImage: `url(${block.banner.url})` } : undefined}
        {...block.$?.banner}
      >
        <div id="pageData" lang={lang}>
          {block.logo?.url ? <img className="header-image" src={block.logo.url} alt="Privacy Portal Logo" {...block.$?.logo} /> : null}
        </div>
      </div>
    </div>
  );
}
