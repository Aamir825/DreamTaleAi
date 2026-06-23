import { Text, TextInput, TextInputProps, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

type IoniconName = keyof typeof Ionicons.glyphMap;

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: IoniconName;
}

/** Labelled text input with an optional leading icon and error text. */
export function Input({ label, error, icon, className, ...rest }: InputProps) {
  return (
    <View className="w-full">
      {label ? (
        <Text className="mb-2 ml-1 text-sm font-semibold text-slate-700 dark:text-slate-300">
          {label}
        </Text>
      ) : null}
      <View
        className={[
          "w-full flex-row items-center rounded-2xl border bg-slate-50 px-4 dark:bg-slate-800",
          error
            ? "border-red-400"
            : "border-slate-200 dark:border-slate-700",
        ].join(" ")}
      >
        {icon ? (
          <Ionicons
            name={icon}
            size={20}
            color="#94A3B8"
            style={{ marginRight: 8 }}
          />
        ) : null}
        <TextInput
          placeholderTextColor="#94A3B8"
          className={[
            "flex-1 py-3.5 text-base text-slate-900 dark:text-slate-100",
            className ?? "",
          ].join(" ")}
          {...rest}
        />
      </View>
      {error ? (
        <Text className="ml-1 mt-1 text-xs text-red-500">{error}</Text>
      ) : null}
    </View>
  );
}
