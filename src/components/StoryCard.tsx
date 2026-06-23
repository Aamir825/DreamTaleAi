import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import { CATEGORY_OPTIONS, LANGUAGE_OPTIONS } from "@/constants";
import { categoryGradients } from "@/theme/gradients";
import { Story } from "@/types";

interface StoryCardProps {
  story: Story;
  onPress?: () => void;
  onDelete?: () => void;
}

function formatDate(ms: number): string {
  try {
    return new Date(ms).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

/** Saved-story preview with a gradient category emblem. */
export function StoryCard({ story, onPress, onDelete }: StoryCardProps) {
  const category = CATEGORY_OPTIONS.find((c) => c.value === story.category);
  const language = LANGUAGE_OPTIONS.find((l) => l.value === story.language);
  const gradient = categoryGradients[story.category];

  return (
    <Pressable onPress={onPress} className="mb-3.5">
      <View
        className="flex-row items-center rounded-3xl border border-slate-100 bg-white p-3 dark:border-slate-800 dark:bg-slate-900"
        style={{
          shadowColor: "#1E293B",
          shadowOpacity: 0.06,
          shadowRadius: 10,
          shadowOffset: { width: 0, height: 4 },
          elevation: 2,
        }}
      >
        <LinearGradient
          colors={gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="mr-3 h-16 w-16 items-center justify-center rounded-2xl"
        >
          <Text className="text-3xl">{category?.emoji ?? "📖"}</Text>
        </LinearGradient>

        <View className="flex-1 pr-2">
          <Text
            numberOfLines={1}
            className="text-base font-bold text-slate-900 dark:text-slate-100"
          >
            {story.title}
          </Text>
          <Text
            numberOfLines={1}
            className="mt-0.5 text-sm text-slate-500 dark:text-slate-400"
          >
            {story.content}
          </Text>
          <Text className="mt-1 text-xs text-slate-400">
            {story.childName} · {language?.label} · {formatDate(story.createdAt)}
          </Text>
        </View>

        {onDelete ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Delete story"
            hitSlop={8}
            onPress={onDelete}
            className="h-9 w-9 items-center justify-center rounded-full bg-red-50 active:bg-red-100 dark:bg-red-500/10"
          >
            <Ionicons name="trash-outline" size={18} color="#EF4444" />
          </Pressable>
        ) : null}
      </View>
    </Pressable>
  );
}
