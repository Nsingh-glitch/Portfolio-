import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Toaster } from "@/components/ui/toaster";

function App() {
  useEffect(() => {
    let lenis;
    let cancelled = false;

    import("lenis")
      .then(({ default: Lenis }) => {
        if (cancelled) return;
        lenis = new Lenis({
          autoRaf: true,
          anchors: true,
          lerp: 0.08,
          respectReducedMotion: true,
          smoothWheel: true,
        });
      })
      .catch((error) => {
        console.error("Failed to initialize smooth scrolling.", error);
      });

    return () => {
      cancelled = true;
      lenis?.destroy();
    };
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Toaster />

      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;