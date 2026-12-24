import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Community from "./pages/Community";
import Home, { PrivateEvents, Schools, Keynotes, Author } from "./pages/Home";

// Wouter keeps the scroll position across route changes, which lands you halfway
// down a brand new page. Reset to the top — unless the URL carries a hash, in
// which case the destination page scrolls to that section itself.
function useResetScrollOnRouteChange() {
  const [location] = useLocation();

  useEffect(() => {
    if (window.location.hash) return;
    // `instant` overrides the global `scroll-behavior: smooth`, so a route change
    // never animates the whole page length.
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);
}

function Router() {
  useResetScrollOnRouteChange();

  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/color-coded-conversations"} component={PrivateEvents} />
      <Route path="/schools" component={Schools} />
      <Route path="/keynotes" component={Keynotes} />
      <Route path="/author" component={Author} />
      <Route path={"/community"} component={Community} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function AppInner() {
  return (
    <TooltipProvider>
      <Toaster />
      <Router />
    </TooltipProvider>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <AppInner />
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
