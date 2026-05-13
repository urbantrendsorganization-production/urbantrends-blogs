import { getPosts } from "@/lib/api";
import { BlogList } from "@/components/blog-list";

export default async function BlogsPage() {
  const posts = await getPosts(null);

  return (
    <div className="container mx-auto px-4 py-12 md:px-8 lg:py-20">
      <div className="mb-12 flex flex-col items-center text-center">
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Urban Trends Blog
        </h1>
        <p className="max-w-[700px] text-lg text-muted-foreground sm:text-xl">
          Insights, thoughts, and architectural inspirations from the forefront of urban evolution.
        </p>
      </div>

      {posts.length > 0 ? (
        <BlogList posts={posts} />
      ) : (
        <div className="flex min-h-[400px] flex-col items-center justify-center rounded-lg border border-dashed border-border p-8 text-center">
          <h2 className="text-2xl font-semibold">No posts found</h2>
          <p className="mt-2 text-muted-foreground">Check back later for new content!</p>
        </div>
      )}
    </div>
  );
}
