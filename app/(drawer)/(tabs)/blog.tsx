import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/screen-header';
import { BLOG_POSTS } from '@/constants/catalog';
import { Layout } from '@/constants/layout';
import { Palette, Radius, Shadow } from '@/constants/theme';
import { useAppColors } from '@/hooks/use-app-colors';
import { useResponsiveFrame } from '@/hooks/use-responsive-frame';
import { useTabScrollBottomPadding } from '@/hooks/use-scroll-padding';

export default function BlogScreen() {
  const colors = useAppColors();
  const scrollBottom = useTabScrollBottomPadding();
  const { gutter } = useResponsiveFrame();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Blog" subtitle="Short reads — no tracking pixels." />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          {
            paddingBottom: scrollBottom,
            paddingHorizontal: gutter,
            paddingTop: 12,
            maxWidth: Layout.maxContentWidth,
            width: '100%',
            alignSelf: 'center',
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {BLOG_POSTS.map((post, idx) => (
          <Animated.View
            key={post.id}
            entering={FadeInUp.delay(80 + idx * 80).springify()}
            style={[styles.card, Shadow.sm, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Image source={post.image} style={styles.cover} contentFit="cover" />
            <View style={styles.content}>
              <View style={styles.top}>
                <View style={[styles.badge, { backgroundColor: colors.glow }]}>
                  <Ionicons name="time" size={13} color={colors.tint} />
                  <Text style={[styles.badgeText, { color: colors.tint }]}>{post.readMinutes} min</Text>
                </View>
                <View style={[styles.badge, { backgroundColor: `${Palette.ocean}12` }]}>
                  <Ionicons name="pricetag" size={13} color={Palette.oceanLight} />
                  <Text style={[styles.badgeText, { color: Palette.oceanLight }]}>{post.category}</Text>
                </View>
              </View>
              <Animated.View entering={FadeInDown.delay(200 + idx * 80).springify()}>
                <Text style={[styles.title, { color: colors.text }]}>{post.title}</Text>
              </Animated.View>
              <Text style={[styles.excerpt, { color: colors.textSecondary }]}>{post.excerpt}</Text>
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
              <Text style={[styles.details, { color: colors.textSecondary }]}>{post.details}</Text>
            </View>
          </Animated.View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1, gap: 14 },
  card: { borderRadius: Radius.lg, borderWidth: 1, overflow: 'hidden' },
  cover: { width: '100%', height: 180 },
  content: { padding: 18 },
  top: { flexDirection: 'row', justifyContent: 'flex-start', marginBottom: 12, gap: 8, flexWrap: 'wrap' },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: Radius.xs,
  },
  badgeText: { fontSize: 12, fontWeight: '700' },
  title: { fontSize: 19, fontWeight: '800', marginBottom: 10, letterSpacing: -0.3, lineHeight: 26 },
  excerpt: { fontSize: 14, lineHeight: 22 },
  divider: { height: StyleSheet.hairlineWidth, marginVertical: 14 },
  details: { fontSize: 14, lineHeight: 22 },
});
