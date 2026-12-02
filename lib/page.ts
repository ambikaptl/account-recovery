import type { Metadata } from "next";
import { cache } from "react";
import { getPage, PAGE_TYPES } from "./contentstack";
import { getSiteContext } from "./locale";
import type { SearchParams } from "./request";
import type { ArticlePage, BasePage, Page } from "./types";

export type PageType = (typeof PAGE_TYPES)[keyof typeof PAGE_TYPES];

const cachedFindPage = cache(async (url: string, params: string) => {
  const ctx = await getSiteContext(url, Promise.resolve(JSON.parse(params)));
  const types = Object.values(PAGE_TYPES);
  const pages = await Promise.all(types.map((type) => getPage<Page & ArticlePage>(ctx.stack, type, ctx.query, url)));
  const i = pages.findIndex(Boolean);
  return { ctx, type: types[i] as PageType | undefined, page: pages[i] };
});

export async function findPage(url: string, searchParams: SearchParams) {
  return cachedFindPage(url, JSON.stringify(await searchParams));
}

export function pageMetadata(page: BasePage | undefined, fallbackTitle: string): Metadata {
  const props = page?.page_properties;
  return {
    title: { absolute: page?.title || fallbackTitle },
    openGraph: props?.facebook_share_image?.url ? { images: [props.facebook_share_image.url] } : undefined,
    twitter: props?.twitter_image?.url
      ? { card: props.twitter_card === "summary_large_image" ? "summary_large_image" : "summary", images: [props.twitter_image.url] }
      : undefined,
  };
}
