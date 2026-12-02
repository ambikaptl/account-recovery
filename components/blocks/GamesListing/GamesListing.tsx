import { aemLink, image } from "@/lib/links";
import type { RequestContext } from "@/lib/request";
import type { AllGamesListingBlock, ViewDropdownBlock } from "@/lib/types";
import { GamesBrowser } from "./GamesBrowser";
import "./view-dropdown.css";
import "./all-games-listing.css";

function brandLabel(value: string, i18n: ViewDropdownBlock["i18n"]) {
  const uid = value.replace(/([a-z0-9])([A-Z])/g, "$1_$2").replace(/[^a-zA-Z0-9]+/g, "_").toLowerCase();
  return (i18n as Record<string, string> | undefined)?.[uid] ?? value;
}

export function GamesListing({
  ctx,
  listing,
  dropdown,
}: {
  ctx: RequestContext;
  listing: AllGamesListingBlock;
  dropdown?: ViewDropdownBlock;
}) {
  const i18n = dropdown?.i18n;
  const brandValues = (dropdown?.items ?? []).map((item) => item.view_brand).filter((v): v is string => !!v);

  return (
    <GamesBrowser
      brands={brandValues.map((value, i) => ({
        value,
        label: brandLabel(value, i18n),
        other: i === brandValues.length - 1,
      }))}
      games={(listing.items ?? []).map((item, i) => ({
        key: String(i),
        link: aemLink(ctx, item.url, item.url_ext, item.separate_tab),
        cover: image(item.cover_image, { width: 432 }),
        alt: item.alt ?? "",
        gameType: item.game_type ?? "",
        cslp: item.$?.cover_image,
      }))}
      labels={{
        heading: listing.i18n?.cs_all_games,
        view: i18n?.cs_view,
        all: i18n?.cs_all,
        sort: i18n?.cs_sort,
        sorts: {
          newest: i18n?.cs_newto_old ?? "Newest to Oldest",
          oldest: i18n?.cs_oldto_new ?? "Oldest to Newest",
          "a-z": i18n?.cs_title_az ?? "Title (A-Z)",
          "z-a": i18n?.cs_zto_a ?? "Title (Z-A)",
        },
      }}
    />
  );
}
