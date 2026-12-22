import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ThemeProvider, useUiTheme } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PrismNavbar from './prism/PrismNavbar';
import PrismFooter from './prism/PrismFooter';
import PrismHomePage from './prism/PrismHomePage';

const ThreeLensCanvas = lazy(() => import('./components/ThreeLensCanvas'));
const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const LeadershipPage = lazy(() => import('./pages/LeadershipPage'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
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
  const { uiMode } = useUiTheme();
  const isPrism = uiMode === 'prism';
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  return (
    <div
      className={`relative min-h-screen flex flex-col transition-colors duration-300 ${isPrism ? 'prism-ui bg-[#070709] text-white' : 'bg-[#0d0d0c] text-[#f2efe9]'
        }`}
    >
      {/* Top Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className={`fixed top-0 left-0 right-0 h-[2px] origin-left z-[95] pointer-events-none ${isPrism
            ? 'bg-gradient-to-r from-cyan-400 via-indigo-400 to-rose-400'
            : 'bg-[#e08a2b]'
          }`}
      />
      {!isPrism && (
        <div aria-hidden="true" className="fixed inset-0 z-[90] film-grain" />
      )}

      {/* Interactive 3D Three.js Camera Lens & Bokeh Backdrop */}
      <Suspense fallback={null}>
        <ThreeLensCanvas uiMode={uiMode} />
      </Suspense>

      {isPrism ? <PrismNavbar /> : <Navbar />}

      <AnimatePresence mode="wait">
        <Suspense fallback={<div className="min-h-[60vh]" />}>
        <motion.main
          key={`${uiMode}-${location.pathname}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="flex-1 relative z-10"
        >
          <Routes location={location}>
            <Route
              path="/"
              element={isPrism ? <PrismHomePage /> : <HomePage />}
            />
            <Route
              path="/about"
              element={isPrism ? <PrismAboutPage /> : <AboutPage />}
            />
            <Route
              path="/leadership"
              element={isPrism ? <PrismLeadershipPage /> : <LeadershipPage />}
            />
            <Route
              path="/gallery"
              element={isPrism ? <PrismGalleryPage /> : <GalleryPage />}
            />
            <Route
              path="/contact"
              element={isPrism ? <PrismContactPage /> : <ContactPage />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.main>
        </Suspense>
      </AnimatePresence>

      {isPrism ? <PrismFooter /> : <Footer />}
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
