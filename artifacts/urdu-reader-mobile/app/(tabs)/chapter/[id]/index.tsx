import * as Haptics from "expo-haptics";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import {
  FlatList,
  Platform,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useBook } from "@/context/BookContext";
import { Section } from "@/types/book";

export default function ChapterScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const chapterId = parseInt(id ?? "0", 10);
  const { book, darkMode } = useBook();
  const insets = useSafeAreaInsets();

  const chapter = book.chapters[chapterId];

  const bg = darkMode ? "#111827" : "#FFFBF7";
  const cardBg = darkMode ? "#1F2937" : "#FFFFFF";
  const textPrimary = darkMode ? "#F9FAFB" : "#1F2937";
  const textSecondary = darkMode ? "#9CA3AF" : "#6B7280";
  const borderColor = darkMode ? "#374151" : "#E5E7EB";
  const dividerColor = darkMode ? "#374151" : "#F3F4F6";

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const handleBack = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  };

  const handleSectionPress = (sectionIdx: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/chapter/${chapterId}/section/${sectionIdx}`);
  };

  const renderSection = ({ item, index }: { item: Section; index: number }) => (
    <Pressable
      testID={`section-${index}`}
      onPress={() => handleSectionPress(index)}
      style={({ pressed }) => [
        styles.sectionItem,
        {
          backgroundColor: pressed ? (darkMode ? "#374151" : "#F0FDF4") : cardBg,
          borderBottomColor: dividerColor,
          borderBottomWidth: index < (chapter?.sections.length ?? 1) - 1 ? 1 : 0,
        },
      ]}
    >
      <View style={styles.sectionRight}>
        <Text style={[styles.sectionArrow, { color: "#047857" }]}>›</Text>
      </View>
      <View style={styles.sectionMeta}>
        <Text style={[styles.sectionNum, { color: textSecondary }]}>حصہ {index + 1}</Text>
      </View>
      <Text style={[styles.sectionTitle, { color: textPrimary }]} numberOfLines={2}>
        {item.title}
      </Text>
    </Pressable>
  );

  if (!chapter) {
    return (
      <View style={[styles.container, { backgroundColor: bg, justifyContent: "center", alignItems: "center" }]}>
        <Text style={{ color: textPrimary, fontSize: 18 }}>باب نہیں ملا</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <StatusBar barStyle="light-content" backgroundColor="#064E3B" />

      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 10 }]}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            onPress={handleBack}
            style={styles.backBtn}
            accessibilityLabel="Go back"
          >
            <Text style={styles.backBtnText}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={2}>
            {chapter.title}
          </Text>
        </View>
        <Text style={styles.headerMeta}>
          {chapter.sections.length} حصے
        </Text>
      </View>

      {/* Sections List */}
      <FlatList
        data={chapter.sections}
        keyExtractor={(_, i) => String(i)}
        renderItem={renderSection}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: bottomPad + 16 },
        ]}
        ListHeaderComponent={
          <View style={[styles.listCard, { backgroundColor: cardBg, borderColor }]}>
          </View>
        }
        showsVerticalScrollIndicator={false}
        scrollEnabled={chapter.sections.length > 0}
        style={{ marginTop: 16 }}
        ItemSeparatorComponent={null}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={{ color: textSecondary, fontSize: 16 }}>کوئی حصہ نہیں ملا</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    backgroundColor: "#064E3B",
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  headerRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
  },
  headerTitle: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "right",
    writingDirection: "rtl",
    lineHeight: 26,
  },
  headerMeta: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 13,
    textAlign: "right",
    marginTop: 6,
    writingDirection: "rtl",
    fontFamily: "Inter_400Regular",
  },
  backBtn: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 20,
    width: 38,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
    flexShrink: 0,
  },
  backBtnText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "300",
    lineHeight: 26,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 0,
  },
  listCard: {
    borderRadius: 10,
    borderWidth: 1,
    overflow: "hidden",
  },
  sectionItem: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 10,
    backgroundColor: "#FFFFFF",
  },
  sectionRight: {
    alignItems: "center",
    justifyContent: "center",
    width: 24,
    flexShrink: 0,
  },
  sectionArrow: {
    fontSize: 22,
    fontWeight: "300",
  },
  sectionMeta: {
    alignItems: "center",
    flexShrink: 0,
  },
  sectionNum: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    writingDirection: "rtl",
  },
  sectionTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: "600",
    textAlign: "right",
    writingDirection: "rtl",
    lineHeight: 26,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
  },
});
