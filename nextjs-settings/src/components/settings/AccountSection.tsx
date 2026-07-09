"use client";

import { useState } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import SelectField from "@/components/ui/SelectField";
import type { SettingsState } from "@/types/settings";

interface Props {
  settings: SettingsState;
  updateSetting: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void;
}

export default function AccountSection({ settings, updateSetting }: Props) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteInput, setDeleteInput] = useState("");

  return (
    <div>
      <SectionHeader
        title="Account"
        subtitle="Manage your account settings and preferences"
        icon={
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        }
      />

      <div className="p-6 flex flex-col gap-6">
        {/* Localization */}
        <div>
          <h3 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">
            Localization
          </h3>
          <div className="flex flex-col gap-4">
            <SelectField
              label="Language"
              id="language"
              value={settings.language}
              onChange={(v) => updateSetting("language", v)}
              options={[
                { value: "en", label: "English (US)" },
                { value: "en-GB", label: "English (UK)" },
                { value: "bn", label: "বাংলা (Bengali)" },
                { value: "fr", label: "Français" },
                { value: "de", label: "Deutsch" },
                { value: "es", label: "Español" },
                { value: "ja", label: "日本語" },
                { value: "zh", label: "中文 (简体)" },
                { value: "ar", label: "العربية" },
              ]}
            />
            <SelectField
              label="Currency"
              id="currency"
              value={settings.currency}
              onChange={(v) => updateSetting("currency", v)}
              options={[
                { value: "USD", label: "USD — US Dollar ($)" },
                { value: "EUR", label: "EUR — Euro (€)" },
                { value: "GBP", label: "GBP — British Pound (£)" },
                { value: "BDT", label: "BDT — Bangladeshi Taka (৳)" },
                { value: "JPY", label: "JPY — Japanese Yen (¥)" },
                { value: "CAD", label: "CAD — Canadian Dollar (CA$)" },
                { value: "AUD", label: "AUD — Australian Dollar (A$)" },
              ]}
            />
          </div>
        </div>

        {/* Export data */}
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">Export Your Data</p>
              <p className="text-xs text-white/40 mt-0.5">
                Download a copy of your data, including profile, settings, and activity.
              </p>
            </div>
            <button
              id="export-data-btn"
              type="button"
              className="shrink-0 px-3 py-1.5 text-xs font-medium rounded-lg border border-white/10 text-white/60 hover:text-white/90 hover:border-white/20 hover:bg-white/5 transition"
            >
              Export
            </button>
          </div>
        </div>

        {/* Change password */}
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-white">Password</p>
              <p className="text-xs text-white/40 mt-0.5">
                Update your password to keep your account secure.
              </p>
            </div>
            <button
              id="change-password-btn"
              type="button"
              className="shrink-0 px-3 py-1.5 text-xs font-medium rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 hover:bg-indigo-500/20 transition"
            >
              Change
            </button>
          </div>
        </div>

        {/* Danger zone */}
        <div className="rounded-xl border border-red-500/20 bg-red-500/[0.04] p-4">
          <p className="text-sm font-semibold text-red-400 mb-1">Danger Zone</p>
          <p className="text-xs text-white/40 mb-4">
            These actions are permanent and irreversible. Please proceed with caution.
          </p>

          <div className="flex flex-col gap-2">
            <button
              id="deactivate-btn"
              type="button"
              className="w-full text-left flex items-center justify-between px-4 py-3 rounded-lg border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] transition group"
            >
              <div>
                <p className="text-sm font-medium text-white/80 group-hover:text-white transition">Deactivate Account</p>
                <p className="text-xs text-white/35">Temporarily disable your account</p>
              </div>
              <svg className="w-4 h-4 text-white/20 group-hover:text-white/40 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            {!showDeleteConfirm ? (
              <button
                id="delete-account-btn"
                type="button"
                onClick={() => setShowDeleteConfirm(true)}
                className="w-full text-left flex items-center justify-between px-4 py-3 rounded-lg border border-red-500/20 bg-red-500/[0.04] hover:bg-red-500/10 transition group"
              >
                <div>
                  <p className="text-sm font-medium text-red-400">Delete Account</p>
                  <p className="text-xs text-white/35">Permanently delete your account and all data</p>
                </div>
                <svg className="w-4 h-4 text-red-500/40 group-hover:text-red-400 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            ) : (
              <div className="p-4 rounded-lg border border-red-500/30 bg-red-500/[0.06]">
                <p className="text-sm font-semibold text-red-400 mb-1">Confirm deletion</p>
                <p className="text-xs text-white/45 mb-3">
                  Type <span className="font-mono font-bold text-white/70">delete my account</span> to confirm.
                </p>
                <input
                  id="delete-confirm-input"
                  type="text"
                  value={deleteInput}
                  onChange={(e) => setDeleteInput(e.target.value)}
                  placeholder="delete my account"
                  className="w-full mb-3 rounded-lg bg-white/[0.04] border border-white/[0.08] px-3 py-2 text-white text-sm placeholder-white/20 focus:outline-none focus:border-red-500/50 transition"
                />
                <div className="flex gap-2">
                  <button
                    id="confirm-delete-btn"
                    type="button"
                    disabled={deleteInput !== "delete my account"}
                    className="px-3 py-1.5 rounded-lg bg-red-500 text-white text-xs font-semibold hover:bg-red-400 transition disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Delete Permanently
                  </button>
                  <button
                    id="cancel-delete-btn"
                    type="button"
                    onClick={() => { setShowDeleteConfirm(false); setDeleteInput(""); }}
                    className="px-3 py-1.5 rounded-lg bg-white/5 text-white/60 text-xs font-medium hover:bg-white/10 transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
