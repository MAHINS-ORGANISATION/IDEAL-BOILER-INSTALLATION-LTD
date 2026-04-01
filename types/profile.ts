export type UserProfile = {
  id: string;
  displayName: string;
  email: string;
  phone: string;
  address: string;
  /** Single emoji used as avatar */
  emoji: string;
  createdAt: string;
  updatedAt: string;
};

export const DEFAULT_PROFILE_EMOJI = '👤';
