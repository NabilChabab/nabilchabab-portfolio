import { ErrorBoundary, Footer, Loading, Navbar } from "@/components/index";
import { ThemeProvider, useTheme } from "@/context/ThemeContext";
import { useSEO } from "@/hooks/useSEO";
import Landing from "@/pages/Landing";
import NotFound from "@/pages/NotFound";
import { splashEnd } from "@/utils/splash";
import { lazy, Suspense, useEffect } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from "react-router-dom";

// Loaded only when needed, so the first screen appears sooner
const Background3D = lazy(() =>
  splashEnd.then(() => import("@/components/Background3D")),
);
const Admin = lazy(() => import("@/admin/Admin"));
const FormPage = lazy(() => import("@/pages/FormPage"));
const ProjectDetail = lazy(() => import("@/pages/ProjectDetail"));
const Review = lazy(() => import("@/pages/Review"));
const Series = lazy(() => import("@/pages/Series"));
const SeriesPost = lazy(() => import("@/pages/SeriesPost"));
const Training = lazy(() => import("@/pages/Training"));

function AppLayout() {
  useSEO();
  const { isDark } = useTheme();
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  // New page: start at the top. Back/forward keeps the browser's own position.
  useEffect(() => {
    if (navigationType !== "POP" && !hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash, navigationType]);

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isDark ? "#000000" : "#ffffff");
  }, [isDark]);

  return (
    <div className="min-h-screen flex flex-col bg-page">
      {isDark && (
        <ErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <Background3D />
          </Suspense>
        </ErrorBoundary>
      )}
      <div className="app-content flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-grow">
          <ErrorBoundary>
            <Suspense fallback={<Loading />}>
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/projects/:slug" element={<ProjectDetail />} />
                <Route path="/training" element={<Training />} />
                <Route path="/chef-series" element={<Series />} />
                <Route path="/chef-series/:slug" element={<SeriesPost />} />
                <Route path="/review" element={<Review />} />
                <Route path="/f/:slug" element={<FormPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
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
        <Routes>
          <Route
            path="/admin/*"
            element={
              <ErrorBoundary>
                <Suspense fallback={<Loading />}>
                  <Admin />
                </Suspense>
              </ErrorBoundary>
            }
          />
          <Route path="*" element={<AppLayout />} />
        </Routes>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
