import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST() {
  return NextResponse.json(
    { error: "Deprecated. Forms post to the clinic's Google Sheet." },
    { status: 410 }
  );
}
