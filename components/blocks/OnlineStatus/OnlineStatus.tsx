import { localizedPath } from "@/lib/locale";
import { getLandingPage, indicatorClass, messageClass, platformState, pst, redAlerts, type PlatformState } from "@/lib/oshp";
import type { RequestContext } from "@/lib/request";
import type { AemBlock } from "@/lib/types";
import { DynamicAlerts, GameSelect, Refresh } from "./OnlineStatusControls";
import "./online-status.css";

const MERGED_LABEL = "Call of Duty: Black Ops 7 | Warzone";

export async function OnlineStatus({ ctx, block }: { ctx: RequestContext; block: AemBlock }) {
  const items: AemBlock[] = block.items ?? [];
  const current = items.find((item) => item.game_title === ctx.search.game) ?? items[0];
  if (!current) return null;

  const data = await getLandingPage();
  const t = block.i18n ?? {};
  const offline: string[] = block.offline_titles ? block.offline_titles.split(",").map((s: string) => s.trim()) : [];
  const gameHref = (title: string) => localizedPath(ctx, `/onlineservices?game=${encodeURIComponent(title)}`);
  const eventHref = (eventId?: string, game?: string) =>
    localizedPath(ctx, `${block.eventdetailspath || "/onlineservices/event-details"}?event=${eventId}${game ? `&game=${encodeURIComponent(game)}` : ""}`);

  const options = [
    ...(current.merged ? [{ value: "def", label: MERGED_LABEL, selected: true }] : []),
    ...items
      .filter((item) => !item.merged)
      .map((item) => ({
        value: gameHref(item.game_title),
        label: item.game_title === "Call of Duty: Warzone2" ? "Call of Duty: Warzone" : item.game_title,
        selected: item.game_title === current.game_title,
      })),
  ];

  const alerts =
    data && block.dynamic_alerts
      ? redAlerts(data, ctx.locale, offline, block.replace_titles_list ?? []).map((a) => ({ ...a, href: eventHref(a.event) }))
      : [];

  const platforms: { name: string; state: PlatformState; more: PlatformState }[] = (current.platforms ?? []).map((p: AemBlock) => {
    const hideMoreInfo = current.offline_mode || p.hide_more_info;
    const state: PlatformState = current.offline_mode ? { status: "Offline" } : data ? platformState(data, current.game_title, current.assoc_title, p.platform) : null;
    return { name: p.assoc_name || p.platform, state, more: state && state.status !== null && !hideMoreInfo ? state : null };
  });

  return (
    <div className="online-status">
      {alerts.length ? <DynamicAlerts alerts={alerts} /> : null}
      <div className="container-fluid">
        <span id="homePage:theTemplate:theForm:bannerBody">
          <div className="row">
            <div
              className="col-lg-12 bannerBox"
              data-offline-titles={block.offline_titles}
              style={{
                background: current.dimg?.url ? `url(${current.dimg.url}) center center no-repeat` : undefined,
                backgroundColor: "#000",
                backgroundSize: "cover",
              }}
            >
              <div className="row bannerTitle" style={current.limg?.url ? { backgroundImage: `url(${current.limg.url})` } : undefined}>
                <div className="container">
                  <div className="col-lg-8 col-md-8 col-sm-6 col-xs-12 os-title">
                    <h1>{block.title}</h1>
                  </div>
                  <div className="col-lg-4 col-md-4 col-sm-6 col-xs-12 gs-holder">
                    <div className="sg-txt">Select Game:</div>
                    <div className="gameSelector">
                      <GameSelect options={options} />
                      <span aria-hidden="true" className="glyphicon glyphicon-chevron-down"></span>
                    </div>
                    <span className="timeStamp">
                      {t.updated} <span id="date-time">{pst(data?.updatedTime)}</span> <Refresh label={t.refresh} />
                    </span>
                  </div>
                </div>
              </div>
              <span id="homePage:theTemplate:theForm:serverStatusGS">
                <div className={`row serverStatus${current.offline_mode ? " grayscale" : ""}`}>
                  <div className="container">
                    <div className="row">
                      <div className="col-xs-12 ss-holder">
                        <ul id="platform-status">
                          {data
                            ? platforms.map(({ name, state, more }, i) => {
                                const status = (
                                  <>
                                    <span className={indicatorClass(state)}></span> <span {...(current.merged ? {} : { id: "platform-name" })}>{name}</span>
                                    <br />
                                    <span className={messageClass(state)}>{state ? state.status || "online" : "online"}</span>
                                    {more ? <a href={eventHref(more.eventId, current.merged ? undefined : current.game_title)}>{t.more_info}</a> : null}
                                  </>
                                );
                                return current.merged ? (
                                  <li key={i} className="multi-title">
                                    {" "}
                                    <div></div>
                                    {status}
                                  </li>
                                ) : (
                                  <li key={i}>{status}</li>
                                );
                              })
                            : null}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </span>
            </div>
          </div>
        </span>
      </div>
    </div>
  );
}
