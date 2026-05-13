import { ApiError } from "./api";

/**
 * Client-side auth API calls against the Urbantrends auth service.
 *
 * These mirror django-allauth's headless/dj-rest-auth endpoints:
 *   POST /api/auth/login/            → { key }
 *   POST /api/auth/registration/     → { key }
 *   POST /api/auth/social/google/    → { key }
 *   POST /api/auth/logout/           → invalidates token (server-side)
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL;

interface AuthResponse {
  key: string;
}

function requireBaseUrl(): string {
  if (!API_URL) {
    throw new ApiError(500, "NEXT_PUBLIC_API_URL is not configured", null);
  }
  return API_URL.replace(/\/+$/, "");
}

async function parseJsonSafely(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function extractErrorMessage(body: unknown, fallback: string): string {
  if (!body) return fallback;
  if (typeof body === "string") return body;
  if (typeof body === "object") {
    const obj = body as Record<string, unknown>;
    if (typeof obj.detail === "string") return obj.detail;
    if (typeof obj.non_field_errors === "object") {
      const nfe = obj.non_field_errors as unknown;
      if (Array.isArray(nfe) && typeof nfe[0] === "string") return nfe[0];
    }
    for (const key of Object.keys(obj)) {
      const v = obj[key];
      if (Array.isArray(v) && typeof v[0] === "string") return `${key}: ${v[0]}`;
      if (typeof v === "string") return `${key}: ${v}`;
    }
  }
  return fallback;
}

async function authPost<T>(
  path: string,
  body: unknown,
  token?: string,
): Promise<T> {
  const base = requireBaseUrl();
  let res: Response;
  try {
    res = await fetch(`${base}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(token ? { Authorization: `Token ${token}` } : {}),
      },
      body: JSON.stringify(body ?? {}),
      cache: "no-store",
    });
  } catch (err) {
    throw new ApiError(
      0,
      err instanceof Error ? err.message : "Network request failed",
      null,
    );
  }

  const parsed = await parseJsonSafely(res);
  if (!res.ok) {
    throw new ApiError(
      res.status,
      extractErrorMessage(parsed, `Auth request failed (${res.status})`),
      parsed,
    );
  }
  return parsed as T;
}

export function loginWithEmail(
  email: string,
  password: string,
): Promise<AuthResponse> {
  return authPost<AuthResponse>("/api/auth/login/", { email, password });
}

export function registerWithEmail(
  username: string,
  email: string,
  password1: string,
  password2: string,
): Promise<AuthResponse> {
  return authPost<AuthResponse>("/api/auth/registration/", {
    username,
    email,
    password1,
    password2,
  });
}

export function loginWithGoogle(accessToken: string): Promise<AuthResponse> {
  return authPost<AuthResponse>("/api/auth/social/google/", {
    access_token: accessToken,
  });
}

export async function logoutApi(token: string): Promise<void> {
  try {
    await authPost<unknown>("/api/auth/logout/", {}, token);
  } catch (err) {
    // If the token is already invalid the server may return 401 — that's still
    // "logged out" from the client's perspective, so swallow it.
    if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
      return;
    }
    throw err;
  }
}
