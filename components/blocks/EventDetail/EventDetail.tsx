import { localizedPath } from "@/lib/locale";
import { eventDetail, getLandingPage, type EventTitleConfig } from "@/lib/oshp";
import { withMockData } from "@/lib/oshp-mock";
import type { RequestContext } from "@/lib/request";
import type { AemBlock } from "@/lib/types";
import "./event-detail.css";

export async function EventDetail({ ctx, block }: { ctx: RequestContext; block: AemBlock }) {
  const hero: AemBlock = block.hero_event_detail ?? {};
  const list: AemBlock = block.event_detail_list ?? {};
  const t: AemBlock = list.i18n ?? {};
  const outage: AemBlock = list.reference ?? {};
  const eventId = ctx.search.event ?? "";
  const game = ctx.search.game;

  const titles: EventTitleConfig[] = (list.games ?? []).map((g: AemBlock) => ({
    title: g.title,
    assocTitles: g.assoc_title,
    platforms: Object.fromEntries((g.platforms ?? []).map((p: AemBlock) => [p.platform, p.assoc_name])),
  }));
  const globalPlatforms = Object.fromEntries(
    (list.global_platforms ?? []).map((p: AemBlock) => [String(p.global_platform).toLowerCase(), p.global_assoc_name]),
  );

  const data = await getLandingPage();
  const event = eventId ? eventDetail(withMockData(data), eventId, ctx.locale, titles, globalPlatforms) : undefined;
  const home = localizedPath(ctx, `${list.onservhomepath || "/onlineservices"}${game ? `?game=${encodeURIComponent(game)}` : ""}`);

  return (
    <div className="event-detail">
      <div className="col-lg-12 bannerBox" style={hero.backimg?.url ? { backgroundImage: `url(${hero.backimg.url})` } : undefined}>
        <div className="row detail bannerTitle">
          <div className="container">
            <div className="col-xs-12">
              <h1 {...hero.$?.title}>{hero.title || "Online Services"}</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="search-results">
        <div className="row">
          <div className="col-xs-12 detailContentBlock">
            <div className="container">
              <div className="col-xs-12">
                <span className="arrowBtnBlock">
                  <a className="back blue oshpBtn" href={home}>
                    {t.cs_online_services_home || list.onservhome || "Online Services Home"}
                  </a>
                </span>
              </div>

              <div className="col-md-8 col-xs-12 leftCol">
                <h2 className="eventTitle">{event?.title}</h2>

                <div className="background-color-medium-grey color-white padding-2rem">
                  <div className="row">
                    <div className="col-md-4 col-sm-4 col-xs-4">
                      <b>{t.start_date || "Start Date"}</b>
                      <br />
                      <span>{event?.start}</span>
                    </div>
                    <div className="col-md-4 col-sm-4 col-xs-4">
                      <b>{t.end_date || "End Date"}</b>
                      <br />
                      <span>{event?.end}</span>
                    </div>
                    <div className="col-md-4 col-sm-4 col-xs-4">
                      <b>{t.event_id || "Event ID"}</b>
                      <br />
                      <span>{eventId}</span>
                    </div>
                  </div>
                </div>

                <table className="table titlePlatformList searchResults">
                  <tbody>
                    <tr>
                      <th>
                        <b>{t.game_title || "Game Title"}</b>
                      </th>
                      <th>
                        <b>{t.platform || "Platform"}</b>
                      </th>
                    </tr>
                    {event?.games.map((row) => (
                      <tr key={`${row.title}|${row.platforms}`}>
                        <td>{row.title}</td>
                        <td>{row.platforms}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <table className="table titlePlatformList searchResults">
                  <tbody>
                    <tr>
                      <th colSpan={2}>
                        <b>{t.event_updates || "Event Updates"}</b>
                      </th>
                    </tr>
                    {event?.updates.map((update, i) => (
                      <tr key={i}>
                        <td>{update.date}</td>
                        <td>{update.text}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="col-md-3 col-xs-12 col-lg-offset-1 col-md-offset-1 rightCol">
                <h4>{outage.i18n?.cs_experiencing_an_outage || outage.header}</h4>
                <a className="oshpBtn graybord" href={localizedPath(ctx, list.onservhomepath || "/onlineservices")}>
                  {outage.i18n?.cs_let_us_know || outage.cta_text}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
