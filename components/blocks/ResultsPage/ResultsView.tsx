import "./results-page.css";

export interface ResultsGame {
  name: string;
  issues: { title: string; solutions: { solution?: string; articleUrl?: string; priority?: number }[] }[];
  solutionItems: { title: string; copy?: string; iconType?: string; iconImg?: string; href?: string }[];
}

interface Solution {
  title: string;
  copy?: string;
  iconType?: string;
  iconImg?: string;
  href?: string;
}

const ARTICLE_ICON = "https://support.activision.com/content/dam/atvi/support/contact-us/icons/article-icon-xs.png";
const HIDDEN = ["chat", "official-chat", "community"];
const SHOWN = { display: "block" } as const;

const titleFromUrl = (url: string) => {
  const slug = url.split("?")[0].split("/").pop() ?? "";
  return slug.charAt(0).toUpperCase() + slug.slice(1).replace(/-/g, " ");
};

function resolve(game: ResultsGame, issueTitle: string) {
  const issue = game.issues.find((i) => i.title === issueTitle);
  if (!issue) return null;
  const refs = issue.solutions
    .map((ref, i) => ({ ...ref, priority: Number(ref.priority) || i + 1 }))
    .sort((a, b) => a.priority - b.priority);
  const list: Solution[] = refs.flatMap((ref): Solution[] => {
    if (ref.solution) {
      const item = game.solutionItems.find((s) => s.title === ref.solution);
      return item ? [item] : [];
    }
    if (ref.articleUrl) return [{ title: titleFromUrl(ref.articleUrl), iconType: "article", iconImg: ARTICLE_ICON, href: ref.articleUrl }];
    return [];
  });
  const [top, ...rest] = list;
  return {
    top,
    articles: rest.filter((s) => s.iconType === "article"),
    others: rest.filter((s) => s.iconType !== "article" && !HIDDEN.includes(s.iconType ?? "")),
  };
}

export function ResultsView({
  labels: t,
  game,
  issueTitle,
  backHref,
}: {
  labels: Record<string, string>;
  game?: ResultsGame;
  issueTitle: string;
  backHref: string;
}) {
  const result = game && resolve(game, issueTitle);

  if (!result) {
    return (
      <div className="results-page-component">
        <h2 style={{ textAlign: "center" }} className="no-res-msg" dangerouslySetInnerHTML={{ __html: t.cs_no_results_please_try_again ?? "" }} />
      </div>
    );
  }

  const { top, articles, others } = result;
  return (
    <div className="results-page-component">
      <div id="results-main" className="contact-us-landing results">
        <div className="container back-cont" style={SHOWN}>
          <a className="back-to-comb-sel" href={backHref} id="back-to-selections">{t.cs_back_to_selections}</a>
        </div>
        <div className="contact-us-top-modual shadow" style={SHOWN}>
          <div className="container results-head">
            <div className="col-sm-6 modual-txt">
              <h3 id="modual-txt" className="logged-in show-text">
                <span></span>
                {t.cs_we_suggest}
              </h3>
            </div>
            <div className="col-sm-6 modual-txt first-option" id="main-solution">
              <div className="article-posts-list">
                {top && !HIDDEN.includes(top.iconType ?? "") ? (
                  <>
                    <div
                      className={`main-ico ${top.iconType ?? ""}`}
                      id="main-ico"
                      style={top.iconImg ? { backgroundImage: `url(${top.iconImg})` } : undefined}
                    />
                    <div className="article-opt-block">
                      <h3><a href={top.href}>{top.title}</a></h3>
                      {top.copy ? <p className="solution-text">{top.copy}</p> : null}
                    </div>
                  </>
                ) : null}
              </div>
            </div>
          </div>
        </div>
        {articles.length ? (
          <div className="contact-us-landing results">
            <div className="container contact-us-mid-modual other-options" style={SHOWN}>
              <div className="col-sm-12 res-subhead">
                <h2>{t.cs_you_can_also_try}</h2>
              </div>
              {articles.map((a) => (
                <div key={a.href} className="col-sm-6 col-xs-12 option">
                  <div className={`article-icon ${a.iconType}`} style={a.iconImg ? { backgroundImage: `url(${a.iconImg})` } : undefined} />
                  <div className="article-opt-block secondary-article">
                    <h3><a href={a.href}>{a.title}</a></h3>
                    <p>{a.copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
        <div id="contact-us-banner-bottom" className="cu-footer" style={SHOWN}>
          <div className="container" id="contact-us-options-modual">
            <h3>{t.cs_additional_options}</h3>
            {others.map((o) => (
              <div key={o.title} className="col-sm-3 col-xs-12 option">
                <div className={`mini-icons ${o.iconType ?? ""}`}></div>
                <div className="contact-opt-block">
                  <a className="ticket-form" href={o.href ?? "#"}>
                    <h4 className="h4text">{o.title}</h4>
                  </a>
                  <p>{o.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
