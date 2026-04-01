import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import Animated, { FadeInDown, FadeInUp, ZoomIn } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/screen-header';
import { CATALOG_ITEMS, CATEGORIES } from '@/constants/catalog';
import { Layout } from '@/constants/layout';
import { Fonts, Palette, Radius, Shadow } from '@/constants/theme';
import { useCart } from '@/context/cart-context';
import { useAppColors } from '@/hooks/use-app-colors';
import { useResponsiveFrame } from '@/hooks/use-responsive-frame';
import { useTabScrollBottomPadding } from '@/hooks/use-scroll-padding';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import * as Haptics from 'expo-haptics';

export default function ItemDetailsScreen() {
  const colors = useAppColors();
  const scrollBottom = useTabScrollBottomPadding();
  const { gutter } = useResponsiveFrame();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { qty, addOne } = useCart();

  const item = useMemo(() => CATALOG_ITEMS.find((i) => i.id === id), [id]);
  const category = useMemo(() => CATEGORIES.find((c) => c.id === item?.categoryId), [item]);

  if (!item || !category) {
    return (
      <View style={[styles.root, { backgroundColor: colors.background, justifyContent: 'center', alignItems: 'center' }]}>
        <Ionicons name="alert-circle-outline" size={48} color={colors.textSecondary} />
        <Text style={{ color: colors.text, marginTop: 12, fontSize: 16, fontWeight: '600' }}>Item not found</Text>
      </View>
    );
  }

  const inCartCount = qty[item.id] ?? 0;
  const inCart = inCartCount > 0;

  const addToCart = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    addOne(item.id);
  };

  const openOrder = () => {
    Haptics.selectionAsync();
    router.push('/(drawer)/(tabs)/order');
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader showBack title="Details" />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          {
            paddingBottom: scrollBottom,
            paddingHorizontal: gutter,
            maxWidth: Layout.maxContentWidth,
            width: '100%',
            alignSelf: 'center',
          },
        ]}
        showsVerticalScrollIndicator={false}
      >

        <Animated.View entering={FadeInDown.duration(600).springify()} style={[styles.heroCard, Shadow.lg]}>
          <Image source={category.image} style={StyleSheet.absoluteFill} contentFit="cover" />
          <LinearGradient colors={['transparent', 'rgba(7,9,12,0.6)', Palette.obsidian]} locations={[0, 0.5, 1]} style={StyleSheet.absoluteFill} />
          <View style={styles.heroContent}>
            <Animated.View entering={ZoomIn.delay(200).springify().damping(14)}>
              <View style={[styles.catBadge, { backgroundColor: `${Palette.amber}30` }]}>
                <Ionicons name={category.icon as any} size={14} color={Palette.amberLight} />
                <Text style={styles.catBadgeText}>{category.title}</Text>
              </View>
            </Animated.View>
            <Animated.View entering={FadeInUp.delay(350).springify()}>
              <Text style={[styles.title, { fontFamily: Fonts.display }]}>{item.name}</Text>
            </Animated.View>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(200).springify()} style={styles.contentSection}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Overview</Text>
          <Text style={[styles.description, { color: colors.textSecondary }]}>{item.description}</Text>

          <View style={[styles.infoBox, Shadow.sm, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.infoIcon, { backgroundColor: colors.glow }]}>
              <Ionicons name="information-circle" size={22} color={colors.tint} />
            </View>
            <Text style={[styles.infoText, { color: colors.text }]}>
              Pricing is customized based on your specific requirements. Add this to your order to request a professional quote.
            </Text>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInUp.delay(350).springify()} style={styles.actionSection}>
          {!inCart ? (
            <Pressable onPress={addToCart} style={({ pressed }) => [styles.actionBtn, { transform: [{ scale: pressed ? 0.97 : 1 }] }]}>
              <LinearGradient colors={[Palette.amber, Palette.amberDark]} style={styles.actionGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                <Ionicons name="cart" size={20} color={Palette.snow} />
                <Text style={styles.actionText}>Add to cart & checkout</Text>
              </LinearGradient>
            </Pressable>
          ) : (
            <View style={styles.inCartBlock}>
              <Pressable
                onPress={openOrder}
                style={({ pressed }) => [
                  styles.inCartCard,
                  Shadow.sm,
                  { backgroundColor: colors.card, borderColor: colors.tint, transform: [{ scale: pressed ? 0.97 : 1 }] },
                ]}
              >
                <View style={[styles.inCartIcon, { backgroundColor: colors.glow }]}>
                  <Ionicons name="checkmark-circle" size={24} color={colors.tint} />
                </View>
                <View style={styles.inCartTextCol}>
                  <Text style={[styles.inCartTitle, { color: colors.text }]}>In cart</Text>
                  <Text style={[styles.inCartSub, { color: colors.textSecondary }]}>
                    {inCartCount} in your order · Tap to review
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
              </Pressable>
              <Pressable
                onPress={addToCart}
                style={({ pressed }) => [styles.addAnotherBtn, { transform: [{ scale: pressed ? 0.95 : 1 }] }]}
              >
                <Ionicons name="add-circle" size={20} color={colors.tint} />
                <Text style={[styles.addAnotherText, { color: colors.tint }]}>Add another unit</Text>
              </Pressable>
            </View>
          )}
        </Animated.View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1 },
  heroCard: {
    height: 340,
    marginHorizontal: 16,
    borderRadius: Radius.lg,
    overflow: 'hidden',
    marginBottom: 28,
  },
  heroContent: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 24,
    gap: 12,
  },
  catBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: Radius.pill,
  },
  catBadgeText: { color: Palette.amberLight, fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 },
  title: { color: Palette.snow, fontSize: 34, lineHeight: 40 },
  contentSection: { marginBottom: 32 },
  sectionTitle: { fontSize: 21, fontWeight: '800', marginBottom: 14, letterSpacing: -0.5 },
  description: { fontSize: 16, lineHeight: 26, marginBottom: 24 },
  infoBox: {
    flexDirection: 'row',
    padding: 18,
    borderRadius: Radius.md,
    borderWidth: 1,
    alignItems: 'center',
    gap: 14,
  },
  infoIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  infoText: { flex: 1, fontSize: 14, lineHeight: 21 },
  actionSection: {},
  inCartBlock: { gap: 14 },
  inCartCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 18,
    borderRadius: Radius.md,
    borderWidth: 2,
    gap: 14,
  },
  inCartIcon: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  inCartTextCol: { flex: 1 },
  inCartTitle: { fontSize: 17, fontWeight: '800', letterSpacing: -0.3 },
  inCartSub: { fontSize: 13, lineHeight: 18, marginTop: 3 },
  addAnotherBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
  },
  addAnotherText: { fontSize: 15, fontWeight: '700' },
  actionBtn: { borderRadius: Radius.md, overflow: 'hidden' },
  actionGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 10,
  },
  actionText: { color: Palette.snow, fontSize: 16, fontWeight: '800' },
});
