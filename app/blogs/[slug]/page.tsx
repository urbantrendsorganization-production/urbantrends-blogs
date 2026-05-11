import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/api";
import { buttonVariants } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Link as LinkIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found",
    };
  }

  return {
    title: `${post.title} | Urban Trends Blog`,
    description: post.content.substring(0, 160),
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12 md:px-8 lg:py-20">
      <div className="mx-auto max-w-3xl">
        <Link 
          href="/blogs" 
          className={cn(
            buttonVariants({ variant: "ghost" }),
            "mb-8 pl-0 hover:bg-transparent text-muted-foreground hover:text-[#0055ff] transition-colors flex items-center gap-2 w-fit"
          )}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blogs
        </Link>

        <header className="mb-8">
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span>{post.user.name}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>
                {new Date(post.created_at).toLocaleDateString(undefined, {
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
                style={{ color: '#0055ff' }}
                className="flex items-center gap-1 font-medium hover:underline"
              >
                <LinkIcon className="h-4 w-4" />
                <span>Related Link</span>
              </a>
            )}
          </div>
        </header>

        {post.image && (
          <div className="relative mb-12 aspect-[16/9] w-full overflow-hidden rounded-xl border border-border">
            <Image
              src={post.image}
              alt={post.title}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="max-w-none">
          <p className="whitespace-pre-wrap leading-relaxed text-foreground/90">
            {post.content}
          </p>
        </div>

        <hr className="my-16 border-border" />

        <div className="space-y-8">
          <h3 className="text-2xl font-bold tracking-tight">Comments & Interaction</h3>
          <div className="rounded-lg border border-dashed border-border p-12 text-center text-muted-foreground">
            <p>Comment and Like functionality coming soon!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
