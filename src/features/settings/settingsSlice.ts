import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { Appearance } from 'react-native';
import type { RootState } from '@/store';
import type { ThemeMode } from '@/theme';

type SettingsState = {
  themeMode: ThemeMode;
};

const initialState: SettingsState = {
  themeMode: Appearance.getColorScheme() === 'dark' ? 'dark' : 'light',
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setThemeMode(state, action: PayloadAction<ThemeMode>) {
      state.themeMode = action.payload;
    },
    toggleThemeMode(state) {
      state.themeMode = state.themeMode === 'dark' ? 'light' : 'dark';
    },
  },
});

export const { setThemeMode, toggleThemeMode } = settingsSlice.actions;
export const selectThemeMode = (state: RootState) => state.settings.themeMode;

export default settingsSlice.reducer;
