import type { ReactNode } from "react";
import type { AppContainerBlock as AppContainerData } from "@/lib/types";
import "./app-container.css";

export function AppContainer({
  block,
  lang,
  children,
}: {
  block: AppContainerData;
  lang?: string;
  children: ReactNode;
}) {
  return (
    <div className="app-container" lang={lang} id="main" data-entry-uid={block._metadata?.uid}>
      <div className="wc-content">{children}</div>
    </div>
  );
}
