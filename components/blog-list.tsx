import { type ApiPost } from "@/lib/blog";
import { BlogCard } from "./blog-card";

interface BlogListProps {
  posts: ApiPost[];
}

export function BlogList({ posts }: BlogListProps) {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} />
      ))}
    </div>
  );
}
