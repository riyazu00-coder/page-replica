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
