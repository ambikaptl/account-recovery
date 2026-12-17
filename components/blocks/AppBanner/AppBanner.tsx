/* eslint-disable @next/next/no-img-element */
import DOMPurify from "isomorphic-dompurify";
import type { AppBannerBlock as AppBannerData } from "@/lib/types";
import "./AppBanner.css";

export function AppBanner({ block }: { block: AppBannerData }) {
  const banner = block.app_banner?.banner;
  const icon = block.app_banner?.icon;
  const header = block.app_banner?.header;

  if (!banner?.url) return null;

  return (
    <div
      className="app-header"
      style={{ backgroundImage: `url("${banner.url}")` }}
      {...block.$?.app_banner}
      {...block.app_banner?.$?.banner}
    >
      <div>
        {icon?.url ? <img className="header-icon" src={icon.url} alt="" {...block.app_banner?.$?.icon} /> : null}
        {header ? <h1 dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(header) }} {...block.app_banner?.$?.header} /> : null}
      </div>
    </div>
  );
}