import { BlogPost } from "./blog";
import { mockPosts } from "./mock-data";

/**
 * Fetches all published blog posts.
 * Leave space here for real API calls in the future.
 */
export async function getPosts(): Promise<BlogPost[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  // Future implementation:
  // const res = await fetch('https://api.urbantrends.dev/blogs/');
  // return res.json();

  return mockPosts.filter(post => post.is_published);
}

/**
 * Fetches a single blog post by its slug.
 */
export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));

  // Future implementation:
  // const res = await fetch(`https://api.urbantrends.dev/blogs/${slug}/`);
  // if (!res.ok) return null;
  // return res.json();

  const post = mockPosts.find((p) => p.slug === slug);
  return post || null;
}
