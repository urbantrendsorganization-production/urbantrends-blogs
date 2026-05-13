"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/components/auth-provider";
import { registerWithEmail } from "@/lib/auth";
import { ApiError } from "@/lib/api";

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password1, setPassword1] = useState("");
  const [password2, setPassword2] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setError(null);

      if (!username || !email || !password1 || !password2) {
        setError("All fields are required.");
        return;
      }
      if (password1 !== password2) {
        setError("Passwords do not match.");
        return;
      }
      if (password1.length < 8) {
        setError("Password must be at least 8 characters.");
        return;
      }

      setSubmitting(true);
      try {
        const { key } = await registerWithEmail(username, email, password1, password2);
        await login(key, email);
        router.push("/blogs");
        router.refresh();
      } catch (err) {
        const message =
          err instanceof ApiError ? err.message : "Registration failed. Please try again.";
        if (message.toLowerCase().includes("already registered")) {
          router.push(`/login?email=${encodeURIComponent(email)}`);
          return;
        }
        setError(message);
      } finally {
        setSubmitting(false);
      }
    },
    [username, email, password1, password2, login, router],
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-white dark:bg-zinc-950 flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <div className="mb-10 text-center">
          <span className="text-xs font-black tracking-[0.5em] text-[#0055ff] uppercase">
            New Resident
          </span>
          <h1 className="mt-4 text-5xl font-black font-audiowide uppercase tracking-tighter text-black dark:text-white">
            Register
          </h1>
        </div>

        <form
          onSubmit={onSubmit}
          className="border-2 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,85,255,1)] bg-white dark:bg-zinc-950 p-8 space-y-6"
        >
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
              htmlFor="username"
              className="block text-xs font-black tracking-widest uppercase text-zinc-700 dark:text-zinc-300"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border-2 border-black dark:border-white bg-transparent px-4 py-3 font-bold text-black dark:text-white focus:outline-none focus:bg-[#0055ff]/5"
            />
          </div>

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
              htmlFor="password1"
              className="block text-xs font-black tracking-widest uppercase text-zinc-700 dark:text-zinc-300"
            >
              Password
            </label>
            <input
              id="password1"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              value={password1}
              onChange={(e) => setPassword1(e.target.value)}
              className="w-full border-2 border-black dark:border-white bg-transparent px-4 py-3 font-bold text-black dark:text-white focus:outline-none focus:bg-[#0055ff]/5"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="password2"
              className="block text-xs font-black tracking-widest uppercase text-zinc-700 dark:text-zinc-300"
            >
              Confirm Password
            </label>
            <input
              id="password2"
              type="password"
              autoComplete="new-password"
              required
              minLength={8}
              value={password2}
              onChange={(e) => setPassword2(e.target.value)}
              className="w-full border-2 border-black dark:border-white bg-transparent px-4 py-3 font-bold text-black dark:text-white focus:outline-none focus:bg-[#0055ff]/5"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-none bg-black text-white dark:bg-white dark:text-black font-black uppercase tracking-widest py-4 hover:bg-[#0055ff] dark:hover:bg-[#0055ff] dark:hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? "Creating Account…" : "Create Account"}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-zinc-600 dark:text-zinc-400">
          Already registered?{" "}
          <Link
            href="/login"
            className="font-bold uppercase tracking-widest text-[#0055ff] hover:underline"
          >
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}
