import { useEffect, useMemo } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
  type Theme as NavigationTheme,
} from '@react-navigation/native';
import {
  createNativeStackNavigator,
  type NativeStackScreenProps,
} from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { AppIcon, AppText, ScreenContainer } from '@/components';
import { selectAuthStatus, selectAuthUser } from '@/features/auth/authSlice';
import { restoreSession } from '@/features/auth/authThunks';
import { LoginScreen } from '@/features/auth/screens/LoginScreen';
import { RegisterScreen } from '@/features/auth/screens/RegisterScreen';
import { ProfileScreen } from '@/features/settings/screens/ProfileScreen';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  type AppTabParamList,
  type AuthStackParamList,
  type HomeStackParamList,
} from './types';
import { useTheme } from '@/theme/useTheme';

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const AppTabs = createBottomTabNavigator<AppTabParamList>();

function PlaceholderScreen({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  const { spacing } = useTheme();

  return (
    <ScreenContainer>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          gap: spacing.sm,
          padding: spacing.lg,
        }}
      >
        <AppText variant="heading">{title}</AppText>
        <AppText variant="body">{message}</AppText>
      </View>
    </ScreenContainer>
  );
}

function HomeScreen() {
  return (
    <PlaceholderScreen
      title="Home"
      message="The latest space news will appear here."
    />
  );
}

function DetailsScreen({
  route,
}: NativeStackScreenProps<HomeStackParamList, 'Details'>) {
  return (
    <PlaceholderScreen
      title="Article details"
      message={`Details for article ${route.params.articleId}.`}
    />
  );
}

function FavouritesScreen() {
  return (
    <PlaceholderScreen
      title="Favourites"
      message="Your saved articles will appear here."
    />
  );
}

function AuthNavigator() {
  const { colors, typography } = useTheme();

  return (
    <AuthStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: typography.fontWeight.semibold },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <AuthStack.Screen
        name="Login"
        component={LoginScreen}
        options={{ title: 'Welcome back', headerShown: false }}
      />
      <AuthStack.Screen
        name="Register"
        component={RegisterScreen}
        options={{ title: 'Create account', headerShown: false }}
      />
    </AuthStack.Navigator>
  );
}

function HomeNavigator() {
  const { colors, typography } = useTheme();

  return (
    <HomeStack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: typography.fontWeight.semibold },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <HomeStack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: 'Home',
          headerRight: () => <HomeHeaderGreeting />,
        }}
      />
      <HomeStack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'Details' }}
      />
    </HomeStack.Navigator>
  );
}

function HomeHeaderGreeting() {
  const user = useAppSelector(selectAuthUser);
  const { colors, spacing } = useTheme();

  if (!user) {
    return null;
  }

  return (
    <AppText
      variant="caption"
      accessibilityLabel={`Hi, ${user.firstName}`}
      style={{ color: colors.primary, marginRight: spacing.sm }}
    >
      Hi, {user.firstName}
    </AppText>
  );
}

function MainTabNavigator() {
  const { colors, spacing, typography } = useTheme();

  return (
    <AppTabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          paddingTop: spacing.xs,
          paddingBottom: spacing.xs,
        },
        tabBarLabelStyle: { fontSize: typography.fontSize.xs },
      }}
    >
      <AppTabs.Screen
        name="HomeTab"
        component={HomeNavigator}
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <AppIcon name="home" color={color} size={size} />
          ),
        }}
      />
      <AppTabs.Screen
        name="Favourites"
        component={FavouritesScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <AppIcon name="heart" color={color} size={size} />
          ),
        }}
      />
      <AppTabs.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <AppIcon name="user" color={color} size={size} />
          ),
        }}
      />
    </AppTabs.Navigator>
  );
}

function LoadingScreen() {
  const { colors, spacing } = useTheme();

  return (
    <ScreenContainer>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          gap: spacing.md,
        }}
      >
        <ActivityIndicator color={colors.primary} />
        <AppText>Checking your session…</AppText>
      </View>
    </ScreenContainer>
  );
}

export function RootNavigator() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectAuthStatus);
  const { mode, colors } = useTheme();
  const baseNavigationTheme = mode === 'dark' ? DarkTheme : DefaultTheme;
  const navigationTheme = useMemo<NavigationTheme>(
    () => ({
      ...baseNavigationTheme,
      dark: mode === 'dark',
      colors: {
        ...baseNavigationTheme.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
        notification: colors.danger,
      },
    }),
    [baseNavigationTheme, colors, mode],
  );

  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  return (
    <>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      {status === 'checking' ? (
        <LoadingScreen />
      ) : (
        <NavigationContainer theme={navigationTheme}>
          {status === 'unauthenticated' ? (
            <AuthNavigator />
          ) : (
            <MainTabNavigator />
          )}
        </NavigationContainer>
      )}
    </>
  );
}
