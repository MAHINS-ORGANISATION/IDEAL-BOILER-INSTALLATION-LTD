import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/screen-header';
import { COMPANY } from '@/constants/company';
import { Layout } from '@/constants/layout';
import { Radius, Shadow } from '@/constants/theme';
import { useAppColors } from '@/hooks/use-app-colors';
import { useResponsiveFrame } from '@/hooks/use-responsive-frame';
import { useDrawerScrollBottomPadding } from '@/hooks/use-scroll-padding';

const INFO_ROWS: { label: string; key: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { label: 'App', key: 'BoilerNest', icon: 'sparkles' },
  { label: 'Company', key: COMPANY.legalName, icon: 'business' },
  { label: 'Support email', key: COMPANY.email, icon: 'mail' },
];

export default function AppInfoScreen() {
  const colors = useAppColors();
  const scrollBottom = useDrawerScrollBottomPadding();
  const { gutter } = useResponsiveFrame();
  const version = Constants.expoConfig?.version ?? Constants.nativeAppVersion ?? '1.0.0';

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader showBack title="App info" subtitle="BoilerNest by IDEAL BOILER INSTALLATION LTD" />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          {
            paddingBottom: scrollBottom,
            paddingHorizontal: gutter,
            paddingTop: 8,
            maxWidth: Layout.maxContentWidth,
            width: '100%',
            alignSelf: 'center',
          },
        ]}
      >
        <Animated.View entering={FadeInDown.duration(500).springify()} style={[styles.card, Shadow.sm, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {INFO_ROWS.map((row, idx) => (
            <Animated.View key={row.label} entering={FadeInUp.delay(100 + idx * 60).springify()}>
              <View style={styles.row}>
                <View style={[styles.rowIcon, { backgroundColor: colors.glow }]}>
                  <Ionicons name={row.icon} size={18} color={colors.tint} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.label, { color: colors.textSecondary }]}>{row.label}</Text>
                  <Text style={[styles.value, { color: colors.text }]}>{row.key}</Text>
                </View>
              </View>
            </Animated.View>
          ))}
          <Animated.View entering={FadeInUp.delay(280).springify()}>
            <View style={styles.row}>
              <View style={[styles.rowIcon, { backgroundColor: colors.glow }]}>
                <Ionicons name="code-slash" size={18} color={colors.tint} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.label, { color: colors.textSecondary }]}>Version</Text>
                <Text style={[styles.value, { color: colors.text }]}>{String(version)}</Text>
              </View>
            </View>
          </Animated.View>
        </Animated.View>
        <Animated.View entering={FadeInUp.delay(400).springify()}>
          <Text style={[styles.note, { color: colors.textSecondary }]}>
            Typography: DM Sans & DM Serif Display (Google Fonts), loaded locally with the app bundle. No runtime permissions are
            required for core use; the app does not collect or transmit your information to our servers (see Privacy policy).
          </Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1, gap: 14 },
  card: { borderRadius: Radius.md, borderWidth: 1, padding: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 12, paddingHorizontal: 10 },
  rowIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: '800' },
  value: { fontSize: 15, lineHeight: 21, fontWeight: '600', marginTop: 2 },
  note: { fontSize: 12, lineHeight: 19, textAlign: 'center' },
});
