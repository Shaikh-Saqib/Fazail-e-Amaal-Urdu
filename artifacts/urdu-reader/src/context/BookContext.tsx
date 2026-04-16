import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Book } from "@/types/book";
import sampleBook from "@/data/sample-book.json";

interface BookContextType {
  book: Book | null;
  loading: boolean;
  fontSize: "small" | "medium" | "large";
  darkMode: boolean;
  setFontSize: (size: "small" | "medium" | "large") => void;
  toggleDarkMode: () => void;
}

const BookContext = createContext<BookContextType | null>(null);

export function BookProvider({ children }: { children: ReactNode }) {
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [fontSize, setFontSize] = useState<"small" | "medium" | "large">("medium");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    setBook(sampleBook as Book);
    setLoading(false);
  }, []);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  return (
    <BookContext.Provider value={{ book, loading, fontSize, darkMode, setFontSize, toggleDarkMode }}>
      {children}
    </BookContext.Provider>
  );
}

export function useBook() {
  const ctx = useContext(BookContext);
  if (!ctx) throw new Error("useBook must be used inside BookProvider");
  return ctx;
}
