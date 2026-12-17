import type { CSSProperties } from "react";
import type { RequestContext } from "@/lib/request";
import type { EmailChangeRequestAlertBox } from "@/lib/types";
import DOMPurify from "isomorphic-dompurify";

interface Props {
  htmlContent: string;
}
import "./alert-box.css";

export function AlertBox({
  block,
  ctx,
  className = "",
}: {
  block?: EmailChangeRequestAlertBox;
  ctx: RequestContext;
  className?: string;
}) {
  if (!block) return null;

  const content = block.content?.msg?.trim();
  if (!content) return null;

  const style: CSSProperties & {
    "--txt-color"?: string;
    "--link-color"?: string;
    "--image-width"?: string;
    "--link-hover-color"?: string;
  } = {
    borderColor: block.common?.border_color || undefined,
    backgroundColor: block.common?.bg_color || undefined,
    "--txt-color": block.common?.txt_color || undefined,
    "--link-color": block.common?.link_color || undefined,
    "--image-width": block.image?.imagewidth || undefined,
    "--link-hover-color": block.common?.link_hover_color || undefined,
  };

  return (
    <div
      className={`smb ${className}`.trim()}
      id={block.common?.div_id || undefined}
      data-entry-uid={block._metadata?.uid}
      style={style}
      {...block.$}
      {...block.common?.$?.div_id}
    >
      <div
        className="rte-wrapper"
        dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(content, ctx) }}
        {...block.content?.$?.msg}
      />
    </div>
  );
}
