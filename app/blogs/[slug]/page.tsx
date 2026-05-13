import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/api";
import { buttonVariants } from "@/components/ui/button";
import { ArrowLeft, Calendar, User as UserIcon, Link as LinkIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { CommentSection } from "@/components/comment-section";
import { displayName, resolveImageUrl } from "@/lib/blog";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug, null).catch(() => null);
  if (!post) {
    return { title: "Post Not Found" };
  }

  const description =
    post.excerpt || post.content?.substring(0, 160) || "Urban Trends Blog";

  return {
    title: `${post.title} | Urban Trends Blog`,
    description,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;

  const post = await getPostBySlug(slug, null);
  if (!post) {
    notFound();
  }

  const author = displayName(post.user);
  const imageUrl = resolveImageUrl(post.image, API_URL);
  const publishedAt = post.published_at || post.created_at;

  return (
    <div className="container mx-auto px-4 py-12 md:px-8 lg:py-20">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/blogs"
          className={cn(
            buttonVariants({ variant: "ghost" }),
            "mb-8 pl-0 hover:bg-transparent text-muted-foreground hover:text-[#0055ff] transition-colors flex items-center gap-2 w-fit",
          )}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blogs
        </Link>

        <header className="mb-8">
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="mb-6 text-lg text-zinc-600 dark:text-zinc-400 font-merriweather italic">
              {post.excerpt}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <UserIcon className="h-4 w-4" />
              <span>{author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>
                {new Date(publishedAt).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
            {post.relevant_link && (
              <a
                href={post.relevant_link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#0055ff" }}
                className="flex items-center gap-1 font-medium hover:underline"
              >
                <LinkIcon className="h-4 w-4" />
                <span>Related Link</span>
              </a>
            )}
          </div>
        </header>

        {imageUrl && (
          <div className="relative mb-12 aspect-[16/9] w-full overflow-hidden rounded-xl border border-border">
            <Image
              src={imageUrl}
              alt={post.title}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              priority
            />
          </div>
        )}

        {post.content && (
          <div className="max-w-none">
            <p className="whitespace-pre-wrap leading-relaxed text-foreground/90 font-merriweather">
              {post.content}
            </p>
          </div>
        )}

        <hr className="my-16 border-border" />

        <CommentSection
          slug={slug}
          initialComments={post.comments ?? []}
          initialLiked={post.is_liked ?? false}
          initialLikesCount={post.likes_count}
        />
      </div>
    </div>
  );
}
