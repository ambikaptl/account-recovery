import { localizedPath } from "@/lib/locale";
import { getLandingPage, pst, resolvedEvents } from "@/lib/oshp";
import { withMockData } from "@/lib/oshp-mock";
import type { RequestContext } from "@/lib/request";
import type { AemBlock } from "@/lib/types";
import { ConnectionTips } from "./ConnectionTips";
import { ReportOutage, type KnownEvent } from "./ReportOutage";
import "./quick-links.css";
import "./recently-resolved.css";
import "./experience-an-outage.css";

const TIP_KEYS = [
  "cs_have_you_tried_restarting_your_router",
  "cs_try_usinga_wired_connection",
  "cs_check_your_connection_speed",
  "cs_limit_other_bandwidth_heavy_applications",
];
const DETAILS = "/onlineservices/event-details";


export async function StatusOnlineservices({ ctx, block }: { ctx: RequestContext; block: AemBlock }) {
  const data = await getLandingPage();
  const tips: AemBlock = block.connection_tips ?? {};
  const network: AemBlock = block.server_status_by_network ?? {};
  const quick: AemBlock = block.quick_links ?? {};
  const resolved: AemBlock = block.recently_resolved ?? {};
  const outage: AemBlock = block.experience_an_outage ?? {};
  const twitter: AemBlock = block.follow_twitter ?? {};


  const networkItems: AemBlock[] = network.server_status_items ?? [];
  const networkCell = (item: AemBlock, i: number) => (
    <div key={i} className="col-lg-3 col-md-3 col-sm-3 col-xs-6 text-align-center margin-bottom-2">
      <a href={item.platform_url} target="_blank" rel="noreferrer">
        <img src={item.platform_image?.url} alt="" />
        <p>{item.platform_title}</p>
      </a>
    </div>
  );

  const quickLinks = (className: string) => (
    <div className={className} data-lang={ctx.locale}>
      <h3>{quick.title}</h3>
      <div className="grad">
        <ul>
          {(quick.items ?? []).map((item: AemBlock, i: number) => (
            <li key={i}>
              <a href={localizedPath(ctx, `/onlineservices?game=${encodeURIComponent(item.page_path ?? "")}`)} className="ql-link">
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
  // console.log(data)

  const detailsPath = localizedPath(ctx, resolved.event_details_path || DETAILS);
  let events = data ? resolvedEvents(data) : [];
  events = resolvedEvents(withMockData(data));
  
  console.log(events)

  const subjects = new Map((data?.issuesListRO ?? []).map((a) => [a.Id, a.OSHP_Event_Subject__c]));
  const known: KnownEvent[] = (data?.serverStatuses ?? [])
    .filter((s) => s.status !== null && s.eventId)
    .map((s) => ({ eventId: s.eventId!, gameTitle: s.gameTitle, platform: s.platform, title: subjects.get(s.alertId) }));
  const hideNetwork = !data || ctx.search.game === "Call of Duty: Warzone Mobile";

  return (
    <div className="status-onlineservices">
      <div className="row homeContentBlock">
        <div className="container">
          <div className="row" id="os-main">
            <div className="col-lg-4 col-md-5 col-sm-12 col-xs-12 col-lg-offset-1 col-md-offset-1 rightCol m-o">
              <div className="row">{quickLinks("ql")}</div>
            </div>
            <div className="col-lg-7 col-md-6 col-sm-12 col-xs-12 leftCol">
              <div className="row">
                <ConnectionTips
                  title={tips.i18n?.connection_tips}
                  slides={TIP_KEYS.map((key, i) => ({ image: tips[`back_img${i + 1}`]?.url, caption: tips.i18n?.[key] }))}
                />
              </div>
              <div className={`row${hideNetwork ? " hideEnAu" : ""}`}>
                <h3>{network.i18n?.cs_server_status_by_network}</h3>
                {network.description || networkItems.length ? (
                  <div className="col-lg-12 col-md-12 col-sm-12 col-xs-12 grad ybord top platformStatusBox">
                    <p>{network.i18n?.cs_check_status_of_platform}</p>
                    <div className="row">{networkItems.slice(0, 4).map(networkCell)}</div>
                    <div className="row">{networkItems.slice(4).map((item, i) => networkCell(item, i + 4))}</div>
                  </div>
                ) : null}
              </div>
            </div>
            <div className="col-lg-4 col-md-5 col-sm-12 col-xs-12 col-lg-offset-1 col-md-offset-1 rightCol" id="oshp-right">
              <div className="row">{quickLinks("ql d-o")}</div>
              <div className="row" id="rec-res">
                <h3>{resolved.title || resolved.i18n?.e}</h3>
                <div className="col-lg-12 grad ybord top maintenanceBox">
                  <ul id="maintenanceList">
                    {events.map((event) => (
                      <li key={event.id}>
                        <div className="maintenanceBox__group">
                          <div className="maintenanceBox__title">
                            <a href={`${detailsPath}${detailsPath.includes("?") ? "&" : "?"}event=${event.id}`}>{resolved.i18n?.cs_connectivity_drop_across}</a>
                          </div>
                          <div className="maintenanceBox--data">
                            <span>Start Date: </span>
                            {pst(event.start)}
                            <br />
                            <span>End Date: </span>
                            {pst(event.end)}
                            <br />
                            <span>Event ID: </span>
                            {event.id}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="noEvents" style={{ display: events.length ? "none" : "block" }}>
                    <span className="maintenanceBox__title">{resolved.i18n?.cs_stay_connected}</span>
                    <br />
                    <span className="maintenanceBox--data">{resolved.i18n?.cs_for_any_outages}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-7 offset-lg-7 col-md-7 offset-md-7 col-sm-12 col-sx-12">
              <div className="row">
                <div className="col-lg-5 col-md-12 col-sm-6 col-xs-12">
                  <ReportOutage
                    labels={outage.i18n ?? {}}
                    countries={(outage.country ?? []).map((c: AemBlock) => ({ name: c.name, isps: c.isps ?? [] }))}
                    gameTitles={(data?.gameTitles ?? []).filter((g) => g !== "Call of Duty: Warzone Mobile" || ctx.locale === "en-au")}
                    platforms={data?.platformsRO ?? []}
                    events={known}
                    eventDetailsHref={localizedPath(ctx, outage.event_details_page || DETAILS)}
                  />
                </div>
                <div className="col-lg-7 col-md-12 col-sm-6 col-xs-12 twitter">
                  <h3>
                    {twitter.title}{" "}
                    <a className="twitter-link" href={`http://www.twitter.com/${twitter.account || "ATVIAssist"}`} target="_blank" rel="noreferrer">
                      @{twitter.account || "ATVIAssist"}
                    </a>
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
