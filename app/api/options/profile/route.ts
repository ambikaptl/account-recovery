import { NextResponse } from "next/server";


export function GET(req: Request) {
  if (new URL(req.url).searchParams.has("loggedout")) return NextResponse.json({ error: "not logged in" }, { status: 401 });
  return NextResponse.json({ username: "demo-user", tfaTypes: [] });
}
