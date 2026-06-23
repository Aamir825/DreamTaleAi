import { ActivityIndicator, Modal, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

import { gradients } from "@/theme/gradients";

interface LoadingOverlayProps {
  visible: boolean;
  message?: string;
}

/** Full-screen blocking loader with a gradient card. */
export function LoadingOverlay({ visible, message }: LoadingOverlayProps) {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View className="flex-1 items-center justify-center bg-black/50 px-10">
        <LinearGradient
          colors={gradients.brand}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="items-center rounded-3xl px-10 py-10"
        >
          <ActivityIndicator size="large" color="#FFFFFF" />
          {message ? (
            <Text className="mt-4 text-center text-base font-semibold text-white">
              {message}
            </Text>
          ) : null}
        </LinearGradient>
      </View>
    </Modal>
  );
}
