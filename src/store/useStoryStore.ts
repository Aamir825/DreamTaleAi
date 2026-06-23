import { create } from "zustand";

import { generateStory } from "@/services/storyGenerator";
import {
  deleteStory as deleteStoryRemote,
  fetchStories,
  saveStory as saveStoryRemote,
} from "@/services/storyService";
import { NewStory, Story, StoryRequest } from "@/types";

interface StoryState {
  /** The most recently generated (not yet necessarily saved) story. */
  current: Story | null;
  /** Saved stories loaded from Firestore / cache. */
  saved: Story[];
  generating: boolean;
  loadingSaved: boolean;
  saving: boolean;
  error: string | null;

  generate: (req: StoryRequest) => Promise<Story | null>;
  loadSaved: () => Promise<void>;
  save: (story: Story) => Promise<void>;
  remove: (id: string) => Promise<void>;
  setCurrent: (story: Story | null) => void;
  clearError: () => void;
}

/**
 * Pure helper to create a fresh epoch timestamp. Isolated so the store stays
 * easy to reason about and test.
 */
const now = () => Date.now();

export const useStoryStore = create<StoryState>((set, get) => ({
  current: null,
  saved: [],
  generating: false,
  loadingSaved: false,
  saving: false,
  error: null,

  generate: async (req) => {
    set({ generating: true, error: null });
    try {
      const { title, content } = await generateStory(req);
      const story: Story = {
        id: `draft-${now()}`,
        title,
        content,
        childName: req.childName,
        age: req.age,
        language: req.language,
        category: req.category,
        createdAt: now(),
      };
      set({ current: story, generating: false });
      return story;
    } catch (err) {
      set({
        generating: false,
        error: err instanceof Error ? err.message : "Failed to generate story.",
      });
      return null;
    }
  },

  loadSaved: async () => {
    set({ loadingSaved: true, error: null });
    try {
      const stories = await fetchStories();
      set({ saved: stories, loadingSaved: false });
    } catch (err) {
      set({
        loadingSaved: false,
        error: err instanceof Error ? err.message : "Failed to load stories.",
      });
    }
  },

  save: async (story) => {
    set({ saving: true, error: null });
    try {
      const input: NewStory = {
        title: story.title,
        content: story.content,
        childName: story.childName,
        age: story.age,
        language: story.language,
        category: story.category,
        createdAt: now(),
        userId: story.userId,
      };
      const persisted = await saveStoryRemote(input);
      set((s) => ({
        saving: false,
        current: persisted,
        saved: [persisted, ...s.saved.filter((x) => x.id !== persisted.id)],
      }));
    } catch (err) {
      set({
        saving: false,
        error: err instanceof Error ? err.message : "Failed to save story.",
      });
    }
  },

  remove: async (id) => {
    // Optimistic removal.
    const previous = get().saved;
    set({ saved: previous.filter((s) => s.id !== id) });
    try {
      await deleteStoryRemote(id);
    } catch (err) {
      set({
        saved: previous,
        error: err instanceof Error ? err.message : "Failed to delete story.",
      });
    }
  },

  setCurrent: (story) => set({ current: story }),
  clearError: () => set({ error: null }),
}));
