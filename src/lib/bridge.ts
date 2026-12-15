import "server-only";
import type { AcademyIdentity } from "./access";
import { parseBridgeEndpoint } from "./bridge-config";
import { requestExchangeIdentity } from "./bridge-response";

export async function exchangeAcademyCode(code: string): Promise<AcademyIdentity> {
  if (!/^[A-Za-z0-9_-]{20,256}$/.test(code)) throw new Error("Invalid launch code");
  const endpoint = process.env.TAKATAK_ACADEMY_EXCHANGE_URL;
  const secret = process.env.TAKATAK_ACADEMY_SERVICE_TOKEN;
  if (!endpoint || !secret || secret.length < 20) throw new Error("TAKATAK Academy exchange not configured");
  const url = parseBridgeEndpoint(endpoint, process.env.NODE_ENV === "production");
  if (!url) throw new Error("Invalid TAKATAK Academy exchange configuration");
  return requestExchangeIdentity(url, secret, code);
}
