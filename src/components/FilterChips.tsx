import { Pressable, ScrollView } from 'react-native';
import { useTheme } from '@/theme/useTheme';
import { AppText } from './AppText';

type FilterChipsProps<Option extends string> = {
  options: readonly Option[];
  selected: Option;
  onSelect: (option: Option) => void;
};

export function FilterChips<Option extends string>({
  options,
  selected,
  onSelect,
}: FilterChipsProps<Option>) {
  const { colors, spacing, radius } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={{ gap: spacing.sm }}
    >
      {options.map((option) => {
        const isSelected = option === selected;

        return (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityLabel={option}
            accessibilityState={{ selected: isSelected }}
            onPress={() => onSelect(option)}
            style={{
              minHeight: spacing.xxl,
              paddingHorizontal: spacing.md,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: radius.full,
              borderWidth: 1,
              borderColor: isSelected ? colors.primary : colors.border,
              backgroundColor: isSelected ? colors.primary : colors.surface,
            }}
          >
            <AppText
              variant="caption"
              style={{ color: isSelected ? colors.onPrimary : colors.text }}
            >
              {option}
            </AppText>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
