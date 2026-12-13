import {
  ActivityIndicator,
  Pressable,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '@/theme/useTheme';
import { AppText } from './AppText';

export type AppButtonVariant = 'primary' | 'outline';

type AppButtonProps = Omit<PressableProps, 'children' | 'style'> & {
  label: string;
  variant?: AppButtonVariant;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function AppButton({
  label,
  variant = 'primary',
  loading = false,
  disabled = false,
  style,
  ...props
}: AppButtonProps) {
  const { colors, spacing, radius, typography } = useTheme();
  const isDisabled = disabled || loading;
  const foregroundColor =
    variant === 'primary' ? colors.onPrimary : colors.primary;

  return (
    <Pressable
      {...props}
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      style={({ pressed }) => [
        {
          alignItems: 'center',
          justifyContent: 'center',
          minWidth: spacing.xxl,
          minHeight: spacing.xxl,
          paddingHorizontal: spacing.md,
          borderRadius: radius.md,
          borderWidth: variant === 'outline' ? 1 : 0,
          borderColor: colors.primary,
          backgroundColor:
            variant === 'primary' ? colors.primary : 'transparent',
          opacity: isDisabled ? 0.6 : pressed ? 0.82 : 1,
        },
        style,
        { minWidth: spacing.xxl, minHeight: spacing.xxl },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={foregroundColor} />
      ) : (
        <AppText
          style={{
            color: foregroundColor,
            fontWeight: typography.fontWeight.semibold,
          }}
        >
          {label}
        </AppText>
      )}
    </Pressable>
  );
}
