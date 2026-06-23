import AsyncStorage from "@react-native-async-storage/async-storage";

import { STORAGE_KEYS } from "@/constants";
import { Story } from "@/types";

/** Generic JSON-safe AsyncStorage helpers. */
export async function getItem<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch (err) {
    console.warn(`getItem(${key}) failed:`, err);
    return null;
  }
}

export async function setItem<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`setItem(${key}) failed:`, err);
  }
}

export async function removeItem(key: string): Promise<void> {
  try {
    await AsyncStorage.removeItem(key);
  } catch (err) {
    console.warn(`removeItem(${key}) failed:`, err);
  }
}

/** Convenience helpers for the stories cache. */
export const readCachedStories = () =>
  getItem<Story[]>(STORAGE_KEYS.storiesCache).then((s) => s ?? []);

export const cacheStories = (stories: Story[]) =>
  setItem(STORAGE_KEYS.storiesCache, stories);
