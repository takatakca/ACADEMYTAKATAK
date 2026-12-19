/** Set on every isolated recovery process before its first start. No client override. */
export function awardsHeld(value: string | undefined): boolean {
  return value !== undefined && value !== "false";
}

export function requireAvailableAwards(): void {
  if (awardsHeld(process.env.ACADEMY_AWARD_RECOVERY_HOLD)) {
    throw new Error("award_recovery_hold");
  }
}
