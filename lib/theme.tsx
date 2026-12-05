import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useColorScheme } from 'react-native';

export type ThemeMode = 'system' | 'light' | 'dark';

export interface ThemeColors {
  background: string;
  surface: string;
  border: string;
  text: string;
  textMuted: string;
  primary: string;
  onPrimary: string;
}

const palettes = {
  light: {
    background: '#F7F8FA',
    surface: '#FFFFFF',
    border: '#E3E6EB',
    text: '#14171C',
    textMuted: '#5B6472',
    primary: '#2F5BEA',
    onPrimary: '#FFFFFF',
  },
  dark: {
    background: '#0E1116',
    surface: '#171C24',
    border: '#2A313C',
    text: '#F3F5F8',
    textMuted: '#A7B0BE',
    primary: '#7A9BFF',
    onPrimary: '#0E1116',
  },
} satisfies Record<'light' | 'dark', ThemeColors>;

interface ThemeContextValue {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  isDark: boolean;
  colors: ThemeColors;
}

const noop = () => {};

const ThemeContext = createContext<ThemeContextValue>({
  mode: 'system',
  setMode: noop,
  isDark: false,
  colors: palettes.light,
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>('system');
  const isDark = mode === 'dark' || (mode === 'system' && systemScheme === 'dark');
  const colors = isDark ? palettes.dark : palettes.light;

  const value = useMemo(
    () => ({ mode, setMode, isDark, colors }),
    [mode, isDark, colors],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
