import { View } from 'react-native';
import { EmptyState } from '../../components';
import { useI18n } from '../../lib/i18n';
import { useTheme } from '../../lib/theme';

export default function LiveScreen() {
  const { t } = useI18n();
  const { colors } = useTheme();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <EmptyState
        title={t('live.empty.title')}
        description={t('live.empty.body')}
      />
    </View>
  );
}
