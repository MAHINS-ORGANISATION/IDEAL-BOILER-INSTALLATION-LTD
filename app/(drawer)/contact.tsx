import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/screen-header';
import { COMPANY } from '@/constants/company';
import { Layout } from '@/constants/layout';
import { Radius, Shadow } from '@/constants/theme';
import { useAppColors } from '@/hooks/use-app-colors';
import { useResponsiveFrame } from '@/hooks/use-responsive-frame';
import { useDrawerScrollBottomPadding } from '@/hooks/use-scroll-padding';
import * as Haptics from 'expo-haptics';

export default function ContactScreen() {
  const colors = useAppColors();
  const scrollBottom = useDrawerScrollBottomPadding();
  const { gutter } = useResponsiveFrame();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const mail = () => {
    Haptics.selectionAsync();
    Linking.openURL(`mailto:${COMPANY.email}`);
  };

  const faqs = [
    {
      q: 'How do I place an order request?',
      a: 'Open the Order tab, choose your services, and confirm. A PDF summary is generated and you can save/share it immediately.',
    },
    {
      q: 'Do you show pricing in the app?',
      a: 'No. The app focuses on scope and requirements. Final pricing is handled directly after reviewing your request.',
    },
    {
      q: 'Do I need a profile to generate a PDF?',
      a: 'Yes. You need a profile in the current app session so the PDF can include your contact details and order summary.',
    },
    {
      q: 'Does the app collect personal data?',
      a: 'Nothing is sent to our servers. Optional details you enter are used only in the current app session.',
    },
  ];

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title="Contact"
        subtitle="Talk to a human — we respond quickly on working days."
        showBack
      />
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
        <Animated.View entering={FadeInDown.duration(500).springify()} style={[styles.hero, Shadow.sm, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.heroIcon, { backgroundColor: colors.glow }]}>
            <Ionicons name="chatbubbles" size={24} color={colors.tint} />
          </View>
          <Text style={[styles.lead, { color: colors.text }]}>
            After you generate an order PDF, this is the best place to continue the conversation.
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(80).springify()} style={[styles.card, Shadow.sm, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Row icon="mail" title="Email" value={COMPANY.email} onPress={mail} colors={colors} />
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(160).springify()} style={[styles.card, Shadow.sm, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.blockTitle, { color: colors.textSecondary }]}>FAQ</Text>
          {faqs.map((faq, idx) => {
            const open = openFaq === idx;
            return (
              <View key={faq.q}>
                <Pressable
                  onPress={() => {
                    Haptics.selectionAsync();
                    setOpenFaq(open ? null : idx);
                  }}
                  style={({ pressed }) => [styles.faqRow, { transform: [{ scale: pressed ? 0.98 : 1 }] }]}
                >
                  <Text style={[styles.faqQ, { color: colors.text }]}>{faq.q}</Text>
                  <View style={[styles.faqChevron, { backgroundColor: open ? colors.glow : colors.backgroundSecondary }]}>
                    <Ionicons
                      name={open ? 'chevron-up' : 'chevron-down'}
                      size={16}
                      color={open ? colors.tint : colors.icon}
                    />
                  </View>
                </Pressable>
                {open ? (
                  <Animated.View entering={FadeInUp.duration(300).springify()}>
                    <Text style={[styles.faqA, { color: colors.textSecondary }]}>{faq.a}</Text>
                  </Animated.View>
                ) : null}
                {idx !== faqs.length - 1 ? <View style={[styles.divider, { backgroundColor: colors.border }]} /> : null}
              </View>
            );
          })}
        </Animated.View>
      </ScrollView>
    </View>
  );
}

function Row({
  icon,
  title,
  value,
  onPress,
  colors,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value: string;
  onPress: () => void;
  colors: ReturnType<typeof useAppColors>;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.row, { transform: [{ scale: pressed ? 0.97 : 1 }] }]}>
      <View style={[styles.iconCircle, { backgroundColor: colors.glow }]}>
        <Ionicons name={icon} size={20} color={colors.tint} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.rTitle, { color: colors.textSecondary }]}>{title}</Text>
        <Text style={[styles.rValue, { color: colors.text }]}>{value}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.icon} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1, gap: 14 },
  hero: { borderRadius: Radius.md, borderWidth: 1, padding: 18, flexDirection: 'row', alignItems: 'center', gap: 14 },
  heroIcon: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  lead: { flex: 1, fontSize: 14, lineHeight: 21 },
  card: { borderRadius: Radius.md, borderWidth: 1, padding: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14 },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rTitle: { fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: '800' },
  rValue: { fontSize: 14, fontWeight: '700', marginTop: 2 },
  divider: { height: StyleSheet.hairlineWidth, marginLeft: 14, marginRight: 14 },
  blockTitle: { fontSize: 11, letterSpacing: 0.6, textTransform: 'uppercase', fontWeight: '800', paddingHorizontal: 14, paddingTop: 14 },
  faqRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingHorizontal: 14, paddingVertical: 14 },
  faqQ: { flex: 1, fontSize: 14, fontWeight: '700', lineHeight: 20 },
  faqChevron: { width: 30, height: 30, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  faqA: { fontSize: 14, lineHeight: 21, paddingHorizontal: 14, paddingBottom: 14 },
});
