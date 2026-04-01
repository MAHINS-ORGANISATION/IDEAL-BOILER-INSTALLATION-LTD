import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { DEFAULT_PROFILE_EMOJI, type UserProfile } from '@/types/profile';

function nowIso() {
  return new Date().toISOString();
}

type Ctx = {
  profile: UserProfile | null;
  hasCompleteProfile: boolean;
  loading: boolean;
  saveProfile: (p: Omit<UserProfile, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }) => Promise<void>;
  deleteProfile: () => Promise<void>;
};

const ProfileContext = createContext<Ctx | null>(null);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setProfile(null);
    setLoading(false);
  }, []);

  const saveProfile = useCallback(async (input: Omit<UserProfile, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }) => {
    const prev = profile;
    const next: UserProfile = {
      id: input.id ?? prev?.id ?? `local-${Date.now()}`,
      displayName: input.displayName.trim(),
      email: input.email.trim(),
      phone: input.phone.trim(),
      address: input.address.trim(),
      emoji: input.emoji || DEFAULT_PROFILE_EMOJI,
      createdAt: prev?.createdAt ?? nowIso(),
      updatedAt: nowIso(),
    };
    setProfile(next);
  }, [profile]);

  const deleteProfile = useCallback(async () => {
    setProfile(null);
  }, []);

  const hasCompleteProfile = useMemo(() => {
    if (!profile) return false;
    return (
      profile.displayName.trim().length > 0 &&
      profile.email.includes('@') &&
      profile.phone.trim().length > 3
    );
  }, [profile]);

  const value = useMemo(
    () => ({
      profile,
      hasCompleteProfile,
      loading,
      saveProfile,
      deleteProfile,
    }),
    [profile, hasCompleteProfile, loading, saveProfile, deleteProfile]
  );

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error('useProfile must be inside ProfileProvider');
  return ctx;
}
