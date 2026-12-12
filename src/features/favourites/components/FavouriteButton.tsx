import { Pressable } from 'react-native';
import { AppIcon } from '@/components';
import type { Article } from '@/features/articles/types';
import {
  selectIsFavourite,
  toggleFavourite,
} from '@/features/favourites/favouritesSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useTheme } from '@/theme/useTheme';

type FavouriteButtonProps = {
  article: Article;
};

export function FavouriteButton({ article }: FavouriteButtonProps) {
  const dispatch = useAppDispatch();
  const isFavourite = useAppSelector(selectIsFavourite(article.id));
  const { colors, spacing, radius, typography } = useTheme();

  const handlePress = () => {
    dispatch(
      toggleFavourite({
        id: article.id,
        title: article.title,
        image_url: article.image_url,
        news_site: article.news_site,
        summary: article.summary,
        published_at: article.published_at,
        url: article.url,
      }),
    );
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
        backgroundColor: isFavourite ? `${colors.danger}26` : colors.surface,
        opacity: pressed ? 0.82 : 1,
      })}
    >
      <AppIcon
        name="heart"
        size={typography.fontSize.lg}
        color={isFavourite ? colors.danger : colors.textMuted}
      />
    </Pressable>
  );
}
