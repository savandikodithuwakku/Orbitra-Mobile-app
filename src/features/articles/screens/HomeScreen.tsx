import { useState } from 'react';
import { FlatList, View } from 'react-native';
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
  const { colors, spacing } = useTheme();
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
        data={articles}
        keyExtractor={(article) => String(article.id)}
        renderItem={({ item }) => (
          <ArticleCard
            article={item}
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
            />
          )
        }
        ListFooterComponent={<View style={{ height: spacing.md }} />}
      />
    </ScreenContainer>
  );
}
