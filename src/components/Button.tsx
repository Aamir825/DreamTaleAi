import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import { gradients, Gradient } from "@/theme/gradients";

type Variant = "gradient" | "secondary" | "outline" | "danger";
type Size = "sm" | "md" | "lg";
type IoniconName = keyof typeof Ionicons.glyphMap;

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  disabled?: boolean;
  icon?: IoniconName;
  fullWidth?: boolean;
  /** Override the gradient used by the `gradient` variant. */
  gradient?: Gradient;
}

const paddingBySize: Record<Size, string> = {
  sm: "px-4 py-2.5",
  md: "px-5 py-3.5",
  lg: "px-6 py-4",
};

const roundedBySize: Record<Size, string> = {
  sm: "rounded-xl",
  md: "rounded-2xl",
  lg: "rounded-2xl",
};

const containerBySize: Record<Size, string> = {
  sm: `${paddingBySize.sm} ${roundedBySize.sm}`,
  md: `${paddingBySize.md} ${roundedBySize.md}`,
  lg: `${paddingBySize.lg} ${roundedBySize.lg}`,
};

const textBySize: Record<Size, string> = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};

const solidByVariant: Record<Exclude<Variant, "gradient">, string> = {
  secondary: "bg-amber-400 active:bg-amber-500",
  outline:
    "bg-transparent border-2 border-primary dark:border-primary-light active:bg-primary/10",
  danger: "bg-red-500 active:bg-red-600",
};

const textByVariant: Record<Variant, string> = {
  gradient: "text-white",
  secondary: "text-slate-900",
  outline: "text-primary dark:text-primary-light",
  danger: "text-white",
};

/** Themed pressable button with an attractive gradient variant. */
export function Button({
  label,
  onPress,
  variant = "gradient",
  size = "md",
  loading = false,
  disabled = false,
  icon,
  fullWidth = true,
  gradient = gradients.brand,
}: ButtonProps) {
  const isDisabled = disabled || loading;
  const iconColor = variant === "outline" ? "#0F5132" : "#FFFFFF";

  const content = (
    <View className="flex-row items-center justify-center">
      {loading ? (
        <ActivityIndicator color={iconColor} />
      ) : (
        <>
          {icon ? (
            <Ionicons
              name={icon}
              size={size === "lg" ? 20 : 18}
              color={variant === "secondary" ? "#0F172A" : iconColor}
              style={{ marginRight: 8 }}
            />
          ) : null}
          <Text
            className={`font-bold ${textBySize[size]} ${textByVariant[variant]}`}
          >
            {label}
          </Text>
        </>
      )}
    </View>
  );

  if (variant === "gradient") {
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: isDisabled, busy: loading }}
        disabled={isDisabled}
        onPress={onPress}
        className={[
          "overflow-hidden",
          roundedBySize[size],
          fullWidth ? "w-full" : "self-start",
          isDisabled ? "opacity-50" : "",
        ].join(" ")}
        style={{
          shadowColor: "#0A3D2E",
          shadowOpacity: 0.35,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 6 },
          elevation: 6,
        }}
      >
        <LinearGradient
          colors={gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className={`items-center justify-center ${containerBySize[size]}`}
        >
          {content}
        </LinearGradient>
      </Pressable>
    );
  }

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      className={[
        "flex-row items-center justify-center",
        containerBySize[size],
        solidByVariant[variant],
        fullWidth ? "w-full" : "self-start",
        isDisabled ? "opacity-50" : "",
      ].join(" ")}
    >
      {content}
    </Pressable>
  );
}
