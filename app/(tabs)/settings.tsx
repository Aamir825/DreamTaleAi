import { Linking, Switch, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import { Card, Header, ScreenContainer, Selector } from "@/components";
import { APP_NAME, LANGUAGE_OPTIONS } from "@/constants";
import { gradients } from "@/theme/gradients";
import { palette } from "@/theme/colors";
import { useSettingsStore } from "@/store/useSettingsStore";

type IoniconName = keyof typeof Ionicons.glyphMap;

function IconBadge({ icon }: { icon: IoniconName }) {
  return (
    <LinearGradient
      colors={gradients.brand}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="mr-3 h-10 w-10 items-center justify-center rounded-xl"
    >
      <Ionicons name={icon} size={20} color="#FFFFFF" />
    </LinearGradient>
  );
}

/** Settings — dark mode toggle and default language preference. */
export default function SettingsScreen() {
  const darkMode = useSettingsStore((s) => s.darkMode);
  const toggleDarkMode = useSettingsStore((s) => s.toggleDarkMode);
  const language = useSettingsStore((s) => s.language);
  const setLanguage = useSettingsStore((s) => s.setLanguage);

  return (
    <ScreenContainer
      scroll
      withTabBar
      header={<Header title="Settings" subtitle="Preferences" />}
    >
      <Card className="mb-4">
        <View className="flex-row items-center">
          <IconBadge icon={darkMode ? "moon" : "sunny"} />
          <View className="flex-1 pr-3">
            <Text className="text-base font-bold text-slate-900 dark:text-slate-100">
              Dark Mode
            </Text>
            <Text className="text-sm text-slate-500 dark:text-slate-400">
              Easier on the eyes at bedtime.
            </Text>
          </View>
          <Switch
            value={darkMode}
            onValueChange={toggleDarkMode}
            trackColor={{ false: "#CBD5E1", true: palette.primaryLight }}
            thumbColor={darkMode ? palette.primary : "#FFFFFF"}
          />
        </View>
      </Card>

      <Card className="mb-4">
        <View className="mb-3 flex-row items-center">
          <IconBadge icon="language" />
          <Text className="text-base font-bold text-slate-900 dark:text-slate-100">
            Default Language
          </Text>
        </View>
        <Selector
          options={LANGUAGE_OPTIONS}
          value={language}
          onChange={setLanguage}
        />
        <Text className="mt-3 text-xs text-slate-500 dark:text-slate-400">
          Used as the default when creating new stories.
        </Text>
      </Card>

      {/* About card */}
      <LinearGradient
        colors={gradients.brand}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="overflow-hidden rounded-3xl p-5"
      >
        <View className="flex-row items-center">
          <View className="mr-3 h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
            <Ionicons name="sparkles" size={26} color="#FFFFFF" />
          </View>
          <View className="flex-1">
            <Text className="text-lg font-extrabold text-white">{APP_NAME}</Text>
            <Text className="text-sm text-white/80">Version 1.0.0</Text>
          </View>
        </View>
        <Text className="mt-3 text-sm text-white/90">
          Magical, personalized bedtime stories for kids — powered by AI.
        </Text>
        <Text
          onPress={() => Linking.openURL("https://expo.dev")}
          className="mt-3 text-sm font-semibold text-white underline"
        >
          Built with Expo →
        </Text>
      </LinearGradient>
    </ScreenContainer>
  );
}
