import { StyleSheet, View, type ViewProps } from 'react-native';
import { useTheme } from '../lib/theme';

export function Card({ style, children, ...rest }: ViewProps) {
  const { colors } = useTheme();

  return (
    <View
      {...rest}
      style={[
        styles.card,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
    gap: 6,
  },
});
