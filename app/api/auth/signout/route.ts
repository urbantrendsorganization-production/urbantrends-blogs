import { cookies } from "next/headers";

/**
 * Clears the httpOnly auth cookie set by `/api/auth/callback`.
 *
 * The client should also invalidate the token server-side by calling
 * `logoutApi(token)` from `lib/auth.ts` before hitting this endpoint.
 */

const COOKIE_NAME = "auth_token";

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
  return Response.json({ ok: true });
}
