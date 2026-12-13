import { useState } from 'react';
import { Image, Linking, Pressable, ScrollView, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  AppIcon,
  AppText,
  EmptyState,
  ErrorState,
  LoadingState,
  ScreenContainer,
} from '@/components';
import { useGetArticleByIdQuery } from '@/features/articles/api/articlesApi';
import { FavouriteButton } from '@/features/favourites/components/FavouriteButton';
import type { HomeStackParamList } from '@/navigation/types';
import { useTheme } from '@/theme/useTheme';

type DetailsScreenProps = NativeStackScreenProps<HomeStackParamList, 'Details'>;

function formatPublishedDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function DetailsScreen({ route }: DetailsScreenProps) {
  const articleId = route.params.articleId;
  const {
    data: article,
    error,
    isError,
    isLoading,
    refetch,
  } = useGetArticleByIdQuery(articleId);
  const { colors, spacing, radius, typography } = useTheme();
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);
  const [linkError, setLinkError] = useState(false);

  if (isLoading) {
    return (
      <ScreenContainer
        backgroundImage={require('../../../../assets/moon-surface.jpg')}
      >
        <LoadingState message="Loading article…" />
      </ScreenContainer>
    );
  }

  if (isError) {
    const isNotFound =
      typeof error === 'object' &&
      error !== null &&
      'status' in error &&
      error.status === 404;

    if (isNotFound) {
      return (
        <ScreenContainer>
          <EmptyState
            icon="file-text"
            title="Article not found"
            message="This article may have been removed or is no longer available."
          />
        </ScreenContainer>
      );
    }

    return (
      <ScreenContainer
        backgroundImage={require('../../../../assets/moon-surface.jpg')}
      >
        <ErrorState
          message="We couldn’t load this article. Check your connection and try again."
          onRetry={() => void refetch()}
        />
      </ScreenContainer>
    );
  }

  if (!article) {
    return (
      <ScreenContainer
        backgroundImage={require('../../../../assets/moon-surface.jpg')}
      >
        <EmptyState
          icon="file-text"
          title="Article not found"
          message="This article may have been removed or is no longer available."
        />
      </ScreenContainer>
    );
  }

  const showImage =
    Boolean(article.image_url) && failedImageUrl !== article.image_url;
  const authors = Array.isArray(article.authors)
    ? article.authors
        .map((author) => author?.name)
        .filter((name): name is string => Boolean(name?.trim()))
        .join(', ')
    : '';

  const openFullArticle = async () => {
    setLinkError(false);

    try {
      await Linking.openURL(article.url);
    } catch {
      setLinkError(true);
    }
  };

  return (
    <ScreenContainer
      backgroundImage={require('../../../../assets/moon-surface.jpg')}
    >
      <ScrollView
        contentContainerStyle={{
          width: '100%',
          maxWidth: spacing.xxl * 12,
          alignSelf: 'center',
          padding: spacing.lg,
          gap: spacing.md,
        }}
      >
        <View
          style={{
            width: '100%',
            aspectRatio: 16 / 9,
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            borderRadius: radius.lg,
            backgroundColor: colors.surface,
          }}
        >
          {showImage ? (
            <Image
              accessibilityLabel={article.title}
              source={{ uri: article.image_url }}
              onError={() => setFailedImageUrl(article.image_url)}
              resizeMode="cover"
              style={{ width: '100%', height: '100%' }}
            />
          ) : (
            <Image
              accessibilityLabel="Moon surface article artwork"
              source={require('../../../../assets/moon-surface.jpg')}
              resizeMode="cover"
              style={{ width: '100%', height: '100%' }}
            />
          )}
          <View
            style={{
              position: 'absolute',
              top: spacing.sm,
              right: spacing.sm,
            }}
          >
            <FavouriteButton article={article} />
          </View>
        </View>

        <AppText variant="title">{article.title}</AppText>

        <View style={{ gap: spacing.xs }}>
          <AppText variant="body" style={{ color: colors.primary }}>
            {article.news_site}
          </AppText>
          <AppText variant="caption">
            Published {formatPublishedDate(article.published_at)}
          </AppText>
          <AppText variant="caption">
            Authors: {authors || 'Not listed'}
          </AppText>
        </View>

        <AppText variant="body">{article.summary}</AppText>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Read full article"
          onPress={() => void openFullArticle()}
          style={({ pressed }) => ({
            minWidth: spacing.xxl,
            minHeight: spacing.xxl,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: spacing.sm,
            paddingHorizontal: spacing.md,
            borderRadius: radius.md,
            backgroundColor: colors.primary,
            opacity: pressed ? 0.82 : 1,
          })}
        >
          <AppText
            style={{
              color: colors.onPrimary,
              fontWeight: typography.fontWeight.semibold,
            }}
          >
            Read full article
          </AppText>
          <AppIcon
            name="external-link"
            size={typography.fontSize.md}
            color={colors.onPrimary}
          />
        </Pressable>

        {linkError ? (
          <AppText variant="caption" style={{ color: colors.danger }}>
            Unable to open this article link.
          </AppText>
        ) : null}
      </ScrollView>
    </ScreenContainer>
  );
}
