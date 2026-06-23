import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { STORAGE_KEYS } from "@/constants";
import { Language } from "@/types";

interface SettingsState {
  darkMode: boolean;
  language: Language;
  /** Marks when the persisted state has finished loading from storage. */
  hydrated: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (value: boolean) => void;
  setLanguage: (language: Language) => void;
  setHydrated: () => void;
}

/**
 * Global app settings, persisted to AsyncStorage so preferences survive
 * app restarts.
 */
export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      darkMode: false,
      language: "en",
      hydrated: false,
      toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
      setDarkMode: (value) => set({ darkMode: value }),
      setLanguage: (language) => set({ language }),
      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: STORAGE_KEYS.settings,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ darkMode, language }) => ({ darkMode, language }),
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    },
  ),
);
