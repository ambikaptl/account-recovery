import contentstack from "@contentstack/delivery-sdk";
import ContentstackLivePreview, { IStackSdk } from "@contentstack/live-preview-utils";
import { getContentstackEndpoint, type ContentstackEndpoints } from "@contentstack/utils";
import type { AccountRecoveryDetails, AemBlock, ArticlePage, Page } from "./types";

export interface Locale {
  uid: string;
  code: string;
  name: string;
  fallback_locale?: string | null;
}

const endpoints = getContentstackEndpoint(
  process.env.NEXT_PUBLIC_CONTENTSTACK_REGION || "NA",
  "",
  true,
) as ContentstackEndpoints;

const deliveryHost = process.env.NEXT_PUBLIC_CONTENTSTACK_CONTENT_DELIVERY || (endpoints.contentDelivery as string);
export const livePreviewEnabled = process.env.NEXT_PUBLIC_CONTENTSTACK_PREVIEW === "true";

export function getStack() {
  return contentstack.stack({
    apiKey: process.env.NEXT_PUBLIC_CONTENTSTACK_API_KEY as string,
    deliveryToken: process.env.NEXT_PUBLIC_CONTENTSTACK_DELIVERY_TOKEN as string,
    environment: process.env.NEXT_PUBLIC_CONTENTSTACK_ENVIRONMENT as string,
    region: process.env.NEXT_PUBLIC_CONTENTSTACK_REGION as any,
    host: deliveryHost,
    live_preview: {
      enable: livePreviewEnabled,
      preview_token: process.env.NEXT_PUBLIC_CONTENTSTACK_PREVIEW_TOKEN,
      host: process.env.NEXT_PUBLIC_CONTENTSTACK_PREVIEW_HOST || (endpoints.preview as string),
    },
  });
}

export function initLivePreview() {
  ContentstackLivePreview.init({
    ssr: true,
    enable: livePreviewEnabled,
    mode: "builder",
    stackSdk: getStack().config as IStackSdk,
    stackDetails: {
      apiKey: process.env.NEXT_PUBLIC_CONTENTSTACK_API_KEY as string,
      environment: process.env.NEXT_PUBLIC_CONTENTSTACK_ENVIRONMENT as string,
    },
    clientUrlParams: {
      host: process.env.NEXT_PUBLIC_CONTENTSTACK_CONTENT_APPLICATION || (endpoints.application as string),
    },
    editButton: { enable: true, exclude: ["outsideLivePreviewPortal"] },
  });
}

type Stack = ReturnType<typeof getStack>;

export interface QueryOptions {
  locale?: string;
  variants?: string[];
}

function entries(stack: Stack, contentTypeUid: string, { locale, variants }: QueryOptions) {
  let request = stack.contentType(contentTypeUid).entry();
  if (locale) request = request.locale(locale).includeFallback();
  if (variants?.length) request = request.variants(variants);
  return request;
}

function tag<T>(entry: T, contentTypeUid: string, locale?: string): T {
  if (entry && livePreviewEnabled) contentstack.Utils.addEditableTags(entry as any, contentTypeUid, true, locale);
  return entry;
}

async function optional<T>(label: string, fallback: T, run: () => Promise<T>): Promise<T> {
  try {
    return await run();
  } catch (error) {
    console.warn(`[contentstack] ${label} unavailable:`, (error as any)?.error_message ?? error);
    return fallback;
  }
}

export const PAGE_TYPES = {
  main: "aem_main_page",
  privacy: "aem_privacy_page",
  privacyConfirmation: "aem_privacy_confirmation_page",
  results: "aem_results_page",
  onlineServices: "aem_online_services_page",
  article: "aem_article_page",
} as const;

const ARTICLE_LIST = "responsivegrid.single_article_list.fragment_path";
const PAGE_REFERENCES: Record<string, string[]> = {
  [PAGE_TYPES.main]: ["header", "footer", ARTICLE_LIST, `${ARTICLE_LIST}.responsivegrid.articles_list.items.page_path`],
};

export async function getPage<T = Page>(stack: Stack, contentTypeUid: string, options: QueryOptions = {}, url?: string) {
  return optional(contentTypeUid, undefined, async () => {
    const query = entries(stack, contentTypeUid, options)
      .includeReference(PAGE_REFERENCES[contentTypeUid] ?? ["header", "footer"])
      .query();
    if (url) query.equalTo("url", url);
    const result = await query.limit(1).find<T>();
    return tag(result.entries?.[0], contentTypeUid, options.locale);
  });
}

export async function getGameArticles(stack: Stack, game: string, options: QueryOptions = {}) {
  return optional("game articles", [] as ArticlePage[], async () => {
    const result = await entries(stack, PAGE_TYPES.article, options)
      .query({
        $or: [
          { url: { $regex: `^/${game}/articles/` } },
          { "article.game_selection": game },
          { "article.game_selection_two": game },
        ],
      })
      .orderByDescending("article.pub_date")
      .limit(100)
      .find<ArticlePage>();
    return result.entries ?? [];
  });
}

export async function getGameData(stack: Stack, options: QueryOptions = {}) {
  return optional("game data", [] as AemBlock[], async () => {
    const result = await entries(stack, "aem_game_data", options).query().orderByAscending("created_at").limit(100).find<AemBlock>();
    return (result.entries ?? []).filter((entry) => entry.is_active).map((entry) => tag(entry, "aem_game_data", options.locale));
  });
}

export async function getGame(stack: Stack, game: string, options: QueryOptions = {}) {
  return optional("game data", undefined as AemBlock | undefined, async () => {
    for (const field of ["game_name", "game_id"]) {
      const result = await entries(stack, "aem_game_data", options).query().equalTo(field, game).find<AemBlock>();
      const entry = result.entries?.find((e) => e.is_active);
      if (entry) return tag(entry, "aem_game_data", options.locale);
    }
    return undefined;
  });
}

export async function getAccountRecoveryDetails(stack: Stack, options: QueryOptions = {}, url?: string) {
  return optional("account recovery details", undefined as AccountRecoveryDetails | undefined, async () => {
    const query = entries(stack, "accountrecovery_details", options)
      .includeReference([
        "general.banner_bg_image",
        "assets.shield_icon",
        "assets.feather_alert_circle_icon",
        "assets.arrow_right",
        "assets.atvibiglogo",
        "assets.atvilogo",
        "assets.battlelogo",
        "assets.psn",
        "assets.steam",
        "assets.switchlogo",
        "assets.ubisoft",
        "assets.xbox",
      ])
      .query();
    if (url) query.equalTo("url", url);
    const result = await query
      .limit(url ? 1 : 100)
      .find<AccountRecoveryDetails>();
    const entry = url
      ? result.entries?.[0]
      : result.entries?.find((candidate) => candidate.uid === "bltf6b3f8e09f0a972a") ??
        result.entries?.[0];
    return tag(entry, "accountrecovery_details", options.locale);
  });
}

export function imageUrl(url: string, params: Record<string, string | number>) {
  const search = new URLSearchParams(Object.entries(params).map(([key, value]) => [key, String(value)]));
  return `${url}${url.includes("?") ? "&" : "?"}${search}`;
}

export async function getLocales(): Promise<Locale[]> {
  return optional("locales", [] as Locale[], async () => {
    const res = await fetch(`https://${deliveryHost.replace(/^https?:\/\//, "")}/v3/locales`, {
      headers: {
        api_key: process.env.NEXT_PUBLIC_CONTENTSTACK_API_KEY as string,
        access_token: process.env.NEXT_PUBLIC_CONTENTSTACK_DELIVERY_TOKEN as string,
      },
    });
    if (!res.ok) throw await res.json().catch(() => new Error(`/locales → ${res.status}`));
    const data: { locales?: Locale[] } = await res.json();
    return data.locales ?? [];
  });
}
