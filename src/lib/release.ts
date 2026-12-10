import { readFile } from "node:fs/promises";
import { join } from "node:path";

export function releaseCommit(value: string | undefined): string | null {
  return value?.length === 40 && /^[0-9a-f]{40}$/.test(value) ? value : null;
}

/** Read the identifier baked into this build, independent of runtime variables. */
export async function servedCommit(): Promise<string | null> {
  try {
    const buildId = await readFile(join(process.cwd(), ".next", "BUILD_ID"), "utf8");
    return releaseCommit(buildId.trim());
  } catch {
    return null;
  }
}
