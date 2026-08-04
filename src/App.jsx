import {
  Background3D,
  ErrorBoundary,
  Footer,
  Loading,
  Navbar,
} from "@/components/index";
import { useSEO } from "@/hooks/useSEO";
import Landing from "@/pages/Landing";
import AOS from "aos";
import "aos/dist/aos.css";
import { Suspense, useEffect } from "react";
import { BrowserRouter } from "react-router-dom";

function AppLayout() {
  useSEO();

  useEffect(() => {
    AOS.init({
      duration: 450,
      easing: "ease-out-cubic",
      once: true,
      offset: 0,
      delay: 0,
      mirror: false,
      // Let React paint [data-aos] nodes before AOS scans them
      startEvent: "DOMContentLoaded",
    });

    // Above-the-fold fix: force initial (hidden) state to paint, then animate.
    // Without this, hero elements get aos-animate in the same frame and never transition.
    const playAboveFold = () => {
      document.querySelectorAll("[data-aos]").forEach((el) => {
        el.classList.remove("aos-animate");
      });
      // Force layout so opacity:0 / translate apply before we re-trigger
      void document.body.offsetHeight;
      requestAnimationFrame(() => {
        AOS.refresh();
      });
    };

    const t0 = setTimeout(playAboveFold, 50);
    const t1 = setTimeout(() => AOS.refreshHard(), 400);
    window.addEventListener("load", playAboveFold);
    return () => {
      window.removeEventListener("load", playAboveFold);
      clearTimeout(t0);
      clearTimeout(t1);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <ErrorBoundary fallback={null}>
        <Background3D />
      </ErrorBoundary>
      <div className="app-content flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-grow">
          <ErrorBoundary>
            <Suspense fallback={<Loading />}>
              <Landing />
            </Suspense>
          </ErrorBoundary>
        </main>
        <Footer />
      </div>
    </div>
  );
}

function App() {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || undefined;

  return (
    <BrowserRouter basename={basename}>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;
