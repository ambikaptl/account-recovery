import type { ReactNode } from "react";
import type { RequestContext } from "@/lib/request";
import type { BasePage } from "@/lib/types";
import { Footer } from "./Footer";
import { Header } from "./Header";

export function PageShell({
  ctx,
  page,
  pathname,
  body = "responsivegrid",
  children,
}: {
  ctx: RequestContext;
  page: BasePage;
  pathname: string;
  body?: string;
  children: ReactNode;
}) {
  return (
    <>
      <Header ctx={ctx} header={page.header?.[0]} pathname={pathname} />
      <main id="main" lang={ctx.locale} {...page.$?.[body]}>
        {children}
      </main>
      <Footer ctx={ctx} footer={page.footer?.[0]} />
    </>
  );
}
