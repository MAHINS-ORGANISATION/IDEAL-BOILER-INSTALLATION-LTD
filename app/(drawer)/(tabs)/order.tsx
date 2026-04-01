import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInUp } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/screen-header';
import { CATALOG_ITEMS, CATEGORIES, getCatalogItemImage } from '@/constants/catalog';
import { Layout } from '@/constants/layout';
import { Fonts, Palette, Radius, Shadow } from '@/constants/theme';
import { useCart } from '@/context/cart-context';
import { useProfile } from '@/context/profile-context';
import { useAppColors } from '@/hooks/use-app-colors';
import { useResponsiveFrame } from '@/hooks/use-responsive-frame';
import { useTabScrollBottomPadding } from '@/hooks/use-scroll-padding';
import { generateAndShareOrderPdf } from '@/lib/pdf';
import type { OrderDraft, OrderLine } from '@/types/order';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';

type CheckoutStep = 1 | 2 | 3;

const STEPS: { num: CheckoutStep; label: string }[] = [
  { num: 1, label: 'Cart' },
  { num: 2, label: 'Service details' },
  { num: 3, label: 'Review' },
];

function buildLines(map: Record<string, number>): OrderLine[] {
  return CATALOG_ITEMS.filter((i) => (map[i.id] ?? 0) > 0).map((i) => ({
    itemId: i.id,
    name: i.name,
    quantity: map[i.id] ?? 0,
  }));
}

export default function OrderScreen() {
  const colors = useAppColors();
  const insets = useSafeAreaInsets();
  const scrollBottom = useTabScrollBottomPadding();
  const { gutter } = useResponsiveFrame();
  const params = useLocalSearchParams<{ add?: string | string[] }>();
  const { profile, hasCompleteProfile } = useProfile();
  const { qty, bump, removeLine, clearCart, addOne } = useCart();

  const [step, setStep] = useState<CheckoutStep>(1);
  const [notes, setNotes] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [serviceAddress, setServiceAddress] = useState('');
  const [busy, setBusy] = useState(false);

  const lines = useMemo(() => buildLines(qty), [qty]);
  const totalQty = useMemo(() => lines.reduce((acc, l) => acc + l.quantity, 0), [lines]);
  const lineCount = lines.length;

  /** Deep link from service detail: ?add=itemId */
  useEffect(() => {
    const raw = params.add;
    const id = typeof raw === 'string' ? raw : Array.isArray(raw) ? raw[0] : undefined;
    if (!id || !CATALOG_ITEMS.some((i) => i.id === id)) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    addOne(id);
    setStep(1);
    router.replace('/(drawer)/(tabs)/order');
  }, [params.add, addOne]);

  useEffect(() => {
    if (lineCount === 0 && step > 1) {
      setStep(1);
    }
  }, [lineCount, step]);

  const bumpLine = useCallback((id: string, delta: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    bump(id, delta);
  }, [bump]);

  const removeLineWithHaptic = useCallback((id: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    removeLine(id);
  }, [removeLine]);

  const goStep = useCallback((s: CheckoutStep) => {
    Haptics.selectionAsync();
    setStep(s);
  }, []);

  const nextFromCart = useCallback(() => {
    if (lineCount === 0) {
      Alert.alert('Your cart is empty', 'Add at least one service from this screen or browse Services.');
      return;
    }
    goStep(2);
  }, [lineCount, goStep]);

  const nextFromDetails = useCallback(() => {
    goStep(3);
  }, [goStep]);

  const placeOrder = useCallback(async () => {
    if (lines.length === 0) {
      Alert.alert('Empty cart', 'Add items before placing your request.');
      return;
    }
    if (!hasCompleteProfile || !profile) {
      Alert.alert(
        'Create a profile first',
        'We need your details for the PDF summary during this app session.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Create profile', onPress: () => router.push('/profile') },
        ]
      );
      return;
    }

    const draft: OrderDraft = {
      lines,
      notes: notes.trim(),
      preferredDate: preferredDate.trim(),
      serviceAddress: serviceAddress.trim(),
    };

    Alert.alert(
      'Place request',
      'Generate your professional PDF (welcome, company info, order, profile) and share or save it.',
      [
        { text: 'Back', style: 'cancel' },
        {
          text: 'Generate PDF',
          onPress: async () => {
            setBusy(true);
            try {
              await generateAndShareOrderPdf(profile, draft);
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              clearCart();
              setNotes('');
              setPreferredDate('');
              setServiceAddress('');
              setStep(1);
              router.replace('/contact');
            } catch (e: unknown) {
              const msg = e instanceof Error ? e.message : 'Unknown error';
              Alert.alert('PDF error', msg);
            } finally {
              setBusy(false);
            }
          },
        },
      ]
    );
  }, [hasCompleteProfile, profile, lines, notes, preferredDate, serviceAddress, clearCart]);

  const browseServices = useCallback(() => {
    router.push('/(drawer)/(tabs)/services');
  }, []);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Order" subtitle="Professional checkout — cart, details, review." />

      {/* Step indicator */}
      <View style={[styles.stepperRow, { paddingHorizontal: 16, borderBottomColor: colors.border }]}>
        {STEPS.map((s, idx) => {
          const active = step === s.num;
          const done = step > s.num;
          return (
            <React.Fragment key={s.num}>
              {idx > 0 ? (
                <View style={[styles.stepLine, { backgroundColor: done ? colors.tint : colors.border }]} />
              ) : null}
              <Pressable
                onPress={() => {
                  if (s.num === 1) goStep(1);
                  if (s.num === 2 && lineCount > 0) goStep(2);
                  if (s.num === 3 && lineCount > 0) goStep(3);
                }}
                style={styles.stepItem}
              >
                <View
                  style={[
                    styles.stepCircle,
                    {
                      backgroundColor: active ? colors.tint : done ? colors.tint : colors.backgroundSecondary,
                      borderColor: active || done ? colors.tint : colors.border,
                    },
                  ]}
                >
                  {done ? (
                    <Ionicons name="checkmark" size={14} color={Palette.snow} />
                  ) : (
                    <Text style={[styles.stepNum, { color: active ? Palette.snow : colors.textSecondary }]}>{s.num}</Text>
                  )}
                </View>
                <Text style={[styles.stepLabel, { color: active ? colors.text : colors.textSecondary }]} numberOfLines={1}>
                  {s.label}
                </Text>
              </Pressable>
            </React.Fragment>
          );
        })}
      </View>

      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={styles.scrollFlex}
          contentContainerStyle={[
            styles.scroll,
            {
              paddingBottom: 16 + scrollBottom,
              paddingHorizontal: gutter,
              maxWidth: Layout.maxContentWidth,
              width: '100%',
              alignSelf: 'center',
            },
          ]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
        {step === 1 && (
          <>
            <Animated.View entering={FadeInUp.springify()} style={[styles.callout, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Ionicons name="bag-handle-outline" size={22} color={colors.tint} />
              <Text style={[styles.calloutText, { color: colors.textSecondary }]}>
                Add services like a product cart. Quantities show line totals — no prices in-app. Continue when ready.
              </Text>
            </Animated.View>

            {lineCount === 0 ? (
              <Animated.View entering={FadeInUp.delay(80).springify()} style={[styles.emptyCart, { borderColor: colors.border, backgroundColor: colors.card }]}>
                <Ionicons name="cart-outline" size={48} color={colors.icon} />
                <Text style={[styles.emptyTitle, { color: colors.text }]}>Your cart is empty</Text>
                <Text style={[styles.emptySub, { color: colors.textSecondary }]}>
                  Browse services and tap items to add, or open a service and use “Add to order”.
                </Text>
                <Pressable onPress={browseServices} style={({ pressed }) => [styles.emptyCta, { opacity: pressed ? 0.9 : 1 }]}>
                  <LinearGradient colors={[Palette.amber, Palette.amberDark]} style={styles.emptyCtaGrad}>
                    <Text style={styles.emptyCtaText}>Browse services</Text>
                    <Ionicons name="arrow-forward" size={18} color={Palette.snow} />
                  </LinearGradient>
                </Pressable>
              </Animated.View>
            ) : (
              <View style={styles.cartSection}>
                <Text style={[styles.sectionLabel, { color: colors.text }]}>Order lines ({lineCount})</Text>
                {lines.map((line, idx) => {
                  const item = CATALOG_ITEMS.find((i) => i.id === line.itemId);
                  if (!item) return null;
                  const img = getCatalogItemImage(item);
                  const cat = CATEGORIES.find((c) => c.id === item.categoryId);
                  return (
                    <Animated.View
                      key={line.itemId}
                      entering={FadeInUp.delay(40 + idx * 45).springify()}
                      style={[styles.lineCard, Shadow.sm, { backgroundColor: colors.card, borderColor: colors.border }]}
                    >
                      <Image source={img} style={styles.thumb} contentFit="cover" />
                      <View style={styles.lineBody}>
                        <Text style={[styles.sku, { color: colors.textSecondary }]}>{item.id.replace(/-/g, ' · ')}</Text>
                        <Text style={[styles.lineName, { color: colors.text }]}>{item.name}</Text>
                        {cat ? (
                          <Text style={[styles.lineCat, { color: colors.tint }]}>{cat.title}</Text>
                        ) : null}
                        <Text style={[styles.lineDesc, { color: colors.textSecondary }]} numberOfLines={2}>
                          {item.description}
                        </Text>
                      </View>
                      <View style={styles.lineActions}>
                        <View style={styles.stepper}>
                          <Pressable
                            onPress={() => bumpLine(item.id, -1)}
                            style={({ pressed }) => [styles.stepBtn, { backgroundColor: colors.backgroundSecondary, opacity: pressed ? 0.75 : 1 }]}
                          >
                            <Ionicons name="remove" size={18} color={colors.text} />
                          </Pressable>
                          <Text style={[styles.qty, { color: colors.text, fontFamily: Fonts.sans }]}>{line.quantity}</Text>
                          <Pressable
                            onPress={() => bumpLine(item.id, 1)}
                            style={({ pressed }) => [styles.stepBtn, { backgroundColor: colors.tint, opacity: pressed ? 0.75 : 1 }]}
                          >
                            <Ionicons name="add" size={18} color={Palette.snow} />
                          </Pressable>
                        </View>
                        <Pressable onPress={() => removeLineWithHaptic(item.id)} hitSlop={8}>
                          <Text style={styles.removeText}>Remove</Text>
                        </Pressable>
                      </View>
                    </Animated.View>
                  );
                })}
                <Pressable onPress={browseServices} style={({ pressed }) => [styles.addMore, { borderColor: colors.border, opacity: pressed ? 0.85 : 1 }]}>
                  <Ionicons name="add-circle-outline" size={20} color={colors.tint} />
                  <Text style={[styles.addMoreText, { color: colors.tint }]}>Add more services</Text>
                </Pressable>
              </View>
            )}

            {/* Collapsed catalog: quick add grid for users who want to shop without leaving */}
            {lineCount > 0 ? (
              <Text style={[styles.hintBelow, { color: colors.textSecondary }]}>
                Total units: {totalQty}. Next: where and when we should attend.
              </Text>
            ) : null}
          </>
        )}

        {step === 2 && (
          <Animated.View entering={FadeInUp.springify()} style={[styles.detailsCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.detailsTitle, { color: colors.text }]}>Service location & scheduling</Text>
            <Text style={[styles.label, { color: colors.textSecondary }]}>Service address</Text>
            <TextInput
              value={serviceAddress}
              onChangeText={setServiceAddress}
              placeholder="Property address for attendance"
              placeholderTextColor={colors.icon}
              style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
              multiline
            />
            <Text style={[styles.label, { color: colors.textSecondary }]}>Preferred date / window</Text>
            <TextInput
              value={preferredDate}
              onChangeText={setPreferredDate}
              placeholder="e.g. Next week — weekday mornings"
              placeholderTextColor={colors.icon}
              style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
            />
            <Text style={[styles.label, { color: colors.textSecondary }]}>Notes for our team</Text>
            <TextInput
              value={notes}
              onChangeText={setNotes}
              placeholder="Access, parking, pets, tenant coordination…"
              placeholderTextColor={colors.icon}
              style={[styles.input, styles.notes, { color: colors.text, borderColor: colors.border, backgroundColor: colors.background }]}
              multiline
            />
          </Animated.View>
        )}

        {step === 3 && (
          <Animated.View entering={FadeInUp.springify()}>
            <View style={[styles.reviewCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.reviewTitle, { color: colors.text }]}>Order summary</Text>
              {lines.map((line) => {
                const item = CATALOG_ITEMS.find((i) => i.id === line.itemId);
                if (!item) return null;
                return (
                  <View key={line.itemId} style={[styles.reviewRow, { borderBottomColor: colors.border }]}>
                    <Text style={[styles.reviewName, { color: colors.text }]} numberOfLines={2}>
                      {item.name}
                    </Text>
                    <Text style={[styles.reviewQty, { color: colors.textSecondary }]}>×{line.quantity}</Text>
                  </View>
                );
              })}
              <View style={styles.reviewMeta}>
                <Text style={[styles.reviewMetaLabel, { color: colors.textSecondary }]}>Units</Text>
                <Text style={[styles.reviewMetaVal, { color: colors.text }]}>{totalQty}</Text>
              </View>
            </View>
            <View style={[styles.reviewCard, { backgroundColor: colors.card, borderColor: colors.border, marginTop: 12 }]}>
              <Text style={[styles.reviewTitle, { color: colors.text }]}>Service details</Text>
              <Text style={[styles.reviewBlock, { color: colors.textSecondary }]}>
                <Text style={{ fontWeight: '700', color: colors.text }}>Address{'\n'}</Text>
                {serviceAddress.trim() || '—'}
              </Text>
              <Text style={[styles.reviewBlock, { color: colors.textSecondary }]}>
                <Text style={{ fontWeight: '700', color: colors.text }}>Preferred window{'\n'}</Text>
                {preferredDate.trim() || '—'}
              </Text>
              <Text style={[styles.reviewBlock, { color: colors.textSecondary }]}>
                <Text style={{ fontWeight: '700', color: colors.text }}>Notes{'\n'}</Text>
                {notes.trim() || '—'}
              </Text>
            </View>
          </Animated.View>
        )}
        </ScrollView>

        {/* Checkout bar — in layout (not absolute) so KeyboardAvoidingView moves it with the keyboard */}
        <View
          style={[
            styles.floatingBar,
            {
              backgroundColor: colors.background,
              borderTopColor: colors.border,
              paddingBottom: Math.max(insets.bottom, 12),
            },
          ]}
        >
        {step === 1 && (
          <View style={styles.floatingInner}>
            <View>
              <Text style={[styles.totalItemsText, { color: colors.textSecondary }]}>
                {lineCount === 0 ? 'No lines yet' : `${lineCount} line${lineCount === 1 ? '' : 's'} · ${totalQty} units`}
              </Text>
              <Text style={[styles.totalPriceText, { color: colors.text, fontFamily: Fonts.display }]}>Quote on review</Text>
            </View>
            <Pressable
              onPress={nextFromCart}
              disabled={lineCount === 0}
              style={({ pressed }) => [styles.confirmBtn, { opacity: pressed ? 0.9 : lineCount === 0 ? 0.45 : 1 }]}
            >
              <LinearGradient colors={[Palette.amber, Palette.amberDark]} style={styles.confirmGrad}>
                <Text style={styles.confirmText}>Service details</Text>
                <Ionicons name="arrow-forward" size={18} color={Palette.snow} />
              </LinearGradient>
            </Pressable>
          </View>
        )}
        {step === 2 && (
          <View style={styles.floatingInner}>
            <Pressable onPress={() => goStep(1)} style={({ pressed }) => [styles.secondaryBtn, { borderColor: colors.border, opacity: pressed ? 0.85 : 1 }]}>
              <Text style={[styles.secondaryBtnText, { color: colors.text }]}>Back</Text>
            </Pressable>
            <Pressable onPress={nextFromDetails} style={({ pressed }) => [styles.confirmBtn, { flex: 1, opacity: pressed ? 0.9 : 1 }]}>
              <LinearGradient colors={[Palette.amber, Palette.amberDark]} style={styles.confirmGrad}>
                <Text style={styles.confirmText}>Review order</Text>
                <Ionicons name="arrow-forward" size={18} color={Palette.snow} />
              </LinearGradient>
            </Pressable>
          </View>
        )}
        {step === 3 && (
          <View style={styles.floatingInner}>
            <Pressable onPress={() => goStep(2)} style={({ pressed }) => [styles.secondaryBtn, { borderColor: colors.border, opacity: pressed ? 0.85 : 1 }]}>
              <Text style={[styles.secondaryBtnText, { color: colors.text }]}>Back</Text>
            </Pressable>
            <Pressable
              onPress={placeOrder}
              disabled={busy}
              style={({ pressed }) => [styles.confirmBtn, { flex: 1, opacity: pressed || busy ? 0.85 : 1 }]}
            >
              <LinearGradient colors={[Palette.ocean, Palette.oceanLight]} style={styles.confirmGrad}>
                {busy ? (
                  <ActivityIndicator color={Palette.snow} />
                ) : (
                  <>
                    <Ionicons name="document-text-outline" size={18} color={Palette.snow} />
                    <Text style={styles.confirmText}>Place & PDF</Text>
                  </>
                )}
              </LinearGradient>
            </Pressable>
          </View>
        )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  keyboardAvoid: { flex: 1 },
  scrollFlex: { flex: 1 },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  stepItem: { alignItems: 'center', maxWidth: 100 },
  stepCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
  },
  stepNum: { fontSize: 12, fontWeight: '800' },
  stepLabel: { fontSize: 10, fontWeight: '700', marginTop: 4, textAlign: 'center' },
  stepLine: { width: 24, height: 2, borderRadius: 1, marginHorizontal: 4 },
  scroll: { flexGrow: 1, paddingTop: 12 },
  callout: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    padding: 16,
    borderRadius: Radius.md,
    borderWidth: 1,
    marginBottom: 16,
  },
  calloutText: { flex: 1, fontSize: 13, lineHeight: 19 },
  emptyCart: {
    borderWidth: 1,
    borderRadius: Radius.lg,
    padding: 28,
    alignItems: 'center',
    gap: 12,
  },
  emptyTitle: { fontSize: 18, fontWeight: '800', marginTop: 8 },
  emptySub: { fontSize: 13, lineHeight: 19, textAlign: 'center' },
  emptyCta: { marginTop: 8, borderRadius: 16, overflow: 'hidden' },
  emptyCtaGrad: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 20, paddingVertical: 14 },
  emptyCtaText: { color: Palette.snow, fontSize: 15, fontWeight: '800' },
  cartSection: { gap: 10 },
  sectionLabel: { fontSize: 16, fontWeight: '800', marginBottom: 4 },
  lineCard: {
    borderRadius: Radius.md,
    borderWidth: 1,
    flexDirection: 'row',
    padding: 14,
    gap: 14,
    alignItems: 'flex-start',
  },
  thumb: { width: 72, height: 72, borderRadius: Radius.sm },
  lineBody: { flex: 1, minWidth: 0 },
  sku: { fontSize: 10, fontWeight: '700', letterSpacing: 0.3, textTransform: 'uppercase', marginBottom: 4 },
  lineName: { fontSize: 15, fontWeight: '800' },
  lineCat: { fontSize: 12, fontWeight: '700', marginTop: 2 },
  lineDesc: { fontSize: 12, lineHeight: 16, marginTop: 4 },
  lineActions: { alignItems: 'flex-end', gap: 8 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  stepBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qty: { width: 22, textAlign: 'center', fontWeight: '800', fontSize: 15 },
  removeText: { fontSize: 12, fontWeight: '700', color: '#c0392b' },
  addMore: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 12,
    marginTop: 4,
  },
  addMoreText: { fontSize: 14, fontWeight: '700' },
  hintBelow: { fontSize: 12, marginTop: 12, textAlign: 'center' },
  detailsCard: { borderRadius: Radius.lg, borderWidth: 1, padding: 20, gap: 4 },
  detailsTitle: { fontSize: 17, fontWeight: '800', marginBottom: 12 },
  label: { marginTop: 12, marginBottom: 6, fontSize: 11, fontWeight: '800', letterSpacing: 0.5, textTransform: 'uppercase' },
  input: {
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  notes: { minHeight: 100, textAlignVertical: 'top' },
  reviewCard: { borderRadius: Radius.md, borderWidth: 1, padding: 18 },
  reviewTitle: { fontSize: 16, fontWeight: '800', marginBottom: 12 },
  reviewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  reviewName: { flex: 1, fontSize: 14, fontWeight: '700' },
  reviewQty: { fontSize: 14, fontWeight: '800' },
  reviewMeta: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 },
  reviewMetaLabel: { fontSize: 12, fontWeight: '700' },
  reviewMetaVal: { fontSize: 14, fontWeight: '800' },
  reviewBlock: { fontSize: 13, lineHeight: 20, marginTop: 12 },
  floatingBar: {
    borderTopWidth: 1,
    paddingTop: 12,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 16,
  },
  floatingInner: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  totalItemsText: { fontSize: 12, fontWeight: '700', letterSpacing: 0.3 },
  totalPriceText: { fontSize: 18, fontWeight: '700', marginTop: 2 },
  secondaryBtn: {
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  secondaryBtnText: { fontSize: 14, fontWeight: '800' },
  confirmBtn: { borderRadius: 16, overflow: 'hidden', minWidth: 160 },
  confirmGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  confirmText: { color: Palette.snow, fontSize: 15, fontWeight: '800' },
});
