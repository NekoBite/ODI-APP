import { StyleSheet, View } from 'react-native';
import type { Article } from '../lib/feed/types';
import { useTheme } from '../lib/theme';
import { Button } from './Button';
import { Card } from './Card';
import { Typography } from './Typography';

interface ArticleCardProps {
  article: Article;
  height: number;
  sponsoredLabel: string;
  topicLabel: string;
  showPlain: boolean;
  saved: boolean;
  reacted: boolean;
  labels: {
    plain: string;
    meme: string;
    save: string;
    saved: string;
    react: string;
    share: string;
  };
  onTogglePlain: () => void;
  onToggleSave: () => void;
  onToggleReact: () => void;
  onShare: () => void;
}

/** One full-height feed page. Sponsored label renders before the headline (spec ground rule). */
export function ArticleCard({
  article,
  height,
  sponsoredLabel,
  topicLabel,
  showPlain,
  saved,
  reacted,
  labels,
  onTogglePlain,
  onToggleSave,
  onToggleReact,
  onShare,
}: ArticleCardProps) {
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
        <Typography variant="body">{showPlain ? article.plainSummary : article.summary}</Typography>
        <View style={styles.actions}>
          <Button
            label={showPlain ? labels.meme : labels.plain}
            variant="secondary"
            onPress={onTogglePlain}
          />
          <Button
            label={saved ? labels.saved : labels.save}
            variant="secondary"
            selected={saved}
            onPress={onToggleSave}
          />
          <Button
            label={labels.react}
            variant="secondary"
            selected={reacted}
            onPress={onToggleReact}
          />
          <Button label={labels.share} variant="secondary" onPress={onShare} />
        </View>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { padding: 16, justifyContent: 'center' },
  card: { gap: 12, padding: 20 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  headline: { fontSize: 26, lineHeight: 34 },
});
