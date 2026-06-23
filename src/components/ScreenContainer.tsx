import { ReactNode } from "react";
import { ScrollView, View } from "react-native";

interface ScreenContainerProps {
  children: ReactNode;
  /** Gradient Header element rendered above the content. */
  header?: ReactNode;
  scroll?: boolean;
  /** Adds bottom padding so content clears the floating tab bar. */
  withTabBar?: boolean;
}

/**
 * Screen wrapper. The gradient <Header /> handles the top safe area itself,
 * so the content area only manages horizontal + bottom spacing.
 */
export function ScreenContainer({
  children,
  header,
  scroll = false,
  withTabBar = false,
}: ScreenContainerProps) {
  const bottomPad = withTabBar ? "pb-44" : "pb-10";

  return (
    <View className="flex-1 bg-slate-50 dark:bg-slate-950">
      {header}
      {scroll ? (
        <ScrollView
          className="flex-1"
          contentContainerClassName={`px-5 pt-5 ${bottomPad}`}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View className={`flex-1 px-5 pt-5 ${bottomPad}`}>{children}</View>
      )}
    </View>
  );
}
