export const lightColors = {
  background: '#F7F5FF',
  surface: '#FFFFFF',
  text: '#17132B',
  textMuted: '#756F89',
  primary: '#8B45F7',
  onPrimary: '#FFFFFF',
  border: '#E5E0F0',
  danger: '#E54868',
  success: '#2E9D70',
} as const;

export const darkColors = {
  background: '#0B0A18',
  surface: '#171528',
  text: '#F7F4FF',
  textMuted: '#AAA4C2',
  primary: '#A45BFF',
  onPrimary: '#FFFFFF',
  border: '#302B46',
  danger: '#FF5D78',
  success: '#55C894',
} as const;

export type ThemeColors = {
  readonly [Key in keyof typeof lightColors]: string;
};
