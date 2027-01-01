import { noReferrerHeaders } from "@/lib/security-headers";
import { getLab } from "@/lib/labs";
import { readSharedRevision, sharingGeneration } from "@/lib/portfolio";

export const dynamic = "force-dynamic";
export async function GET(_: Request, context: {params: Promise<{token: string}>}) {
  const headers = {"Cache-Control":"private, no-store", ...noReferrerHeaders,
    "X-Robots-Tag":"noindex, nofollow, noarchive", "X-Content-Type-Options":"nosniff", "Content-Type":"text/plain; charset=utf-8"};
  const missing = () => new Response(null, {status:404, headers});
  if (!sharingGeneration()) return missing();
  try {
    const shared = await readSharedRevision((await context.params).token);
    if (!shared) return missing();
    const lab = getLab(shared.lab_slug);
    return new Response([lab?.title.join(" / ") || "Portfolio", shared.submission].join("\n\n"), {headers});
  } catch { return new Response(null, {status:503, headers}); }
}
