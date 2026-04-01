import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Layout } from '@/constants/layout';

/** Drawer / stack screens without bottom tab bar — respect home indicator & gesture areas. */
export function useDrawerScrollBottomPadding() {
  const { bottom } = useSafeAreaInsets();
  return Math.max(bottom, 8) + Layout.scrollBottomDrawerExtra;
}

/** Tab screens — scene already sits above the tab bar; only a small tail gap. */
export function useTabScrollBottomPadding() {
  return Layout.scrollBottomTab;
}
