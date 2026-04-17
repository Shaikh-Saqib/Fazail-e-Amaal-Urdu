import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useColorScheme } from "react-native";

import sampleBook from "@/data/sample-book.json";
import { Book } from "@/types/book";

type FontSize = "small" | "medium" | "large";

interface BookContextType {
  book: Book;
  fontSize: FontSize;
  darkMode: boolean;
  setFontSize: (size: FontSize) => void;
  toggleDarkMode: () => void;
}

const BookContext = createContext<BookContextType | null>(null);

const FONT_SIZE_KEY = "@urdu_reader_font_size";
const DARK_MODE_KEY = "@urdu_reader_dark_mode";

export function BookProvider({ children }: { children: React.ReactNode }) {
  const systemColorScheme = useColorScheme();
  const [fontSize, setFontSizeState] = useState<FontSize>("medium");
  const [darkMode, setDarkMode] = useState(systemColorScheme === "dark");

  useEffect(() => {
    (async () => {
      try {
        const savedFontSize = await AsyncStorage.getItem(FONT_SIZE_KEY);
        if (savedFontSize) setFontSizeState(savedFontSize as FontSize);
        const savedDarkMode = await AsyncStorage.getItem(DARK_MODE_KEY);
        if (savedDarkMode !== null) setDarkMode(savedDarkMode === "true");
      } catch {}
    })();
  }, []);

  const setFontSize = async (size: FontSize) => {
    setFontSizeState(size);
    await AsyncStorage.setItem(FONT_SIZE_KEY, size);
  };

  const toggleDarkMode = async () => {
    const next = !darkMode;
    setDarkMode(next);
    await AsyncStorage.setItem(DARK_MODE_KEY, String(next));
  };

  return (
    <BookContext.Provider value={{ book: sampleBook as Book, fontSize, darkMode, setFontSize, toggleDarkMode }}>
      {children}
    </BookContext.Provider>
  );
}

export function useBook() {
  const ctx = useContext(BookContext);
  if (!ctx) throw new Error("useBook must be used within BookProvider");
  return ctx;
}
