import { useEffect } from "react";
import { colorScheme as nwColorScheme } from "nativewind";

import { useSettingsStore } from "@/store/useSettingsStore";
import { getColors } from "@/theme/colors";

/**
 * Keeps NativeWind's color scheme in sync with the persisted `darkMode`
 * setting and exposes semantic colors + an `isDark` flag for screens.
 */
export function useAppTheme() {
  const darkMode = useSettingsStore((s) => s.darkMode);

  useEffect(() => {
    nwColorScheme.set(darkMode ? "dark" : "light");
  }, [darkMode]);

  return {
    isDark: darkMode,
    colors: getColors(darkMode),
  };
}
