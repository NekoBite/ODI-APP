import expoConfig from 'eslint-config-expo/flat.js';
import prettierConfig from 'eslint-config-prettier';

/**
 * ESLint flat config for ODI app.
 * Expo config supplies React / React Native / TypeScript rules.
 * Prettier config last disables formatting rules so the two tools never fight.
 * No secrets, no environment-specific values live here.
 */
export default [
  {
    ignores: [
      'node_modules/**',
      '.expo/**',
      'dist/**',
      'web-build/**',
      'coverage/**',
      'ios/**',
      'android/**',
      'expo-env.d.ts',
    ],
  },
  ...expoConfig,
  prettierConfig,
  {
    files: ['**/*.{ts,tsx,js,jsx}'],
    languageOptions: {
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
      },
    },
  },
];
