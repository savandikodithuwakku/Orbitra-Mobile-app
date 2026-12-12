import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Article, ArticlesResponse, GetArticlesRequest } from '../types';

export const articlesApi = createApi({
  reducerPath: 'articlesApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://api.spaceflightnewsapi.net/v4',
  }),
  endpoints: (builder) => ({
    getArticles: builder.query<ArticlesResponse, GetArticlesRequest>({
      query: ({ search, newsSite, limit }) => ({
        url: '/articles/',
        params: {
          limit: limit ?? 20,
          ordering: '-published_at',
          ...(search?.trim() ? { search: search.trim() } : {}),
          ...(newsSite?.trim() ? { news_site: newsSite.trim() } : {}),
        },
      }),
    }),
    getArticleById: builder.query<Article, number>({
      query: (id) => `/articles/${id}/`,
    }),
  }),
});

export const { useGetArticlesQuery, useGetArticleByIdQuery } = articlesApi;
