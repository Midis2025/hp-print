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
  savePreferences: (prefs: { analytics: boolean; marketing: boolean; preferences: boolean }) => void;
  openModal: () => void;
  closeModal: () => void;
}

const defaultPreferences: CookiePreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
  preferences: false,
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
            updatedAt: new Date().toISOString(),
          },
        }),
      rejectNonEssential: () =>
        set({
          hasResponded: true,
          isModalOpen: false,
          preferences: {
            necessary: true,
            analytics: false,
            marketing: false,
            preferences: false,
            updatedAt: new Date().toISOString(),
          },
        }),
      savePreferences: (prefs) =>
        set({
          hasResponded: true,
          isModalOpen: false,
          preferences: {
            necessary: true,
            analytics: prefs.analytics,
            marketing: prefs.marketing,
            preferences: prefs.preferences,
            updatedAt: new Date().toISOString(),
          },
        }),
      openModal: () => set({ isModalOpen: true }),
      closeModal: () => set({ isModalOpen: false }),
    }),
    {
      name: "printform-cookie-consent-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        hasResponded: state.hasResponded,
        preferences: state.preferences,
      }),
    }
  )
);
