export interface User {
  id: number;
  username: string;
  name: string;
  avatar?: string;
}

export interface BlogPost {
  id: number;
  user: User;
  title: string;
  slug: string;
  content: string;
  image?: string;
  relevant_link?: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Comment {
  id: number;
  post_id: number;
  user: User;
  content: string;
  created_at: string;
}

export interface Like {
  id: number;
  post_id: number;
  user_id: number;
  created_at: string;
}
