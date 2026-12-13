import { useState, type ReactNode } from 'react';
import { Image, Pressable, View } from 'react-native';
import { AppIcon, AppText } from '@/components';
import { useTheme } from '@/theme/useTheme';
import type { Article } from '../types';

type ArticleCardData = Pick<
  Article,
  | 'id'
  | 'title'
  | 'url'
  | 'image_url'
  | 'news_site'
  | 'summary'
  | 'published_at'
>;

type ArticleCardProps = {
  article: ArticleCardData;
  onPress: () => void;
  rightAccessory?: ReactNode;
  layout?: 'horizontal' | 'vertical';
};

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

export function ArticleCard({
  article,
  onPress,
  rightAccessory,
  layout = 'horizontal',
}: ArticleCardProps) {
  const { colors, spacing, radius, typography } = useTheme();
  const [failedImageUrl, setFailedImageUrl] = useState<string | null>(null);
  const isVertical = layout === 'vertical';
  const showImage =
    Boolean(article.image_url) && failedImageUrl !== article.image_url;

  return (
    <View
      style={{
        minHeight: spacing.xxl,
        flex: 1,
        minWidth: 0,
        flexDirection: isVertical ? 'column' : 'row',
        alignItems: isVertical ? 'stretch' : 'center',
        gap: spacing.sm,
        padding: spacing.md,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: radius.md,
        backgroundColor: colors.surface,
      }}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${article.title}, ${article.news_site}`}
        accessibilityHint="Open article details"
        onPress={onPress}
        style={({ pressed }) => ({
          flex: 1,
          minWidth: spacing.xxl,
          minHeight: spacing.xxl,
          flexDirection: isVertical ? 'column' : 'row',
          alignItems: isVertical ? 'stretch' : 'center',
          gap: spacing.md,
          opacity: pressed ? 0.82 : 1,
        })}
      >
        <View
          style={{
            width: isVertical ? '100%' : '30%',
            aspectRatio: isVertical ? 16 / 9 : 1,
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            borderRadius: radius.sm,
            backgroundColor: colors.background,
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
            <AppIcon
              name="image"
              size={typography.fontSize.xl}
              color={colors.textMuted}
            />
          )}
        </View>

        <View style={{ flex: 1, minWidth: 0, gap: spacing.xs }}>
          <AppText
            numberOfLines={2}
            style={{ fontWeight: typography.fontWeight.semibold }}
          >
            {article.title}
          </AppText>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: spacing.xs,
            }}
          >
            <AppText
              variant="caption"
              numberOfLines={1}
              style={{ flexShrink: 1 }}
            >
              {article.news_site}
            </AppText>
            <AppText variant="caption">·</AppText>
            <AppText variant="caption" numberOfLines={1}>
              {formatPublishedDate(article.published_at)}
            </AppText>
          </View>
          <AppText variant="caption" numberOfLines={3}>
            {article.summary}
          </AppText>
        </View>
      </Pressable>

      {rightAccessory ? (
        <View
          style={{
            alignItems: isVertical ? 'flex-end' : undefined,
            justifyContent: 'center',
          }}
        >
          {rightAccessory}
        </View>
      ) : null}
    </View>
  );
}
