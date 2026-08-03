export type SameSitePolicy = "Strict" | "Lax" | "None";

export type CookieRequestContext = {
  sameSite: SameSitePolicy;
  requestSite: string;
  targetSite: string;
  method: "GET" | "POST";
  topLevelNavigation: boolean;
};

export type TransferRequest = {
  hasSessionCookie: boolean;
  csrfTokenFromClient: string | undefined;
  expectedCsrfToken: string;
};

export type TransferResult = {
  ok: boolean;
  reason: string;
};

export type EvidenceEntry = {
  id: string;
  section: string;
  observed: string[];
  verdict: "Pass" | "Fail";
  recordedAt: string;
};

export const EVIDENCE_STORAGE_KEY = "security-lab-evidence";

export function buildSetCookie(
  name: string,
  value: string,
  attrs: {
    path?: string;
    httpOnly?: boolean;
    secure?: boolean;
    sameSite?: SameSitePolicy;
    maxAgeSeconds?: number;
  }
) {
  const parts = [`${name}=${value}`];

  if (attrs.path) parts.push(`Path=${attrs.path}`);
  if (attrs.httpOnly) parts.push("HttpOnly");
  if (attrs.secure) parts.push("Secure");
  if (attrs.sameSite) parts.push(`SameSite=${attrs.sameSite}`);
  if (attrs.maxAgeSeconds !== undefined) parts.push(`Max-Age=${attrs.maxAgeSeconds}`);

  return parts.join("; ");
}

export function shouldSendCookie({
  sameSite,
  requestSite,
  targetSite,
  method,
  topLevelNavigation
}: CookieRequestContext) {
  const sameSiteRequest = requestSite === targetSite;

  if (sameSite === "Strict") {
    return sameSiteRequest;
  }

  if (sameSite === "Lax") {
    if (sameSiteRequest) return true;
    return topLevelNavigation && method === "GET";
  }

  if (sameSite === "None") {
    return true;
  }

  return false;
}

export function processTransferRequest({
  hasSessionCookie,
  csrfTokenFromClient,
  expectedCsrfToken
}: TransferRequest): TransferResult {
  if (!hasSessionCookie) {
    return { ok: false, reason: "401 unauthenticated" };
  }

  if (csrfTokenFromClient !== expectedCsrfToken) {
    return { ok: false, reason: "403 invalid csrf token" };
  }

  return { ok: true, reason: "200 transfer accepted" };
}

export function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function readEvidenceEntries(): EvidenceEntry[] {
  if (typeof window === "undefined") {
    return [];
  }

  const raw = window.localStorage.getItem(EVIDENCE_STORAGE_KEY);
  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw) as EvidenceEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function appendEvidenceEntry(entry: Omit<EvidenceEntry, "id" | "recordedAt">) {
  if (typeof window === "undefined") {
    return;
  }

  const current = readEvidenceEntries();
  const next: EvidenceEntry = {
    id: `${entry.section}-${Date.now()}`,
    section: entry.section,
    observed: entry.observed,
    verdict: entry.verdict,
    recordedAt: new Date().toISOString()
  };

  const merged = [next, ...current];
  window.localStorage.setItem(EVIDENCE_STORAGE_KEY, JSON.stringify(merged));
}

export function clearEvidenceEntries() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(EVIDENCE_STORAGE_KEY);
}
