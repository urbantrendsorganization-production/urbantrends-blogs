import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

/**
 * Stores the API auth token in an httpOnly cookie so that Server Components
 * and the Proxy/middleware layer can read it during SSR.
 *
 * The client-side AuthProvider POSTs here after a successful login/register
 * with `{ token }` in the JSON body.
 */

const COOKIE_NAME = "auth_token";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 30; // 30 days

export async function POST(request: NextRequest) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const token =
    payload && typeof payload === "object" && "token" in payload
      ? (payload as { token: unknown }).token
      : null;

  if (typeof token !== "string" || token.length === 0) {
    return Response.json(
      { ok: false, error: "Missing or invalid `token`" },
      { status: 400 },
    );
  }

  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: MAX_AGE_SECONDS,
  });

  return Response.json({ ok: true });
}
