import { useEffect } from 'react';
import { Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { AppIcon } from '@/components';
import {
  selectIsFavourite,
  toggleFavourite,
  type FavouriteArticle,
} from '@/features/favourites/favouritesSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useTheme } from '@/theme/useTheme';

type FavouriteButtonProps = {
  article: FavouriteArticle;
};

export function FavouriteButton({ article }: FavouriteButtonProps) {
  const dispatch = useAppDispatch();
  const isFavourite = useAppSelector(selectIsFavourite(article.id));
  const { colors, spacing, radius, typography } = useTheme();
  const scale = useSharedValue(1);
  const backgroundColor = useSharedValue(
    isFavourite ? `${colors.danger}26` : colors.surface,
  );
  const animatedStyle = useAnimatedStyle(() => ({
    backgroundColor: backgroundColor.value,
    transform: [{ scale: scale.value }],
  }));

  useEffect(() => {
    // Reanimated shared values are intentionally mutated to animate the tint.
    // eslint-disable-next-line react-hooks/immutability
    backgroundColor.value = withTiming(
      isFavourite ? `${colors.danger}26` : colors.surface,
      { duration: 180 },
    );
  }, [backgroundColor, colors.danger, colors.surface, isFavourite]);

  const handlePress = () => {
    // Reanimated shared values are intentionally mutated to start the spring.
    // eslint-disable-next-line react-hooks/immutability
    scale.value = withSequence(withSpring(1.3), withSpring(1));
    dispatch(toggleFavourite(article));
  };

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={
        isFavourite ? 'Remove from favourites' : 'Add to favourites'
      }
      accessibilityState={{ selected: isFavourite }}
      onPress={handlePress}
      style={({ pressed }) => ({
        width: spacing.xxl,
        height: spacing.xxl,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: radius.full,
        opacity: pressed ? 0.82 : 1,
      })}
    >
      <Animated.View
        style={[
          {
            width: spacing.xxl,
            height: spacing.xxl,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: radius.full,
          },
          animatedStyle,
        ]}
      >
        <AppIcon
          name="heart"
          size={typography.fontSize.lg}
          color={isFavourite ? colors.danger : colors.textMuted}
        />
      </Animated.View>
    </Pressable>
  );
}
