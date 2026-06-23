/**
 * Shared domain types for DreamTales AI.
 */

export type Language = "en" | "ur";

export type StoryCategory =
  | "adventure"
  | "animals"
  | "islamic"
  | "fantasy"
  | "space";

export type ThemeMode = "light" | "dark" | "system";

/**
 * Inputs collected on the Home screen and used to generate a story.
 */
export interface StoryRequest {
  childName: string;
  age: number;
  language: Language;
  category: StoryCategory;
}

/**
 * A generated / saved story. `id` and `createdAt` are assigned by Firestore.
 */
export interface Story {
  id: string;
  title: string;
  content: string;
  childName: string;
  age: number;
  language: Language;
  category: StoryCategory;
  /** Stored as epoch milliseconds for easy sorting / serialization. */
  createdAt: number;
  userId?: string;
}

/** Story shape before it is persisted (no id yet). */
export type NewStory = Omit<Story, "id">;

/**
 * Minimal user model. In this app the user is anonymous/local by default,
 * but the model is Firestore-ready for when auth is added.
 */
export interface User {
  id: string;
  displayName?: string;
  preferredLanguage: Language;
  createdAt: number;
}

/** Generic option used by the Selector component. */
export interface Option<T extends string = string> {
  label: string;
  value: T;
  emoji?: string;
}
