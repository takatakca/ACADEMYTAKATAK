// Public configuration identifier, never an authorization credential.
// A new value after recovery isolates every link from earlier backups.
export function configuredGeneration(raw: unknown): string | null {
  return typeof raw === "string" && raw.length === 36 &&
    /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(raw) ? raw : null;
}

export function activeGeneration(env: Record<string, string | undefined>): string | null {
  return env.ACADEMY_LABS_ENABLED === "true" && env.ACADEMY_LAB_SHARING_ENABLED === "true"
    ? configuredGeneration(env.ACADEMY_LAB_SHARE_GENERATION) : null;
}
