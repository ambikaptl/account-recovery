import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { LinkedAccount, PrivacyCase } from "@/lib/privacy";

interface Session {
  email?: string;
  cases: PrivacyCase[];
}

const COOKIE = "privacy_mock";
const TYPES: Record<string, PrivacyCase["type"]> = {
  SAR: "SUBJECT_ACCESS",
  DPR: "DATA_PORTABILITY",
  RTBF: "RIGHT_TO_ERASURE",
  DNSMPI: "DO_NOT_SELL_PI",
};

async function read(): Promise<Session> {
  try {
    return JSON.parse((await cookies()).get(COOKIE)?.value ?? "") as Session;
  } catch {
    return { cases: [] };
  }
}

async function save(session: Session) {
  (await cookies()).set(COOKIE, JSON.stringify(session), { httpOnly: true, sameSite: "lax", path: "/" });
}

function linkedAccounts(email: string): LinkedAccount[] {
  const name = email.split("@")[0];
  const id = [...email].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9_000_000, 7) + 1_000_000;
  return [
    { provider: "uno", username: `${name}#${id}`, authenticated: true },
    { provider: "psn", username: `${name}_psn`, authenticated: true },
    { provider: "xbl", username: `${name}Xbox`, authenticated: true },
  ];
}

type Context = { params: Promise<{ path: string[] }> };

export async function GET(_req: Request, { params }: Context) {
  const path = (await params).path.join("/");
  const session = await read();
  if (path === "state") return NextResponse.json({ activision: Boolean(session.email), username: session.email });
  if (path === "auth/uno/accounts") {
    if (!session.email) return NextResponse.json({ error: "not logged in" }, { status: 401 });
    return NextResponse.json(linkedAccounts(session.email));
  }
  if (path === "requests") {
    if (!session.email) return NextResponse.json({ error: "not logged in" }, { status: 401 });
    return NextResponse.json(session.cases);
  }
  return NextResponse.json({ error: `not mocked: GET /${path}` }, { status: 404 });
}

export async function DELETE(_req: Request, { params }: Context) {
  const path = (await params).path.join("/");
  if (path !== "state") return NextResponse.json({ error: `not mocked: DELETE /${path}` }, { status: 404 });
  (await cookies()).delete(COOKIE);
  return NextResponse.json({ activision: false });
}

export async function POST(req: Request, { params }: Context) {
  const [action, type] = (await params).path;
  const session = await read();
  const body = await req.json().catch(() => ({}));

  if (action === "auth" && type === "activision") {
    const email = String(body.email ?? "");
    if (!/^\S+@\S+\.\S+$/.test(email) || !body.password || body.password === "wrong") {
      return NextResponse.json({ error: "invalid credentials" }, { status: 401 });
    }
    await save({ ...session, email });
    return NextResponse.json({ username: email });
  }

  if (action === "requests" && TYPES[type]) {
    if (!session.email) return NextResponse.json({ error: "not logged in" }, { status: 401 });
    const created: PrivacyCase = {
      caseNumber: String(Math.floor(10_000_000 + Math.random() * 90_000_000)),
      type: TYPES[type],
      status: "PENDING",
      requestedOn: new Date().toISOString(),
      itemData: Array.isArray(body.games) ? body.games.join(", ") : undefined,
    };
    await save({ ...session, cases: [created, ...session.cases] });
    return NextResponse.json({ caseNumber: created.caseNumber });
  }

  return NextResponse.json({ error: `not mocked: POST /${action}/${type ?? ""}` }, { status: 404 });
}
