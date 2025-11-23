/**
 * Checks if a timestamp is older than 24 hours from the current time.
 * @param lastClaimTimestamp The timestamp of the last claim.
 * @param cooldownMs The cooldown duration in milliseconds (e.g., 24 hours).
 * @returns True if the cooldown has passed, false otherwise.
 */
export const hasCooldownPassed = (lastClaimTimestamp: number | null, cooldownMs: number): boolean => {
  if (lastClaimTimestamp === null) {
    return true; // No previous claim, so cooldown has passed.
  }
  const now = Date.now();
  return (now - lastClaimTimestamp) >= cooldownMs;
};

/**
 * Returns the current date in YYYY-MM-DD format.
 */
export const getTodayDateString = (): string => {
  const today = new Date();
  const year = today.getFullYear();
  const month = (today.getMonth() + 1).toString().padStart(2, '0');
  const day = today.getDate().toString().padStart(2, '0');
  return `${year}-${month}-${day}`;
};

/**
 * Checks if the last login date was not today.
 * @param lastLoginDate The last login date in YYYY-MM-DD format.
 * @returns True if the last login was not today, false otherwise.
 */
export const isNewDayLogin = (lastLoginDate: string | null): boolean => {
  const today = getTodayDateString();
  return lastLoginDate !== today;
};