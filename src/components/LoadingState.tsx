import { ActivityIndicator, View } from 'react-native';
import { useTheme } from '@/theme/useTheme';
import { AppText } from './AppText';

type LoadingStateProps = {
  message?: string;
};

export function LoadingState({ message = 'Loading…' }: LoadingStateProps) {
  const { colors, spacing } = useTheme();

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.md,
        padding: spacing.lg,
      }}
    >
      <ActivityIndicator color={colors.primary} />
      <AppText variant="body">{message}</AppText>
    </View>
  );
}
