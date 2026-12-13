import type { PropsWithChildren, ReactElement } from 'react';
import { Provider } from 'react-redux';
import { render, type RenderOptions } from '@testing-library/react-native';
import { store as appStore } from '@/store';
import type { ThemeMode } from '@/theme';
import { ThemeProvider } from '@/theme/ThemeProvider';

type AppStore = typeof appStore;

type TestRenderOptions = Omit<RenderOptions, 'wrapper'> & {
  mode?: ThemeMode;
  store?: AppStore;
};

export function renderWithProviders(
  ui: ReactElement,
  { mode = 'light', store, ...renderOptions }: TestRenderOptions = {},
) {
  function Wrapper({ children }: PropsWithChildren) {
    const themedChildren = (
      <ThemeProvider mode={mode}>{children}</ThemeProvider>
    );

    return store ? (
      <Provider store={store}>{themedChildren}</Provider>
    ) : (
      themedChildren
    );
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions });
}
