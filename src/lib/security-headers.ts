// Keep the route handlers and the Next.js override on the same policy.
const referrerPolicy = "Referrer-Policy";
export const noReferrerHeaders = { [referrerPolicy]: "no-referrer" } as const;

export const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: referrerPolicy, value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

// Next applies these headers over the ones a route handler sets, and the last
// matching rule wins. These routes carry a token or personal data in the URL or
// response, so they must be listed after the global rule.
export const noReferrerSources = ["/shared/:token*", "/auth/callback", "/api/account/export"];

export const headerRules = [
  { source: "/:path*", headers: securityHeaders },
  ...noReferrerSources.map((source) => ({
    source,
    headers: [{ key: referrerPolicy, value: noReferrerHeaders[referrerPolicy] }],
  })),
];
