"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import { logoutApi } from "@/lib/auth";

/**
 * Client-side auth state for the blog.
 *
 * The canonical auth token lives in an httpOnly cookie (set by
 * /api/auth/callback) so it is unreadable from JS — that cookie is what the
 * Proxy/middleware and Server Components see.
 *
 * For *client-side* fetches (likes, comments, etc.) we also mirror the token
 * into localStorage. This is a deliberate trade-off: it's vulnerable to XSS,
 * but the alternative (calling a same-origin proxy for every interaction) is
 * heavier and the existing API design assumes the client holds the token.
 */

const STORAGE_TOKEN_KEY = "auth_token";
const STORAGE_LOGGED_IN_KEY = "is_logged_in";
const STORAGE_EMAIL_KEY = "auth_email";

interface AuthContextValue {
  isLoggedIn: boolean;
  token: string | null;
  email: string | null;
  /** Persist a freshly-issued token to localStorage and the httpOnly cookie. */
  login: (token: string, email?: string) => Promise<void>;
  /** Invalidate token server-side and clear local state. */
  logout: () => Promise<void>;
  /** Update the cached email (e.g. after fetching /api/accounts/me/). */
  setEmail: (email: string | null) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [email, setEmailState] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage on mount. We can't read the httpOnly cookie,
  // so localStorage is the only source of truth for client-side state.
  useEffect(() => {
    try {
      const storedToken = window.localStorage.getItem(STORAGE_TOKEN_KEY);
      const storedEmail = window.localStorage.getItem(STORAGE_EMAIL_KEY);
      if (storedToken) setToken(storedToken);
      if (storedEmail) setEmailState(storedEmail);
    } catch {
      // localStorage may be unavailable (e.g. private mode); ignore.
    }
    setHydrated(true);
  }, []);

  const login = useCallback(async (newToken: string, newEmail?: string) => {
    if (!newToken) throw new Error("login() requires a non-empty token");

    // 1. Sync the httpOnly cookie via our route handler so SSR/proxy can see it.
    const res = await fetch("/api/auth/callback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token: newToken }),
    });
    if (!res.ok) {
      throw new Error("Failed to persist auth cookie");
    }

    // 2. Mirror to localStorage for client-side API calls.
    try {
      window.localStorage.setItem(STORAGE_TOKEN_KEY, newToken);
      window.localStorage.setItem(STORAGE_LOGGED_IN_KEY, "true");
      if (newEmail) {
        window.localStorage.setItem(STORAGE_EMAIL_KEY, newEmail);
      }
    } catch {
      // Non-fatal — the httpOnly cookie is enough for SSR-rendered pages.
    }

    setToken(newToken);
    if (newEmail) setEmailState(newEmail);
  }, []);

  const logout = useCallback(async () => {
    const currentToken = token;
    // Best-effort: invalidate server-side. Ignore network/auth errors —
    // we still want to clear local state.
    if (currentToken) {
      try {
        await logoutApi(currentToken);
      } catch {
        // intentional no-op
      }
    }

    try {
      await fetch("/api/auth/signout", { method: "POST" });
    } catch {
      // intentional no-op
    }

    try {
      window.localStorage.removeItem(STORAGE_TOKEN_KEY);
      window.localStorage.removeItem(STORAGE_LOGGED_IN_KEY);
      window.localStorage.removeItem(STORAGE_EMAIL_KEY);
    } catch {
      // intentional no-op
    }

    setToken(null);
    setEmailState(null);
    router.push("/login");
    router.refresh();
  }, [router, token]);

  const setEmail = useCallback((next: string | null) => {
    setEmailState(next);
    try {
      if (next) window.localStorage.setItem(STORAGE_EMAIL_KEY, next);
      else window.localStorage.removeItem(STORAGE_EMAIL_KEY);
    } catch {
      // ignore
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      isLoggedIn: hydrated ? token !== null : false,
      token,
      email,
      login,
      logout,
      setEmail,
    }),
    [hydrated, token, email, login, logout, setEmail],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an <AuthProvider>");
  }
  return ctx;
}
