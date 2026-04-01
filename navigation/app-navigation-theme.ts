import { DarkTheme, DefaultTheme, type Theme } from '@react-navigation/native';

import { Colors, Palette } from '@/constants/theme';
import type { ColorSchemeName } from '@/constants/theme';

export function getNavigationTheme(scheme: ColorSchemeName): Theme {
  const c = Colors[scheme];
  const base = scheme === 'dark' ? DarkTheme : DefaultTheme;
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: c.tint,
      background: c.background,
      card: c.card,
      text: c.text,
      border: c.border,
      notification: Palette.amber,
    },
  };
}
