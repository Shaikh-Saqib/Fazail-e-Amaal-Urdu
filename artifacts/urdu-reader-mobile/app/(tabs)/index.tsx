import * as Haptics from "expo-haptics";
import { router } from "expo-router";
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
import { useColors } from "@/hooks/useColors";
import { Chapter } from "@/types/book";

export default function HomeScreen() {
  const { book, darkMode, toggleDarkMode } = useBook();
  const colors = useColors();
  const insets = useSafeAreaInsets();

  const bg = darkMode ? "#111827" : "#FFFBF7";
  const cardBg = darkMode ? "#1F2937" : "#FFFFFF";
  const textPrimary = darkMode ? "#F9FAFB" : "#1F2937";
  const textSecondary = darkMode ? "#9CA3AF" : "#6B7280";
  const borderColor = darkMode ? "#374151" : "#E5E7EB";

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const handleChapterPress = (index: number) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(`/chapter/${index}`);
  };

  const renderChapter = ({ item, index }: { item: Chapter; index: number }) => (
    <Pressable
      testID={`chapter-${index}`}
      onPress={() => handleChapterPress(index)}
      style={({ pressed }) => [
        styles.chapterCard,
        {
          backgroundColor: cardBg,
          borderColor,
          opacity: pressed ? 0.85 : 1,
          transform: [{ scale: pressed ? 0.98 : 1 }],
        },
      ]}
    >
      <View style={styles.chapterLeft}>
        <View style={[styles.chapterBadge, { backgroundColor: "#064E3B" }]}>
          <Text style={styles.chapterBadgeText}>{index + 1}</Text>
        </View>
        <Text style={[styles.sectionCount, { color: textSecondary }]}>
          {item.sections.length} حصے
        </Text>
      </View>
      <Text style={[styles.chapterTitle, { color: textPrimary }]} numberOfLines={2}>
        {item.title}
      </Text>
    </Pressable>
  );

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#064E3B"
        translucent={Platform.OS === "android"}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 12 }]}>
        <View style={styles.headerContent}>
          <TouchableOpacity
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              toggleDarkMode();
            }}
            style={styles.darkModeBtn}
            accessibilityLabel="Toggle dark mode"
          >
            <Text style={styles.darkModeBtnText}>{darkMode ? "☀" : "☾"}</Text>
          </TouchableOpacity>
          <View style={styles.headerTitles}>
            <Text style={styles.headerTitle}>Urdu Book Reader</Text>
            <Text style={styles.headerSubtitle}>{book.title}</Text>
          </View>
        </View>
      </View>

      {/* Chapter List */}
      <FlatList
        data={book.chapters}
        keyExtractor={(_, i) => String(i)}
        renderItem={renderChapter}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: bottomPad + 16 },
        ]}
        ListHeaderComponent={
          <Text style={[styles.sectionLabel, { color: textSecondary }]}>ابواب</Text>
        }
        showsVerticalScrollIndicator={false}
        scrollEnabled={book.chapters.length > 0}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: "#064E3B",
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  headerContent: {
    flexDirection: "row-reverse",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  headerTitles: {
    flex: 1,
    alignItems: "flex-end",
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
    textAlign: "right",
    fontFamily: "Inter_700Bold",
  },
  headerSubtitle: {
    color: "rgba(255,255,255,0.85)",
    fontSize: 18,
    marginTop: 4,
    textAlign: "right",
    writingDirection: "rtl",
  },
  darkModeBtn: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 20,
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.25)",
    marginTop: 4,
  },
  darkModeBtnText: {
    fontSize: 18,
    color: "#fff",
  },
  listContent: {
    padding: 16,
    gap: 12,
  },
  sectionLabel: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "right",
    marginBottom: 8,
    fontFamily: "Inter_600SemiBold",
    writingDirection: "rtl",
  },
  chapterCard: {
    borderRadius: 10,
    borderWidth: 1,
    padding: 16,
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  chapterLeft: {
    alignItems: "center",
    gap: 4,
    flexShrink: 0,
  },
  chapterBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  chapterBadgeText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
    fontFamily: "Inter_700Bold",
  },
  sectionCount: {
    fontSize: 11,
    fontFamily: "Inter_400Regular",
    writingDirection: "rtl",
  },
  chapterTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "600",
    textAlign: "right",
    writingDirection: "rtl",
    lineHeight: 28,
  },
});
