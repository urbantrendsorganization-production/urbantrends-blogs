import Link from "next/link";
import Image from "next/image";
import { BlogPost } from "@/lib/blog";

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group flex flex-col font-quantico overflow-hidden rounded-lg border border-border bg-card transition-all hover:shadow-md">
      <Link href={`/blogs/${post.slug}`} className="relative aspect-video w-full overflow-hidden">
        {post.image ? (
          <Image
            src={post.image}
            alt={post.title}
            fill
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
          {new Date(post.created_at).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </div>
        <Link href={`/blogs/${post.slug}`}>
          <h3 className="mb-3 text-xl font-bold leading-tight tracking-tight hover:underline">
            {post.title}
          </h3>
        </Link>
        <p className="mb-4 line-clamp-3 text-sm text-muted-foreground">
          {post.content}
        </p>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-xs font-medium text-foreground">
            By {post.user.name}
          </span>
          <Link
            href={`/blogs/${post.slug}`}
            style={{ color: '#0055ff' }}
            className="text-xs font-semibold hover:underline"
          >
            Read More →
          </Link>
        </div>
      </div>
    </article>
  );
}
