import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import { CATEGORY_OPTIONS } from "@/constants";
import { categoryGradients } from "@/theme/gradients";
import { StoryCategory } from "@/types";

interface CategoryPickerProps {
  value: StoryCategory;
  onChange: (value: StoryCategory) => void;
  label?: string;
}

/**
 * 2-column grid of gradient category tiles. The selected tile shows its
 * full gradient and a check; the rest stay as soft outlined cards.
 */
export function CategoryPicker({ value, onChange, label }: CategoryPickerProps) {
  return (
    <View className="w-full">
      {label ? (
        <Text className="mb-2 ml-1 text-sm font-semibold text-slate-700 dark:text-slate-300">
          {label}
        </Text>
      ) : null}
      <View className="flex-row flex-wrap justify-between">
        {CATEGORY_OPTIONS.map((opt) => {
          const selected = opt.value === value;
          const gradient = categoryGradients[opt.value];

          return (
            <Pressable
              key={opt.value}
              onPress={() => onChange(opt.value)}
              className="mb-3 w-[48%] overflow-hidden rounded-2xl"
            >
              {selected ? (
                <LinearGradient
                  colors={gradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  className="h-24 justify-between p-3"
                >
                  <View className="flex-row items-center justify-between">
                    <Text className="text-3xl">{opt.emoji}</Text>
                    <View className="h-6 w-6 items-center justify-center rounded-full bg-white/30">
                      <Ionicons name="checkmark" size={16} color="#FFFFFF" />
                    </View>
                  </View>
                  <Text className="text-base font-bold text-white">
                    {opt.label}
                  </Text>
                </LinearGradient>
              ) : (
                <View className="h-24 justify-between rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-700 dark:bg-slate-800">
                  <Text className="text-3xl">{opt.emoji}</Text>
                  <Text className="text-base font-bold text-slate-700 dark:text-slate-200">
                    {opt.label}
                  </Text>
                </View>
              )}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
