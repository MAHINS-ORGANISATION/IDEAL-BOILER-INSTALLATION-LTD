import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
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
import Animated, { FadeInDown, FadeInUp, ZoomIn } from 'react-native-reanimated';

import { ScreenHeader } from '@/components/screen-header';
import { Layout } from '@/constants/layout';
import { Fonts, Palette, Radius, Shadow } from '@/constants/theme';
import { useProfile } from '@/context/profile-context';
import { useAppColors } from '@/hooks/use-app-colors';
import { useResponsiveFrame } from '@/hooks/use-responsive-frame';
import { useDrawerScrollBottomPadding } from '@/hooks/use-scroll-padding';
import { DEFAULT_PROFILE_EMOJI } from '@/types/profile';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';

const EMOJI_OPTIONS = ['👤', '🙂', '😊', '🧑‍🔧', '👨‍🔧', '👩‍🔧', '🧑‍🏭', '👋'];

export default function ProfileScreen() {
  const colors = useAppColors();
  const scrollBottom = useDrawerScrollBottomPadding();
  const { gutter } = useResponsiveFrame();
  const { profile, saveProfile, deleteProfile } = useProfile();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [emoji, setEmoji] = useState(DEFAULT_PROFILE_EMOJI);

  useEffect(() => {
    if (profile) {
      setName(profile.displayName);
      setEmail(profile.email);
      setPhone(profile.phone);
      setAddress(profile.address);
      setEmoji(profile.emoji || DEFAULT_PROFILE_EMOJI);
    }
  }, [profile]);

  const onSave = async () => {
    if (!name.trim() || !email.includes('@') || phone.trim().length < 4) {
      Alert.alert('Check details', 'Please enter a name, a valid email, and a phone number.');
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await saveProfile({
      displayName: name,
      email,
      phone,
      address,
      emoji: emoji || DEFAULT_PROFILE_EMOJI,
      id: profile?.id,
    });
    Alert.alert('Saved', 'Your profile is available for this app session only.');
  };

  const onDelete = () => {
    Alert.alert(
      'Delete profile?',
      'This clears profile fields in the current app session.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteProfile();
            setName('');
            setEmail('');
            setPhone('');
            setAddress('');
            setEmoji(DEFAULT_PROFILE_EMOJI);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScreenHeader showBack title="Profile" subtitle="Manual details — emoji avatar, no uploads." />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 84 : 0}
      >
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
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          automaticallyAdjustKeyboardInsets
        >
          <Animated.View entering={FadeInDown.duration(500).springify()} style={[styles.avatarCard, Shadow.sm, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Animated.View entering={ZoomIn.delay(200).springify().damping(12)}>
              <Text style={styles.bigEmoji}>{emoji}</Text>
            </Animated.View>
            <Text style={[styles.hint, { color: colors.textSecondary }]}>Pick an emoji</Text>
            <View style={styles.emojiRow}>
              {EMOJI_OPTIONS.map((e) => (
                <Pressable
                  key={e}
                  onPress={() => {
                    Haptics.selectionAsync();
                    setEmoji(e);
                  }}
                  style={({ pressed }) => [
                    styles.emojiChip,
                    {
                      borderColor: e === emoji ? colors.tint : colors.border,
                      backgroundColor: e === emoji ? colors.glow : colors.background,
                      transform: [{ scale: pressed ? 0.9 : 1 }],
                    },
                  ]}
                >
                  <Text style={styles.emojiChipText}>{e}</Text>
                </Pressable>
              ))}
            </View>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(150).springify()}>
            <Field label="Display name" value={name} onChangeText={setName} colors={colors} />
          </Animated.View>
          <Animated.View entering={FadeInUp.delay(220).springify()}>
            <Field label="Email" value={email} onChangeText={setEmail} colors={colors} keyboard="email-address" />
          </Animated.View>
          <Animated.View entering={FadeInUp.delay(290).springify()}>
            <Field label="Phone" value={phone} onChangeText={setPhone} colors={colors} keyboard="phone-pad" />
          </Animated.View>
          <Animated.View entering={FadeInUp.delay(360).springify()}>
            <Text style={[styles.label, { color: colors.textSecondary }]}>Address (optional)</Text>
            <TextInput
              value={address}
              onChangeText={setAddress}
              placeholder="Postal address or area"
              placeholderTextColor={colors.icon}
              style={[styles.input, styles.multiline, { color: colors.text, borderColor: colors.border, backgroundColor: colors.card }]}
              multiline
            />
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(430).springify()}>
            <Pressable
              onPress={onSave}
              style={({ pressed }) => [styles.primary, Shadow.glow, { transform: [{ scale: pressed ? 0.97 : 1 }] }]}
            >
              <LinearGradient colors={[Palette.amber, Palette.amberDark]} style={styles.primaryGrad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
                <Ionicons name="save" size={20} color={Palette.snow} />
                <Text style={styles.primaryText}>Save profile</Text>
              </LinearGradient>
            </Pressable>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(500).springify()}>
            <Pressable
              onPress={onDelete}
              style={({ pressed }) => [
                styles.danger,
                { borderColor: colors.border, transform: [{ scale: pressed ? 0.97 : 1 }] },
              ]}
            >
              <Ionicons name="trash" size={20} color="#c0392b" />
              <Text style={styles.dangerText}>Delete profile</Text>
            </Pressable>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

function Field({
  label,
  value,
  onChangeText,
  colors,
  keyboard,
}: {
  label: string;
  value: string;
  onChangeText: (t: string) => void;
  colors: ReturnType<typeof useAppColors>;
  keyboard?: 'email-address' | 'phone-pad';
}) {
  return (
    <>
      <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboard}
        autoCapitalize={keyboard === 'email-address' ? 'none' : 'words'}
        placeholderTextColor={colors.icon}
        style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.card, fontFamily: Fonts.sans }]}
      />
    </>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1, gap: 6 },
  avatarCard: {
    borderRadius: Radius.md,
    borderWidth: 1,
    padding: 20,
    alignItems: 'center',
    marginBottom: 10,
  },
  bigEmoji: { fontSize: 60, marginBottom: 8 },
  hint: { fontSize: 12, marginBottom: 12, fontWeight: '600' },
  emojiRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 },
  emojiChip: {
    borderWidth: 1.5,
    borderRadius: Radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  emojiChipText: { fontSize: 24 },
  label: {
    marginTop: 10,
    marginBottom: 6,
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  input: {
    borderWidth: 1,
    borderRadius: Radius.sm,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
  },
  multiline: { minHeight: 92, textAlignVertical: 'top' },
  primary: {
    marginTop: 16,
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  primaryGrad: {
    paddingVertical: 16,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: { color: Palette.snow, fontSize: 16, fontWeight: '800' },
  danger: {
    marginTop: 10,
    borderRadius: Radius.md,
    paddingVertical: 16,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  dangerText: { color: '#c0392b', fontSize: 15, fontWeight: '700' },
});
