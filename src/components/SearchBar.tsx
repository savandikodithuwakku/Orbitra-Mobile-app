import { ActivityIndicator, Pressable, TextInput, View } from 'react-native';
import { useTheme } from '@/theme/useTheme';
import { AppIcon } from './AppIcon';

type SearchBarProps = {
  value: string;
  onChangeText: (value: string) => void;
  isFetching?: boolean;
  placeholder?: string;
};

export function SearchBar({
  value,
  onChangeText,
  isFetching = false,
  placeholder = 'Search articles...',
}: SearchBarProps) {
  const { colors, spacing, radius, typography } = useTheme();

  return (
    <View
      style={{
        minHeight: spacing.xxl,
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radius.md,
        backgroundColor: colors.surface,
        paddingLeft: spacing.md,
        paddingRight: spacing.xs,
      }}
    >
      <AppIcon name="search" color={colors.textMuted} />
      <TextInput
        accessibilityLabel="Search articles"
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.textMuted}
        returnKeyType="search"
        style={{
          flex: 1,
          minHeight: spacing.xxl,
          paddingVertical: spacing.sm,
          color: colors.text,
          fontSize: typography.fontSize.md,
          lineHeight: typography.lineHeight.md,
        }}
      />
      {isFetching ? (
        <ActivityIndicator
          accessibilityLabel="Searching articles"
          color={colors.primary}
          size="small"
          style={{ width: spacing.lg, height: spacing.xxl }}
        />
      ) : null}
      {value.length > 0 ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          onPress={() => onChangeText('')}
          style={{
            width: spacing.xxl,
            height: spacing.xxl,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <AppIcon name="x" color={colors.textMuted} />
        </Pressable>
      ) : null}
    </View>
  );
}
