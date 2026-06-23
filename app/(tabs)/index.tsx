import { useMemo, useState } from "react";
import { Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

import {
  AgeStepper,
  Button,
  Card,
  CategoryPicker,
  Header,
  Input,
  LoadingOverlay,
  ScreenContainer,
  Selector,
} from "@/components";
import { DEFAULT_AGE, LANGUAGE_OPTIONS } from "@/constants";
import { gradients } from "@/theme/gradients";
import { useSettingsStore } from "@/store/useSettingsStore";
import { useStoryStore } from "@/store/useStoryStore";
import { Language, StoryCategory } from "@/types";

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

/** Home / Create screen — collects story inputs and starts generation. */
export default function HomeScreen() {
  const preferredLanguage = useSettingsStore((s) => s.language);

  const [childName, setChildName] = useState("");
  const [age, setAge] = useState(DEFAULT_AGE);
  const [language, setLanguage] = useState<Language>(preferredLanguage);
  const [category, setCategory] = useState<StoryCategory>("adventure");
  const [touched, setTouched] = useState(false);

  const generating = useStoryStore((s) => s.generating);
  const generate = useStoryStore((s) => s.generate);

  const nameError = useMemo(() => {
    if (!touched) return undefined;
    if (!childName.trim()) return "Please enter your child's name.";
    return undefined;
  }, [childName, touched]);

  const resetForm = () => {
    setChildName("");
    setAge(DEFAULT_AGE);
    setLanguage(preferredLanguage);
    setCategory("adventure");
    setTouched(false);
  };

  const onGenerate = async () => {
    setTouched(true);
    if (!childName.trim()) return;
    const story = await generate({
      childName: childName.trim(),
      age,
      language,
      category,
    });
    if (story) {
      router.push("/story");
      resetForm();
    }
  };

  return (
    <ScreenContainer
      scroll
      withTabBar
      header={
        <Header
          title="DreamTales AI"
          subtitle={`${greeting()} ✨`}
          showThemeToggle
        />
      }
    >
      {/* Premium hero — matches the gradient navbar */}
      <LinearGradient
        colors={gradients.brand}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        className="mb-6 overflow-hidden rounded-3xl p-6"
      >
        {/* decorative gold orbs */}
        <View className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-amber-300/15" />
        <View className="absolute -bottom-10 -left-6 h-24 w-24 rounded-full bg-amber-300/10" />

        <View className="mb-3 flex-row items-center">
          <View className="mr-2 h-8 w-8 items-center justify-center rounded-xl bg-amber-300/20">
            <Ionicons name="sparkles" size={16} color="#F2D98B" />
          </View>
          <Text className="text-[11px] font-bold uppercase tracking-[2px] text-amber-300">
            Bedtime Magic
          </Text>
        </View>

        <Text className="text-3xl font-extrabold leading-snug text-white">
          Create a{" "}
          <Text className="text-amber-300">magical</Text>
          {"\n"}bedtime story
        </Text>
        <Text className="mt-2 text-sm text-white/70">
          Personalized for your little one in seconds.
        </Text>

        <View className="mt-4 h-1 w-14 rounded-full bg-amber-300" />
      </LinearGradient>

      <Card className="mb-4">
        <Input
          label="Child's Name"
          icon="person"
          placeholder="e.g. Ayesha"
          value={childName}
          onChangeText={setChildName}
          autoCapitalize="words"
          returnKeyType="done"
          error={nameError}
        />
      </Card>

      <Card className="mb-4">
        <AgeStepper label="Age" value={age} onChange={setAge} />
      </Card>

      <Card className="mb-4">
        <Selector
          label="Language"
          options={LANGUAGE_OPTIONS}
          value={language}
          onChange={setLanguage}
        />
      </Card>

      <View className="mb-6">
        <CategoryPicker
          label="Story Category"
          value={category}
          onChange={setCategory}
        />
      </View>

      <Button
        label="Generate Story"
        icon="color-wand"
        size="lg"
        loading={generating}
        onPress={onGenerate}
      />

      <LoadingOverlay
        visible={generating}
        message="Sprinkling magic on your story..."
      />
    </ScreenContainer>
  );
}
