import { ScrollView, StyleSheet, View } from 'react-native';
import { Button, Card, Typography } from '../../components';
import { useI18n } from '../../lib/i18n';
import { useTheme, type ThemeMode } from '../../lib/theme';

const themeModes: { mode: ThemeMode; key: 'profile.theme.system' | 'profile.theme.light' | 'profile.theme.dark' }[] = [
  { mode: 'system', key: 'profile.theme.system' },
  { mode: 'light', key: 'profile.theme.light' },
  { mode: 'dark', key: 'profile.theme.dark' },
];

export default function ProfileScreen() {
  const { t } = useI18n();
  const { colors, mode, setMode } = useTheme();

  return (
    <ScrollView
      contentContainerStyle={[styles.content, { backgroundColor: colors.background }]}
    >
      <Typography variant="title">{t('profile.title')}</Typography>

      <Card>
        <Typography variant="heading">{t('profile.theme.title')}</Typography>
        <Typography variant="body" muted>
          {t('profile.theme.body')}
        </Typography>
        <View style={styles.options}>
          {themeModes.map(({ mode: option, key }) => (
            <View key={option} style={styles.option}>
              <Button
                label={t(key)}
                variant="secondary"
                selected={mode === option}
                onPress={() => setMode(option)}
              />
            </View>
          ))}
        </View>
      </Card>

      <Card>
        <Typography variant="heading">{t('profile.language.title')}</Typography>
        <Typography variant="body">{t('profile.language.body')}</Typography>
      </Card>

      <Card>
        <Typography variant="heading">{t('profile.about.title')}</Typography>
        <Typography variant="body">{t('profile.about.body')}</Typography>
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
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 6,
  },
  option: {
    flexShrink: 1,
  },
});
