"use client";

import { useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import ToggleRow from "@/components/ui/ToggleRow";
import type { SettingsState } from "@/types/settings";

interface Props {
  settings: SettingsState;
  updateSetting: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void;
}

export default function PrivacySection({ settings, updateSetting }: Props) {
  const [showConfirm2FA, setShowConfirm2FA] = useState(false);

  const handle2FA = (val: boolean) => {
    if (val) {
      setShowConfirm2FA(true);
    } else {
      updateSetting("twoFactor", false);
    }
  };

  return (
    <div>
      <SectionHeader
        title="Privacy & Security"
        subtitle="Manage who can see your data and secure your account"
        icon={
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        }
      />

      <div className="p-6 flex flex-col gap-6">
        {/* Profile visibility */}
        <div>
          <h3 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">
            Profile Visibility
          </h3>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 divide-y divide-white/[0.06]">
            <ToggleRow
              label="Public Profile"
              description="Anyone on the internet can view your profile"
              id="profile-public"
              checked={settings.profilePublic}
              onChange={(v) => updateSetting("profilePublic", v)}
            />
            <ToggleRow
              label="Show Email Address"
              description="Display your email on your public profile page"
              id="show-email"
              checked={settings.showEmail}
              onChange={(v) => updateSetting("showEmail", v)}
            />
            <ToggleRow
              label="Show Activity Status"
              description="Let others see when you were last active"
              id="show-activity"
              checked={settings.showActivity}
              onChange={(v) => updateSetting("showActivity", v)}
            />
            <ToggleRow
              label="Anonymized Data Sharing"
              description="Share usage data to help improve the product"
              id="data-sharing"
              checked={settings.dataSharing}
              onChange={(v) => updateSetting("dataSharing", v)}
            />
          </div>
        </div>

        {/* Security */}
        <div>
          <h3 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">
            Account Security
          </h3>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 divide-y divide-white/[0.06]">
            <ToggleRow
              label="Two-Factor Authentication"
              description="Add an extra layer of security with a one-time code"
              id="two-factor"
              checked={settings.twoFactor}
              onChange={handle2FA}
              badge="Recommended"
            />
            <ToggleRow
              label="Login Alerts"
              description="Get notified when a new device signs into your account"
              id="login-alerts"
              checked={settings.loginAlerts}
              onChange={(v) => updateSetting("loginAlerts", v)}
            />
          </div>
        </div>

        {/* 2FA setup modal */}
        {showConfirm2FA && (
          <div className="rounded-xl border border-indigo-500/30 bg-indigo-500/[0.06] p-4">
            <p className="text-sm font-semibold text-white mb-1">Enable Two-Factor Authentication?</p>
            <p className="text-xs text-white/45 mb-4">
              You'll be asked to verify your identity on each sign-in. Make sure you have an authenticator app ready.
            </p>
            <div className="flex gap-2">
              <button
                id="confirm-2fa-btn"
                type="button"
                onClick={() => { updateSetting("twoFactor", true); setShowConfirm2FA(false); }}
                className="px-3 py-1.5 rounded-lg bg-indigo-500 text-white text-xs font-semibold hover:bg-indigo-400 transition"
              >
                Enable 2FA
              </button>
              <button
                id="cancel-2fa-btn"
                type="button"
                onClick={() => setShowConfirm2FA(false)}
                className="px-3 py-1.5 rounded-lg bg-white/5 text-white/60 text-xs font-medium hover:bg-white/10 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Sessions */}
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <p className="text-sm font-medium text-white">Active Sessions</p>
              <p className="text-xs text-white/40 mt-0.5">Devices currently signed into your account</p>
            </div>
            <button
              id="revoke-sessions-btn"
              type="button"
              className="text-xs font-medium text-red-400 hover:text-red-300 transition shrink-0"
            >
              Revoke all
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {[
              { device: "Chrome on Windows", location: "Dhaka, BD", current: true },
              { device: "Safari on iPhone", location: "Dhaka, BD", current: false },
            ].map((session, i) => (
              <div
                key={i}
                className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-white/[0.03] border border-white/[0.05]"
              >
                <div className="flex items-center gap-2.5">
                  <div className={`w-2 h-2 rounded-full ${session.current ? "bg-emerald-400" : "bg-white/20"}`} />
                  <div>
                    <p className="text-xs font-medium text-white/80">{session.device}</p>
                    <p className="text-[10px] text-white/35">{session.location}</p>
                  </div>
                </div>
                {session.current ? (
                  <span className="text-[10px] text-emerald-400 font-medium">Current</span>
                ) : (
                  <button
                    id={`revoke-session-${i}`}
                    type="button"
                    className="text-[10px] text-white/35 hover:text-red-400 transition"
                  >
                    Revoke
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
