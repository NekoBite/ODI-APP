import { StyleSheet, View } from 'react-native';
import { useTheme } from '../lib/theme';
import { Button } from './Button';
import { Typography } from './Typography';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Typography variant="heading" style={styles.title}>
        {title}
      </Typography>
      <Typography variant="body" muted style={styles.description}>
        {description}
      </Typography>
      {actionLabel && onAction ? (
        <Button label={actionLabel} onPress={onAction} variant="secondary" />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'center',
    padding: 24,
    gap: 10,
  },
  title: {
    flexShrink: 1,
  },
  description: {
    flexShrink: 1,
  },
});
