import { getLocales, getStack, type QueryOptions } from "./contentstack";

export type SearchParams = Promise<
  Record<string, string | string[] | undefined>
>;

const PERSISTED_PARAMS = [
  "live_preview",
  "content_type_uid",
  "entry_uid",
  "preview_timestamp",
  "release_id",
  "locale",
  "variant",
] as const;

type PersistedParam = (typeof PERSISTED_PARAMS)[number];

export type RequestContext = Awaited<ReturnType<typeof getRequestContext>>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export async function getRequestContext(searchParams: SearchParams) {
  const raw = await searchParams;
  const params = Object.fromEntries(
    PERSISTED_PARAMS.map((key) => [key, first(raw[key])]),
  ) as Record<PersistedParam, string | undefined>;

  const stack = getStack();

  if (params.live_preview) {
    stack.livePreviewQuery({
      live_preview: params.live_preview,
      contentTypeUid: params.content_type_uid || "",
      entryUid: params.entry_uid || "",
      preview_timestamp: params.preview_timestamp || "",
      include_applied_variants: true,
      ...(params.release_id ? { release_id: params.release_id } : {}),
    });
  }

  const locales = await getLocales();
  const defaultLocale = locales.find((l) => !l.fallback_locale)?.code;
  const locale = params.locale ?? defaultLocale;

  const variants = params.variant?.split(",").filter(Boolean) ?? [];

  const query: QueryOptions = {
    locale: params.locale,
    variants,
  };

  const search = Object.fromEntries(Object.entries(raw).map(([key, value]) => [key, first(value)]));

  return { stack, params, locales, locale, query, search };
}

export function withParams(
  ctx: RequestContext,
  path: string,
  overrides: Partial<Record<PersistedParam, string | null>> = {},
) {
  if (/^[a-z]+:/i.test(path)) return path;

  const [pathname, existing = ""] = path.split("?");
  const search = new URLSearchParams(existing);
  for (const key of PERSISTED_PARAMS) {
    const value = key in overrides ? overrides[key] : ctx.params[key];
    if (value) search.set(key, value);
    else if (key in overrides) search.delete(key);
  }

  const qs = search.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}
