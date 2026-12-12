import { useState } from 'react';
import {
  Pressable,
  TextInput,
  View,
  type StyleProp,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import { useTheme } from '@/theme/useTheme';
import { AppIcon } from './AppIcon';
import { AppText } from './AppText';

type AppTextInputProps = Omit<TextInputProps, 'style'> & {
  label: string;
  errorMessage?: string;
  rightIcon?: {
    name: React.ComponentProps<typeof AppIcon>['name'];
    accessibilityLabel: string;
    onPress: () => void;
  };
  containerStyle?: StyleProp<ViewStyle>;
};

export function AppTextInput({
  label,
  errorMessage,
  rightIcon,
  containerStyle,
  placeholderTextColor,
  ...props
}: AppTextInputProps) {
  const { colors, spacing, radius, typography } = useTheme();
  const [isFocused, setIsFocused] = useState(false);
  const borderColor = errorMessage
    ? colors.danger
    : isFocused
      ? colors.primary
      : colors.border;

  return (
    <View style={[{ gap: spacing.xs }, containerStyle]}>
      <AppText variant="caption" style={{ color: colors.text }}>
        {label}
      </AppText>
      <View
        style={{
          minHeight: spacing.xxl,
          flexDirection: 'row',
          alignItems: 'center',
          borderWidth: 1,
          borderColor,
          borderRadius: radius.md,
          backgroundColor: colors.surface,
          paddingLeft: spacing.md,
          paddingRight: rightIcon ? 0 : spacing.md,
        }}
      >
        <TextInput
          {...props}
          placeholderTextColor={placeholderTextColor ?? colors.textMuted}
          onFocus={(event) => {
            setIsFocused(true);
            props.onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            props.onBlur?.(event);
          }}
          style={{
            flex: 1,
            minHeight: spacing.xxl,
            paddingVertical: spacing.sm,
            color: colors.text,
            fontSize: typography.fontSize.md,
            lineHeight: typography.lineHeight.md,
          }}
        />
        {rightIcon ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={rightIcon.accessibilityLabel}
            hitSlop={spacing.xs}
            onPress={rightIcon.onPress}
            style={{
              width: spacing.xxl,
              height: spacing.xxl,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <AppIcon name={rightIcon.name} color={colors.textMuted} />
          </Pressable>
        ) : null}
      </View>
      {errorMessage ? (
        <AppText variant="caption" style={{ color: colors.danger }}>
          {errorMessage}
        </AppText>
      ) : null}
    </View>
  );
}
