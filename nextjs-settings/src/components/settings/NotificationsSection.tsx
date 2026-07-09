"use client";

import SectionHeader from "@/components/ui/SectionHeader";
import ToggleRow from "@/components/ui/ToggleRow";
import type { SettingsState } from "@/types/settings";

interface Props {
  settings: SettingsState;
  updateSetting: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void;
}

export default function NotificationsSection({ settings, updateSetting }: Props) {
  return (
    <div>
      <SectionHeader
        title="Notifications"
        subtitle="Control how and when you receive alerts"
        icon={
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        }
      />

      <div className="p-6 flex flex-col gap-6">
        {/* Delivery channels */}
        <div>
          <h3 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">
            Delivery Channels
          </h3>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 divide-y divide-white/[0.06]">
            <ToggleRow
              label="Email Notifications"
              description="Receive important updates directly to your inbox"
              id="email-notifs"
              checked={settings.emailNotifs}
              onChange={(v) => updateSetting("emailNotifs", v)}
            />
            <ToggleRow
              label="Push Notifications"
              description="Browser and mobile push alerts"
              id="push-notifs"
              checked={settings.pushNotifs}
              onChange={(v) => updateSetting("pushNotifs", v)}
            />
          </div>
        </div>

        {/* Content preferences */}
        <div>
          <h3 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">
            Content Preferences
          </h3>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 divide-y divide-white/[0.06]">
            <ToggleRow
              label="Weekly Digest"
              description="A curated summary of your week's activity"
              id="weekly-digest"
              checked={settings.weeklyDigest}
              onChange={(v) => updateSetting("weeklyDigest", v)}
            />
            <ToggleRow
              label="Product Updates"
              description="News about new features and releases"
              id="product-updates"
              checked={settings.productUpdates}
              onChange={(v) => updateSetting("productUpdates", v)}
              badge="New"
            />
            <ToggleRow
              label="Mentions"
              description="When someone mentions you in a comment or post"
              id="mentions"
              checked={settings.mentions}
              onChange={(v) => updateSetting("mentions", v)}
            />
            <ToggleRow
              label="Comments & Replies"
              description="Notifications on new comments on your content"
              id="comments"
              checked={settings.comments}
              onChange={(v) => updateSetting("comments", v)}
            />
          </div>
        </div>

        {/* Security alerts */}
        <div>
          <h3 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">
            Security
          </h3>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4">
            <ToggleRow
              label="Security Alerts"
              description="Critical alerts about suspicious login attempts or data breaches"
              id="security-alerts"
              checked={settings.securityAlerts}
              onChange={(v) => updateSetting("securityAlerts", v)}
              badge="Recommended"
            />
          </div>
        </div>

        {/* Info note */}
        <div className="flex gap-3 p-3.5 rounded-xl bg-indigo-500/[0.07] border border-indigo-500/20">
          <svg className="w-4 h-4 text-indigo-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-xs text-indigo-300/80">
            Some notifications are required for account security and cannot be turned off. Changes may take a few minutes to propagate.
          </p>
        </div>
      </div>
    </div>
  );
}
