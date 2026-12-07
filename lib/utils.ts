export function formatRs(amount: number): string {
  return `Rs. ${amount.toLocaleString("en-PK")}`;
}

/** localStorage helpers that never throw (private mode, blocked storage, SSR). */
export function storageGet<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function storageSet(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage unavailable: the app keeps working in memory.
  }
}

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

/** Accepts 03XXXXXXXXX, 3XXXXXXXXX, 923XXXXXXXXX and +92 variants. */
export function isValidPkPhone(value: string): boolean {
  const d = digitsOnly(value);
  return /^(0?3\d{9}|923\d{9})$/.test(d);
}
