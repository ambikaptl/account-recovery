import type { ReactNode } from "react";
import { localizedPath } from "@/lib/locale";
import type { RequestContext } from "@/lib/request";
import type { EmailChangeRequestLink, EmailChangeRequestLoginResetBlock } from "@/lib/types";
import "./login-reset.css";

export interface LoginResetChildren {
  atvi?: ReactNode;
  fpa?: ReactNode;
  car?: ReactNode;
}

function localizedCmsPath(link: EmailChangeRequestLink | undefined, ctx: RequestContext) {
  const href = link?.href?.trim();
  if (!href) return undefined;
  return localizedPath(ctx, href.replace(/^\/content\/atvi\/support\/web\/en(?=\/)/, ""));
}

export function LoginReset({
  block,
  ctx,
  children,
}: {
  block: EmailChangeRequestLoginResetBlock;
  ctx: RequestContext;
  children?: LoginResetChildren;
}) {
  const atviPageUrl = localizedCmsPath(block.atvipageurl, ctx);
  const fpaPageUrl = localizedCmsPath(block.fpapageurl, ctx);
  const fpaNoAccessPageUrl = localizedCmsPath(block.fpapagenoaccessurl, ctx);
  const carPageUrl = localizedCmsPath(block.carpageurl, ctx);

  return (
    <div
      className="log-in-reset-container"
      data-atvi-page-url={atviPageUrl}
      data-fpa-page-url={fpaPageUrl}
      data-fpa-no-access-page-url={fpaNoAccessPageUrl}
      data-car-page-url={carPageUrl}
      data-login-button={block.loginbutton || undefined}
      data-car-button={block.carbutton || undefined}
      data-entry-uid={block._metadata?.uid}
      {...block.$}
    >
      <div className="atvi-login">
        {children?.atvi}
        <button className="atvi-button" type="button">{block.atviloginbutton}</button>
      </div>
      <hr />
      <div className="fpa-login" data-fpa-page-url={fpaPageUrl} data-fpa-no-access-page-url={fpaNoAccessPageUrl}>
        {children?.fpa}
      </div>
      <hr />
      <div className="hacked-account" data-car-page-url={carPageUrl}>
        {children?.car}
      </div>
    </div>
  );
}
