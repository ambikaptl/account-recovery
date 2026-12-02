import { aemLink } from "@/lib/links";
import type { RequestContext } from "@/lib/request";
import type { AlertBarBlock } from "@/lib/types";
import { AlertCarousel } from "./AlertCarousel";
import "./alert-bar.css";

export function AlertBar({ ctx, block }: { ctx: RequestContext; block: AlertBarBlock }) {
  const alerts = (block.alert ?? []).filter((alert) => alert.is_item_active && alert.message);
  if (!block.is_active || !alerts.length) return null;
  return (
    <div className="alert-bar">
      <AlertCarousel
        color={block.alert_bar_color}
        cslp={block.$?.alert_bar_color}
        alerts={alerts.map((alert) => ({
          message: alert.message!,
          learnMore: alert.learn_more,
          link: aemLink(ctx, alert.event_link, alert.external_link, alert.new_tab),
          color: alert.learn_more_color,
          underline: alert.show_link_underline,
          cslp: { message: alert.$?.message, learnMore: alert.$?.learn_more },
        }))}
      />
    </div>
  );
}
