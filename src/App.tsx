import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import PrismNavbar from './prism/PrismNavbar';
import PrismFooter from './prism/PrismFooter';
import PrismHomePage from './prism/PrismHomePage';

const ThreeLensCanvas = lazy(() => import('./components/ThreeLensCanvas'));
const PrismAboutPage = lazy(() => import('./prism/PrismAboutPage'));
const PrismLeadershipPage = lazy(() => import('./prism/PrismLeadershipPage'));
const PrismGalleryPage = lazy(() => import('./prism/PrismGalleryPage'));
const PrismContactPage = lazy(() => import('./prism/PrismContactPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
}

function AppShell() {
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <div className="relative min-h-screen flex flex-col transition-colors duration-300 prism-ui bg-[#070709] text-white">
      {/* Top Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[95] pointer-events-none bg-gradient-to-r from-cyan-400 via-indigo-400 to-rose-400"
      />

      {/* Interactive 3D Three.js Camera Lens & Bokeh Backdrop */}
      <Suspense fallback={null}>
        <ThreeLensCanvas uiMode="prism" />
      </Suspense>

      <PrismNavbar />

      <AnimatePresence mode="wait">
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <motion.main
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 relative z-10"
          >
            <Routes location={location}>
              <Route path="/" element={<PrismHomePage />} />
              <Route path="/about" element={<PrismAboutPage />} />
              <Route path="/leadership" element={<PrismLeadershipPage />} />
              <Route path="/gallery" element={<PrismGalleryPage />} />
              <Route path="/contact" element={<PrismContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.main>
        </Suspense>
      </AnimatePresence>

      <PrismFooter />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AppShell />
      </BrowserRouter>
    </ThemeProvider>
  );
}
