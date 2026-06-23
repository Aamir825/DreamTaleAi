import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  where,
} from "firebase/firestore";

import { COLLECTIONS } from "@/constants";
import { db, isFirebaseConfigured } from "@/services/firebase";
import { cacheStories, readCachedStories } from "@/utils/storage";
import { NewStory, Story } from "@/types";

/**
 * Story persistence backed by Firestore, with an AsyncStorage cache that
 * doubles as an offline fallback when Firebase isn't configured/reachable.
 */

const storiesCol = () => collection(db, COLLECTIONS.stories);

function mapDoc(id: string, data: Record<string, unknown>): Story {
  return {
    id,
    title: String(data.title ?? "Untitled"),
    content: String(data.content ?? ""),
    childName: String(data.childName ?? ""),
    age: Number(data.age ?? 0),
    language: (data.language as Story["language"]) ?? "en",
    category: (data.category as Story["category"]) ?? "adventure",
    createdAt: Number(data.createdAt ?? 0),
    userId: data.userId ? String(data.userId) : undefined,
  };
}

/** Persist a new story. Returns the created story with its assigned id. */
export async function saveStory(input: NewStory): Promise<Story> {
  if (!isFirebaseConfigured) {
    // Offline / demo mode: store locally only.
    const local: Story = { ...input, id: `local-${input.createdAt}` };
    const existing = await readCachedStories();
    await cacheStories([local, ...existing]);
    return local;
  }

  const ref = await addDoc(storiesCol(), input);
  const story: Story = { ...input, id: ref.id };

  // Keep the cache warm.
  const existing = await readCachedStories();
  await cacheStories([story, ...existing.filter((s) => s.id !== story.id)]);
  return story;
}

/** Fetch all stories (optionally for a specific user), newest first. */
export async function fetchStories(userId?: string): Promise<Story[]> {
  if (!isFirebaseConfigured) {
    return readCachedStories();
  }

  try {
    const constraints = userId ? [where("userId", "==", userId)] : [];
    const q = query(
      storiesCol(),
      ...constraints,
      orderBy("createdAt", "desc"),
    );
    const snap = await getDocs(q);
    const stories = snap.docs.map((d) => mapDoc(d.id, d.data()));
    await cacheStories(stories);
    return stories;
  } catch (err) {
    // Network error -> serve from cache so the screen still renders.
    console.warn("fetchStories failed, using cache:", err);
    return readCachedStories();
  }
}

/** Delete a story by id from Firestore and the local cache. */
export async function deleteStory(id: string): Promise<void> {
  if (isFirebaseConfigured && !id.startsWith("local-")) {
    await deleteDoc(doc(db, COLLECTIONS.stories, id));
  }
  const existing = await readCachedStories();
  await cacheStories(existing.filter((s) => s.id !== id));
}
