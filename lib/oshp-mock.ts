import type { LandingPage } from "./oshp";

const MOCK_RECENTLY_RESOLVED: LandingPage["recentlyResolved"] = {
  "EVT-1001": [
    {
      Id: "a1",
      OSHP_Event_Subject__c: "Connectivity drop across Call of Duty: Warzone",
      OSHP_Start_Date__c: "2026-11-28T14:00:00.000+0000",
      OSHP_End_Date__c: "2026-11-28T16:30:00.000+0000",
      OSHP_Game_Title__c: "Call of Duty: Black Ops 7",
      OSHP_Platform__c: "PlayStation 5;Xbox Series X|S;PC;Nintendo Switch 2",
    },
  ],
  "EVT-1002": [
    { Id: "a2", OSHP_Event_Subject__c: "Login issues on Call of Duty: Black Ops 6", OSHP_Start_Date__c: "2026-11-29T08:15:00.000+0000" },
    { Id: "a3", OSHP_End_Date__c: "2026-11-29T09:45:00.000+0000", OSHP_Game_Title__c: "Call of Duty: Black Ops 6", OSHP_Platform__c: "PlayStation 4;Xbox One" },
  ],
  "EVT-1003": [
    {
      Id: "a4",
      OSHP_Event_Subject__c: "Matchmaking delays",
      OSHP_Start_Date__c: "2026-11-27T20:00:00.000+0000",
      OSHP_End_Date__c: "2026-11-27T23:10:00.000+0000",
      OSHP_Game_Title__c: "Call of Duty: Warzone",
      OSHP_Platform__c: "PC",
    },
  ],
};

const MOCK_EVENT_HISTORIES: NonNullable<LandingPage["eventHistories"]> = {
  "EVT-1001": {
    en_US: [
      { createdDate: "2026-11-28T14:05:00.000Z", descText: "We are aware of connectivity issues and are investigating." },
      { createdDate: "2026-11-28T16:30:00.000Z", descText: "This issue has been resolved." },
    ],
  },
};

const EMPTY: LandingPage = { serverStatuses: [], redAlerts: {}, recentlyResolved: {}, gameTitles: [], platformsRO: [], issuesListRO: [] };

export const withMockData = (data: LandingPage | null): LandingPage => ({
  ...(data ?? EMPTY),
  recentlyResolved: MOCK_RECENTLY_RESOLVED,
  eventHistories: { ...data?.eventHistories, ...MOCK_EVENT_HISTORIES },
});
