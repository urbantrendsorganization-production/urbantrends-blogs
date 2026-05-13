import type { ApiComment, ApiPost } from "./blog";

/**
 * Thin wrapper around the Urbantrends blog REST API.
 *
 * - All blog endpoints require `Authorization: Token <key>`.
 * - The newsletter endpoint is public.
 * - Functions throw `ApiError` on non-2xx responses so callers can surface
 *   actionable feedback in the UI.
 */

const API_URL = process.env.NEXT_PUBLIC_API_URL;

if (!API_URL) {
  // Surface misconfiguration loudly at module load time during dev/build.
  // Avoid throwing here so the module remains importable in environments
  // where the env var is intentionally absent (e.g. some static tooling).
  // The functions below will throw at call-time instead.
  // eslint-disable-next-line no-console
  console.warn(
    "[urbantrends-blog] NEXT_PUBLIC_API_URL is not set — API calls will fail.",
  );
}

export class ApiError extends Error {
  readonly status: number;
  readonly body: unknown;

  constructor(status: number, message: string, body: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

function requireBaseUrl(): string {
  if (!API_URL) {
    throw new ApiError(
      500,
      "NEXT_PUBLIC_API_URL is not configured",
      null,
    );
  }
  return API_URL.replace(/\/+$/, "");
}

function authHeaders(token?: string | null): HeadersInit {
  return token ? { Authorization: `Token ${token}` } : {};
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
    if (typeof obj.message === "string") return obj.message;
    // DRF returns field errors as { field: ["msg", ...] }
    for (const key of Object.keys(obj)) {
      const v = obj[key];
      if (Array.isArray(v) && typeof v[0] === "string") return `${key}: ${v[0]}`;
      if (typeof v === "string") return `${key}: ${v}`;
    }
  }
  return fallback;
}

async function request<T>(
  path: string,
  init: RequestInit & { token?: string | null } = {},
): Promise<T> {
  const base = requireBaseUrl();
  const { token, headers, ...rest } = init;
  const merged: HeadersInit = {
    Accept: "application/json",
    ...(rest.body && !(rest.body instanceof FormData)
      ? { "Content-Type": "application/json" }
      : {}),
    ...authHeaders(token),
    ...headers,
  };

  let res: Response;
  try {
    res = await fetch(`${base}${path}`, {
      ...rest,
      headers: merged,
      // Avoid Next.js's aggressive default caching for authenticated data.
      cache: rest.cache ?? "no-store",
    });
  } catch (err) {
    throw new ApiError(
      0,
      err instanceof Error ? err.message : "Network request failed",
      null,
    );
  }

  const body = await parseJsonSafely(res);
  if (!res.ok) {
    throw new ApiError(
      res.status,
      extractErrorMessage(body, `Request failed with status ${res.status}`),
      body,
    );
  }
  return body as T;
}

// ─── Blogs ──────────────────────────────────────────────────────────────────

export async function getPosts(token: string | null | undefined): Promise<ApiPost[]> {
  const data = await request<ApiPost[] | { results: ApiPost[] }>(
    "/api/blogs/",
    { token },
  );
  // Tolerate either a bare array or a paginated `{ results: [...] }` shape.
  if (Array.isArray(data)) return data;
  if (data && Array.isArray((data as { results: ApiPost[] }).results)) {
    return (data as { results: ApiPost[] }).results;
  }
  return [];
}

export async function getPostBySlug(
  slug: string,
  token: string | null | undefined,
): Promise<ApiPost | null> {
  if (!slug) return null;
  try {
    return await request<ApiPost>(
      `/api/blogs/${encodeURIComponent(slug)}/`,
      { token },
    );
  } catch (err) {
    if (err instanceof ApiError && err.status === 404) return null;
    throw err;
  }
}

export async function addComment(
  slug: string,
  content: string,
  token: string,
): Promise<ApiComment> {
  return request<ApiComment>(
    `/api/blogs/${encodeURIComponent(slug)}/comments/`,
    {
      method: "POST",
      token,
      body: JSON.stringify({ content }),
    },
  );
}

export async function deleteComment(id: number, token: string): Promise<void> {
  await request<null>(`/api/blogs/comments/${id}/`, {
    method: "DELETE",
    token,
  });
}

export async function toggleLike(
  slug: string,
  token: string,
): Promise<{ liked: boolean; likes_count: number }> {
  return request<{ liked: boolean; likes_count: number }>(
    `/api/blogs/${encodeURIComponent(slug)}/like/`,
    { method: "POST", token },
  );
}

// ─── Newsletter ─────────────────────────────────────────────────────────────

export async function subscribeNewsletter(
  email: string,
): Promise<{ detail: string }> {
  return request<{ detail: string }>("/api/subscribe/", {
    method: "POST",
    body: JSON.stringify({ email }),
  });
}

// ─── Account ────────────────────────────────────────────────────────────────

export interface MeResponse {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
}

export async function getMe(token: string): Promise<MeResponse> {
  return request<MeResponse>("/api/accounts/me/", { token });
}
