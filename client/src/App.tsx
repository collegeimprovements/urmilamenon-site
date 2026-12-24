import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { useEffect } from "react";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Community from "./pages/Community";
import Home, { PrivateEvents, Schools, Keynotes, Author } from "./pages/Home";

// Global video autoplay manager — ensures ALL muted videos play as soon as they appear in the DOM.
// Uses MutationObserver so it catches videos added by any component at any time.
function useGlobalVideoAutoplay() {
  useEffect(() => {
    function playVideo(v: HTMLVideoElement) {
      if (v.controls || !v.muted) return; // only autoplay muted videos
      v.play().catch(() => {
        // Retry once after a short delay (handles cases where src isn't loaded yet)
        setTimeout(() => v.play().catch(() => {}), 300);
      });
    }

    // Play all videos already in the DOM. NOTE: select plain "video" — React sets
    // `muted` as a DOM property only, so a [muted] attribute selector matches nothing.
    document.querySelectorAll<HTMLVideoElement>("video").forEach(playVideo);

    // Watch for new video elements being added
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          const el = node as Element;
          if (el.tagName === "VIDEO") {
            playVideo(el as HTMLVideoElement);
          }
          el.querySelectorAll<HTMLVideoElement>("video").forEach(playVideo);
        });
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });

    // Re-attempt play for paused in-viewport videos. Runs on scroll (catches videos
    // that were off-screen at mount) and on the first touches — iOS blocks ALL
    // autoplay in Low Power / Data Saver mode, but a real user gesture may start
    // muted playback, so retrying inside touch handlers recovers those cases.
    const playVisiblePaused = () => {
      document.querySelectorAll<HTMLVideoElement>("video").forEach((v) => {
        if (v.controls || !v.muted || !v.paused) return;
        const rect = v.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          v.play().catch(() => {});
        }
      });
    };

    window.addEventListener("scroll", playVisiblePaused, { passive: true });
    window.addEventListener("touchstart", playVisiblePaused, { passive: true });
    window.addEventListener("pointerdown", playVisiblePaused, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", playVisiblePaused);
      window.removeEventListener("touchstart", playVisiblePaused);
      window.removeEventListener("pointerdown", playVisiblePaused);
    };
  }, []);
}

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
  useGlobalVideoAutoplay();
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
