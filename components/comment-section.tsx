"use client";

import { useCallback, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Heart, Trash2 } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import {
  ApiError,
  addComment,
  deleteComment,
  toggleLike,
} from "@/lib/api";
import { displayName, type ApiComment } from "@/lib/blog";
import { cn } from "@/lib/utils";

interface CommentSectionProps {
  slug: string;
  initialComments: ApiComment[];
  initialLiked: boolean;
  initialLikesCount: number;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function CommentSection({
  slug,
  initialComments,
  initialLiked,
  initialLikesCount,
}: CommentSectionProps) {
  const { isLoggedIn, token, email } = useAuth();
  const router = useRouter();

  const [comments, setComments] = useState<ApiComment[]>(initialComments);
  const [liked, setLiked] = useState<boolean>(initialLiked);
  const [likesCount, setLikesCount] = useState<number>(initialLikesCount);

  const [draft, setDraft] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [likeBusy, setLikeBusy] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const onLike = useCallback(async () => {
    if (!token) {
      router.push(`/login?next=/blogs/${slug}`);
      return;
    }
    setError(null);
    setLikeBusy(true);

    // Optimistic update.
    const prevLiked = liked;
    const prevCount = likesCount;
    setLiked(!prevLiked);
    setLikesCount(prevCount + (prevLiked ? -1 : 1));

    try {
      const res = await toggleLike(slug, token);
      setLiked(res.liked);
      setLikesCount(res.likes_count);
    } catch (err) {
      // Roll back on failure.
      setLiked(prevLiked);
      setLikesCount(prevCount);
      setError(
        err instanceof ApiError
          ? err.message
          : "Could not update like. Please try again.",
      );
    } finally {
      setLikeBusy(false);
    }
  }, [token, slug, liked, likesCount]);

  const onSubmitComment = useCallback(
    async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!token) return;
      const content = draft.trim();
      if (!content) {
        setError("Comment cannot be empty.");
        return;
      }

      setError(null);
      setSubmitting(true);
      try {
        const created = await addComment(slug, content, token);
        setComments((prev) => [created, ...prev]);
        setDraft("");
      } catch (err) {
        setError(
          err instanceof ApiError
            ? err.message
            : "Could not post comment. Please try again.",
        );
      } finally {
        setSubmitting(false);
      }
    },
    [token, slug, draft],
  );

  const onDelete = useCallback(
    async (id: number) => {
      if (!token) return;
      setError(null);
      setDeletingId(id);

      const previous = comments;
      setComments((prev) => prev.filter((c) => c.id !== id));

      try {
        await deleteComment(id, token);
      } catch (err) {
        setComments(previous);
        setError(
          err instanceof ApiError
            ? err.message
            : "Could not delete comment.",
        );
      } finally {
        setDeletingId(null);
      }
    },
    [token, comments],
  );

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between border-b-2 border-black dark:border-white pb-4">
        <h3 className="text-2xl font-black font-audiowide uppercase tracking-tight">
          Interaction
        </h3>
        <button
          type="button"
          onClick={onLike}
          disabled={likeBusy}
          aria-pressed={liked}
          aria-label={liked ? "Unlike post" : "Like post"}
          className={cn(
            "inline-flex items-center gap-2 rounded-none border-2 px-4 py-2 font-black uppercase tracking-widest text-sm transition-colors",
            liked
              ? "border-[#0055ff] bg-[#0055ff] text-white"
              : "border-black dark:border-white text-black dark:text-white hover:bg-[#0055ff] hover:text-white hover:border-[#0055ff]",
            likeBusy && "opacity-60 cursor-not-allowed",
          )}
        >
          <Heart
            className={cn("h-4 w-4", liked && "fill-current")}
            aria-hidden="true"
          />
          <span>{likesCount}</span>
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="border-2 border-red-600 bg-red-50 dark:bg-red-950 px-4 py-3 text-sm font-bold text-red-700 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {isLoggedIn ? (
        <form
          onSubmit={onSubmitComment}
          className="border-2 border-black dark:border-white shadow-[6px_6px_0px_0px_rgba(0,85,255,1)] bg-white dark:bg-zinc-950 p-4 space-y-3"
        >
          <label htmlFor="comment" className="sr-only">
            Add a comment
          </label>
          <textarea
            id="comment"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Share your perspective…"
            rows={4}
            className="w-full bg-transparent border-2 border-black dark:border-white px-3 py-2 text-black dark:text-white focus:outline-none focus:bg-[#0055ff]/5 font-merriweather"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting || draft.trim().length === 0}
              className="rounded-none bg-black text-white dark:bg-white dark:text-black px-6 py-2 text-xs font-black uppercase tracking-widest hover:bg-[#0055ff] dark:hover:bg-[#0055ff] dark:hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? "Posting…" : "Post Comment"}
            </button>
          </div>
        </form>
      ) : (
        <div className="border-2 border-dashed border-zinc-400 dark:border-zinc-600 p-6 text-center">
          <p className="text-sm font-bold tracking-wide uppercase text-zinc-600 dark:text-zinc-400">
            <Link
              href={`/login?next=/blogs/${slug}`}
              className="text-[#0055ff] hover:underline"
            >
              Log in
            </Link>{" "}
            to join the conversation.
          </p>
        </div>
      )}

      <ul className="space-y-4">
        {comments.length === 0 && (
          <li className="text-sm italic text-zinc-500">
            No comments yet — be the first.
          </li>
        )}
        {comments.map((c) => {
          const isOwn = email && c.user.email === email;
          const busy = deletingId === c.id;
          return (
            <li
              key={c.id}
              className="border-2 border-black dark:border-white p-4 bg-white dark:bg-zinc-950"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-black uppercase tracking-widest text-black dark:text-white">
                      {displayName(c.user)}
                    </span>
                    <span className="text-xs text-zinc-500">
                      · {formatDate(c.created_at)}
                    </span>
                  </div>
                  <p className="whitespace-pre-wrap font-merriweather text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">
                    {c.content}
                  </p>
                </div>
                {isOwn && (
                  <button
                    type="button"
                    onClick={() => {
                      void onDelete(c.id);
                    }}
                    disabled={busy}
                    aria-label="Delete comment"
                    className="shrink-0 inline-flex items-center justify-center rounded-none border-2 border-red-600 text-red-600 hover:bg-red-600 hover:text-white p-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
