import type { NextRequest } from "next/server";
import { exchangeAcademyCode } from "@/lib/bridge";
import { SESSION_COOKIE, STATE_COOKIE, sessionCookieOptions, signSession } from "@/lib/session";
import { callbackRedirect, type CallbackResult } from "@/lib/callback-redirect";
import { timingSafeEqual } from "node:crypto";

const RETURN_COOKIE="takatak_academy_return";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(request:NextRequest){
  const supplied=request.nextUrl.searchParams.get("state")||"";
  const expected=request.cookies.get(STATE_COOKIE)?.value||"";
  const code=request.nextUrl.searchParams.get("code")||"";
  // Clear the one-time cookies on every exit, including a failed exchange.
  const redirect = (result: CallbackResult) => {
    const response = callbackRedirect(request.url, result);
    response.cookies.delete(STATE_COOKIE);
    response.cookies.delete(RETURN_COOKIE);
    return response;
  };
  if(supplied.length!==43 || expected.length!==43 ||
    !/^[A-Za-z0-9_-]{43}$/.test(supplied) || !/^[A-Za-z0-9_-]{43}$/.test(expected) ||
    !timingSafeEqual(Buffer.from(supplied),Buffer.from(expected))) {
    return redirect({ ok: false });
  }
  try{
    const identity=await exchangeAcademyCode(code);
    const response = redirect({ ok: true, returnPath: request.cookies.get(RETURN_COOKIE)?.value });
    response.cookies.set(SESSION_COOKIE,signSession(identity),sessionCookieOptions);
    return response;
  }catch{
    return redirect({ ok: false });
  }
}
