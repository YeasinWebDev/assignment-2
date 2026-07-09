"use client";

import { useState } from "react";
import Sidebar from "@/components/settings/Sidebar";
import ProfileSection from "@/components/settings/ProfileSection";
import NotificationsSection from "@/components/settings/NotificationsSection";
import PrivacySection from "@/components/settings/PrivacySection";
import AppearanceSection from "@/components/settings/AppearanceSection";
import AccountSection from "@/components/settings/AccountSection";
import type { SettingsState } from "@/types/settings";

const initialState: SettingsState = {
  // Profile
  firstName: "Jordan",
  lastName: "Avery",
  email: "jordan.avery@example.com",
  username: "jordanavery",
  bio: "Designer & developer who loves clean UI and seamless experiences.",
  website: "https://jordanavery.dev",
  timezone: "UTC+6",
  avatarColor: "#6366f1",

  // Notifications
  emailNotifs: true,
  pushNotifs: false,
  weeklyDigest: true,
  productUpdates: false,
  mentions: true,
  comments: true,
  securityAlerts: true,

  // Privacy
  profilePublic: true,
  showEmail: false,
  showActivity: true,
  dataSharing: false,
  twoFactor: false,
  loginAlerts: true,

  // Appearance
  theme: "dark",
  accentColor: "indigo",
  fontSize: "medium",
  reducedMotion: false,
  compactMode: false,
  sidebarCollapsed: false,

  // Account
  language: "en",
  currency: "USD",
};

export type Section = "Profile" | "Notifications" | "Privacy" | "Appearance" | "Account";

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<Section>("Profile");
  const [settings, setSettings] = useState<SettingsState>(initialState);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved">("idle");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const updateSetting = <K extends keyof SettingsState>(
    key: K,
    value: SettingsState[K]
  ) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setSaveStatus("saving");
    await new Promise((r) => setTimeout(r, 800));
    setSaveStatus("saved");
    setTimeout(() => setSaveStatus("idle"), 2500);
  };

  const handleReset = () => {
    setSettings(initialState);
  };

  const sectionProps = { settings, updateSetting };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#0d0d1a]/80 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Mobile menu button */}
            <button
              id="mobile-sidebar-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg text-white/50 hover:text-white hover:bg-white/5 transition"
              aria-label="Toggle menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-indigo-500 flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <span className="font-semibold text-white text-sm">Settings</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              id="reset-btn"
              type="button"
              onClick={handleReset}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white/50 hover:text-white/80 hover:bg-white/5 rounded-lg transition"
            >
              Reset
            </button>
            <button
              id="save-btn"
              type="button"
              onClick={handleSave}
              disabled={saveStatus === "saving"}
              className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all duration-300 ${
                saveStatus === "saved"
                  ? "bg-emerald-500 text-white"
                  : saveStatus === "saving"
                  ? "bg-indigo-500/60 text-white/70 cursor-wait"
                  : "bg-indigo-500 hover:bg-indigo-400 text-white shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/40"
              }`}
            >
              {saveStatus === "saving" && (
                <svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              )}
              {saveStatus === "saved" ? "✓ Saved!" : saveStatus === "saving" ? "Saving…" : "Save Changes"}
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8 items-start">
          {/* Sidebar — Desktop */}
          <aside className="hidden lg:block w-56 shrink-0 sticky top-24">
            <Sidebar
              activeSection={activeSection}
              setActiveSection={setActiveSection}
            />
          </aside>

          {/* Mobile Sidebar Overlay */}
          {sidebarOpen && (
            <div className="lg:hidden fixed inset-0 z-50 flex">
              <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={() => setSidebarOpen(false)}
              />
              <aside className="relative z-10 w-64 h-full bg-[#13131f] border-r border-white/[0.08] p-6">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-sm font-semibold text-white/60 uppercase tracking-widest">Menu</span>
                  <button
                    id="close-sidebar-btn"
                    onClick={() => setSidebarOpen(false)}
                    className="p-1 text-white/40 hover:text-white transition"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <Sidebar
                  activeSection={activeSection}
                  setActiveSection={(s) => { setActiveSection(s); setSidebarOpen(false); }}
                />
              </aside>
            </div>
          )}

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            <div className="rounded-2xl border border-white/[0.08] bg-[#13131f] overflow-hidden shadow-2xl shadow-black/20">
              {activeSection === "Profile" && <ProfileSection {...sectionProps} />}
              {activeSection === "Notifications" && <NotificationsSection {...sectionProps} />}
              {activeSection === "Privacy" && <PrivacySection {...sectionProps} />}
              {activeSection === "Appearance" && <AppearanceSection {...sectionProps} />}
              {activeSection === "Account" && <AccountSection {...sectionProps} />}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
