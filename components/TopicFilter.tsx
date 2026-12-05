import { Pressable, ScrollView, StyleSheet } from 'react-native';
import type { ArticleTopic } from '../lib/feed/types';
import { useTheme } from '../lib/theme';
import { Typography } from './Typography';

interface TopicFilterProps {
  topics: readonly ArticleTopic[];
  selected: ArticleTopic | null;
  allLabel: string;
  labelFor: (topic: ArticleTopic) => string;
  onSelect: (topic: ArticleTopic | null) => void;
}

export function TopicFilter({ topics, selected, allLabel, labelFor, onSelect }: TopicFilterProps) {
  const options: { key: string; topic: ArticleTopic | null; label: string }[] = [
    { key: 'all', topic: null, label: allLabel },
    ...topics.map((topic) => ({ key: topic, topic, label: labelFor(topic) })),
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.row}
      contentContainerStyle={styles.content}
    >
      {options.map((o) => (
        <Chip
          key={o.key}
          label={o.label}
          active={o.topic === selected}
          onPress={() => onSelect(o.topic)}
        />
      ))}
    </ScrollView>
  );
}

function Chip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: active ? colors.primary : colors.surface,
          borderColor: active ? colors.primary : colors.border,
        },
      ]}
    >
      <Typography variant="caption" style={{ color: active ? colors.onPrimary : colors.text }}>
        {label}
      </Typography>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { flexGrow: 0 },
  content: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  chip: { borderWidth: 1, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 6 },
});
