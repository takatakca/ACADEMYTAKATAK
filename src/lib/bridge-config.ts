/** Shared, side-effect-free validation of the V1 identity bridge configuration. */
export function parseBridgeEndpoint(value: string | undefined, production: boolean): URL | null {
  if (!value || value !== value.trim()) return null;
  try {
    const url = new URL(value);
    if (url.username || url.password || url.hash) return null;
    const localHttp = !production && url.protocol === "http:" &&
      ["localhost", "127.0.0.1"].includes(url.hostname);
    return url.protocol === "https:" || localHttp ? url : null;
  } catch {
    return null;
  }
}

type BridgeEnvironment = {
  NODE_ENV?: string;
  TAKATAK_ACADEMY_LAUNCH_URL?: string;
  TAKATAK_ACADEMY_EXCHANGE_URL?: string;
  TAKATAK_ACADEMY_SERVICE_TOKEN?: string;
  ACADEMY_SESSION_SECRET?: string;
};

/** Configuration validity only; this is not a remote SSO or entitlement test. */
export function identityBridgeConfigured(env: BridgeEnvironment): boolean {
  const production = env.NODE_ENV === "production";
  return Boolean(
    parseBridgeEndpoint(env.TAKATAK_ACADEMY_LAUNCH_URL, production) &&
    parseBridgeEndpoint(env.TAKATAK_ACADEMY_EXCHANGE_URL, production) &&
    (env.TAKATAK_ACADEMY_SERVICE_TOKEN || "").length >= 20 &&
    (env.ACADEMY_SESSION_SECRET || "").length >= 32
  );
}
