import { describe, expect, it, jest } from '@jest/globals';
import { renderWithProviders } from '@/test-utils';
import { useGetArticleByIdQuery } from '@/features/articles/api/articlesApi';
import type { Article } from '@/features/articles/types';
import { DetailsScreen } from './DetailsScreen';

jest.mock('@/features/articles/api/articlesApi', () => ({
  useGetArticleByIdQuery: jest.fn(),
}));

jest.mock('@/features/favourites/components/FavouriteButton', () => ({
  FavouriteButton: () => null,
}));

const articleWithoutAuthors = {
  id: 7,
  title: 'A mission update',
  url: 'https://example.com/article',
  image_url: '',
  news_site: 'NASA',
  summary: 'Mission details are available.',
  published_at: '2026-12-01T10:00:00Z',
  updated_at: '2026-12-01T10:00:00Z',
  featured: false,
} as Article;

describe('DetailsScreen', () => {
  it('renders a useful author fallback when API authors are missing', async () => {
    jest.mocked(useGetArticleByIdQuery).mockReturnValue({
      data: articleWithoutAuthors,
      isError: false,
      isLoading: false,
      refetch: jest.fn() as never,
    } as ReturnType<typeof useGetArticleByIdQuery>);

    const { getByText } = await renderWithProviders(
      <DetailsScreen
        route={
          { key: 'details', name: 'Details', params: { articleId: 7 } } as never
        }
        navigation={{} as never}
      />,
    );

    expect(getByText('Authors: Not listed')).toBeTruthy();
    expect(getByText('Mission details are available.')).toBeTruthy();
  });
});
