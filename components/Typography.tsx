import { StyleSheet, Text, type TextProps } from 'react-native';
import { useTheme } from '../lib/theme';

export type TypographyVariant = 'title' | 'heading' | 'body' | 'caption';

interface TypographyProps extends TextProps {
  variant?: TypographyVariant;
  muted?: boolean;
}

export function Typography({
  variant = 'body',
  muted = false,
  style,
  ...rest
}: TypographyProps) {
  const { colors } = useTheme();

  return (
    <Text
      {...rest}
      style={[
        styles[variant],
        { color: muted ? colors.textMuted : colors.text },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 32,
    fontWeight: '700',
    lineHeight: 40,
  },
  heading: {
    fontSize: 19,
    fontWeight: '600',
    lineHeight: 26,
  },
  body: {
    fontSize: 15,
    lineHeight: 23,
  },
  caption: {
    fontSize: 13,
    lineHeight: 19,
  },
});
