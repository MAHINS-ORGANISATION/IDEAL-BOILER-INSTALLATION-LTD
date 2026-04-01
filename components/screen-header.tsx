import { Ionicons } from '@expo/vector-icons';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { router } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown, FadeInLeft } from 'react-native-reanimated';

import { Fonts, Radius, Shadow } from '@/constants/theme';
import { useAppColors } from '@/hooks/use-app-colors';
import * as Haptics from 'expo-haptics';

type Props = {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  showBack?: boolean;
};

export function ScreenHeader({ title, subtitle, right, showBack }: Props) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const colors = useAppColors();

  const openMenu = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    navigation.dispatch(DrawerActions.openDrawer());
  };

  const goBack = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (router.canGoBack()) router.back();
    else router.replace('/(drawer)/(tabs)');
  };

  return (
    <View style={[styles.wrap, { paddingTop: Math.max(insets.top, 8) + 8, backgroundColor: colors.background }]}>
      <Animated.View entering={FadeInLeft.duration(400).springify()} style={styles.row}>
        <Pressable
          onPress={showBack ? goBack : openMenu}
          style={({ pressed }) => [
            styles.iconBtn,
            Shadow.sm,
            { backgroundColor: colors.card, borderColor: colors.border, transform: [{ scale: pressed ? 0.92 : 1 }] },
          ]}
          hitSlop={12}
        >
          <Ionicons name={showBack ? 'arrow-back' : 'menu'} size={22} color={colors.text} />
        </Pressable>
        <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.titleBlock}>
          <Text style={[styles.title, { color: colors.text, fontFamily: Fonts?.display ?? undefined }]}>{title}</Text>
          {subtitle ? (
            <Text style={[styles.sub, { color: colors.textSecondary }]} numberOfLines={2}>
              {subtitle}
            </Text>
          ) : null}
        </Animated.View>
        {right ? <View style={styles.right}>{right}</View> : <View style={styles.rightPlaceholder} />}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconBtn: {
    width: 46,
    height: 46,
    borderRadius: Radius.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleBlock: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontSize: 26,
    letterSpacing: -0.6,
  },
  sub: {
    marginTop: 3,
    fontSize: 13,
    lineHeight: 18,
  },
  right: {
    minWidth: 46,
    alignItems: 'flex-end',
  },
  rightPlaceholder: { width: 46 },
});
