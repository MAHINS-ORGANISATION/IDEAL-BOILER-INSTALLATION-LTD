import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/screen-header';
import { Layout } from '@/constants/layout';
import { useThemePreference, type ThemePreference } from '@/context/theme-preference-context';
import { Radius, Shadow } from '@/constants/theme';
import { useAppColors } from '@/hooks/use-app-colors';
import { useResponsiveFrame } from '@/hooks/use-responsive-frame';
import { useDrawerScrollBottomPadding } from '@/hooks/use-scroll-padding';
import * as Haptics from 'expo-haptics';

const OPTIONS: { key: ThemePreference; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'system', label: 'System', icon: 'phone-portrait' },
  { key: 'light', label: 'Light', icon: 'sunny' },
  { key: 'dark', label: 'Dark', icon: 'moon' },
];

export default function SettingsScreen() {
  const colors = useAppColors();
  const bottomPad = useDrawerScrollBottomPadding();
  const { gutter } = useResponsiveFrame();
  const { preference, setPreference } = useThemePreference();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader showBack title="Settings" subtitle="Appearance — applies to the current app session." />
      <View style={[styles.content, { paddingHorizontal: gutter, paddingBottom: bottomPad, maxWidth: Layout.maxContentWidth, alignSelf: 'center', width: '100%' }]}>
        <Text style={[styles.section, { color: colors.textSecondary }]}>Theme</Text>
        <Animated.View entering={FadeInDown.duration(500).springify()} style={[styles.card, Shadow.sm, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {OPTIONS.map((opt, idx) => {
            const active = preference === opt.key;
            return (
              <Animated.View key={opt.key} entering={FadeInDown.delay(100 + idx * 60).springify()}>
                <Pressable
                  onPress={() => {
                    Haptics.selectionAsync();
                    setPreference(opt.key);
                  }}
                  style={({ pressed }) => [
                    styles.row,
                    { backgroundColor: active ? colors.glow : 'transparent', transform: [{ scale: pressed ? 0.97 : 1 }] },
                  ]}
                >
                  <View style={[styles.iconCircle, { backgroundColor: active ? colors.glow : colors.backgroundSecondary }]}>
                    <Ionicons name={opt.icon} size={18} color={active ? colors.tint : colors.icon} />
                  </View>
                  <Text style={[styles.rowLabel, { color: colors.text, fontWeight: active ? '700' : '500' }]}>{opt.label}</Text>
                  {active ? (
                    <Animated.View entering={ZoomIn.springify().damping(12)}>
                      <Ionicons name="checkmark-circle" size={24} color={colors.tint} />
                    </Animated.View>
                  ) : <View style={{ width: 24 }} />}
                </Pressable>
              </Animated.View>
            );
          })}
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { paddingTop: 8, gap: 12 },
  section: { fontSize: 11, fontWeight: '800', letterSpacing: 0.8, textTransform: 'uppercase' },
  card: { borderRadius: Radius.md, borderWidth: 1, overflow: 'hidden' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 14,
    paddingVertical: 15,
    borderRadius: Radius.sm,
    marginHorizontal: 4,
    marginVertical: 2,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: { flex: 1, fontSize: 16 },
});
