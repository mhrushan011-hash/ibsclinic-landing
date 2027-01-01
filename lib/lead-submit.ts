import { FORMSUBMIT_AJAX_ENDPOINT, LEAD_SHEET_WEBHOOK_URL } from "@/lib/forms-config";

/**
 * Sends a lead to both sinks and reports whether it was saved.
 *
 * The Google Sheet (Apps Script web app) is the load-bearing path: it is where
 * every lead is read. The request is `no-cors`, so we cannot read the reply, but
 * a resolved fetch means the request reached Google; a thrown fetch means it did not.
 *
 * The email sink (formsubmit.co) is best-effort only. Since Jan 2027 the
 * formsubmit.co domain no longer resolves, and a failing email sink must never
 * show the visitor an error when the Sheet row was saved.
 */
/** A slow email sink must not hold the visitor on the form. */
const EMAIL_TIMEOUT_MS = 8000;

export interface LeadSubmission {
  sheetBody: Record<string, string>;
  emailBody: Record<string, string>;
}

async function postToSheet(body: Record<string, string>): Promise<boolean> {
  if (!LEAD_SHEET_WEBHOOK_URL) return false;
  try {
    await fetch(LEAD_SHEET_WEBHOOK_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return true;
  } catch {
    return false;
  }
}

async function postToEmail(body: Record<string, string>): Promise<boolean> {
  if (!FORMSUBMIT_AJAX_ENDPOINT) return false;
  try {
    const res = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(EMAIL_TIMEOUT_MS),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/** True when at least one sink accepted the lead. */
export async function submitLead({ sheetBody, emailBody }: LeadSubmission): Promise<boolean> {
  const [sheetOk, emailOk] = await Promise.all([
    postToSheet(sheetBody),
    postToEmail(emailBody),
  ]);
  return sheetOk || emailOk;
}
