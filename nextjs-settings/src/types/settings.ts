export interface SettingsState {
  // Profile
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  bio: string;
  website: string;
  timezone: string;
  avatarColor: string;

  // Notifications
  emailNotifs: boolean;
  pushNotifs: boolean;
  weeklyDigest: boolean;
  productUpdates: boolean;
  mentions: boolean;
  comments: boolean;
  securityAlerts: boolean;

  // Privacy
  profilePublic: boolean;
  showEmail: boolean;
  showActivity: boolean;
  dataSharing: boolean;
  twoFactor: boolean;
  loginAlerts: boolean;

  // Appearance
  theme: "dark" | "light" | "system";
  accentColor: "indigo" | "violet" | "pink" | "emerald" | "amber" | "cyan";
  fontSize: "small" | "medium" | "large";
  reducedMotion: boolean;
  compactMode: boolean;
  sidebarCollapsed: boolean;

  // Account
  language: string;
  currency: string;
}
