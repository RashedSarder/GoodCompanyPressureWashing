import { NextResponse, type NextRequest } from "next/server";
import { ENABLED_SERVICE_SLUGS } from "@/lib/service-slugs";

/**
 * Return a real 404 status for unknown service pages. With Cache Components the
 * page shell streams with a 200 before notFound() can run, so the check happens here.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (!slug || !ENABLED_SERVICE_SLUGS.includes(slug)) {
    return NextResponse.rewrite(new URL("/_service-not-found", request.url));
  }
}

export const config = {
  matcher: "/services/:slug+",
};
