import { View } from 'react-native';
import { useTheme } from '@/theme/useTheme';
import { AppButton } from './AppButton';
import { AppIcon } from './AppIcon';
import { AppText } from './AppText';

type ErrorStateProps = {
  message: string;
  onRetry: () => void;
};

export function ErrorState({ message, onRetry }: ErrorStateProps) {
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
      <AppIcon name="alert-circle" color={colors.danger} />
      <AppText variant="body" style={{ textAlign: 'center' }}>
        {message}
      </AppText>
      <AppButton label="Retry" variant="outline" onPress={onRetry} />
    </View>
  );
}
