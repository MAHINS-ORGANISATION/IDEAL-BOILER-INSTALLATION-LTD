/** Layout & safe-area–friendly spacing (tab bar reserves bottom space; avoid double-padding). */

export const Layout = {
  /** Max readable width on tablets / large phones (centered). */
  maxContentWidth: 720,
  /** Horizontal gutter; scales slightly on very small screens. */
  gutterMin: 14,
  gutterMax: 20,
  /** Scroll content bottom inset: tab screens (tab bar is outside scroll area). */
  scrollBottomTab: 12,
  /** Extra bottom space for drawer-only screens (uses safe area in hook). */
  scrollBottomDrawerExtra: 10,
} as const;
