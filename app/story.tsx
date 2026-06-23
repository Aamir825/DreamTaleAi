import { useEffect, useState } from "react";
import { Alert, Share, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

import {
  Button,
  Card,
  EmptyState,
  Header,
  ScreenContainer,
} from "@/components";
import { CATEGORY_OPTIONS } from "@/constants";
import { speech } from "@/services/speech";
import { categoryGradients } from "@/theme/gradients";
import { useStoryStore } from "@/store/useStoryStore";

/** Story screen — displays the story with Listen / Save / Share actions. */
export default function StoryScreen() {
  const story = useStoryStore((s) => s.current);
  const saving = useStoryStore((s) => s.saving);
  const saved = useStoryStore((s) => s.saved);
  const save = useStoryStore((s) => s.save);

  const [speaking, setSpeaking] = useState(false);

  useEffect(() => () => speech.stop(), []);

  if (!story) {
    return (
      <ScreenContainer header={<Header title="Your Story" onBack={router.back} />}>
        <EmptyState
          icon="book-outline"
          title="No story yet"
          subtitle="Head back and generate a story first."
        />
      </ScreenContainer>
    );
  }

  const isSaved = saved.some(
    (s) =>
      s.id === story.id ||
      (s.title === story.title && s.content === story.content),
  );
  const category = CATEGORY_OPTIONS.find((c) => c.value === story.category);
  const gradient = categoryGradients[story.category];

  const toggleListen = () => {
    if (speaking) {
      speech.stop();
      setSpeaking(false);
      return;
    }
    speech.speak(`${story.title}. ${story.content}`, story.language, {
      onStart: () => setSpeaking(true),
      onDone: () => setSpeaking(false),
      onError: () => setSpeaking(false),
    });
  };

  const onSave = async () => {
    await save(story);
    Alert.alert("Saved", "Your story has been saved to your library.");
  };

  const onShare = async () => {
    try {
      await Share.share({
        title: story.title,
        message: `${story.title}\n\n${story.content}\n\n— Created with DreamTales AI`,
      });
    } catch (err) {
      Alert.alert("Could not share", String(err));
    }
  };

  return (
    <ScreenContainer
      scroll
      header={<Header title="Your Story" subtitle={category?.label} onBack={router.back} />}
    >
      {/* Story title banner */}
      <LinearGradient
        colors={gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="mb-5 overflow-hidden rounded-3xl p-5"
      >
        <Text className="text-5xl">{category?.emoji ?? "📖"}</Text>
        <Text className="mt-2 text-2xl font-extrabold text-white">
          {story.title}
        </Text>
        <Text className="mt-1 text-sm text-white/80">
          For {story.childName}, age {story.age}
        </Text>
      </LinearGradient>

      <Card className="mb-6">
        <Text className="text-lg leading-8 text-slate-800 dark:text-slate-100">
          {story.content}
        </Text>
      </Card>

      <View className="gap-3">
        <Button
          label={speaking ? "Stop Narration" : "Listen to Story"}
          icon={speaking ? "stop-circle" : "volume-high"}
          variant={speaking ? "danger" : "gradient"}
          onPress={toggleListen}
        />
        <View className="flex-row gap-3">
          <View className="flex-1">
            <Button
              label={isSaved ? "Saved" : "Save"}
              icon={isSaved ? "checkmark-circle" : "bookmark"}
              variant="secondary"
              loading={saving}
              disabled={isSaved}
              onPress={onSave}
            />
          </View>
          <View className="flex-1">
            <Button
              label="Share"
              icon="share-social"
              variant="outline"
              onPress={onShare}
            />
          </View>
        </View>
        <Button
          label="Create Another Story"
          icon="add-circle"
          variant="outline"
          onPress={() => router.replace("/(tabs)")}
        />
      </View>
    </ScreenContainer>
  );
}
