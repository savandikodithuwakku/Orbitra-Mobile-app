import { darkColors, lightColors, type ThemeColors } from './colors';
import { radius, type ThemeRadius } from './radius';
import { spacing, type ThemeSpacing } from './spacing';
import { typography, type ThemeTypography } from './typography';

export type ThemeMode = 'light' | 'dark';

export type Theme = {
  mode: ThemeMode;
  colors: ThemeColors;
  spacing: ThemeSpacing;
  typography: ThemeTypography;
  radius: ThemeRadius;
};

export const lightTheme: Theme = {
  mode: 'light',
  colors: lightColors,
  spacing,
  typography,
  radius,
};

export const darkTheme: Theme = {
  mode: 'dark',
  colors: darkColors,
  spacing,
  typography,
  radius,
};

export { darkColors, lightColors, radius, spacing, typography };
export type { ThemeColors, ThemeRadius, ThemeSpacing, ThemeTypography };
