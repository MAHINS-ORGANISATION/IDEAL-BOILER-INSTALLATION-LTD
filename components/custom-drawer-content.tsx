import { Ionicons } from '@expo/vector-icons';
import type { DrawerContentComponentProps } from '@react-navigation/drawer';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInLeft } from 'react-native-reanimated';

import { COMPANY } from '@/constants/company';
import { IMAGES } from '@/constants/catalog';
import { Fonts, Palette, Radius, Shadow } from '@/constants/theme';
import { useAppColors } from '@/hooks/use-app-colors';
import { useDrawerScrollBottomPadding } from '@/hooks/use-scroll-padding';
import { useProfile } from '@/context/profile-context';
import * as Haptics from 'expo-haptics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Item = {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  href: '/profile' | '/settings' | '/privacy' | '/app-info' | '/contact';
};

const ITEMS: Item[] = [
  { label: 'Profile', icon: 'person', href: '/profile' },
  { label: 'Settings', icon: 'settings', href: '/settings' },
  { label: 'Privacy policy', icon: 'shield-checkmark', href: '/privacy' },
  { label: 'App info', icon: 'information-circle', href: '/app-info' },
  { label: 'Contact', icon: 'chatbubble-ellipses', href: '/contact' },
];

export default function CustomDrawerContent(props: DrawerContentComponentProps) {
  const colors = useAppColors();
  const insets = useSafeAreaInsets();
  const scrollBottom = useDrawerScrollBottomPadding();
  const { profile } = useProfile();

  const go = (href: Item['href']) => {
    Haptics.selectionAsync();
    props.navigation.closeDrawer();
    router.push(href);
  };

  const goHome = () => {
    Haptics.selectionAsync();
    props.navigation.closeDrawer();
    router.push('/(drawer)/(tabs)' as const);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: Math.max(insets.top, 8), paddingBottom: scrollBottom },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroWrap}>
          <Image source={IMAGES.drawer} style={StyleSheet.absoluteFill} contentFit="cover" />
          <LinearGradient
            colors={['rgba(7,9,12,0.15)', 'rgba(7,9,12,0.92)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroInner}>
            <Animated.View entering={FadeInLeft.duration(500).springify()}>
              <Text style={[styles.brand, { fontFamily: Fonts?.display ?? undefined }]}>BoilerNest</Text>
            </Animated.View>
            <Text style={styles.company}>{COMPANY.legalName}</Text>
            <View style={[styles.pill, { borderColor: 'rgba(245,246,248,0.2)' }]}>
              <Text style={styles.pillText}>{COMPANY.tagline}</Text>
            </View>
          </View>
        </View>

        <Animated.View entering={FadeInDown.delay(100).springify()}>
          <Pressable
            onPress={goHome}
            style={({ pressed }) => [
              styles.homeRow,
              Shadow.sm,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                transform: [{ scale: pressed ? 0.97 : 1 }],
              },
            ]}
          >
            <Ionicons name="home" size={22} color={Palette.ocean} />
            <Text style={[styles.homeLabel, { color: colors.text }]}>Home</Text>
            <Ionicons name="chevron-forward" size={18} color={colors.icon} />
          </Pressable>
        </Animated.View>

        <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>Menu</Text>
        {ITEMS.map((item, idx) => (
          <Animated.View key={item.href} entering={FadeInDown.delay(180 + idx * 50).springify()}>
            <Pressable
              onPress={() => go(item.href)}
              style={({ pressed }) => [
                styles.item,
                Shadow.sm,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  transform: [{ scale: pressed ? 0.97 : 1 }],
                },
              ]}
            >
              <View style={[styles.iconCircle, { backgroundColor: colors.glow }]}>
                <Ionicons name={item.icon} size={20} color={colors.tint} />
              </View>
              <Text style={[styles.itemLabel, { color: colors.text }]}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={18} color={colors.icon} />
            </Pressable>
          </Animated.View>
        ))}

        <Animated.View entering={FadeInDown.delay(500).springify()}>
          <View style={[styles.footerCard, Shadow.sm, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Ionicons name="finger-print" size={20} color={colors.tint} style={{ marginBottom: 6 }} />
            <Text style={[styles.footerTitle, { color: colors.textSecondary }]}>Signed in as</Text>
            <Text style={[styles.footerName, { color: colors.text }]} numberOfLines={1}>
              {profile?.displayName?.trim() ? `${profile.emoji} ${profile.displayName}` : 'Guest — create a profile anytime'}
            </Text>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1 },
  heroWrap: {
    height: 180,
    marginBottom: 18,
    borderBottomLeftRadius: Radius.lg,
    borderBottomRightRadius: Radius.lg,
    overflow: 'hidden',
  },
  heroInner: {
    flex: 1,
    padding: 20,
    justifyContent: 'flex-end',
  },
  brand: {
    color: Palette.snow,
    fontSize: 30,
    letterSpacing: -0.6,
  },
  company: {
    color: 'rgba(245,246,248,0.8)',
    fontSize: 11,
    marginTop: 4,
    lineHeight: 15,
  },
  pill: {
    alignSelf: 'flex-start',
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: Radius.pill,
    borderWidth: 1,
  },
  pillText: { color: Palette.snow, fontSize: 11, fontWeight: '600' },
  homeRow: {
    marginHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  homeLabel: { flex: 1, fontSize: 16, fontWeight: '700' },
  sectionLabel: {
    marginHorizontal: 18,
    marginTop: 10,
    marginBottom: 10,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
  item: {
    marginHorizontal: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemLabel: { flex: 1, fontSize: 15, fontWeight: '600' },
  footerCard: {
    marginHorizontal: 14,
    marginTop: 14,
    padding: 16,
    borderRadius: Radius.md,
    borderWidth: 1,
  },
  footerTitle: { fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4, fontWeight: '700' },
  footerName: { fontSize: 14, fontWeight: '700' },
});
