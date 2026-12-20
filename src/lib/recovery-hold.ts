/** Explicit whole-application isolation for a restored copy. Keep external ingress closed too. */
export function learningRecoveryHeld(value: string | undefined): boolean {
  return value !== undefined && value !== "false";
}
export function allowDuringRecovery(path: string, method: string): boolean {
  return (method === "GET" || method === "HEAD") &&
    (path === "/api/health" || path === "/api/ready");
}
