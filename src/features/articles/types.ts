export type Article = {
  id: number;
  title: string;
  url: string;
  image_url: string;
  news_site: string;
  summary: string;
  published_at: string;
  updated_at: string;
  featured: boolean;
  authors: { name: string }[];
};

export type ArticlesResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Article[];
};

export type GetArticlesRequest = {
  search?: string;
  newsSite?: string;
  limit?: number;
};
