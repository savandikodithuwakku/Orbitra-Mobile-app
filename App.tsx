import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from '@/navigation/RootNavigator';
import { ThemeProvider } from '@/theme/ThemeProvider';
import { selectThemeMode } from '@/features/settings/settingsSlice';
import { persistor, store } from '@/store';
import { useAppSelector } from '@/store/hooks';

export default function App() {
  return (
    <SafeAreaProvider>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <AppContent />
        </PersistGate>
      </Provider>
    </SafeAreaProvider>
  );
}

function AppContent() {
  const mode = useAppSelector(selectThemeMode);

  return (
    <ThemeProvider mode={mode}>
      <RootNavigator />
    </ThemeProvider>
  );
}
