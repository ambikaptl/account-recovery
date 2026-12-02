import { imageUrl } from "./contentstack";
import { localizedPath } from "./locale";
import type { RequestContext } from "./request";
import type { File, YesNo } from "./types";

export type Cslp = Record<string, string> | undefined;

export interface Target {
  href: string;
  target: "_blank" | "_self";
}

export function aemLink(ctx: RequestContext, internal?: string, external?: string, newTab?: YesNo): Target | undefined {
  const href = internal ? localizedPath(ctx, internal) : external;
  return href ? { href, target: newTab === "yes" ? "_blank" : "_self" } : undefined;
}

export const relFor = (link: Target) => (link.target === "_blank" ? "noreferrer" : undefined);

export const image = (file: File | null | undefined, params: Record<string, string | number> = {}) =>
  file?.url ? imageUrl(file.url, { auto: "webp", ...params }) : undefined;
