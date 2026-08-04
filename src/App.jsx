import {
  Background3D,
  ErrorBoundary,
  Footer,
  Loading,
  Navbar,
} from "@/components/index";
import { ThemeProvider, useTheme } from "@/context/ThemeContext";
import { useSEO } from "@/hooks/useSEO";
import Landing from "@/pages/Landing";
import AOS from "aos";
import "aos/dist/aos.css";
import { Suspense, useEffect } from "react";
import { BrowserRouter } from "react-router-dom";

function AppLayout() {
  useSEO();
  const { isDark } = useTheme();

  useEffect(() => {
    AOS.init({
      duration: 450,
      easing: "ease-out-cubic",
      once: true,
      offset: 0,
      delay: 0,
      mirror: false,
      startEvent: "DOMContentLoaded",
    });

    const playAboveFold = () => {
      document.querySelectorAll("[data-aos]").forEach((el) => {
        el.classList.remove("aos-animate");
      });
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

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isDark ? "#000000" : "#ffffff");
  }, [isDark]);

  return (
    <div className="min-h-screen flex flex-col bg-page">
      {isDark && (
        <ErrorBoundary fallback={null}>
          <Background3D raysColor="#ffffff" />
        </ErrorBoundary>
      )}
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
      <ThemeProvider>
        <AppLayout />
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
