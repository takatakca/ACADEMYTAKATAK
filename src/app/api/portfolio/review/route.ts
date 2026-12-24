import { BodyTooLargeError, isJsonMediaType, readBoundedUtf8Body } from "@/lib/request-body";
import { NextRequest, NextResponse } from "next/server";
import { canPublishLessons } from "@/lib/lesson-policy";
import { gradeRevision, labsEnabled } from "@/lib/portfolio";
import { isSameWriteOrigin } from "@/lib/request-origin";
import { currentIdentity } from "@/lib/session";

export async function POST(request: NextRequest) {
  const reply = (status: number) => NextResponse.json({ok: status === 200}, {status, headers: {"Cache-Control": "no-store"}});
  if (!labsEnabled()) return reply(404);
  if (!isSameWriteOrigin(request.headers.get("origin"), request.nextUrl.origin)) return reply(403);
  const identity = await currentIdentity();
  if (!identity || !canPublishLessons(identity)) return reply(403);
  if (!isJsonMediaType(request.headers.get("content-type"))) return reply(415);
  let input;
  try {
    const raw=await readBoundedUtf8Body(request,14000);
    input=JSON.parse(raw);
  }catch(error){if(error instanceof BodyTooLargeError)return reply(413); return reply(400); }
  if (!input || typeof input.id !== "string" || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(input.id) ||
      !["accepted","revise"].includes(input.decision) || typeof input.feedback !== "string" ||
      !input.feedback.trim() || input.feedback.length > 2000 || !Array.isArray(input.scores) ||
      input.scores.length !== 3 || !input.scores.every((v: unknown) => v === 0 || v === 1 || v === 2)) return reply(400);
  try {
    return reply(await gradeRevision(identity, input.id, input.decision, input.feedback.trim(), input.scores) ? 200 : 409);
  } catch { return reply(503); }
}
