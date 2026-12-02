import { useMemo, useSyncExternalStore } from "react";

export const PRIVACY_API = process.env.NEXT_PUBLIC_PRIVACY_API || "/api/privacy";

export const PRIVACY_ICONS = "https://support.activision.com/content/dam/atvi/support/privacy-portal/icons";

export const COUNTRIES = ["United States", "United Kingdom", "Canada", "Germany", "France", "Japan"];
export const US_STATES = [
  { value: "CA", label: "California" },
  { value: "CO", label: "Colorado" },
  { value: "NY", label: "New York" },
  { value: "TX", label: "Texas" },
];

export interface PrivacyLocation {
  country: string;
  state: string;
}

export interface LinkedAccount {
  provider: string;
  username?: string;
  authenticated: boolean;
}

export interface PrivacyCase {
  caseNumber: string;
  type: "SUBJECT_ACCESS" | "DATA_PORTABILITY" | "RIGHT_TO_ERASURE" | "DO_NOT_SELL_PI";
  status: "PENDING";
  requestedOn: string;
  itemData?: string;
}

const LOCATION_KEY = "privacyLocation";

export function saveLocation(location: PrivacyLocation) {
  sessionStorage.setItem(LOCATION_KEY, JSON.stringify(location));
}

const noSubscription = () => () => {};

export function useSavedLocation(): PrivacyLocation | null | undefined {
  const raw = useSyncExternalStore(noSubscription, () => sessionStorage.getItem(LOCATION_KEY), () => undefined);
  return useMemo(() => {
    if (raw === undefined) return undefined;
    try {
      return JSON.parse(raw ?? "null");
    } catch {
      return null;
    }
  }, [raw]);
}

export async function resetSession() {
  const state = await privacyApi<{ activision?: boolean }>("/state");
  if (state.activision) await fetch(`${PRIVACY_API}/state`, { method: "DELETE", credentials: "include" });
}

export async function privacyApi<T>(path: string, body?: unknown): Promise<T> {
  const res = await fetch(`${PRIVACY_API}${path}`, {
    method: body === undefined ? "GET" : "POST",
    credentials: "include",
    headers: body === undefined ? undefined : { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${path} → ${res.status}`);
  return res.json();
}

export interface StateSpecific {
  country?: string | string[];
  state?: string | string[];
}

export function pickStateSpecific<T extends StateSpecific>(items: T[], { country, state }: PrivacyLocation): T | undefined {
  const has = (list: string | string[] | undefined, value: string) => [list ?? []].flat().flatMap((v) => v.split(",")).includes(value);
  if (country === "United States") {
    const match = items.find((i) => has(i.country, country) && has(i.state, state)) ?? items.find((i) => has(i.country, country) && has(i.state, "All"));
    if (match) return match;
  } else {
    const match = items.find((i) => has(i.country, country));
    if (match) return match;
  }
  return items.find((i) => has(i.country, "All"));
}

export const validEmail = (email: string) => /^\S+@\S+\.\S+$/.test(email);
