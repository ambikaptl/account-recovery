import { notFound, redirect } from "next/navigation";
import { getRequestContext, withParams, type RequestContext, type SearchParams } from "@/lib/request";

const masterLocale = (ctx: RequestContext) => ctx.locales.find((l) => !l.fallback_locale)?.code;

const language = (code: string) => code.split("-")[0];

function localePrefix(ctx: RequestContext, code: string) {
  if (code === masterLocale(ctx)) return "";
  const shared = ctx.locales.filter((l) => language(l.code) === language(code)).length > 1;
  return shared ? code : language(code);
}

export function localizedPath(ctx: RequestContext, path: string, locale = ctx.locale) {
  if (/^[a-z]+:/i.test(path)) return path;
  const [pathname, query] = path.split("?");
  const prefix = locale ? localePrefix(ctx, locale) : "";
  const localized = prefix ? `/${prefix}${pathname === "/" ? "" : pathname}` : pathname;
  return withParams(ctx, localized + (query !== undefined ? `?${query}` : ""), { locale: null });
}

export async function getSiteContext(url: string, searchParams: SearchParams) {
  const { lang } = await searchParams;
  const ctx = await getRequestContext(searchParams);
  const master = masterLocale(ctx);

  if (typeof lang === "string") {
    const locale = ctx.locales.find((l) => l.code !== master && localePrefix(ctx, l.code) === lang)?.code;
    if (!locale) {
      if (master && (lang === master || lang === language(master))) redirect(localizedPath(ctx, url, master));
      notFound();
    }
    return {
      ...ctx,
      locale,
      params: { ...ctx.params, locale: undefined },
      query: { ...ctx.query, locale },
    } satisfies RequestContext;
  }

  const requested = ctx.params.locale;
  if (requested && requested !== master && ctx.locales.some((l) => l.code === requested)) {
    redirect(localizedPath(ctx, url, requested));
  }
  return ctx;
}

export const isEnglishRegion = (locale = "") => /^(en|fi|nb|no)(-|$)/.test(locale);

export function hiddenParams(ctx: RequestContext) {
  return Object.entries(ctx.params).filter((entry): entry is [string, string] => !!entry[1] && entry[0] !== "locale");
}
