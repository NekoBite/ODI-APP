import { StyleSheet, View } from 'react-native';
import type { Article } from '../lib/feed/types';
import { useTheme } from '../lib/theme';
import { Card } from './Card';
import { Typography } from './Typography';

interface ArticleCardProps {
  article: Article;
  height: number;
  sponsoredLabel: string;
  topicLabel: string;
}

/** One full-height feed page. Sponsored label renders before the headline (spec ground rule). */
export function ArticleCard({ article, height, sponsoredLabel, topicLabel }: ArticleCardProps) {
  const { colors } = useTheme();

  return (
    <View style={[styles.page, { height, backgroundColor: colors.background }]}>
      <Card style={styles.card}>
        {article.isSponsored ? (
          <Typography variant="caption" style={{ color: colors.primary }}>
            {sponsoredLabel}
          </Typography>
        ) : null}
        <Typography variant="caption" muted>
          {topicLabel}
        </Typography>
        <Typography variant="title" style={styles.headline}>
          {article.headline}
        </Typography>
        <Typography variant="body">{article.summary}</Typography>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, justifyContent: 'center' },
  card: { gap: 12, padding: 20 },
  headline: { fontSize: 26, lineHeight: 34 },
});
