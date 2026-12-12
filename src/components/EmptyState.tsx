import { View } from 'react-native';
import type { FeatherIconName } from './AppIcon';
import { AppButton } from './AppButton';
import { AppIcon } from './AppIcon';
import { AppText } from './AppText';
import { useTheme } from '@/theme/useTheme';

type EmptyStateProps = {
  icon: FeatherIconName;
  title: string;
  message: string;
  action?: {
    label: string;
    onPress: () => void;
  };
};

export function EmptyState({ icon, title, message, action }: EmptyStateProps) {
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
      <AppIcon name={icon} size={spacing.xl} color={colors.textMuted} />
      <AppText variant="heading" style={{ textAlign: 'center' }}>
        {title}
      </AppText>
      <AppText variant="body" style={{ textAlign: 'center' }}>
        {message}
      </AppText>
      {action ? (
        <AppButton
          label={action.label}
          onPress={action.onPress}
          style={{ marginTop: spacing.xs }}
        />
      ) : null}
    </View>
  );
}
