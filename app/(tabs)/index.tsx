import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
  type LayoutChangeEvent,
} from 'react-native';
import { ArticleCard, EmptyState, Typography } from '../../components';
import { createMockSource } from '../../lib/feed/mockArticles';
import { useFeed } from '../../lib/feed/useFeed';
import { useI18n } from '../../lib/i18n';
import { useTheme } from '../../lib/theme';

export default function HomeScreen() {
  const { t, locale } = useI18n();
  const { colors } = useTheme();
  // Mock data for now; swap for a Supabase-backed ArticleSource without touching this screen.
  const source = useMemo(() => createMockSource(), []);
  const { articles, status, refreshing, refresh, retry } = useFeed(source, locale);
  const [pageHeight, setPageHeight] = useState(0);

  const onLayout = (e: LayoutChangeEvent) => setPageHeight(e.nativeEvent.layout.height);

  let body;
  if (status === 'loading') {
    body = (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} />
        <Typography variant="caption" muted>
          {t('feed.loading')}
        </Typography>
      </View>
    );
  } else if (status === 'error') {
    body = (
      <EmptyState
        title={t('feed.error.title')}
        description={t('feed.error.body')}
        actionLabel={t('feed.error.retry')}
        onAction={retry}
      />
    );
  } else if (pageHeight > 0) {
    body = (
      <FlatList
        testID="feed-list"
        data={articles}
        keyExtractor={(a) => a.id}
        pagingEnabled
        snapToInterval={pageHeight}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        getItemLayout={(_, index) => ({ length: pageHeight, offset: pageHeight * index, index })}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />}
        ListEmptyComponent={
          <View style={{ height: pageHeight }}>
            <EmptyState title={t('feed.empty.title')} description={t('feed.empty.body')} />
          </View>
        }
        renderItem={({ item }) => (
          <ArticleCard
            article={item}
            height={pageHeight}
            sponsoredLabel={t('feed.sponsored')}
            topicLabel={t(`topic.${item.topic}`)}
          />
        )}
      />
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]} onLayout={onLayout}>
      {body}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
});
