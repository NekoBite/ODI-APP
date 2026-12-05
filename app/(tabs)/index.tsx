import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Share,
  StyleSheet,
  View,
  type LayoutChangeEvent,
} from 'react-native';
import { ArticleCard, EmptyState, TopicFilter, Typography } from '../../components';
import { filterByTopic, toggleInSet, topics } from '../../lib/feed/filter';
import type { Article, ArticleTopic } from '../../lib/feed/types';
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
  const [topic, setTopic] = useState<ArticleTopic | null>(null);
  // [ASSUMPTION] Saves, reactions and plain-version choices are in memory only for now.
  // Persisting them needs accounts (T2.1) or local storage; both are later tasks.
  const [plainIds, setPlainIds] = useState<ReadonlySet<string>>(new Set());
  const [savedIds, setSavedIds] = useState<ReadonlySet<string>>(new Set());
  const [reactedIds, setReactedIds] = useState<ReadonlySet<string>>(new Set());
  const visible = useMemo(() => filterByTopic(articles, topic), [articles, topic]);

  const labels = {
    plain: t('card.plain'),
    meme: t('card.meme'),
    save: t('card.save'),
    saved: t('card.saved'),
    react: t('card.react'),
    share: t('card.share'),
  };
  const share = (a: Article) => {
    void Share.share({ message: `${a.headline}\n${a.sourceUrl}` });
  };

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
        data={visible}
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
            showPlain={plainIds.has(item.id)}
            saved={savedIds.has(item.id)}
            reacted={reactedIds.has(item.id)}
            labels={labels}
            onTogglePlain={() => setPlainIds((s) => toggleInSet(s, item.id))}
            onToggleSave={() => setSavedIds((s) => toggleInSet(s, item.id))}
            onToggleReact={() => setReactedIds((s) => toggleInSet(s, item.id))}
            onShare={() => share(item)}
          />
        )}
      />
    );
  }

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <TopicFilter
        topics={topics}
        selected={topic}
        allLabel={t('feed.topic.all')}
        labelFor={(x) => t(`topic.${x}`)}
        onSelect={setTopic}
      />
      <View style={styles.list} onLayout={onLayout}>
        {body}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  list: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
});
