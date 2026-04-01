import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/screen-header';
import { CATALOG_ITEMS, CATEGORIES, type CatalogCategory } from '@/constants/catalog';
import { Layout } from '@/constants/layout';
import { Palette, Radius, Shadow } from '@/constants/theme';
import { useAppColors } from '@/hooks/use-app-colors';
import { useResponsiveFrame } from '@/hooks/use-responsive-frame';
import { useTabScrollBottomPadding } from '@/hooks/use-scroll-padding';

export default function ServicesScreen() {
  const colors = useAppColors();
  const scrollBottom = useTabScrollBottomPadding();
  const { gutter } = useResponsiveFrame();
  const [active, setActive] = useState<string>(CATEGORIES[0]?.id ?? 'heat');

  const items = useMemo(() => CATALOG_ITEMS.filter((i) => i.categoryId === active), [active]);
  const activeCat = useMemo(() => CATEGORIES.find((c) => c.id === active), [active]);

  const categoryIcon = (catId: string): string => {
    if (catId === 'heat') return 'flame';
    if (catId === 'cool') return 'snow';
    return 'shield-checkmark';
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Services & products" subtitle="Curated scopes — discuss details with our team." />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          {
            paddingBottom: scrollBottom,
            paddingHorizontal: gutter,
            paddingTop: 4,
            maxWidth: Layout.maxContentWidth,
            width: '100%',
            alignSelf: 'center',
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View entering={FadeInDown.duration(500).springify()} style={[styles.introCard, Shadow.sm, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.introTitle, { color: colors.text }]}>Precision comfort services</Text>
          <Text style={[styles.introBody, { color: colors.textSecondary }]}>
            Explore premium installation and care scopes. Tap any service to view details and add it to your professional order request.
          </Text>
          <View style={styles.introPills}>
            <View style={[styles.introPill, { backgroundColor: colors.glow }]}>
              <Ionicons name="shield-checkmark" size={13} color={colors.tint} />
              <Text style={[styles.introPillText, { color: colors.tint }]}>Certified engineers</Text>
            </View>
            <View style={[styles.introPill, { backgroundColor: `${Palette.ocean}15` }]}>
              <Ionicons name="document-text" size={13} color={Palette.oceanLight} />
              <Text style={[styles.introPillText, { color: Palette.oceanLight }]}>Clear handover docs</Text>
            </View>
          </View>
        </Animated.View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={[styles.chips, { paddingHorizontal: 0 }]}>
          {CATEGORIES.map((c: CatalogCategory, idx) => {
            const on = c.id === active;
            return (
              <Animated.View key={c.id} entering={FadeInDown.delay(100 + idx * 60).springify()}>
                <Pressable
                  onPress={() => setActive(c.id)}
                  style={({ pressed }) => [
                    styles.chip,
                    {
                      borderColor: on ? colors.tint : colors.border,
                      backgroundColor: on ? colors.glow : colors.card,
                      transform: [{ scale: pressed ? 0.95 : 1 }],
                    },
                  ]}
                >
                  <Ionicons name={c.icon as any} size={16} color={on ? colors.tint : colors.textSecondary} />
                  <Text style={[styles.chipText, { color: on ? colors.tint : colors.text }]}>{c.title}</Text>
                </Pressable>
              </Animated.View>
            );
          })}
        </ScrollView>

        {activeCat && (
          <Animated.View entering={FadeInUp.duration(500).springify()} style={[styles.catHero, Shadow.md]}>
            <Image source={activeCat.image} style={StyleSheet.absoluteFill} contentFit="cover" />
            <LinearGradient colors={['rgba(7,9,12,0.05)', 'rgba(7,9,12,0.88)']} style={StyleSheet.absoluteFill} />
            <View style={styles.catContent}>
              <View style={[styles.catIcon, { backgroundColor: `${Palette.amber}30` }]}>
                <Ionicons name={categoryIcon(activeCat.id) as any} size={22} color={Palette.amberLight} />
              </View>
              <Text style={styles.catTitle}>{activeCat.title}</Text>
              <Text style={styles.catSub}>{activeCat.subtitle}</Text>
            </View>
          </Animated.View>
        )}

        {items.map((it, idx) => (
          <Animated.View key={it.id} entering={FadeInUp.delay(60 + idx * 45).springify()}>
            <Pressable
              onPress={() => router.push(`/(drawer)/(tabs)/services/${it.id}` as any)}
              style={({ pressed }) => [
                styles.card,
                Shadow.sm,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  transform: [{ scale: pressed ? 0.97 : 1 }],
                },
              ]}
            >
              <View style={[styles.iconBox, { backgroundColor: colors.glow }]}>
                <Ionicons name={categoryIcon(it.categoryId) as any} size={22} color={colors.tint} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.itemTitle, { color: colors.text }]}>{it.name}</Text>
                <Text style={[styles.itemDesc, { color: colors.textSecondary }]} numberOfLines={2}>{it.description}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.icon} />
            </Pressable>
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1 },
  introCard: {
    marginBottom: 14,
    borderRadius: Radius.md,
    borderWidth: 1,
    padding: 18,
    gap: 12,
  },
  introTitle: { fontSize: 18, fontWeight: '800', letterSpacing: -0.3 },
  introBody: { fontSize: 14, lineHeight: 20 },
  introPills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  introPill: { flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: Radius.pill, paddingHorizontal: 12, paddingVertical: 7 },
  introPillText: { fontSize: 12, fontWeight: '700' },
  chips: { gap: 10, paddingBottom: 14 },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: Radius.pill,
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  chipText: { fontWeight: '700', fontSize: 13 },
  catHero: {
    borderRadius: Radius.lg,
    overflow: 'hidden',
    minHeight: 140,
    marginBottom: 16,
    justifyContent: 'flex-end',
  },
  catContent: { padding: 20 },
  catIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  catTitle: { color: Palette.snow, fontSize: 20, fontWeight: '800', letterSpacing: -0.3 },
  catSub: { color: 'rgba(245,246,248,0.7)', marginTop: 4, fontSize: 13 },
  card: {
    marginBottom: 12,
    padding: 16,
    borderRadius: Radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemTitle: { fontSize: 16, fontWeight: '700', marginBottom: 4, letterSpacing: -0.2 },
  itemDesc: { fontSize: 13, lineHeight: 19 },
});
