import { useState } from 'react';
import { Image, ScrollView, Switch, View } from 'react-native';
import { AppButton, AppIcon, AppText, ScreenContainer } from '@/components';
import { selectAuthUser } from '@/features/auth/authSlice';
import { signOut } from '@/features/auth/authThunks';
import {
  selectThemeMode,
  toggleThemeMode,
} from '@/features/settings/settingsSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useTheme } from '@/theme/useTheme';

export function ProfileScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectAuthUser);
  const themeMode = useAppSelector(selectThemeMode);
  const { colors, spacing, radius } = useTheme();
  const [avatarFailed, setAvatarFailed] = useState(false);

  const handleLogout = () => {
    void dispatch(signOut());
  };

  if (!user) {
    return (
      <ScreenContainer
        backgroundImage={require('../../../../assets/astronaut-portrait.jpg')}
      >
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            padding: spacing.lg,
          }}
        >
          <AppText variant="heading">Profile unavailable</AppText>
        </View>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer
      backgroundImage={require('../../../../assets/astronaut-portrait.jpg')}
    >
      <ScrollView
        contentContainerStyle={{
          width: '100%',
          maxWidth: spacing.xxl * 9,
          alignSelf: 'center',
          flexGrow: 1,
          alignItems: 'center',
          justifyContent: 'center',
          padding: spacing.lg,
          gap: spacing.lg,
        }}
      >
        <AppText variant="heading">Profile</AppText>

        <View
          style={{
            width: '34%',
            maxWidth: spacing.xxl * 3,
            aspectRatio: 1,
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            borderWidth: 2,
            borderColor: colors.primary,
            borderRadius: radius.full,
            backgroundColor: colors.surface,
          }}
        >
          {user.image && !avatarFailed ? (
            <Image
              accessibilityLabel={`${user.firstName} ${user.lastName} profile photo`}
              source={{ uri: user.image }}
              onError={() => setAvatarFailed(true)}
              resizeMode="cover"
              style={{ width: '100%', height: '100%' }}
            />
          ) : (
            <Image
              accessibilityLabel="Astronaut profile artwork"
              source={require('../../../../assets/astronaut-portrait.jpg')}
              resizeMode="cover"
              style={{ width: '100%', height: '100%' }}
            />
          )}
        </View>

        <View style={{ alignItems: 'center', gap: spacing.xs }}>
          <AppText variant="heading">
            {user.firstName} {user.lastName}
          </AppText>
          <AppText variant="caption">@{user.username}</AppText>
        </View>

        <View
          style={{
            width: '100%',
            gap: spacing.md,
            padding: spacing.md,
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: radius.md,
            backgroundColor: colors.surface,
          }}
        >
          <View
            style={{
              minHeight: spacing.xxl,
              flexDirection: 'row',
              alignItems: 'center',
              gap: spacing.sm,
            }}
          >
            <AppIcon name="moon" color={colors.textMuted} />
            <AppText style={{ flex: 1 }}>Dark mode</AppText>
            <Switch
              accessibilityLabel="Dark mode"
              value={themeMode === 'dark'}
              onValueChange={() => {
                dispatch(toggleThemeMode());
              }}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.surface}
              ios_backgroundColor={colors.border}
            />
          </View>
          <View
            style={{
              height: 1,
              backgroundColor: colors.border,
            }}
          />
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: spacing.sm,
            }}
          >
            <AppIcon name="mail" color={colors.textMuted} />
            <View style={{ flex: 1, gap: spacing.xs }}>
              <AppText variant="caption">Email</AppText>
              <AppText>{user.email}</AppText>
            </View>
          </View>
        </View>

        <AppButton
          label="Logout"
          variant="outline"
          onPress={handleLogout}
          style={{ width: '100%' }}
        />
      </ScrollView>
    </ScreenContainer>
  );
}
