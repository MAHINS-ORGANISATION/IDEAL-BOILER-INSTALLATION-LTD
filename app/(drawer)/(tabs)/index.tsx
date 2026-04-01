import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, {
  FadeInDown,
  FadeInLeft,
  FadeInRight,
  FadeInUp,
  ZoomIn,
} from 'react-native-reanimated';

import { ScreenHeader } from '@/components/screen-header';
import { COMPANY } from '@/constants/company';
import { BLOG_POSTS, CATEGORIES, IMAGES } from '@/constants/catalog';
import { Layout } from '@/constants/layout';
import { Fonts, Palette, Radius, Shadow } from '@/constants/theme';
import { useAppColors } from '@/hooks/use-app-colors';
import { useResponsiveFrame } from '@/hooks/use-responsive-frame';
import { useTabScrollBottomPadding } from '@/hooks/use-scroll-padding';

export default function HomeScreen() {
  const colors = useAppColors();
  const scrollBottom = useTabScrollBottomPadding();
  const { gutter, heroMinHeight } = useResponsiveFrame();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="BoilerNest" subtitle={COMPANY.tagline} />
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

        {/* HERO */}
        <Animated.View
          entering={FadeInDown.duration(700).springify()}
          style={[styles.heroCard, Shadow.lg, { minHeight: heroMinHeight }]}
        >
          <Image source={IMAGES.hero} style={StyleSheet.absoluteFill} contentFit="cover" />
          <LinearGradient
            colors={['transparent', 'rgba(7,9,12,0.55)', 'rgba(7,9,12,0.92)']}
            locations={[0, 0.45, 1]}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroInner}>
            <Animated.View entering={ZoomIn.delay(200).springify().damping(14)}>
              <View style={[styles.badge, { backgroundColor: Palette.ocean }]}>
                <Ionicons name="shield-checkmark" size={13} color={Palette.snow} />
                <Text style={styles.badgeText}>Gas Safe Registered</Text>
              </View>
            </Animated.View>
            <Animated.View entering={FadeInLeft.delay(300).springify()}>
              <Text style={[styles.heroTitle, { fontFamily: Fonts.display }]}>Warm winters.{'\n'}Cool summers.</Text>
            </Animated.View>
            <Animated.View entering={FadeInUp.delay(450).springify()}>
              <Text style={styles.heroSub}>
                {COMPANY.legalName} — heating and air-conditioning installations with meticulous detail.
              </Text>
            </Animated.View>
            <Animated.View entering={FadeInUp.delay(550).springify()} style={styles.heroActions}>
              <Pressable
                onPress={() => router.push('/(drawer)/(tabs)/order')}
                style={({ pressed }) => [styles.primaryBtn, { opacity: pressed ? 0.9 : 1 }]}
              >
                <LinearGradient colors={[Palette.amber, Palette.amberDark]} style={styles.primaryGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                  <Ionicons name="flash" size={18} color={Palette.snow} />
                  <Text style={styles.primaryText}>Start an order</Text>
                </LinearGradient>
              </Pressable>
              <Pressable
                onPress={() => router.push('/(drawer)/(tabs)/services')}
                style={({ pressed }) => [
                  styles.secondaryBtn,
                  { borderColor: 'rgba(255,255,255,0.18)', opacity: pressed ? 0.85 : 1 },
                ]}
              >
                <Text style={styles.secondaryText}>Browse services</Text>
              </Pressable>
            </Animated.View>
          </View>
        </Animated.View>

        {/* QUICK ACTIONS */}
        <Animated.View entering={FadeInUp.delay(200).springify()} style={styles.quickActionsContainer}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            {([
              { label: 'Services', icon: 'construct' as const, route: '/(drawer)/(tabs)/services', tint: Palette.amber },
              { label: 'My Profile', icon: 'person' as const, route: '/(drawer)/profile', tint: Palette.oceanLight },
              { label: 'Projects', icon: 'layers' as const, route: '/(drawer)/(tabs)/projects', tint: Palette.gold },
              { label: 'Contact', icon: 'chatbubble-ellipses' as const, route: '/contact', tint: Palette.ice },
            ] as const).map((action, idx) => (
              <Animated.View key={action.label} entering={ZoomIn.delay(300 + idx * 80).springify().damping(12)}>
                <Pressable
                  onPress={() => router.push(action.route as any)}
                  style={({ pressed }) => [
                    styles.quickActionBox,
                    Shadow.sm,
                    { backgroundColor: colors.card, borderColor: colors.border, transform: [{ scale: pressed ? 0.95 : 1 }] },
                  ]}
                >
                  <View style={[styles.qaIconWrap, { backgroundColor: `${action.tint}18` }]}>
                    <Ionicons name={action.icon} size={24} color={action.tint} />
                  </View>
                  <Text style={[styles.qaLabel, { color: colors.text }]}>{action.label}</Text>
                </Pressable>
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        {/* FEATURED SERVICES */}
        <Animated.View entering={FadeInUp.delay(350).springify()} style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Featured Services</Text>
            <Pressable onPress={() => router.push('/(drawer)/(tabs)/services')} hitSlop={8}>
              <Text style={[styles.seeAll, { color: colors.tint }]}>See all</Text>
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
            {CATEGORIES.map((cat, idx) => (
              <Animated.View key={cat.id} entering={FadeInRight.delay(400 + idx * 100).springify()}>
                <Pressable
                  onPress={() => router.push('/(drawer)/(tabs)/services')}
                  style={({ pressed }) => [styles.featuredServiceCard, Shadow.md, { transform: [{ scale: pressed ? 0.96 : 1 }] }]}
                >
                  <Image source={cat.image} style={StyleSheet.absoluteFill} contentFit="cover" />
                  <LinearGradient colors={['transparent', 'rgba(7,9,12,0.92)']} style={StyleSheet.absoluteFill} />
                  <View style={styles.featuredServiceContent}>
                    <View style={[styles.fsCatBadge, { backgroundColor: `${Palette.amber}28` }]}>
                      <Ionicons name={cat.icon as any} size={14} color={Palette.amberLight} />
                    </View>
                    <Text style={styles.fsTitle}>{cat.title}</Text>
                    <Text style={styles.fsSub} numberOfLines={2}>{cat.subtitle}</Text>
                  </View>
                </Pressable>
              </Animated.View>
            ))}
          </ScrollView>
        </Animated.View>

        {/* INSIGHTS */}
        <Animated.View entering={FadeInUp.delay(500).springify()} style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Insights & Tips</Text>
            <Pressable onPress={() => router.push('/(drawer)/(tabs)/blog')} hitSlop={8}>
              <Text style={[styles.seeAll, { color: colors.tint }]}>Read blog</Text>
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalScroll}>
            {BLOG_POSTS.map((post, idx) => (
              <Animated.View
                key={post.id}
                entering={FadeInRight.delay(550 + idx * 100).springify()}
                style={[styles.blogCard, Shadow.sm, { backgroundColor: colors.card, borderColor: colors.border }]}
              >
                <Image source={post.image} style={styles.blogThumb} contentFit="cover" />
                <View style={styles.blogMeta}>
                  <View style={[styles.blogBadge, { backgroundColor: colors.glow }]}>
                    <Ionicons name="time" size={12} color={colors.tint} />
                    <Text style={[styles.blogBadgeText, { color: colors.tint }]}>{post.readMinutes} min</Text>
                  </View>
                  <View style={[styles.blogBadge, { backgroundColor: `${Palette.ocean}15` }]}>
                    <Ionicons name="pricetag" size={12} color={Palette.oceanLight} />
                    <Text style={[styles.blogBadgeText, { color: Palette.oceanLight }]}>{post.category}</Text>
                  </View>
                </View>
                <Text style={[styles.blogTitle, { color: colors.text }]} numberOfLines={2}>{post.title}</Text>
                <Text style={[styles.blogExcerpt, { color: colors.textSecondary }]} numberOfLines={3}>{post.excerpt}</Text>
              </Animated.View>
            ))}
          </ScrollView>
        </Animated.View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1 },
  heroCard: {
    borderRadius: Radius.lg,
    overflow: 'hidden',
    marginBottom: 28,
  },
  heroInner: { flex: 1, padding: 26, justifyContent: 'flex-end', gap: 14 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radius.pill,
    alignSelf: 'flex-start',
  },
  badgeText: { color: Palette.snow, fontSize: 11, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.8 },
  heroTitle: { color: Palette.snow, fontSize: 36, letterSpacing: -0.8, lineHeight: 42 },
  heroSub: { color: 'rgba(255,255,255,0.75)', fontSize: 14, lineHeight: 22 },
  heroActions: { flexDirection: 'row', gap: 12, marginTop: 4 },
  primaryBtn: { flex: 1, borderRadius: Radius.md, overflow: 'hidden' },
  primaryGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
  },
  primaryText: { color: Palette.snow, fontSize: 15, fontWeight: '800' },
  secondaryBtn: {
    flex: 1,
    borderWidth: 1,
    borderRadius: Radius.md,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  secondaryText: { color: Palette.snow, fontWeight: '700', fontSize: 15 },

  sectionContainer: { marginTop: 4, marginBottom: 28 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 },
  sectionTitle: { fontSize: 21, fontWeight: '800', letterSpacing: -0.5 },
  seeAll: { fontSize: 14, fontWeight: '700' },

  quickActionsContainer: { marginBottom: 36 },
  quickActionsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 18 },
  quickActionBox: {
    flexGrow: 1,
    flexBasis: '47%',
    minWidth: 136,
    maxWidth: 220,
    padding: 18,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
  },
  qaIconWrap: { width: 52, height: 52, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  qaLabel: { fontSize: 14, fontWeight: '700' },

  horizontalScroll: { gap: 16 },

  featuredServiceCard: {
    width: 270,
    height: 170,
    borderRadius: Radius.lg,
    overflow: 'hidden',
  },
  featuredServiceContent: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 18,
  },
  fsCatBadge: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  fsTitle: { color: Palette.snow, fontSize: 18, fontWeight: '800', marginBottom: 4, letterSpacing: -0.3 },
  fsSub: { color: 'rgba(255,255,255,0.65)', fontSize: 13, lineHeight: 18 },

  blogCard: {
    width: 260,
    borderRadius: Radius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  blogThumb: { width: '100%', height: 120, borderTopLeftRadius: Radius.lg, borderTopRightRadius: Radius.lg },
  blogMeta: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingTop: 14 },
  blogBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radius.xs },
  blogBadgeText: { fontSize: 11, fontWeight: '700' },
  blogTitle: { fontSize: 16, fontWeight: '800', marginTop: 10, paddingHorizontal: 16, lineHeight: 22, letterSpacing: -0.2 },
  blogExcerpt: { fontSize: 13, lineHeight: 19, paddingHorizontal: 16, paddingBottom: 16, marginTop: 6 },
});
