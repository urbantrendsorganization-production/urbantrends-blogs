"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/components/auth-provider";
import { loginWithEmail, loginWithGoogle } from "@/lib/auth";
import { ApiError } from "@/lib/api";
import { getGoogle, type GoogleTokenClient } from "@/lib/google";

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

/**
 * Outer page component just provides a Suspense boundary around the form
 * that calls `useSearchParams`. Next.js requires this to avoid a CSR bailout
 * for the entire route during static prerender.
 */
export default function LoginPage() {
  return (
    <Suspense fallback={<LoginShell />}>
      <LoginForm />
    </Suspense>
  );
}

function LoginShell() {
  return (
    <div className="min-h-[calc(100vh-4rem)] bg-white dark:bg-zinc-950 flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md text-center">
        <span className="text-xs font-black tracking-[0.5em] text-[#0055ff] uppercase">
          Access Terminal
        </span>
        <h1 className="mt-4 text-5xl font-black font-audiowide uppercase tracking-tighter text-black dark:text-white">
          Log In
        </h1>
      </div>
    </div>
  );
}

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();

  const [email, setEmail] = useState(searchParams.get("email") ?? "");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(
    searchParams.get("email") ? "Account found — please log in." : null,
  );

  const tokenClientRef = useRef<GoogleTokenClient | null>(null);

  const nextPath = searchParams.get("next") || "/blogs";

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return;
    let cancelled = false;

    const attempt = () => {
      const google = getGoogle();
      if (!google) {
        if (!cancelled) window.setTimeout(attempt, 200);
        return;
      }
      tokenClientRef.current = google.accounts.oauth2.initTokenClient({
        client_id: GOOGLE_CLIENT_ID,
        scope: "email profile",
        callback: async (response) => {
          if (response.error || !response.access_token) {
            setError(response.error_description || "Google sign-in failed.");
            setGoogleBusy(false);
            return;
          }
          try {
            const { key } = await loginWithGoogle(response.access_token);
            await login(key);
            router.push(nextPath);
            router.refresh();
          } catch (err) {
            const message =
              err instanceof ApiError ? err.message : "Google sign-in failed. Please try again.";
            if (message.toLowerCase().includes("already registered")) {
              setError("This email is already registered with a password. Please sign in using your email and password above.");
            } else {
              setError(message);
            }
          } finally {
            setGoogleBusy(false);
          }
        },
        error_callback: (err) => {
          setError(err.message || "Google sign-in was cancelled.");
          setGoogleBusy(false);
        },
      });
    };

    attempt();
    return () => {
      cancelled = true;
    };
  }, [login, nextPath, router]);

  const onSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setError(null);
      setInfo(null);

      if (!email || !password) {
        setError("Email and password are required.");
        return;
      }

      setSubmitting(true);
      try {
        const { key } = await loginWithEmail(email, password);
        await login(key, email);
        router.push(nextPath);
        router.refresh();
      } catch (err) {
        setError(
          err instanceof ApiError
            ? err.message
            : "Login failed. Please try again.",
        );
      } finally {
        setSubmitting(false);
      }
    },
    [email, password, login, nextPath, router],
  );

  const onGoogleClick = useCallback(() => {
    if (!GOOGLE_CLIENT_ID) {
      setError("Google sign-in is not configured.");
      return;
    }
    const client = tokenClientRef.current;
    if (!client) {
      setError("Google sign-in is still loading — please try again.");
      return;
    }
    setError(null);
    setGoogleBusy(true);
    client.requestAccessToken({ prompt: "" });
  }, []);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-white dark:bg-zinc-950 flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <div className="mb-10 text-center">
          <span className="text-xs font-black tracking-[0.5em] text-[#0055ff] uppercase">
            Access Terminal
          </span>
          <h1 className="mt-4 text-5xl font-black font-audiowide uppercase tracking-tighter text-black dark:text-white">
            Log In
          </h1>
        </div>

        <form
          onSubmit={onSubmit}
          className="border-2 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,85,255,1)] bg-white dark:bg-zinc-950 p-8 space-y-6"
        >
          {info && !error && (
            <div
              role="status"
              className="border-2 border-[#0055ff] bg-blue-50 dark:bg-blue-950 px-4 py-3 text-sm font-bold text-[#0055ff]"
            >
              {info}
            </div>
          )}
          {error && (
            <div
              role="alert"
              className="border-2 border-red-600 bg-red-50 dark:bg-red-950 px-4 py-3 text-sm font-bold text-red-700 dark:text-red-300"
            >
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label
              htmlFor="email"
              className="block text-xs font-black tracking-widest uppercase text-zinc-700 dark:text-zinc-300"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border-2 border-black dark:border-white bg-transparent px-4 py-3 font-bold text-black dark:text-white focus:outline-none focus:bg-[#0055ff]/5"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password"
              className="block text-xs font-black tracking-widest uppercase text-zinc-700 dark:text-zinc-300"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border-2 border-black dark:border-white bg-transparent px-4 py-3 font-bold text-black dark:text-white focus:outline-none focus:bg-[#0055ff]/5"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-none bg-black text-white dark:bg-white dark:text-black font-black uppercase tracking-widest py-4 hover:bg-[#0055ff] dark:hover:bg-[#0055ff] dark:hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? "Signing in…" : "Sign In"}
          </button>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-zinc-300 dark:border-zinc-700" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white dark:bg-zinc-950 px-3 text-xs font-bold tracking-widest uppercase text-zinc-500">
                Or
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onGoogleClick}
            disabled={googleBusy || !GOOGLE_CLIENT_ID}
            className="w-full rounded-none border-2 border-black dark:border-white bg-transparent text-black dark:text-white font-black uppercase tracking-widest py-4 hover:bg-[#0055ff] hover:text-white hover:border-[#0055ff] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {googleBusy ? "Connecting…" : "Continue with Google"}
          </button>

          <button
            type="button"
            disabled
            aria-disabled="true"
            className="w-full rounded-none border-2 border-zinc-300 dark:border-zinc-700 bg-transparent text-zinc-400 dark:text-zinc-600 font-black uppercase tracking-widest py-4 cursor-not-allowed"
          >
            Apple Sign-In — Coming Soon
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-zinc-600 dark:text-zinc-400">
          No account?{" "}
          <Link
            href="/register"
            className="font-bold uppercase tracking-widest text-[#0055ff] hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}
