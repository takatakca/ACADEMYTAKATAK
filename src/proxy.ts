import { NextResponse, type NextRequest } from "next/server";
import { learningRecoveryHeld, allowDuringRecovery } from "./lib/recovery-hold";

export function proxy(request: NextRequest) {
  if (!learningRecoveryHeld(process.env.ACADEMY_LEARNING_RECOVERY_HOLD) ||
      allowDuringRecovery(request.nextUrl.pathname, request.method)) {
    return NextResponse.next();
  }
  const options = {
    status: 503,
    headers: {
      "Cache-Control": "private, no-store, max-age=0",
      "X-Robots-Tag": "noindex",
      "Retry-After": "300",
    },
  };
  if (request.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json({ok: false, error: "learning_temporarily_unavailable"}, options);
  }
  return new NextResponse("TAKATAK Academy is temporarily unavailable. Please try again later.\nTAKATAK Academy est temporairement indisponible. Veuillez réessayer plus tard.", options);
}
