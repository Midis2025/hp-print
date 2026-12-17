"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CookiePreferences } from "@/types";

interface ConsentState {
  hasResponded: boolean;
  isModalOpen: boolean;
  preferences: CookiePreferences;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  savePreferences: (prefs: {
    analytics: boolean;
    marketing: boolean;
    preferences: boolean;
    liveChat: boolean;
  }) => void;
  /** Chat-specific consent given from the chat launcher. Leaves every cookie category untouched. */
  grantLiveChat: () => void;
  openModal: () => void;
  closeModal: () => void;
}

const defaultPreferences: CookiePreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
  preferences: false,
  liveChat: false,
  updatedAt: "",
};

export const useConsentStore = create<ConsentState>()(
  persist(
    (set) => ({
      hasResponded: false,
      isModalOpen: false,
      preferences: defaultPreferences,
      acceptAll: () =>
        set({
          hasResponded: true,
          isModalOpen: false,
          preferences: {
            necessary: true,
            analytics: true,
            marketing: true,
            preferences: true,
            liveChat: true,
            updatedAt: new Date().toISOString(),
          },
        }),
      // Live chat is requested and withdrawn on its own, so this keeps the visitor's chat choice.
      rejectNonEssential: () =>
        set((state) => ({
          hasResponded: true,
          isModalOpen: false,
          preferences: {
            necessary: true,
            analytics: false,
            marketing: false,
            preferences: false,
            liveChat: state.preferences.liveChat,
            updatedAt: new Date().toISOString(),
          },
        })),
      savePreferences: (prefs) =>
        set({
          hasResponded: true,
          isModalOpen: false,
          preferences: {
            necessary: true,
            analytics: prefs.analytics,
            marketing: prefs.marketing,
            preferences: prefs.preferences,
            liveChat: prefs.liveChat,
            updatedAt: new Date().toISOString(),
          },
        }),
      grantLiveChat: () =>
        set((state) => ({
          preferences: {
            ...state.preferences,
            liveChat: true,
            updatedAt: new Date().toISOString(),
          },
        })),
      openModal: () => set({ isModalOpen: true }),
      closeModal: () => set({ isModalOpen: false }),
    }),
    {
      name: "hp-print-cookie-consent-v1",
      storage: createJSONStorage(() => localStorage),
      version: 1,
      // Before version 1, live chat was part of the Preferences category: carry that choice over.
      migrate: (persisted) => {
        const saved = (persisted ?? {}) as {
          hasResponded?: boolean;
          preferences?: Partial<CookiePreferences>;
        };
        const prefs = saved.preferences ?? {};
        return {
          hasResponded: saved.hasResponded === true,
          preferences: {
            necessary: true as const,
            analytics: prefs.analytics === true,
            marketing: prefs.marketing === true,
            preferences: prefs.preferences === true,
            liveChat: prefs.liveChat ?? prefs.preferences === true,
            updatedAt: prefs.updatedAt ?? "",
          },
        };
      },
      partialize: (state) => ({
        hasResponded: state.hasResponded,
        preferences: state.preferences,
      }),
    }
  )
);
