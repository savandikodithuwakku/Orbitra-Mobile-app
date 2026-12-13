import { fireEvent } from '@testing-library/react-native';
import { describe, expect, it, jest } from '@jest/globals';
import type { FavouriteArticle } from '@/features/favourites/favouritesSlice';
import { renderWithProviders } from '@/test-utils';
import { ArticleCard } from './ArticleCard';

const article: FavouriteArticle = {
  id: 73,
  title: 'Europa Clipper Begins Its Journey',
  image_url: 'https://example.com/europa.jpg',
  news_site: 'NASA',
  summary: 'The spacecraft is on its way to Jupiter.',
  published_at: '2026-12-12T12:00:00Z',
  url: 'https://example.com/europa',
};

describe('ArticleCard', () => {
  it('renders the title and news site and calls onPress', async () => {
    const onPress = jest.fn();
    const { getByText, getByRole } = await renderWithProviders(
      <ArticleCard article={article} onPress={onPress} />,
    );

    expect(getByText(article.title)).toBeTruthy();
    expect(getByText('NASA')).toBeTruthy();
    await fireEvent.press(
      getByRole('button', { name: `${article.title}, ${article.news_site}` }),
    );

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
