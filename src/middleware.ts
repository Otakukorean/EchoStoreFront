import { NextRequest, NextResponse } from "next/server";

/**
 * Extracts the store slug from the subdomain.
 * e.g. "my-store.echo.com" → "my-store"
 * Falls back to the "x-store-slug" header (useful for local dev via custom header).
 */
export function middleware(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const slug = extractSlug(host);

  const response = NextResponse.next();
  if (slug) {
    response.headers.set("x-store-slug", slug);
  }
  return response;
}

function extractSlug(host: string): string | null {
  // Strip port
  const hostname = host.split(":")[0];
  const parts = hostname.split(".");

  // subdomain.echo.com  → ["subdomain", "echo", "com"]  (3+ parts)
  // chads.localhost     → ["chads", "localhost"]         (2 parts, last is "localhost")
  // localhost           → ["localhost"]                  (1 part, skip)
  // echo.com            → ["echo", "com"]                (2 parts, not localhost, skip)
  if (parts.length >= 3) {
    return parts[0];
  }

  if (parts.length === 2 && parts[1] === "localhost") {
    return parts[0];
  }

  return null;
}

export const config = {
  matcher: [
    /*
     * Match all paths except Next.js internals and static files.
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
