import Link from "next/link";
import Image from "next/image";
import { displayName, resolveImageUrl, type ApiPost } from "@/lib/blog";

interface BlogCardProps {
  post: ApiPost;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export function BlogCard({ post }: BlogCardProps) {
  const imageUrl = resolveImageUrl(post.image, API_URL);
  const author = displayName(post.user);
  const date = post.published_at || post.created_at;

  return (
    <article className="group flex flex-col font-quantico overflow-hidden rounded-lg border border-border bg-card transition-all hover:shadow-md">
      <Link
        href={`/blogs/${post.slug}`}
        className="relative aspect-video w-full overflow-hidden"
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={post.title}
            fill
            unoptimized
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-muted">
            <span className="text-muted-foreground text-sm">No Image</span>
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 text-xs text-muted-foreground">
          {new Date(date).toLocaleDateString(undefined, {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
        <Link href={`/blogs/${post.slug}`}>
          <h3 className="mb-3 text-xl font-bold leading-tight tracking-tight hover:underline">
            {post.title}
          </h3>
        </Link>
        <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">
          {post.excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-foreground truncate">
            By {author}
          </span>
          <div className="flex items-center gap-3 text-xs text-muted-foreground shrink-0">
            <span aria-label={`${post.likes_count} likes`}>
              ♥ {post.likes_count}
            </span>
            <span aria-label={`${post.comments_count} comments`}>
              💬 {post.comments_count}
            </span>
          </div>
        </div>
        <Link
          href={`/blogs/${post.slug}`}
          style={{ color: "#0055ff" }}
          className="mt-3 text-xs font-semibold hover:underline"
        >
          Read More →
        </Link>
      </div>
    </article>
  );
}
