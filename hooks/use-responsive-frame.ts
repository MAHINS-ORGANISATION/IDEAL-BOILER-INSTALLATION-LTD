import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';

import { Layout } from '@/constants/layout';

/** Horizontal padding and max width for centered, readable columns on large screens. */
export function useResponsiveFrame() {
  const { width, height } = useWindowDimensions();

  return useMemo(() => {
    const gutter = Math.min(Layout.gutterMax, Math.max(Layout.gutterMin, width * 0.042));
    const contentWidth = Math.min(Layout.maxContentWidth, width);
    const isWide = width >= 600;
    const heroMinHeight = Math.min(440, Math.max(280, height * 0.48));
    return { width, height, gutter, contentWidth, isWide, heroMinHeight };
  }, [width, height]);
}
