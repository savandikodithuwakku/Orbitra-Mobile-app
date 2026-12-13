import { FlatList, Pressable, View, useWindowDimensions } from 'react-native';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Animated, { FadeOut, LinearTransition } from 'react-native-reanimated';
import { ArticleCard } from '@/features/articles/components/ArticleCard';
import { AppIcon, AppText, EmptyState, ScreenContainer } from '@/components';
import { FavouriteButton } from '@/features/favourites/components/FavouriteButton';
import {
  removeFavourite,
  selectFavourites,
} from '@/features/favourites/favouritesSlice';
import type { AppTabParamList } from '@/navigation/types';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useTheme } from '@/theme/useTheme';

type FavouritesScreenProps = BottomTabScreenProps<
  AppTabParamList,
  'Favourites'
>;

export function FavouritesScreen({ navigation }: FavouritesScreenProps) {
  const favourites = useAppSelector(selectFavourites);
  const dispatch = useAppDispatch();
  const { colors, spacing, radius, typography } = useTheme();
  const { width } = useWindowDimensions();
  const numColumns = width >= 600 ? 2 : 1;

  return (
    <ScreenContainer
      backgroundImage={require('../../../../assets/astronaut-on-moon.jpg')}
    >
      <FlatList
        key={numColumns}
        data={favourites}
        numColumns={numColumns}
        columnWrapperStyle={numColumns > 1 ? { gap: spacing.md } : undefined}
        keyExtractor={(article) => String(article.id)}
        renderItem={({ item }) => (
          <Animated.View
            layout={LinearTransition}
            exiting={FadeOut}
            style={{ flex: 1, overflow: 'hidden', borderRadius: radius.md }}
          >
            <ReanimatedSwipeable
              overshootRight={false}
              renderRightActions={() => (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Remove ${item.title} from favourites`}
                  onPress={() => dispatch(removeFavourite(item.id))}
                  style={{
                    minWidth: spacing.xxl + spacing.md,
                    minHeight: spacing.xxl,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: spacing.xs,
                    paddingHorizontal: spacing.sm,
                    borderRadius: radius.md,
                    backgroundColor: colors.danger,
                  }}
                >
                  <AppIcon
                    name="trash-2"
                    size={typography.fontSize.md}
                    color={colors.onPrimary}
                  />
                  <AppText
                    variant="caption"
                    style={{ color: colors.onPrimary }}
                  >
                    Remove
                  </AppText>
                </Pressable>
              )}
            >
              <View style={{ backgroundColor: colors.background }}>
                <ArticleCard
                  article={item}
                  layout={numColumns > 1 ? 'vertical' : 'horizontal'}
                  rightAccessory={<FavouriteButton article={item} />}
                  onPress={() =>
                    navigation.navigate('HomeTab', {
                      screen: 'Details',
                      params: { articleId: item.id },
                    })
                  }
                />
              </View>
            </ReanimatedSwipeable>
          </Animated.View>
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
            imageSource={require('../../../../assets/astronaut-on-moon.jpg')}
            imageAccessibilityLabel="Astronaut standing on the Moon with Earth in the distance"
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
