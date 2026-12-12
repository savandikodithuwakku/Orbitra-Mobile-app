import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, View } from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  AppButton,
  AppIcon,
  AppText,
  AppTextInput,
  ScreenContainer,
} from '@/components';
import { ThemeProvider } from '@/theme/ThemeProvider';
import { useTheme } from '@/theme/useTheme';
import { selectThemeMode } from '@/features/settings/settingsSlice';
import { persistor, store } from '@/store';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { restoreSession } from '@/features/auth/authThunks';

function ComponentShowcase() {
  const { spacing, mode } = useTheme();
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}
      >
        <AppText variant="title">OrbitX</AppText>
        <AppText variant="heading">Reusable components</AppText>
        <AppText>Discover space and science with OrbitX.</AppText>
        <AppText variant="caption">Theme powered text styles</AppText>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: spacing.sm,
          }}
        >
          <AppIcon name="star" />
          <AppText>Feather icon</AppText>
        </View>

        <AppTextInput
          label="Email"
          placeholder="you@example.com"
          keyboardType="email-address"
          autoCapitalize="none"
          errorMessage="Please enter a valid email address."
        />
        <AppTextInput
          label="Password"
          placeholder="Enter your password"
          secureTextEntry={!passwordVisible}
          rightIcon={{
            name: passwordVisible ? 'eye-off' : 'eye',
            accessibilityLabel: passwordVisible
              ? 'Hide password'
              : 'Show password',
            onPress: () => setPasswordVisible((visible) => !visible),
          }}
        />

        <AppButton label="Primary action" onPress={() => undefined} />
        <AppButton
          label="Outline action"
          variant="outline"
          onPress={() => undefined}
        />
        <AppButton label="Loading" loading onPress={() => undefined} />
      </ScrollView>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
    </ScreenContainer>
  );
}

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
  const dispatch = useAppDispatch();
  const mode = useAppSelector(selectThemeMode);

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  return (
    <ThemeProvider mode={mode}>
      <ComponentShowcase />
    </ThemeProvider>
  );
}
