import {
  Text,
  type StyleProp,
  type TextProps,
  type TextStyle,
} from 'react-native';
import { useTheme } from '@/theme/useTheme';

export type AppTextVariant = 'title' | 'heading' | 'body' | 'caption';

type AppTextProps = TextProps & {
  variant?: AppTextVariant;
  style?: StyleProp<TextStyle>;
};

export function AppText({ variant = 'body', style, ...props }: AppTextProps) {
  const { colors, typography } = useTheme();
  const variantStyles: Record<AppTextVariant, TextStyle> = {
    title: {
      fontSize: typography.fontSize.xxl,
      lineHeight: typography.lineHeight.xxl,
      fontWeight: typography.fontWeight.bold,
    },
    heading: {
      fontSize: typography.fontSize.xl,
      lineHeight: typography.lineHeight.xl,
      fontWeight: typography.fontWeight.semibold,
    },
    body: {
      fontSize: typography.fontSize.md,
      lineHeight: typography.lineHeight.md,
      fontWeight: typography.fontWeight.regular,
    },
    caption: {
      fontSize: typography.fontSize.sm,
      lineHeight: typography.lineHeight.sm,
      fontWeight: typography.fontWeight.regular,
      color: colors.textMuted,
    },
  };

  return (
    <Text
      {...props}
      style={[{ color: colors.text }, variantStyles[variant], style]}
    />
  );
}
