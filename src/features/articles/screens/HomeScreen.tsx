import { useState } from 'react';
import {
  FlatList,
  ImageBackground,
  View,
  useWindowDimensions,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  EmptyState,
  ErrorState,
  FilterChips,
  LoadingState,
  SearchBar,
  ScreenContainer,
  AppText,
} from '@/components';
import { ArticleCard } from '@/features/articles/components/ArticleCard';
import { FavouriteButton } from '@/features/favourites/components/FavouriteButton';
import { useGetArticlesQuery } from '@/features/articles/api/articlesApi';
import { NEWS_SITES } from '@/features/articles/constants';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import type { HomeStackParamList } from '@/navigation/types';
import { useTheme } from '@/theme/useTheme';

type HomeScreenProps = NativeStackScreenProps<HomeStackParamList, 'Home'>;

export function HomeScreen({ navigation }: HomeScreenProps) {
  const { colors, spacing, radius, typography } = useTheme();
  const { width } = useWindowDimensions();
  const numColumns = width >= 600 ? 2 : 1;
  const [query, setQuery] = useState('');
  const [selectedSite, setSelectedSite] =
    useState<(typeof NEWS_SITES)[number]>('All');
  const debouncedQuery = useDebouncedValue(query.trim(), 400);
  const activeSearchTerm = query.trim();
  const hasActiveFilters =
    activeSearchTerm.length > 0 || selectedSite !== 'All';
  const { data, isError, isLoading, isFetching, refetch } = useGetArticlesQuery(
    {
      search: debouncedQuery,
      newsSite: selectedSite === 'All' ? undefined : selectedSite,
    },
  );

  if (isLoading) {
    return (
      <ScreenContainer>
        <LoadingState message="Loading the latest space news…" />
      </ScreenContainer>
    );
  }

  if (isError && !data && !hasActiveFilters) {
    return (
      <ScreenContainer>
        <ErrorState
          message="We couldn’t load the latest articles. Check your connection and try again."
          onRetry={() => void refetch()}
        />
      </ScreenContainer>
    );
  }

  const articles = data?.results ?? [];

  return (
    <ScreenContainer>
      <FlatList
        key={numColumns}
        data={articles}
        numColumns={numColumns}
        columnWrapperStyle={numColumns > 1 ? { gap: spacing.md } : undefined}
        keyExtractor={(article) => String(article.id)}
        renderItem={({ item }) => (
          <ArticleCard
            article={item}
            layout={numColumns > 1 ? 'vertical' : 'horizontal'}
            rightAccessory={<FavouriteButton article={item} />}
            onPress={() =>
              navigation.navigate('Details', { articleId: item.id })
            }
          />
        )}
        contentContainerStyle={{
          flexGrow: 1,
          padding: spacing.md,
          gap: spacing.md,
        }}
        ListHeaderComponent={
          <View style={{ gap: spacing.md }}>
            <SearchBar
              value={query}
              onChangeText={setQuery}
              isFetching={isFetching}
            />
            <FilterChips
              options={NEWS_SITES}
              selected={selectedSite}
              onSelect={setSelectedSite}
            />
            <AppText variant="caption" style={{ color: colors.textMuted }}>
              {data?.count ?? 0} results
            </AppText>
            <ImageBackground
              accessibilityLabel="Space shuttle launching into the night sky"
              source={require('../../../../assets/rocket-launch.jpg')}
              resizeMode="cover"
              imageStyle={{ opacity: 0.9 }}
              style={{
                width: '100%',
                aspectRatio: 16 / 7,
                overflow: 'hidden',
                borderRadius: radius.lg,
              }}
            >
              <View
                style={{
                  flex: 1,
                  justifyContent: 'flex-end',
                  gap: spacing.xs,
                  padding: spacing.md,
                  backgroundColor: `${colors.background}70`,
                }}
              >
                <AppText
                  variant="caption"
                  style={{
                    color: colors.primary,
                    fontWeight: typography.fontWeight.bold,
                  }}
                >
                  SPACE &amp; SCIENCE
                </AppText>
                <AppText variant="heading">
                  Discover the latest mission stories
                </AppText>
              </View>
            </ImageBackground>
            {isError && data ? (
              <ErrorState
                message="We couldn’t load these articles. Check your connection and try again."
                onRetry={() => void refetch()}
              />
            ) : null}
          </View>
        }
        ListEmptyComponent={
          isError ? (
            <ErrorState
              message="We couldn’t load these articles. Check your connection and try again."
              onRetry={() => void refetch()}
            />
          ) : hasActiveFilters ? (
            <EmptyState
              icon="globe"
              title={`No results for "${activeSearchTerm || selectedSite}"`}
              message="Try different keywords or choose another source."
              action={{
                label: 'Clear search & filters',
                onPress: () => {
                  setQuery('');
                  setSelectedSite('All');
                },
              }}
            />
          ) : (
            <EmptyState
              icon="globe"
              title="No articles yet"
              message="There are no space news articles to show right now."
              imageSource={require('../../../../assets/rocket-launch.jpg')}
              imageAccessibilityLabel="Rocket launching into space"
            />
          )
        }
        ListFooterComponent={<View style={{ height: spacing.md }} />}
      />
    </ScreenContainer>
  );
}
