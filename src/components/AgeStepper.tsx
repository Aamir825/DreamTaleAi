import { Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import { MAX_AGE, MIN_AGE } from "@/constants";
import { gradients } from "@/theme/gradients";

interface AgeStepperProps {
  value: number;
  onChange: (value: number) => void;
  label?: string;
}

/** Plus/minus stepper for the child's age, bounded to allowed values. */
export function AgeStepper({ value, onChange, label }: AgeStepperProps) {
  const dec = () => onChange(Math.max(MIN_AGE, value - 1));
  const inc = () => onChange(Math.min(MAX_AGE, value + 1));

  return (
    <View className="w-full">
      {label ? (
        <Text className="mb-2 ml-1 text-sm font-semibold text-slate-700 dark:text-slate-300">
          {label}
        </Text>
      ) : null}
      <View className="flex-row items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-700 dark:bg-slate-800">
        <StepButton icon="remove" onPress={dec} disabled={value <= MIN_AGE} />
        <View className="items-center">
          <Text className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            {value}
          </Text>
          <Text className="text-xs font-medium text-slate-500 dark:text-slate-400">
            years old
          </Text>
        </View>
        <StepButton icon="add" onPress={inc} disabled={value >= MAX_AGE} />
      </View>
    </View>
  );
}

function StepButton({
  icon,
  onPress,
  disabled,
}: {
  icon: "add" | "remove";
  onPress: () => void;
  disabled: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      className={`overflow-hidden rounded-full ${disabled ? "opacity-40" : ""}`}
    >
      <LinearGradient
        colors={gradients.brand}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="h-12 w-12 items-center justify-center"
      >
        <Ionicons name={icon} size={24} color="#FFFFFF" />
      </LinearGradient>
    </Pressable>
  );
}
