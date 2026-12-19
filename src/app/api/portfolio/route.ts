import { BodyTooLargeError, isJsonMediaType, readBoundedUtf8Body } from "@/lib/request-body";
import { NextRequest, NextResponse } from "next/server";
import { canReadLesson } from "@/lib/access";
import { getCourse, getLesson } from "@/lib/catalog";
import { getLab } from "@/lib/labs";
import { addRevision, labsEnabled, readPortfolio } from "@/lib/portfolio";
import { isSameWriteOrigin } from "@/lib/request-origin";
import { currentIdentity } from "@/lib/session";
import { validWorkbookText } from "@/lib/workbook-policy";

export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
const error = (message: string, status: number) => NextResponse.json({error: message}, {status, headers});

export async function GET() {
  if (!labsEnabled()) return error("unavailable", 404);
  const identity = await currentIdentity();
  if (!identity) return error("sign_in_required", 401);
  try {
    return NextResponse.json({version: 1, revisions: await readPortfolio(identity)}, {
      headers: {...headers, "Content-Disposition": 'attachment; filename="academy-portfolio.json"'},
    });
  } catch { return error("storage_unavailable", 503); }
}

export async function POST(request: NextRequest) {
  if (!labsEnabled()) return error("unavailable", 404);
  if (!isSameWriteOrigin(request.headers.get("origin"), request.nextUrl.origin)) return error("origin_not_allowed", 403);
  const identity = await currentIdentity();
  if (!identity) return error("sign_in_required", 401);
  if (!isJsonMediaType(request.headers.get("content-type"))) return error("json_required", 415);
  let input;
  try {
    const raw=await readBoundedUtf8Body(request,26000);
    input=JSON.parse(raw);
  }catch(parseError){if(parseError instanceof BodyTooLargeError)return error("request_too_large", 413); return error("invalid_payload", 400); }
  if (!input || typeof input.lab !== "string" || !validWorkbookText(input.submission) ||
      !Number.isInteger(input.previous) || input.previous < 0 || input.previous >= 100) return error("invalid_revision", 400);
  const reviewer = input.reviewer ?? null;
  if (reviewer !== null && (typeof reviewer !== "string" || !reviewer.trim() || reviewer.length > 150 || reviewer === identity.sub))
    return error("invalid_reviewer", 400);
  const lab = getLab(input.lab);
  const course = lab && getCourse(lab.course);
  const lesson = lab && course && getLesson(course, lab.lesson);
  if (!lab || !course || !lesson) return error("unknown_lab", 404);
  if (!canReadLesson(course, lesson, identity)) return error("entitlement_required", 403);
  try {
    return await addRevision(identity, lab.slug, input.previous, input.submission, reviewer)
      ? NextResponse.json({revision: input.previous + 1}, {status: 201, headers})
      : error("revision_conflict", 409);
  } catch { return error("storage_unavailable", 503); }
}
