"use client";

import { useState, type FormEvent } from "react";
import { subscribeNewsletter } from "@/lib/api";
import { ApiError } from "@/lib/api";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) {
      setStatus({ kind: "error", message: "Email is required." });
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const res = await subscribeNewsletter(trimmed);
      setStatus({
        kind: "success",
        message: res.detail || "You're on the list.",
      });
      setEmail("");
    } catch (err) {
      setStatus({
        kind: "error",
        message:
          err instanceof ApiError
            ? err.message
            : "Subscription failed. Please try again.",
      });
    }
  }

  const submitting = status.kind === "submitting";

  return (
    <div className="max-w-lg mx-auto">
      <form
        onSubmit={onSubmit}
        className="flex flex-col sm:flex-row gap-0 border-2 border-black dark:border-white shadow-[8px_8px_0px_0px_rgba(0,85,255,1)]"
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="EMAIL@ADDRESS.COM"
          aria-label="Email address"
          className="px-6 py-4 bg-transparent text-black dark:text-white focus:outline-none flex-1 font-bold tracking-widest uppercase text-sm"
        />
        <button
          type="submit"
          disabled={submitting}
          className="px-10 py-4 bg-black text-white dark:bg-white dark:text-black font-black uppercase tracking-widest hover:bg-[#0055ff] dark:hover:bg-[#0055ff] dark:hover:text-white transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {submitting ? "Joining…" : "Join"}
        </button>
      </form>

      <div
        className="mt-4 min-h-[1.5rem] text-sm font-bold tracking-wide uppercase"
        aria-live="polite"
      >
        {status.kind === "success" && (
          <p className="text-[#0055ff]">{status.message}</p>
        )}
        {status.kind === "error" && (
          <p className="text-red-600 dark:text-red-400">{status.message}</p>
        )}
      </div>
    </div>
  );
}
