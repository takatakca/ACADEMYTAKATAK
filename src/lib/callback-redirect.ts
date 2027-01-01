import { NextResponse } from "next/server";
import { safeLearningReturnPath } from "./return-path";
import { noReferrerHeaders } from "./security-headers";

export type CallbackResult = { ok: false } | { ok: true; returnPath: string | undefined };

/** Never forward the callback query, even on a rejected sign-in. */
export function callbackRedirect(requestUrl: string, result: CallbackResult) {
  const path = result.ok ? safeLearningReturnPath(result.returnPath) : "/account?auth=failed";
  return NextResponse.redirect(new URL(path, requestUrl), {
    status: 303,
    headers: { "Cache-Control": "no-store", ...noReferrerHeaders },
  });
}
