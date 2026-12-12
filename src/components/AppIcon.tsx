import type { ComponentProps } from 'react';
import { Feather } from '@expo/vector-icons';
import { useTheme } from '@/theme/useTheme';

export type FeatherIconName = ComponentProps<typeof Feather>['name'];

type AppIconProps = {
  name: FeatherIconName;
  size?: number;
  color?: string;
};

export function AppIcon({ name, size, color }: AppIconProps) {
  const { colors, typography } = useTheme();

  return (
    <Feather
      name={name}
      size={size ?? typography.fontSize.lg}
      color={color ?? colors.text}
    />
  );
}
