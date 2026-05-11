import { BlogPost, User } from "./blog";

const adminUser: User = {
  id: 1,
  username: "admin",
  name: "Urban Trends Admin",
};

export const mockPosts: BlogPost[] = [
  {
    id: 1,
    user: adminUser,
    title: "The Future of Urban Living: Sustainable Cities",
    slug: "future-of-urban-living",
    content: "Urbanization is accelerating globally. In this post, we explore how sustainable design and technology are reshaping our cities for a greener future...",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=1000",
    relevant_link: "https://example.com/sustainable-cities",
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 2,
    user: adminUser,
    title: "Navigating the New Tech Landscape in 2026",
    slug: "navigating-tech-2026",
    content: "The technological landscape is evolving faster than ever. From AI advancements to decentralized web solutions, here's what you need to know...",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000",
    is_published: true,
    created_at: new Date(Date.now() - 86400000).toISOString(),
    updated_at: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 3,
    user: adminUser,
    title: "Architecture and Psychology: Building for Happiness",
    slug: "architecture-and-psychology",
    content: "How do the buildings we inhabit affect our mental well-being? We dive into the fascinating intersection of architecture and human psychology...",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000",
    is_published: true,
    created_at: new Date(Date.now() - 172800000).toISOString(),
    updated_at: new Date(Date.now() - 172800000).toISOString(),
  },
];
