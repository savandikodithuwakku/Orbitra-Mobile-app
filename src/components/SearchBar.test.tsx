import { useState } from 'react';
import { fireEvent } from '@testing-library/react-native';
import { describe, expect, it, jest } from '@jest/globals';
import { SearchBar } from './SearchBar';
import { renderWithProviders } from '@/test-utils';

describe('SearchBar', () => {
  it('reports typed text and shows a button to clear it', async () => {
    const onChangeText = jest.fn();

    function StatefulSearchBar() {
      const [value, setValue] = useState('');

      return (
        <SearchBar
          value={value}
          onChangeText={(nextValue) => {
            onChangeText(nextValue);
            setValue(nextValue);
          }}
        />
      );
    }

    const { getByLabelText, getByRole } = await renderWithProviders(
      <StatefulSearchBar />,
    );

    await fireEvent.changeText(getByLabelText('Search articles'), 'moon');

    expect(onChangeText).toHaveBeenCalledWith('moon');
    await fireEvent.press(getByRole('button', { name: 'Clear search' }));
    expect(onChangeText).toHaveBeenLastCalledWith('');
  });
});
