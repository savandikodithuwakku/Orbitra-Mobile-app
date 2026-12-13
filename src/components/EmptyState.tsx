import { Image, View, type ImageSourcePropType } from 'react-native';
import type { FeatherIconName } from './AppIcon';
import { AppButton } from './AppButton';
import { AppIcon } from './AppIcon';
import { AppText } from './AppText';
import { useTheme } from '@/theme/useTheme';

type EmptyStateProps = {
  icon: FeatherIconName;
  title: string;
  message: string;
  imageSource?: ImageSourcePropType;
  imageAccessibilityLabel?: string;
  action?: {
    label: string;
    onPress: () => void;
  };
};

export function EmptyState({
  icon,
  title,
  message,
  imageSource,
  imageAccessibilityLabel,
  action,
}: EmptyStateProps) {
  const { colors, spacing, radius } = useTheme();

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
      {imageSource ? (
        <Image
          accessibilityLabel={imageAccessibilityLabel}
          source={imageSource}
          resizeMode="cover"
          style={{
            width: '100%',
            maxWidth: spacing.xxl * 3,
            aspectRatio: 3 / 2,
            borderRadius: radius.md,
          }}
        />
      ) : (
        <AppIcon name={icon} size={spacing.xl} color={colors.textMuted} />
      )}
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
