import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { ArticleLayout } from "@/components/blocks/ArticleLayout/ArticleLayout";
import { Blocks } from "@/components/blocks/Blocks";
import { findPage, pageMetadata, type PageType } from "@/lib/page";
import type { RequestContext, SearchParams } from "@/lib/request";
import type { ArticlePage, Page } from "@/lib/types";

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
  return { url, ...(await findPage(url, searchParams)) };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { page } = await load(props);
  return pageMetadata(page, "Activision Support");
}

export default async function SitePage(props: Props) {
  const { url, ctx, type, page } = await load(props);

  if (!type || !page) notFound();
  const { Template, body } = TEMPLATES[type];
  return (
    <PageShell ctx={ctx} page={page} pathname={url} body={body}>
      <Template ctx={ctx} page={page} />
    </PageShell>
  );
}
