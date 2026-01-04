export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  url: string;
  thumbnail?: string;
  author: string;
  authorAvatar?: string;
  category: string;
  tags: string[];
  votes: number;
  comments: number;
  clicks: number;
  publishedAt: Date;
  source: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  count: number;
}

export interface User {
  id: string;
  username: string;
  avatar?: string;
  karma: number;
  createdAt: Date;
}

export interface Comment {
  id: string;
  articleId: string;
  author: User;
  content: string;
  votes: number;
  createdAt: Date;
  replies?: Comment[];
}

export type SortOption = "populares" | "nuevas" | "mas-visitadas" | "pendientes";
