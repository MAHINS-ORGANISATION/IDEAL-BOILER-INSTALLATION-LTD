import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useCallback, useRef, useState } from 'react';
import {
  Alert,
  FlatList,
  ListRenderItem,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import Animated, { FadeInDown, FadeInUp, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { COMPANY } from '@/constants/company';
import { Fonts, Palette, Radius, Shadow } from '@/constants/theme';
import * as Haptics from 'expo-haptics';

type Slide = {
  key: string;
  title: string;
  body: string;
  icon: keyof typeof Ionicons.glyphMap;
  gradient: [string, string];
  accent: string;
};

const SLIDES: Slide[] = [
  {
    key: '1',
    title: 'Comfort,\nengineered quietly',
    body: 'Heating and cooling installations planned around your home — clean workmanship, clear communication.',
    icon: 'snow',
    gradient: [Palette.ocean, Palette.oceanLight],
    accent: Palette.ice,
  },
  {
    key: '2',
    title: 'Professional\nrequests',
    body: 'Build an order with the services you need — no clutter, no pricing noise, just a crisp summary.',
    icon: 'document-text',
    gradient: [Palette.amberDark, Palette.amber],
    accent: Palette.amberLight,
  },
  {
    key: '3',
    title: 'Your profile\nstays private',
    body: 'Create a profile only if you want PDF summaries. Nothing is collected remotely — you are in control.',
    icon: 'shield-checkmark',
    gradient: [Palette.slate, Palette.charcoal],
    accent: Palette.gold,
  },
];

export default function OnboardingScreen() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const [page, setPage] = useState(0);
  const [saving, setSaving] = useState(false);
  const listRef = useRef<FlatList>(null);

  const onScroll = useCallback(
    (e: NativeSyntheticEvent<NativeScrollEvent>) => {
      const x = e.nativeEvent.contentOffset.x;
      const i = Math.round(x / width);
      setPage(i);
    },
    [width]
  );

  const finish = useCallback(async () => {
    if (saving) return;
    setSaving(true);
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace('/(drawer)/(tabs)');
    } catch {
      Alert.alert(
        'Unable to save onboarding state',
        'Please try again. If the problem persists, restart the app.'
      );
    } finally {
      setSaving(false);
    }
  }, [saving]);

  const next = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (page < SLIDES.length - 1) {
      listRef.current?.scrollToIndex({ index: page + 1, animated: true });
    } else {
      finish();
    }
  }, [page, finish]);

  const renderItem: ListRenderItem<Slide> = useCallback(({ item, index }) => {
    return (
      <View style={{ width, flex: 1 }}>
        <View style={styles.slide}>
          <Animated.View entering={ZoomIn.delay(index * 120).springify().damping(12)} style={[styles.iconContainer, Shadow.glow]}>
            <LinearGradient colors={item.gradient} style={styles.iconGradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
              <Ionicons name={item.icon} size={72} color={Palette.snow} />
            </LinearGradient>
          </Animated.View>

          <View style={styles.slideText}>
            <Animated.View entering={FadeInDown.delay(index * 150 + 150).springify()}>
              <Text style={[styles.kicker, { fontFamily: Fonts.display, color: item.accent }]}>BoilerNest</Text>
            </Animated.View>
            <Animated.View entering={FadeInUp.delay(index * 150 + 250).springify()}>
              <Text style={styles.title}>{item.title}</Text>
            </Animated.View>
            <Animated.View entering={FadeInUp.delay(index * 150 + 350).springify()}>
              <Text style={styles.body}>{item.body}</Text>
            </Animated.View>
          </View>
        </View>
      </View>
    );
  }, [width]);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]}>
      <View style={styles.topBar}>
        <Text style={styles.brandTiny}>{COMPANY.legalName}</Text>
        <Pressable
          onPress={finish}
          disabled={saving}
          hitSlop={8}
          style={({ pressed }) => [styles.skipBtn, pressed && { opacity: 0.8 }, saving && { opacity: 0.55 }]}
        >
          <Text style={styles.skipText}>Skip</Text>
        </Pressable>
      </View>
      <FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(i) => i.key}
        renderItem={renderItem}
        extraData={width}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        getItemLayout={(_, index) => ({ length: width, offset: width * index, index })}
        onScrollToIndexFailed={({ index }) => {
          listRef.current?.scrollToOffset({ offset: width * index, animated: true });
        }}
      />
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) + 8 }]}>
        <View style={styles.dots}>
          {SLIDES.map((s, i) => (
            <View
              key={s.key}
              style={[styles.dot, i === page ? [styles.dotOn, { backgroundColor: SLIDES[page]?.accent ?? Palette.amber }] : styles.dotOff]}
            />
          ))}
        </View>
        <Animated.View entering={FadeInUp.delay(600).springify()}>
          <Pressable
            onPress={next}
            disabled={saving}
            style={({ pressed }) => [styles.cta, Shadow.glow, { transform: [{ scale: pressed ? 0.97 : 1 }] }, saving && { opacity: 0.6 }]}
          >
            <LinearGradient colors={[Palette.amber, Palette.amberDark]} style={styles.ctaGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
              <Text style={styles.ctaText}>{page < SLIDES.length - 1 ? 'Continue' : 'Enter BoilerNest'}</Text>
              <Ionicons name="arrow-forward" size={20} color={Palette.snow} />
            </LinearGradient>
          </Pressable>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: Palette.obsidian },
  topBar: {
    paddingHorizontal: 22,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandTiny: { color: Palette.paperMuted, fontSize: 10, letterSpacing: 0.6, textTransform: 'uppercase', fontWeight: '600' },
  skipBtn: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: Radius.pill, backgroundColor: 'rgba(255,255,255,0.07)' },
  skipText: { color: Palette.paperMuted, fontSize: 12, fontWeight: '700' },
  slide: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 28 },
  iconContainer: {
    width: 180,
    height: 180,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    marginBottom: 64,
  },
  iconGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  slideText: { width: '100%', alignItems: 'center' },
  kicker: { fontSize: 24, marginBottom: 14, letterSpacing: 1 },
  title: { color: Palette.snow, fontSize: 38, fontWeight: '800', letterSpacing: -0.8, marginBottom: 18, textAlign: 'center', lineHeight: 44 },
  body: { color: Palette.paperMuted, fontSize: 16, lineHeight: 26, textAlign: 'center', paddingHorizontal: 12 },
  footer: { paddingHorizontal: 28, gap: 24 },
  dots: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  dot: { height: 6, borderRadius: Radius.pill },
  dotOn: { width: 36 },
  dotOff: { width: 8, backgroundColor: Palette.slate },
  cta: { borderRadius: Radius.md, overflow: 'hidden' },
  ctaGrad: { paddingVertical: 19, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  ctaText: { color: Palette.snow, fontSize: 18, fontWeight: '800' },
});
