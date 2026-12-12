import { describe, expect, it } from '@jest/globals';
import favouritesReducer, {
  removeFavourite,
  toggleFavourite,
  type FavouriteArticle,
  type FavouritesState,
} from './favouritesSlice';

const article: FavouriteArticle = {
  id: 42,
  title: 'A New Mission to Mars',
  image_url: 'https://example.com/mars.jpg',
  news_site: 'Space News',
  summary: 'A new spacecraft is headed to Mars.',
  published_at: '2026-12-12T12:00:00Z',
  url: 'https://example.com/mars',
};

describe('favouritesReducer', () => {
  it('adds an article snapshot when toggled on', () => {
    const result = favouritesReducer(undefined, toggleFavourite(article));

    expect(result.items).toEqual([article]);
  });

  it('removes an article by id', () => {
    const initialState: FavouritesState = { items: [article] };
    const result = favouritesReducer(initialState, removeFavourite(article.id));

    expect(result.items).toEqual([]);
  });

  it('removes an article when toggled twice', () => {
    const added = favouritesReducer(undefined, toggleFavourite(article));
    const result = favouritesReducer(added, toggleFavourite(article));

    expect(result.items).toEqual([]);
  });

  it('does not retain duplicate ids from existing state', () => {
    const duplicatedState: FavouritesState = {
      items: [article, { ...article, title: 'Duplicate snapshot' }],
    };
    const result = favouritesReducer(duplicatedState, toggleFavourite(article));

    expect(result.items).toEqual([]);
    expect(new Set(result.items.map((item) => item.id)).size).toBe(
      result.items.length,
    );
  });
});
