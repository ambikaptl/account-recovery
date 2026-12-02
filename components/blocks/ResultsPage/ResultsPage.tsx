import { getGame } from "@/lib/contentstack";
import { localizedPath } from "@/lib/locale";
import type { RequestContext } from "@/lib/request";
import type { AemBlock } from "@/lib/types";
import { ResultsView, type ResultsGame } from "./ResultsView";

export async function ResultsPage({ ctx, block }: { ctx: RequestContext; block: AemBlock }) {
  const link = (path?: string) => (path ? localizedPath(ctx, path) : undefined);
  const { g = "", i = "" } = ctx.search;
  const entry = g ? await getGame(ctx.stack, g, ctx.query) : undefined;
  const game: ResultsGame | undefined = entry && {
    name: entry.game_name,
    issues: (entry.issue_items ?? []).map((issue: AemBlock) => ({
      title: issue.issue_title,
      solutions: (issue.solutions_path ?? []).map((s: AemBlock) => ({
        solution: s.solution,
        articleUrl: link(s.article_url_path),
        priority: s.priority,
      })),
    })),
    solutionItems: (entry.solution_items ?? []).map((s: AemBlock) => ({
      title: s.solution_title,
      copy: s.solution_copy,
      iconType: s.icon_type,
      iconImg: s.icon_img?.url,
      href: s.redirect_url ?? link(s.internal_redirect_path),
    })),
  };
  return <ResultsView labels={block.i18n ?? {}} game={game} issueTitle={i} backHref={link(block.accordion_page_path) ?? "/options"} />;
}
