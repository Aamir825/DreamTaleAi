import { Pressable, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import { gradients } from "@/theme/gradients";
import { Option } from "@/types";

interface SelectorProps<T extends string> {
  label?: string;
  options: Option<T>[];
  value: T;
  onChange: (value: T) => void;
}

/**
 * Pill selector. The selected pill fills with the brand gradient (rendered as
 * an absolute background behind a self-sizing padded view, so it never
 * collapses on Android). Generic over the value type for type-safe usage.
 */
export function Selector<T extends string>({
  label,
  options,
  value,
  onChange,
}: SelectorProps<T>) {
  return (
    <View className="w-full">
      {label ? (
        <Text className="mb-2 ml-1 text-sm font-semibold text-slate-700 dark:text-slate-300">
          {label}
        </Text>
      ) : null}
      <View className="flex-row flex-wrap gap-2">
        {options.map((opt) => {
          const selected = opt.value === value;

          return (
            <Pressable
              key={opt.value}
              onPress={() => onChange(opt.value)}
              className="overflow-hidden rounded-full"
            >
              <View
                className={[
                  "flex-row items-center rounded-full px-5 py-2.5",
                  selected
                    ? ""
                    : "border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800",
                ].join(" ")}
              >
                {selected ? (
                  <LinearGradient
                    colors={gradients.brand}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={StyleSheet.absoluteFill}
                  />
                ) : null}

                {opt.emoji ? (
                  <Text className="mr-1.5 text-base">{opt.emoji}</Text>
                ) : null}
                <Text
                  className={[
                    "text-sm font-semibold",
                    selected
                      ? "text-white"
                      : "text-slate-700 dark:text-slate-300",
                  ].join(" ")}
                >
                  {opt.label}
                </Text>
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
