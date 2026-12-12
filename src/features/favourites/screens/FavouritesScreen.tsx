import { FlatList } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { ArticleCard } from '@/features/articles/components/ArticleCard';
import { AppText, EmptyState, ScreenContainer } from '@/components';
import { FavouriteButton } from '@/features/favourites/components/FavouriteButton';
import { selectFavourites } from '@/features/favourites/favouritesSlice';
import type { AppTabParamList } from '@/navigation/types';
import { useAppSelector } from '@/store/hooks';
import { useTheme } from '@/theme/useTheme';

type FavouritesScreenProps = BottomTabScreenProps<
  AppTabParamList,
  'Favourites'
>;

export function FavouritesScreen({ navigation }: FavouritesScreenProps) {
  const favourites = useAppSelector(selectFavourites);
  const { spacing } = useTheme();

  return (
    <ScreenContainer>
      <FlatList
        data={favourites}
        keyExtractor={(article) => String(article.id)}
        renderItem={({ item }) => (
          <ArticleCard
            article={item}
            rightAccessory={<FavouriteButton article={item} />}
            onPress={() =>
              navigation.navigate('HomeTab', {
                screen: 'Details',
                params: { articleId: item.id },
              })
            }
          />
        )}
        contentContainerStyle={{
          flexGrow: 1,
          padding: spacing.md,
          gap: spacing.md,
        }}
        ListHeaderComponent={<AppText variant="heading">Favourites</AppText>}
        ListEmptyComponent={
          <EmptyState
            icon="heart"
            title="No favourites yet"
            message="Save articles you want to read again here."
            action={{
              label: 'Browse articles',
              onPress: () => navigation.navigate('HomeTab', { screen: 'Home' }),
            }}
          />
        }
      />
    </ScreenContainer>
  );
}
