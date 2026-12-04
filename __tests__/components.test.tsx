import type { ReactElement } from 'react';
import { render } from '@testing-library/react-native';
import { Button, Card, EmptyState, Typography } from '../components';
import { createTranslator } from '../lib/i18n';
import { ThemeProvider } from '../lib/theme';

const t = createTranslator('en');

function wrap(ui: ReactElement) {
  return render(<ThemeProvider>{ui}</ThemeProvider>);
}

describe('base components', () => {
  it('renders a localized button label', async () => {
    const { getByText } = await wrap(
      <Button label={t('profile.theme.light')} onPress={() => {}} />,
    );
    expect(getByText(t('profile.theme.light'))).toBeTruthy();
  });

  it('renders card content', async () => {
    const { getByText } = await wrap(
      <Card>
        <Typography>{t('home.intro.title')}</Typography>
      </Card>,
    );
    expect(getByText(t('home.intro.title'))).toBeTruthy();
  });

  it('renders an empty state with its localized copy', async () => {
    const { getByText } = await wrap(
      <EmptyState
        title={t('live.empty.title')}
        description={t('live.empty.body')}
      />,
    );
    expect(getByText(t('live.empty.title'))).toBeTruthy();
    expect(getByText(t('live.empty.body'))).toBeTruthy();
  });
});
