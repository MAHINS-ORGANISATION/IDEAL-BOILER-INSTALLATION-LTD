import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInDown, FadeInUp, ZoomIn } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/screen-header';
import { PROJECT_SHOWCASE } from '@/constants/catalog';
import { Layout } from '@/constants/layout';
import { Palette, Radius, Shadow } from '@/constants/theme';
import { useAppColors } from '@/hooks/use-app-colors';
import { useResponsiveFrame } from '@/hooks/use-responsive-frame';
import { useTabScrollBottomPadding } from '@/hooks/use-scroll-padding';

export default function ProjectsScreen() {
  const colors = useAppColors();
  const scrollBottom = useTabScrollBottomPadding();
  const { gutter } = useResponsiveFrame();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Projects" subtitle="A glimpse of recent comfort upgrades." />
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
        {PROJECT_SHOWCASE.map((p, idx) => (
          <Animated.View
            key={p.id}
            entering={FadeInUp.delay(80 + idx * 70).springify()}
            style={[styles.card, Shadow.md, { borderColor: colors.border, backgroundColor: colors.card }]}
          >
            <View style={styles.imageBox}>
              <Image source={p.image} style={StyleSheet.absoluteFill} contentFit="cover" />
              <LinearGradient colors={['transparent', 'rgba(7,9,12,0.92)']} style={StyleSheet.absoluteFill} />
              <View style={styles.caption}>
                <Animated.View entering={ZoomIn.delay(200 + idx * 70).springify().damping(12)}>
                  <View style={[styles.locationBadge, { backgroundColor: 'rgba(255,255,255,0.12)' }]}>
                    <Ionicons name="location" size={12} color={Palette.amberLight} />
                    <Text style={styles.locationText}>{p.location}</Text>
                  </View>
                </Animated.View>
                <Animated.View entering={FadeInDown.delay(300 + idx * 70).springify()}>
                  <Text style={styles.title}>{p.title}</Text>
                  <Text style={styles.sub}>{p.caption}</Text>
                </Animated.View>
              </View>
            </View>
            <View style={styles.details}>
              <View style={styles.metaRow}>
                <View style={[styles.metaPill, { backgroundColor: colors.glow }]}>
                  <Ionicons name="location" size={12} color={colors.tint} />
                  <Text style={[styles.metaText, { color: colors.tint }]}>{p.location}</Text>
                </View>
                <View style={[styles.metaPill, { backgroundColor: `${Palette.ocean}12` }]}>
                  <Ionicons name="calendar" size={12} color={Palette.oceanLight} />
                  <Text style={[styles.metaText, { color: Palette.oceanLight }]}>{p.duration}</Text>
                </View>
              </View>
              <View style={styles.highlightWrap}>
                {p.highlights.map((h: string, hIdx: number) => (
                  <Animated.View key={h} entering={FadeInDown.delay(400 + idx * 70 + hIdx * 40).springify()}>
                    <View style={[styles.highlight, { borderColor: colors.border, backgroundColor: colors.backgroundSecondary }]}>
                      <Ionicons name="checkmark-circle" size={14} color={colors.tint} />
                      <Text style={[styles.highlightText, { color: colors.text }]}>{h}</Text>
                    </View>
                  </Animated.View>
                ))}
              </View>
            </View>
          </Animated.View>
        ))}
        <Animated.View entering={FadeInUp.delay(500).springify()}>
          <Text style={[styles.footnote, { color: colors.textSecondary }]}>
            Imagery is representative of project types — each installation is unique.
          </Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1, gap: 14 },
  card: {
    borderRadius: Radius.lg,
    overflow: 'hidden',
    borderWidth: 1,
  },
  imageBox: { height: 240, justifyContent: 'flex-end' },
  caption: { padding: 20, gap: 8 },
  locationBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10, paddingVertical: 5, borderRadius: Radius.pill, alignSelf: 'flex-start' },
  locationText: { color: 'rgba(255,255,255,0.85)', fontSize: 11, fontWeight: '700' },
  title: { color: Palette.snow, fontSize: 19, fontWeight: '800', letterSpacing: -0.3 },
  sub: { color: 'rgba(245,246,248,0.7)', marginTop: 2, fontSize: 13, lineHeight: 19 },
  details: { padding: 18, gap: 14 },
  metaRow: { flexDirection: 'row', gap: 8 },
  metaPill: { flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: Radius.xs, paddingHorizontal: 10, paddingVertical: 6 },
  metaText: { fontSize: 12, fontWeight: '700' },
  highlightWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  highlight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderRadius: Radius.pill,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  highlightText: { fontSize: 12, fontWeight: '600' },
  footnote: { fontSize: 12, lineHeight: 17, marginTop: 4, textAlign: 'center' },
});
