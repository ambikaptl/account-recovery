import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { ArticleLayout } from "@/components/blocks/ArticleLayout/ArticleLayout";
import { Blocks } from "@/components/blocks/Blocks";
import AccountRecovery from "@/components/blocks/AccountRecovery/AccountRecovery";
//import { EmailChangeRequest } from "@/components/blocks/ECR/EmailChangeRequest";
//import emailChangeRequestFallback from "@/components/blocks/ECR/aem_main_page-ECR_entries.json";
import accountRecoveryFallback from "@/components/blocks/AccountRecovery/accountrecovery_details.json";
import { getAccountRecoveryDetails } from "@/lib/contentstack";
import { getSiteContext } from "@/lib/locale";
import { findPage, pageMetadata, type PageType } from "@/lib/page";
import type { RequestContext, SearchParams } from "@/lib/request";
import type { AccountRecoveryDetails, ArticlePage, Page } from "@/lib/types";

type TemplateProps = { ctx: RequestContext; page: Page & ArticlePage };

const TEMPLATES: Record<PageType, { Template: ComponentType<TemplateProps>; body?: string }> = {
  aem_main_page: { Template: Blocks },
  aem_privacy_page: { Template: Blocks },
  aem_privacy_confirmation_page: { Template: Blocks },
  aem_results_page: { Template: Blocks },
  aem_online_services_page: { Template: Blocks },
  aem_article_page: { Template: ArticleLayout, body: "blogparsys" },
};

type Props = { params: Promise<{ slug?: string[] }>; searchParams: SearchParams };

async function load({ params, searchParams }: Props) {
  const { slug = [] } = await params;
  const url = `/${slug.map(decodeURIComponent).join("/")}`;
  if (url === "/accountrecovery") {
    const ctx = await getSiteContext(url, searchParams);
    const accountRecovery =
      (await getAccountRecoveryDetails(ctx.stack, ctx.query, url)) ??
      (accountRecoveryFallback as AccountRecoveryDetails);
    return { url, ctx, type: undefined, page: undefined, accountRecovery };
  }
  return { url, ...(await findPage(url, searchParams)), accountRecovery: undefined };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { url, page, accountRecovery } = await load(props);
  if (accountRecovery) {
    return { title: { absolute: accountRecovery.title ?? "Account Recovery" } };
  }
  //if (url === "/email-change" && !page) return { title: { absolute: "Email Change Request" } };
  return pageMetadata(page, "Activision Support");
}

export default async function SitePage(props: Props) {
  const { url, ctx, type, page, accountRecovery } = await load(props);

  if (accountRecovery) return <AccountRecovery data={accountRecovery} />;
  // if (page?.url === "/email-change") return <EmailChangeRequest ctx={ctx} page={page} />;
  // if (url === "/email-change" && !page)
  //   return <EmailChangeRequest ctx={ctx} page={emailChangeRequestFallback as Page} />;
   if (!type || !page) notFound();
  const { Template, body } = TEMPLATES[type];
  return (
    <PageShell ctx={ctx} page={page} pathname={url} body={body}>
      <Template ctx={ctx} page={page} />
    </PageShell>
  );
}
