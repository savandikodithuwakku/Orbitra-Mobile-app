import { fireEvent } from '@testing-library/react-native';
import { describe, expect, it } from '@jest/globals';
import { removeFavourite, type FavouriteArticle } from '../favouritesSlice';
import { FavouriteButton } from './FavouriteButton';
import { renderWithProviders } from '@/test-utils';
import { store } from '@/store';

const article: FavouriteArticle = {
  id: 91,
  title: 'A New Exoplanet Discovery',
  image_url: 'https://example.com/exoplanet.jpg',
  news_site: 'Space.com',
  summary: 'Astronomers have identified a new exoplanet.',
  published_at: '2026-12-12T12:00:00Z',
  url: 'https://example.com/exoplanet',
};

describe('FavouriteButton', () => {
  it('toggles the favourite and exposes its accessible label and state', async () => {
    store.dispatch(removeFavourite(article.id));

    const { getByRole, rerender } = await renderWithProviders(
      <FavouriteButton article={article} />,
      { store },
    );
    const addButton = getByRole('button', { name: 'Add to favourites' });

    expect(addButton.props.accessibilityState).toEqual({ selected: false });

    await fireEvent.press(addButton);
    await rerender(<FavouriteButton article={article} />);

    const removeButton = getByRole('button', {
      name: 'Remove from favourites',
    });
    expect(removeButton.props.accessibilityState).toEqual({ selected: true });

    store.dispatch(removeFavourite(article.id));
  });
});
