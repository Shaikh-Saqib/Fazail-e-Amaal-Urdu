import * as Haptics from "expo-haptics";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import {
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useBook } from "@/context/BookContext";

type FontSize = "small" | "medium" | "large";

const FONT_SIZES: Record<FontSize, number> = {
  small: 16,
  medium: 19,
  large: 23,
};

export default function ReaderScreen() {
  const { id, sectionId } = useLocalSearchParams<{ id: string; sectionId: string }>();
  const chapterId = parseInt(id ?? "0", 10);
  const sectionIdx = parseInt(sectionId ?? "0", 10);
  const { book, darkMode, fontSize, setFontSize } = useBook();
  const insets = useSafeAreaInsets();

  const chapter = book.chapters[chapterId];
  const section = chapter?.sections[sectionIdx];
  const totalSections = chapter?.sections.length ?? 0;

  const hasPrev = sectionIdx > 0;
  const hasNext = sectionIdx < totalSections - 1;

  const bg = darkMode ? "#111827" : "#FFFBF7";
  const cardBg = darkMode ? "#1F2937" : "#FFFFFF";
  const textPrimary = darkMode ? "#F9FAFB" : "#1F2937";
  const textSecondary = darkMode ? "#9CA3AF" : "#6B7280";
  const borderColor = darkMode ? "#374151" : "#E5E7EB";

  const topPad = Platform.OS === "web" ? 67 : insets.top;
  const bottomPad = Platform.OS === "web" ? 34 : insets.bottom;

  const handleBack = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  };

  const handlePrev = () => {
    if (!hasPrev) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.replace(`/chapter/${chapterId}/section/${sectionIdx - 1}`);
  };

  const handleNext = () => {
    if (!hasNext) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    router.replace(`/chapter/${chapterId}/section/${sectionIdx + 1}`);
  };

  const handleFontSize = (size: FontSize) => {
    Haptics.selectionAsync();
    setFontSize(size);
  };

  if (!chapter || !section) {
    return (
      <View style={[styles.container, { backgroundColor: bg, justifyContent: "center", alignItems: "center" }]}>
        <Text style={{ color: textPrimary, fontSize: 18, writingDirection: "rtl" }}>حصہ نہیں ملا</Text>
      </View>
    );
  }

  const progress = totalSections > 1 ? (sectionIdx) / (totalSections - 1) : 1;

  return (
    <View style={[styles.container, { backgroundColor: bg }]}>
      <StatusBar barStyle="light-content" backgroundColor="#064E3B" />

      {/* Main Header */}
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
            {section.title}
          </Text>
        </View>
      </View>

      {/* Sub-nav bar */}
      <View style={[styles.subNav, { backgroundColor: "#047857" }]}>
        <View style={styles.subNavLeft}>
          <TouchableOpacity
            onPress={handleNext}
            disabled={!hasNext}
            style={[styles.navBtn, { opacity: hasNext ? 1 : 0.35 }]}
          >
            <Text style={styles.navBtnText}>← اگلا</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handlePrev}
            disabled={!hasPrev}
            style={[styles.navBtn, { opacity: hasPrev ? 1 : 0.35 }]}
          >
            <Text style={styles.navBtnText}>پچھلا →</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.subNavMeta}>
          {sectionIdx + 1}/{totalSections}
        </Text>
      </View>

      {/* Progress Bar */}
      <View style={[styles.progressBar, { backgroundColor: borderColor }]}>
        <View style={[styles.progressFill, { width: `${progress * 100}%` as any }]} />
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: bottomPad + 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Font Size Controls */}
        <View style={[styles.fontControls, { borderColor }]}>
          <Text style={[styles.fontLabel, { color: textSecondary }]}>متن کا سائز:</Text>
          <View style={styles.fontBtns}>
            {(["small", "medium", "large"] as FontSize[]).map((size) => (
              <TouchableOpacity
                key={size}
                onPress={() => handleFontSize(size)}
                style={[
                  styles.fontBtn,
                  {
                    backgroundColor: fontSize === size ? "#064E3B" : cardBg,
                    borderColor,
                  },
                ]}
              >
                <Text style={[
                  styles.fontBtnText,
                  {
                    color: fontSize === size ? "#fff" : textSecondary,
                    fontSize: size === "small" ? 12 : size === "large" ? 18 : 15,
                  },
                ]}>
                  {size === "small" ? "ص" : size === "medium" ? "م" : "ک"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Article Card */}
        <View style={[styles.article, { backgroundColor: cardBg, borderColor }]}>
          <Text style={[styles.articleTitle, { color: "#064E3B", borderBottomColor: borderColor }]}>
            {section.title}
          </Text>
          <Text style={[
            styles.articleContent,
            { color: textPrimary, fontSize: FONT_SIZES[fontSize] },
          ]}>
            {section.content}
          </Text>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={[
        styles.bottomNav,
        {
          backgroundColor: cardBg,
          borderTopColor: borderColor,
          paddingBottom: bottomPad + 8,
        },
      ]}>
        <TouchableOpacity
          onPress={handleNext}
          disabled={!hasNext}
          style={[
            styles.bottomBtn,
            {
              backgroundColor: hasNext ? "#064E3B" : (darkMode ? "#374151" : "#F3F4F6"),
              opacity: hasNext ? 1 : 0.5,
            },
          ]}
        >
          <Text style={[styles.bottomBtnText, { color: hasNext ? "#fff" : textSecondary }]}>
            ← اگلا حصہ
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.back()}
          style={[styles.bottomBtnMid, { borderColor }]}
        >
          <Text style={[styles.bottomBtnMidText, { color: textSecondary }]}>فہرست</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handlePrev}
          disabled={!hasPrev}
          style={[
            styles.bottomBtn,
            {
              backgroundColor: hasPrev ? "#064E3B" : (darkMode ? "#374151" : "#F3F4F6"),
              opacity: hasPrev ? 1 : 0.5,
            },
          ]}
        >
          <Text style={[styles.bottomBtnText, { color: hasPrev ? "#fff" : textSecondary }]}>
            پچھلا حصہ →
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    backgroundColor: "#064E3B",
    paddingHorizontal: 16,
    paddingBottom: 14,
  },
  headerRow: {
    flexDirection: "row-reverse",
    alignItems: "center",
    gap: 12,
  },
  headerTitle: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
    textAlign: "right",
    writingDirection: "rtl",
    lineHeight: 24,
  },
  backBtn: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 20,
    width: 36,
    height: 36,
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
  subNav: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  subNavLeft: {
    flexDirection: "row-reverse",
    gap: 8,
  },
  navBtn: {
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  navBtnText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "600",
    writingDirection: "rtl",
  },
  subNavMeta: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 12,
    fontFamily: "Inter_400Regular",
  },
  progressBar: {
    height: 3,
    width: "100%",
  },
  progressFill: {
    height: 3,
    backgroundColor: "#B45309",
  },
  scrollView: { flex: 1 },
  scrollContent: {
    padding: 16,
    gap: 12,
  },
  fontControls: {
    flexDirection: "row-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    marginBottom: 4,
  },
  fontLabel: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    writingDirection: "rtl",
  },
  fontBtns: {
    flexDirection: "row-reverse",
    gap: 6,
  },
  fontBtn: {
    borderRadius: 6,
    borderWidth: 1,
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
  },
  fontBtnText: {
    fontWeight: "600",
    writingDirection: "rtl",
  },
  article: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  articleTitle: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "right",
    writingDirection: "rtl",
    marginBottom: 16,
    paddingBottom: 14,
    borderBottomWidth: 2,
    color: "#064E3B",
  },
  articleContent: {
    textAlign: "right",
    writingDirection: "rtl",
    lineHeight: 34,
    fontFamily: Platform.OS === "ios" ? "System" : undefined,
  },
  bottomNav: {
    flexDirection: "row-reverse",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 10,
    borderTopWidth: 1,
    gap: 8,
  },
  bottomBtn: {
    flex: 1,
    borderRadius: 8,
    paddingVertical: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  bottomBtnText: {
    fontSize: 14,
    fontWeight: "600",
    writingDirection: "rtl",
  },
  bottomBtnMid: {
    borderRadius: 8,
    paddingVertical: 11,
    paddingHorizontal: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  bottomBtnMidText: {
    fontSize: 13,
    fontFamily: "Inter_400Regular",
    writingDirection: "rtl",
  },
});
