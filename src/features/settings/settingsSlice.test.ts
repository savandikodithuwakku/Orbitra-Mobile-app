import { describe, expect, it } from '@jest/globals';
import settingsReducer, {
  setThemeMode,
  toggleThemeMode,
} from './settingsSlice';

describe('settingsReducer', () => {
  it('sets the selected theme mode', () => {
    expect(settingsReducer(undefined, setThemeMode('dark')).themeMode).toBe(
      'dark',
    );
  });

  it('toggles between light and dark modes', () => {
    const light = settingsReducer({ themeMode: 'light' }, toggleThemeMode());
    const dark = settingsReducer(light, toggleThemeMode());

    expect(light.themeMode).toBe('dark');
    expect(dark.themeMode).toBe('light');
  });
});
