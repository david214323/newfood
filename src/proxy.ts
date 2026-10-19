import {
  NextRequest,
  NextResponse,
} from "next/server";

import {
  verifyPfirewall,
} from "@/lib/pfirewall";


export async function proxy(
  request: NextRequest
) {
  const path =
    request.nextUrl.pathname;


  /*
   * Get client IP.
   */
  const forwardedFor =
    request.headers.get(
      "x-forwarded-for"
    );

  const ip =
    forwardedFor
      ?.split(",")[0]
      ?.trim() ||
    request.headers.get(
      "x-real-ip"
    ) ||
    "0.0.0.0";


  /*
   * Verify request with Pfirewall.
   */
  const result =
    await verifyPfirewall(
      ip,
      request.headers.get(
        "user-agent"
      ) || "",
      request.headers.get(
        "accept"
      ) || "",
      request.headers.get(
        "accept-language"
      ) || ""
    );


  /*
   * BLOCK
   */
  if (
    result.decision !== "ALLOW"
  ) {
    const redirectUrl =
      result.redirect_url ||
      process.env.PFIREWALL_BLOCK_URL ||
      "/access-denied";

    return NextResponse.redirect(
      new URL(
        redirectUrl,
        request.url
      )
    );
  }


  /*
   * ALLOW
   *
   * Continue to the exact page
   * requested by the user.
   */

  return NextResponse.next();
}


export const config = {
  matcher: [
    /*
     * Only intercept actual application
     * page routes.
     *
     * Static assets and Next.js internals
     * are excluded.
     */
    "/((?!_next/static|_next/image|images|favicon.ico).*)",
  ],
};