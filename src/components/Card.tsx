import { ReactNode } from "react";
import { View, ViewProps } from "react-native";

interface CardProps extends ViewProps {
  children: ReactNode;
}

/** Soft, elevated surface container. */
export function Card({ children, className, style, ...rest }: CardProps) {
  return (
    <View
      className={[
        "rounded-3xl border border-slate-100 bg-white p-5",
        "dark:border-slate-800 dark:bg-slate-900",
        className ?? "",
      ].join(" ")}
      style={[
        {
          shadowColor: "#1E293B",
          shadowOpacity: 0.06,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 4 },
          elevation: 2,
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}
