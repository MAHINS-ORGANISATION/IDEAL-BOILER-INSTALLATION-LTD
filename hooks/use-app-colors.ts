import { Colors } from '@/constants/theme';
import { useThemePreference } from '@/context/theme-preference-context';

export function useAppColors() {
  const { resolvedScheme } = useThemePreference();
  return Colors[resolvedScheme];
}
