import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BookProvider } from "@/context/BookContext";
import HomePage from "@/pages/HomePage";
import ChapterPage from "@/pages/ChapterPage";
import ReaderPage from "@/pages/ReaderPage";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={HomePage} />
      <Route path="/chapter/:id" component={ChapterPage} />
      <Route path="/chapter/:id/section/:sectionId" component={ReaderPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BookProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
      </BookProvider>
    </QueryClientProvider>
  );
}

export default App;
