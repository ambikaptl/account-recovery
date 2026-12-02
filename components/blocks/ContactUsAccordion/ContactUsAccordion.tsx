import { getGameData } from "@/lib/contentstack";
import { localizedPath } from "@/lib/locale";
import type { RequestContext } from "@/lib/request";
import type { AemBlock } from "@/lib/types";
import { OptionsPicker, type Game } from "./OptionsPicker";

const list = (value: unknown) => [value ?? []].flat().map(String);

export async function ContactUsAccordion({ ctx, block }: { ctx: RequestContext; block: AemBlock }) {
  const games: Game[] = (await getGameData(ctx.stack, ctx.query)).map((g) => ({
    id: g.game_id,
    name: g.game_name,
    boxArt: g.box_art?.url,
    platforms: list(g.platform),
    topics: (g.topic_items ?? []).map((t: AemBlock) => ({ title: t.topic_title, platforms: list(t.topic_platform) })),
    issues: (g.issue_items ?? []).map((i: AemBlock) => ({
      title: i.issue_title,
      topics: list(i.related_topics),
      platform: i.issue_platform,
    })),
  }));
  return <OptionsPicker labels={block.i18n ?? {}} games={games} resultsPath={localizedPath(ctx, "/results-page")} />;
}
