import { cache } from "react";

const LANDING_PAGE = "https://prod-psapi.infra-ext.activision.com/open/api/apexrest/oshp/landingpage";

export interface ServerStatus {
  status: string | null;
  platform: string;
  gameTitle: string;
  eventId?: string;
  alertId?: string;
}

export interface OshpAlert {
  Id?: string;
  OSHP_Event_ID__c?: string;
  OSHP_Event_Subject__c?: string;
  OSHP_End_Date__c?: string;
  OSHP_Start_Date__c?: string;
  OSHP_Game_Title__c?: string;
  OSHP_Platform__c?: string;
  [field: string]: unknown;
}

export interface EventHistory {
  descText: string;
  createdDate: string;
}

export interface LandingPage {
  updatedTime?: string;
  serverStatuses: ServerStatus[];
  redAlerts: Record<string, string>;
  recentlyResolved: Record<string, OshpAlert[]>;
  gameTitles: string[];
  platformsRO: string[];
  issuesListRO: OshpAlert[];
  eventHistories?: Record<string, Record<string, EventHistory[]>>;
}

export const getLandingPage = cache(async (): Promise<LandingPage | null> => {
  try {
    const res = await fetch(LANDING_PAGE, { cache: "no-store" });
    if (!res.ok) throw new Error(`${res.status}`);
    return await res.json();
  } catch (error) {
    console.warn("[oshp] landing page status unavailable:", error);
    return null;
  }
});

const DATE = new Intl.DateTimeFormat("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "America/Los_Angeles" });
const TIME = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/Los_Angeles" });

export function parseDate(value?: string) {
  const date = new Date((value ?? "").replace(/([+-]\d\d)(\d\d)$/, "$1:$2"));
  return Number.isNaN(date.getTime()) ? undefined : date;
}

export function pst(value?: string) {
  const date = parseDate(value);
  return date ? `${DATE.format(date)} ${TIME.format(date)} PST` : "";
}

const titles = (value?: string) => (value?.trim() ? value.replaceAll(", ", ",").split(",") : []);

export type PlatformState = Partial<ServerStatus> | null;

export function platformState(data: LandingPage, gameTitle: string, assocTitle: string | undefined, platform: string): PlatformState {
  const games = titles(gameTitle);
  const assoc = titles(assocTitle);
  const first: Record<string, string | null> = {};
  for (const s of data.serverStatuses) if (!first[s.gameTitle]) first[s.gameTitle] = s.status;
  const ours = (game: string) => (games.length > 1 ? assoc.includes(game) : games.includes(game) || assoc.includes(game));

  let state: Partial<ServerStatus> = {};
  let st: string | null = null;
  let overwrite = true;
  for (const s of data.serverStatuses) {
    if (s.platform !== platform) continue;
    if (assocTitle && s.status !== null && overwrite) {
      if (ours(s.gameTitle)) {
        state = s;
        st = s.status;
      }
    } else if (!assocTitle && s.status !== null && games.includes(s.gameTitle) && overwrite) {
      state = s;
      st = s.status;
    } else if (s.status === null && (assoc.includes(s.gameTitle) || games.includes(s.gameTitle)) && overwrite) {
      state = s;
    }
    if (assocTitle && s.status && ours(s.gameTitle)) {
      state = s;
      overwrite = false;
      if (st !== "outage") st = first[s.gameTitle];
    }
  }
  if (data.serverStatuses.length) state = { ...state, status: st };
  return Object.keys(state).length ? state : null;
}

export const indicatorClass = (s: PlatformState) => (!s || s.status === null ? "serverup" : s.status === "limited" ? "serverwarning" : "serverdown");
export const messageClass = (s: PlatformState) => (!s || s.status === null ? "online" : s.status === "limited" ? "warning" : "offline");

const ALERT_TEXT = {
  en: { mobile: "Connectivity issues: {0}", desktop: "We’re currently experiencing connectivity issues for these titles: {0}" },
  es: { mobile: "Problemas de conectividad: {0}", desktop: "Estamos experimentando problemas de conectividad en los siguientes títulos: {0}" },
};

export interface RedAlert {
  event: string;
  mobile: string;
  desktop: string;
}

export function redAlerts(
  data: LandingPage,
  locale: string | undefined,
  offline: string[],
  replace: { replace_titles?: string; assoc_games?: string }[],
): RedAlert[] {
  const text = ALERT_TEXT[locale?.startsWith("es") ? "es" : "en"];
  const map = replace.map((r) => ({
    replace: titles(r.replace_titles).filter((t) => !offline.includes(t)).join(", "),
    with: titles(r.assoc_games).filter((t) => !offline.includes(t)).join(", "),
  }));
  return Object.entries(data.redAlerts ?? {})
    .filter(([, value]) => !offline.includes(value))
    .map(([event, value]) => {
      const list = value.split(",").map((t) => t.trim()).filter((t) => !offline.includes(t));
      const found = map.length ? list.map((t) => map.find((m) => m.replace === t)) : [];
      const replaced = found.filter(Boolean).at(-1)?.with;
      const missing = map.length ? list.filter((_, i) => !found[i]) : [];
      const affected = [...new Set([...(replaced ?? value).split(","), ...missing].map((t) => t.trim()).filter(Boolean))].join(", ");
      return { event, mobile: text.mobile.replace("{0}", affected), desktop: text.desktop.replace("{0}", affected) };
    });
}

export interface ResolvedEvent {
  id: string;
  start?: string;
  end: string;
}

export function resolvedEvents(data: LandingPage, now = Date.now()): ResolvedEvent[] {
  const events: (ResolvedEvent & { endTime: number })[] = [];
  for (const [id, alerts] of Object.entries(data.recentlyResolved ?? {})) {
    let start: string | undefined;
    let end: string | undefined;
    for (const a of alerts) {
      start = a.OSHP_Start_Date__c || start;
      end = a.OSHP_End_Date__c || end;
    }
    const endTime = parseDate(end)?.getTime();
    if (end && endTime !== undefined && endTime <= now) events.push({ id, start, end, endTime });
  }
  return events.sort((a, b) => a.endTime - b.endTime).map(({ id, start, end }) => ({ id, start, end }));
}

const SUBJECT_FIELDS: Record<string, string> = {
  en_US: "OSHP_Event_Subject__c",
  fr: "OSHP_Event_Subject_French__c",
  de: "OSHP_Event_Subject_German__c",
  it: "OSHP_Event_Subject_Italian__c",
  pt_BR: "OSHP_Event_Subject_Portuguese__c",
  es: "OSHP_Event_Subject_Spanish__c",
  ko_KO: "OSHP_Event_Subject_Korean__c",
  zh_CN: "OSHP_Event_Subject_Chinese_Simplified__c",
  zh_TW: "OSHP_Event_Subject_Chinese_Traditional__c",
  ja: "OSHP_Event_Subject_Japanese__c",
};

export function oshpLocale(code = "en-us") {
  const [language, region] = code.toLowerCase().split("-");
  if (language === "pt" && region === "br") return "pt_BR";
  if (language === "zh") return region === "tw" ? "zh_TW" : "zh_CN";
  if (language === "ko") return "ko_KO";
  return ["fr", "de", "it", "es", "ja"].includes(language) ? language : "en_US";
}

export interface EventTitleConfig {
  title: string;
  assocTitles?: string;
  platforms?: Record<string, string>;
}

export interface EventDetailData {
  title: string;
  start: string;
  end: string;
  games: { title: string; platforms: string }[];
  updates: { date: string; text: string }[];
}

const STRIP_SWITCH_2 = ["Call of Duty: Black Ops 7", "Call of Duty: Warzone"];
const splitTitles = (value?: string) => (value ? value.split(",").map((t) => t.trim()).filter(Boolean) : []);

export function eventDetail(
  data: LandingPage,
  eventId: string,
  localeCode: string | undefined,
  titles: EventTitleConfig[] = [],
  globalPlatforms: Record<string, string> = {},
): EventDetailData {
  const locale = oshpLocale(localeCode);
  const resolved = data.recentlyResolved?.[eventId] ?? [];
  const issues = (data.issuesListRO ?? []).filter((a) => a.OSHP_Event_ID__c === eventId);

  const event =
    resolved.filter((a) => a.OSHP_Event_Subject__c).at(-1) ?? issues.filter((a) => a.OSHP_Start_Date__c !== undefined).at(-1);

  const gamePlatforms = new Map<string, string[]>();
  for (const a of [...resolved, ...issues]) {
    if (!a.OSHP_Game_Title__c) continue;
    const platforms = (a.OSHP_Platform__c ?? "").split(";");
    for (const game of a.OSHP_Game_Title__c.split(";")) if (!gamePlatforms.has(game)) gamePlatforms.set(game, platforms);
  }

  const rows: { title: string; platforms: string }[] = [];
  const add = (title: string, platforms: string[]) => {
    const row = { title, platforms: platforms.map((p) => globalPlatforms[p.toLowerCase()] ?? p).join(", ") };
    if (!rows.some((r) => r.title === row.title && r.platforms === row.platforms)) rows.push(row);
  };

  for (const [game, eventPlatforms] of gamePlatforms) {
    const item = titles.find((t) => t.title === game);
    if (!item) {
      add(game, eventPlatforms);
      continue;
    }
    const platforms = eventPlatforms.map((p) => item.platforms?.[p] || p);
    add(game, game === "Call of Duty: Modern Warfare 4" ? platforms.filter((p) => p !== "Xbox One" && p !== "PlayStation 4") : platforms);
    for (let assoc of splitTitles(item.assocTitles)) {
      if (assoc === "Call of Duty: Warzone2") assoc = "Call of Duty: Warzone";
      add(assoc, STRIP_SWITCH_2.includes(assoc) ? platforms.filter((p) => p !== "Nintendo Switch 2") : platforms);
    }
  }

  const histories = data.eventHistories?.[eventId];
  return {
    title: String(event?.[SUBJECT_FIELDS[locale]] ?? ""),
    start: event ? pst(event.OSHP_Start_Date__c) : "",
    end: event?.OSHP_End_Date__c ? pst(event.OSHP_End_Date__c) : "",
    games: rows,
    updates: (histories?.[locale] ?? histories?.en_US ?? []).map((h) => ({ date: pst(h.createdDate), text: h.descText })),
  };
}
