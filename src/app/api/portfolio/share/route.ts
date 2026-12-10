import { NextRequest, NextResponse } from "next/server";
import { currentIdentity } from "@/lib/session";
import { isSameWriteOrigin } from "@/lib/request-origin";
import { getLab } from "@/lib/labs";
import { labsEnabled, sharingEnabled, issueShare, revokeShare } from "@/lib/portfolio";

export async function POST(request: NextRequest) {
  const reply = (status: number, data: object = {}) => NextResponse.json(data, {status, headers: {"Cache-Control":"private, no-store"}});
  if (!labsEnabled()) return reply(404);
  if (!isSameWriteOrigin(request.headers.get("origin"), request.nextUrl.origin)) return reply(403);
  const identity = await currentIdentity();
  if (!identity) return reply(401);
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415);
  let input;
  try {
    const raw = await request.text();
    if (raw.length > 1024) return reply(413);
    input = JSON.parse(raw);
  } catch { return reply(400); }
  if (!input || !getLab(input.lab) || !Number.isInteger(input.revision) || input.revision < 1 || input.revision > 100) return reply(400);
  try {
    if (input.action === "revoke") {
      await revokeShare(identity, input.lab, input.revision);
      return reply(200);
    }
    if (!sharingEnabled()) return reply(404);
    if (input.action !== "share" || input.consent !== true) return reply(400);
    const token = await issueShare(identity, input.lab, input.revision);
    return token ? reply(201, {path: "/shared/"+token}) : reply(404);
  } catch { return reply(503); }
}
