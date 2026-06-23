import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import { gradients } from "@/theme/gradients";

type IoniconName = keyof typeof Ionicons.glyphMap;

interface EmptyStateProps {
  icon?: IoniconName;
  title: string;
  subtitle?: string;
}

/** Friendly placeholder shown when a list/screen has no content. */
export function EmptyState({
  icon = "sparkles",
  title,
  subtitle,
}: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-8 py-20">
      <LinearGradient
        colors={gradients.brandSoft}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="mb-5 h-24 w-24 items-center justify-center rounded-full"
      >
        <Ionicons name={icon} size={42} color="#FFFFFF" />
      </LinearGradient>
      <Text className="text-center text-xl font-bold text-slate-800 dark:text-slate-100">
        {title}
      </Text>
      {subtitle ? (
        <Text className="mt-1.5 text-center text-sm text-slate-500 dark:text-slate-400">
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}
