import { Language, Option, StoryCategory } from "@/types";

export const APP_NAME = "DreamTales AI";

export const LANGUAGE_OPTIONS: Option<Language>[] = [
  { label: "English", value: "en", emoji: "🇬🇧" },
  { label: "Urdu", value: "ur", emoji: "🇵🇰" },
];

export const CATEGORY_OPTIONS: Option<StoryCategory>[] = [
  { label: "Adventure", value: "adventure", emoji: "🗺️" },
  { label: "Animals", value: "animals", emoji: "🦁" },
  { label: "Islamic", value: "islamic", emoji: "🕌" },
  { label: "Fantasy", value: "fantasy", emoji: "🧚" },
  { label: "Space", value: "space", emoji: "🚀" },
];

/** Maps app language codes to BCP-47 locales used by expo-speech. */
export const SPEECH_LOCALES: Record<Language, string> = {
  en: "en-US",
  ur: "ur-PK",
};

export const MIN_AGE = 2;
export const MAX_AGE = 12;
export const DEFAULT_AGE = 5;

/** Firestore collection names. */
export const COLLECTIONS = {
  stories: "stories",
  users: "users",
} as const;

/** AsyncStorage keys. */
export const STORAGE_KEYS = {
  settings: "dreamtales:settings",
  storiesCache: "dreamtales:stories-cache",
} as const;
