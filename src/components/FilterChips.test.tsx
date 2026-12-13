import { useState } from 'react';
import { fireEvent } from '@testing-library/react-native';
import { describe, expect, it, jest } from '@jest/globals';
import { FilterChips } from './FilterChips';
import { renderWithProviders } from '@/test-utils';

describe('FilterChips', () => {
  it('calls the selection handler and marks the selected chip', async () => {
    const onSelect = jest.fn();

    function StatefulFilterChips() {
      const [selected, setSelected] = useState('All');

      return (
        <FilterChips
          options={['All', 'NASA', 'ESA']}
          selected={selected}
          onSelect={(option) => {
            onSelect(option);
            setSelected(option);
          }}
        />
      );
    }

    const { getByRole } = await renderWithProviders(<StatefulFilterChips />);
    const nasaChip = getByRole('button', { name: 'NASA' });

    await fireEvent.press(nasaChip);

    expect(onSelect).toHaveBeenCalledWith('NASA');
    expect(nasaChip.props.accessibilityState).toEqual({ selected: true });
  });
});
