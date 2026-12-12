import { createContext, useMemo, type PropsWithChildren } from 'react';
import { darkTheme, lightTheme, type Theme, type ThemeMode } from './index';

export const ThemeContext = createContext<Theme | undefined>(undefined);

type ThemeProviderProps = PropsWithChildren<{
  mode: ThemeMode;
}>;

export function ThemeProvider({ mode, children }: ThemeProviderProps) {
  const theme = useMemo(
    () => (mode === 'dark' ? darkTheme : lightTheme),
    [mode],
  );

  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
}
