import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';

import type { ColorSchemeName } from '@/constants/theme';

export type ThemePreference = 'system' | ColorSchemeName;

type Ctx = {
  preference: ThemePreference;
  resolvedScheme: ColorSchemeName;
  setPreference: (p: ThemePreference) => void;
};

const ThemePreferenceContext = createContext<Ctx | null>(null);

export function ThemePreferenceProvider({ children }: { children: React.ReactNode }) {
  const system = useSystemColorScheme();
  const [preference, setPrefState] = useState<ThemePreference>('system');

  useEffect(() => {
    setPrefState('system');
  }, []);

  const setPreference = useCallback((p: ThemePreference) => {
    setPrefState(p);
  }, []);

  const resolvedScheme: ColorSchemeName = useMemo(() => {
    if (preference === 'system') return system === 'dark' ? 'dark' : 'light';
    return preference;
  }, [preference, system]);

  const value = useMemo(
    () => ({ preference, resolvedScheme, setPreference }),
    [preference, resolvedScheme, setPreference]
  );

  return <ThemePreferenceContext.Provider value={value}>{children}</ThemePreferenceContext.Provider>;
}

export function useThemePreference() {
  const ctx = useContext(ThemePreferenceContext);
  if (!ctx) throw new Error('useThemePreference must be inside ThemePreferenceProvider');
  return ctx;
}
