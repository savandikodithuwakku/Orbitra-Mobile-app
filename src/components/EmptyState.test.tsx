import { fireEvent } from '@testing-library/react-native';
import { describe, expect, it, jest } from '@jest/globals';
import { EmptyState } from './EmptyState';
import { renderWithProviders } from '@/test-utils';

describe('EmptyState', () => {
  it('renders its action and calls it when pressed', async () => {
    const onPress = jest.fn();
    const { getByRole, getByText } = await renderWithProviders(
      <EmptyState
        icon="heart"
        title="No favourites yet"
        message="Save an article to find it here."
        action={{ label: 'Browse articles', onPress }}
      />,
    );

    expect(getByText('No favourites yet')).toBeTruthy();
    await fireEvent.press(getByRole('button', { name: 'Browse articles' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
