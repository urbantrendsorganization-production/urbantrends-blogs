/**
 * Domain types mirroring the Django REST API contract.
 *
 * Source of truth: blog-api.urbantrends.dev (Token-authenticated).
 */

export interface ApiUser {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
}

export interface ApiComment {
  id: number;
  user: ApiUser;
  content: string;
  created_at: string;
}

export interface ApiPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  image: string | null;
  user: ApiUser;
  relevant_link: string | null;
  is_published: boolean;
  published_at: string;
  created_at: string;
  updated_at?: string;
  likes_count: number;
  comments_count: number;
  is_liked?: boolean;
  comments?: ApiComment[];
}

/**
 * Resolves a possibly-relative image path from the API into a fully-qualified URL.
 *
 * The Django backend returns image paths like `/media/blogs/foo.jpg` for files served
 * out of `MEDIA_ROOT`. Absolute URLs (e.g. CDN-hosted) pass through untouched.
 */
export function resolveImageUrl(
  image: string | null | undefined,
  apiBaseUrl: string,
): string | null {
  if (!image) return null;
  if (/^https?:\/\//i.test(image)) return image;
  const trimmed = apiBaseUrl.replace(/\/+$/, "");
  const path = image.startsWith("/") ? image : `/${image}`;
  return `${trimmed}${path}`;
}

/**
 * Derives a human-readable display name from an ApiUser.
 * Falls back to the email if no first/last name is set.
 */
export function displayName(user: ApiUser): string {
  const combined = `${user.first_name ?? ""} ${user.last_name ?? ""}`.trim();
  return combined.length > 0 ? combined : user.email;
}
