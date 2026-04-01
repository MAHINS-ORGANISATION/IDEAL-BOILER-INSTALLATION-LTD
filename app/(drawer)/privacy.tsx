import { Ionicons } from '@expo/vector-icons';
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

const ICONS: (keyof typeof Ionicons.glyphMap)[] = [
  'lock-closed',
  'analytics',
  'phone-portrait',
  'document-text',
  'apps',
];

const BULLETS = [
  'BoilerNest does not request runtime permissions for normal use — no camera, microphone, contacts, location, or media-library prompts.',
  'We do not run analytics, advertising IDs, or background tracking, and we do not collect data on remote servers.',
  'Optional profile and order details are used only during the current app session and are not uploaded to us.',
  'PDFs are generated on-device. If you share a PDF, that uses the system share sheet — you decide where it goes.',
  'Email and web links open your existing apps; the app does not embed trackers or third-party SDKs for data collection.',
];

export default function PrivacyScreen() {
  const colors = useAppColors();
  const scrollBottom = useDrawerScrollBottomPadding();
  const { gutter } = useResponsiveFrame();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader showBack title="Privacy policy" subtitle="In-app summary — minimal by design." />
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
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeInDown.duration(500).springify()}>
          <Text style={[styles.meta, { color: colors.textSecondary }]}>
            {COMPANY.legalName} — last updated April 2026
          </Text>
        </Animated.View>
        {BULLETS.map((b, idx) => (
          <Animated.View key={b} entering={FadeInUp.delay(80 + idx * 60).springify()}>
            <View style={[styles.card, Shadow.sm, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <View style={[styles.bulletIcon, { backgroundColor: colors.glow }]}>
                <Ionicons name={ICONS[idx] ?? 'shield-checkmark'} size={18} color={colors.tint} />
              </View>
              <Text style={[styles.p, { color: colors.text }]}>{b}</Text>
            </View>
          </Animated.View>
        ))}
        <Animated.View entering={FadeInUp.delay(500).springify()}>
          <Text style={[styles.footer, { color: colors.textSecondary }]}>
            This screen is a concise, in-app overview. If you need a standalone legal document for your records, request it
            from our team via the Contact page.
          </Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1, gap: 12 },
  meta: { fontSize: 12, marginBottom: 4, fontWeight: '600' },
  card: { borderRadius: Radius.md, borderWidth: 1, padding: 18, flexDirection: 'row', alignItems: 'flex-start', gap: 14 },
  bulletIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginTop: 2 },
  p: { flex: 1, fontSize: 14, lineHeight: 22 },
  footer: { fontSize: 12, lineHeight: 19, marginTop: 6, textAlign: 'center' },
});
