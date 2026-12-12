import { FlatList, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  EmptyState,
  ErrorState,
  LoadingState,
  ScreenContainer,
} from '@/components';
import { ArticleCard } from '@/features/articles/components/ArticleCard';
import { FavouriteButton } from '@/features/favourites/components/FavouriteButton';
import { useGetArticlesQuery } from '@/features/articles/api/articlesApi';
import type { HomeStackParamList } from '@/navigation/types';
import { useTheme } from '@/theme/useTheme';

type HomeScreenProps = NativeStackScreenProps<HomeStackParamList, 'Home'>;

export function HomeScreen({ navigation }: HomeScreenProps) {
  const { spacing } = useTheme();
  const { data, isError, isLoading, refetch } = useGetArticlesQuery({});

  if (isLoading) {
    return (
      <ScreenContainer>
        <LoadingState message="Loading the latest space news…" />
      </ScreenContainer>
    );
  }

  if (isError) {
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
        ListEmptyComponent={
          <EmptyState
            icon="globe"
            title="No articles yet"
            message="There are no space news articles to show right now."
          />
        }
        ListFooterComponent={<View style={{ height: spacing.md }} />}
      />
    </ScreenContainer>
  );
}
