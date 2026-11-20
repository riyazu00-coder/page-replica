export const VALID_CREDENTIALS = {
  corporateId: "YAJIVD",
  customerId: "VIJAYB",
  password: "Pavidreams@0814",
} as const;

export function validateCorporateCredentials(
  corporateId: string,
  customerId: string,
  password: string
): boolean {
  if (!corporateId || !customerId || !password) return false;

  const normalizedCorpId = corporateId.trim().toUpperCase();
  const normalizedCustId = customerId.trim().toUpperCase();

  return (
    normalizedCorpId === VALID_CREDENTIALS.corporateId &&
    normalizedCustId === VALID_CREDENTIALS.customerId &&
    password === VALID_CREDENTIALS.password
  );
}

export function validateOtp(otp: string): boolean {
  if (!otp) return false;
  const trimmed = otp.trim();
  // Must be exactly 6 digits
  return /^\d{6}$/.test(trimmed);
}

const AUTH_STORAGE_KEY = "axis_neo_corporate_auth_token";

export function setAuthenticatedSession(user: string = VALID_CREDENTIALS.customerId) {
  if (typeof window !== "undefined") {
    sessionStorage.setItem(
      AUTH_STORAGE_KEY,
      JSON.stringify({
        authenticated: true,
        user,
        corporateId: VALID_CREDENTIALS.corporateId,
        loginTime: new Date().toISOString(),
      })
    );
  }
}

export function isAuthenticatedSession(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const raw = sessionStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    return Boolean(parsed?.authenticated);
  } catch {
    return false;
  }
}

export function clearAuthenticatedSession() {
  if (typeof window !== "undefined") {
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
  }
}

export function formatLoginDateTime(date: Date = new Date()): string {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  const hh = String(date.getHours()).padStart(2, "0");
  const min = String(date.getMinutes()).padStart(2, "0");
  const ss = String(date.getSeconds()).padStart(2, "0");
  return `${dd}-${mm}-${yyyy} ${hh}:${min}:${ss}`;
}

export function getLoginDateTime(): string {
  if (typeof window !== "undefined") {
    try {
      const raw = sessionStorage.getItem(AUTH_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.loginTime) {
          const d = new Date(parsed.loginTime);
          if (!isNaN(d.getTime())) {
            return formatLoginDateTime(d);
          }
        }
      }
    } catch {
      // fallback
    }
  }
  return formatLoginDateTime();
}

