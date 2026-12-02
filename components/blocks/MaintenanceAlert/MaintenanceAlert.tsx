import Link from "next/link";
import { aemLink, relFor } from "@/lib/links";
import type { RequestContext } from "@/lib/request";
import type { MaintenanceAlertBlock } from "@/lib/types";
import "./maintenance-alert.css";

export function MaintenanceAlert({ ctx, block }: { ctx: RequestContext; block: MaintenanceAlertBlock }) {
  const items = block.items ?? [];
  if (!items.length) return null;
  return (
    <div className="maintenance-alert">
      <div className="maintenance-alert-section">
        <div className="container">
          {items.map((item, i) => {
            const link = aemLink(ctx, item.url, item.url_ext, item.separate_tab);
            const text = <p {...item.$?.maintenance_alert_text}>{item.maintenance_alert_text}</p>;
            return (
              <div key={i} className="maintenance-alert-block">
                {link ? (
                  <Link href={link.href} target={link.target} rel={relFor(link)}>
                    {text}
                  </Link>
                ) : (
                  text
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
