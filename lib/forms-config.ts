/**
 * Client-visible form endpoint: the deployed Apps Script Web App /exec URL that adds each
 * lead to the clinic's Google Sheet. Both forms post here straight from the browser.
 */
export const LEAD_SHEET_WEBHOOK_URL =
  process.env.NEXT_PUBLIC_LEAD_SHEET_WEBHOOK_URL ?? "";
