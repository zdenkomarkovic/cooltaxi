import { NextResponse } from "next/server";

// Kratka adresa za QR kod u vozilima: vodi direktno na formu za Google recenziju.
const REVIEW_URL =
  "https://search.google.com/local/writereview?placeid=ChIJMdgsNsmwVUcRAOH8L7lRawM";

export function GET() {
  return NextResponse.redirect(REVIEW_URL, 302);
}
