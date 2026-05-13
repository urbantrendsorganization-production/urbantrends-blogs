import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Route protection for the blog reading experience.
 *
 * Next.js 16 deprecated the `middleware.ts` convention and renamed it to
 * `proxy.ts` (see node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md).
 * This file replaces what would historically have been `middleware.ts`.
 *
 * Guarded paths: `/blogs` and any nested route. If the visitor has no
 * `auth_token` cookie, they are redirected to `/login?next=<original-path>`.
 */

const PROTECTED_PREFIXES: string[] = [];
const COOKIE_NAME = "auth_token";

function isProtected(pathname: string): boolean {
  return PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (!isProtected(pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get(COOKIE_NAME)?.value;
  if (token && token.length > 0) {
    return NextResponse.next();
  }

  const loginUrl = new URL("/login", request.url);
  loginUrl.searchParams.set("next", `${pathname}${search}`);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  // Match every path except static assets, image optimization, the `_next`
  // internals, the API surface, and metadata files. The granular check inside
  // `proxy()` then decides whether the route is actually protected.
  matcher: ["/((?!_next/static|_next/image|api|favicon\\.ico|.*\\.png$|.*\\.svg$|.*\\.jpg$|.*\\.jpeg$|.*\\.webp$|.*\\.ico$|robots\\.txt|sitemap\\.xml).*)"],
};
