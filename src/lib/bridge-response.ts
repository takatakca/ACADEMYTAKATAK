import type { AcademyIdentity } from "./access";

// Bound the body even when Content-Length is missing or compressed.
export const MAX_EXCHANGE_BYTES = 16 * 1024;
// Reserve room below the browser's typical 4096-byte cookie limit for name/attributes.
export const MAX_SESSION_TOKEN_LENGTH = 3500;

function invalid(): never {
  throw new Error("Invalid TAKATAK Academy identity response");
}

export function parseExchangeIdentity(payload: unknown, now = Math.floor(Date.now() / 1000)): AcademyIdentity {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) return invalid();
  const data = payload as Record<string, unknown>;
  if (data.ok !== true || !data.session || typeof data.session !== "object" || Array.isArray(data.session)) return invalid();
  const session = data.session as Record<string, unknown>;
  const { masterIdentityId: sub, displayName: name, entitlements, expiresAt, productCode } = session;
  if (productCode !== "academy" || typeof sub !== "string" || sub.length < 1 || sub.length > 150 ||
      typeof name !== "string" || name.length > 150 ||
      !Array.isArray(entitlements) || entitlements.length > 200 ||
      !entitlements.every((x: unknown) => typeof x === "string" && x.length <= 100) ||
      typeof expiresAt !== "string") return invalid();
  const exp = Math.floor(new Date(expiresAt).getTime() / 1000);
  if (!Number.isFinite(exp) || exp <= now || exp > now + 3600) return invalid();
  const identity: AcademyIdentity = { sub, name, entitlements, exp };
  // base64url payload + separator + 43-character SHA-256 MAC.
  const size = Buffer.from(JSON.stringify(identity)).toString("base64url").length + 44;
  if (size > MAX_SESSION_TOKEN_LENGTH) return invalid();
  return identity;
}

export async function readExchangeIdentity(response: Response): Promise<AcademyIdentity> {
  const reject = () => {
    void response.body?.cancel().catch(() => {});
    return invalid();
  };
  if (!response.ok || response.redirected) return reject();
  const mediaType = (response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
  if (mediaType !== "application/json") return reject();
  const contentLength = response.headers.get("content-length");
  if (contentLength !== null &&
      (!/^\d+$/.test(contentLength) || Number(contentLength) > MAX_EXCHANGE_BYTES)) return reject();
  if (!response.body) return invalid();
  const reader = response.body.getReader();
  let total = 0;
  const chunks: Uint8Array[] = [];
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_EXCHANGE_BYTES) {
        void reader.cancel().catch(() => {});
        return invalid();
      }
      chunks.push(value);
    }
    const data: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks)));
    return parseExchangeIdentity(data);
  } catch {
    return invalid();
  } finally {
    reader.releaseLock();
  }
}

/** Do not follow 30x responses with the service credential or one-time code. */
export async function requestExchangeIdentity(
  url: URL, secret: string, code: string, fetcher: typeof fetch = fetch
): Promise<AcademyIdentity> {
  const response = await fetcher(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": "Bearer " + secret },
    body: JSON.stringify({code}),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(7000)
  });
  return readExchangeIdentity(response);
}
