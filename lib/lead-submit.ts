import { LEAD_SHEET_WEBHOOK_URL } from "@/lib/forms-config";

/**
 * Sends a lead to the clinic's Google Sheet (Apps Script web app) and reports whether it was sent.
 *
 * The request is `no-cors`, so we cannot read the reply, but a resolved fetch means the
 * request reached Google; a thrown fetch means it did not.
 *
 * formsubmit.co (email copy) was removed in Jan 2027: its domain went offline, and patient
 * details must not be posted to a domain the clinic does not control. New-lead emails belong
 * in the Sheet's own Apps Script.
 */
export async function submitLead(body: Record<string, string>): Promise<boolean> {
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
