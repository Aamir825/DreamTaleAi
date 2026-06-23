import { useCallback, useMemo, useState } from "react";
import { Alert, FlatList, RefreshControl, View } from "react-native";
import { router, useFocusEffect } from "expo-router";

import { EmptyState, Header, Input, StoryCard } from "@/components";
import { useStoryStore } from "@/store/useStoryStore";
import { Story } from "@/types";

/** Saved Stories (Library) — search, open, and delete saved stories. */
export default function SavedScreen() {
  const saved = useStoryStore((s) => s.saved);
  const loading = useStoryStore((s) => s.loadingSaved);
  const loadSaved = useStoryStore((s) => s.loadSaved);
  const remove = useStoryStore((s) => s.remove);
  const setCurrent = useStoryStore((s) => s.setCurrent);

  const [search, setSearch] = useState("");

  useFocusEffect(
    useCallback(() => {
      loadSaved();
    }, [loadSaved]),
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return saved;
    return saved.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.childName.toLowerCase().includes(q) ||
        s.content.toLowerCase().includes(q),
    );
  }, [saved, search]);

  const openStory = (story: Story) => {
    setCurrent(story);
    router.push("/story");
  };

  const confirmDelete = (story: Story) => {
    Alert.alert("Delete Story", `Delete "${story.title}"?`, [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => remove(story.id) },
    ]);
  };

  return (
    <View className="flex-1 bg-slate-50 dark:bg-slate-950">
      <Header
        title="My Library"
        subtitle="Saved stories"
        badge={`${saved.length} ${saved.length === 1 ? "story" : "stories"}`}
        showThemeToggle
      />

      <View className="px-5 pb-2 pt-4">
        <Input
          icon="search"
          placeholder="Search stories..."
          value={search}
          onChangeText={setSearch}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 8,
          paddingBottom: 140,
          flexGrow: 1,
        }}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={loadSaved}
            tintColor="#0F5132"
          />
        }
        renderItem={({ item }) => (
          <StoryCard
            story={item}
            onPress={() => openStory(item)}
            onDelete={() => confirmDelete(item)}
          />
        )}
        ListEmptyComponent={
          loading ? null : (
            <EmptyState
              icon={search ? "search" : "library-outline"}
              title={search ? "No matches" : "No saved stories yet"}
              subtitle={
                search
                  ? "Try a different search term."
                  : "Generate a story and tap Save to see it here."
              }
            />
          )
        }
      />
    </View>
  );
}
