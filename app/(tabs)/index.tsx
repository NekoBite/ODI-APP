import { ScrollView, StyleSheet, View } from 'react-native';
import { Card, Typography } from '../../components';
import { useI18n } from '../../lib/i18n';
import { useTheme } from '../../lib/theme';

export default function HomeScreen() {
  const { t } = useI18n();
  const { colors } = useTheme();

  return (
    <ScrollView
      contentContainerStyle={[styles.content, { backgroundColor: colors.background }]}
    >
      <View style={styles.header}>
        <Typography variant="title">{t('home.title')}</Typography>
        <Typography variant="body" muted>
          {t('home.subtitle')}
        </Typography>
      </View>

      <Card>
        <Typography variant="heading">{t('home.intro.title')}</Typography>
        <Typography variant="body">{t('home.intro.body')}</Typography>
      </Card>

      <Card>
        <Typography variant="heading">{t('home.roadmap.title')}</Typography>
        <Typography variant="body">{t('home.roadmap.body')}</Typography>
      </Card>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    padding: 20,
    gap: 16,
  },
  header: {
    gap: 4,
  },
});
