import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggleButton from './ThemeToggleButton';

const NAV_ITEMS = [
  { path: '/', label: 'Home', index: '01' },
  { path: '/about', label: 'About', index: '02' },
  { path: '/leadership', label: 'Leadership', index: '03' },
  { path: '/gallery', label: 'Gallery', index: '04' },
  { path: '/contact', label: 'Contact', index: '05' },
];

export function ApertureLogo({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="16" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="18" cy="18" r="5" stroke="#e08a2b" strokeWidth="1.5" />
      <path d="M18 2L22.5 13.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M31.8 10L21.5 15.8" stroke="currentColor" strokeWidth="1.2" />
      <path d="M31.8 26L22.5 20.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M18 34L13.5 22.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M4.2 26L14.5 20.2" stroke="currentColor" strokeWidth="1.2" />
      <path d="M4.2 10L13.5 15.5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#0d0d0c]/92 backdrop-blur-md border-b border-[#f2efe9]/12'
          : 'bg-gradient-to-b from-[#0d0d0c]/90 via-[#0d0d0c]/55 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Brand */}
        <NavLink
          to="/"
          className="group flex items-center gap-3 text-[#f2efe9] focus:outline-none"
        >
          <ApertureLogo className="w-8 h-8 text-[#f2efe9] transition-transform duration-500 group-hover:rotate-45" />
          <div className="flex flex-col leading-none">
            <span className="font-syne font-extrabold tracking-[0.16em] text-base sm:text-lg">
              PIXELA
            </span>
            <span className="font-mono-exif text-[10px] tracking-[0.2em] text-[#a39e93] uppercase">
              Behind The Glass · OGI Bhopal
            </span>
          </div>
        </NavLink>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative px-3.5 py-2 text-xs font-mono-exif uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? 'text-[#f2efe9]'
                    : 'text-[#a39e93] hover:text-[#f2efe9]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="text-[#e08a2b] mr-1.5 opacity-80">
                    {item.index}
                  </span>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute bottom-0.5 left-3.5 right-3.5 h-[2px] bg-[#e08a2b]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Theme Toggle + Mobile Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <ThemeToggleButton compact />

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center p-2 border border-[#f2efe9]/20 text-[#f2efe9] hover:border-[#e08a2b] transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            className="md:hidden bg-[#0d0d0c]/98 border-b border-[#f2efe9]/15 px-6 py-6"
          >
            <div className="flex flex-col divide-y divide-[#f2efe9]/10">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `py-4 flex items-center justify-between font-mono-exif uppercase tracking-[0.18em] text-sm ${
                      isActive ? 'text-[#e08a2b]' : 'text-[#f2efe9]'
                    }`
                  }
                >
                  <span>
                    <span className="text-[#a39e93] mr-3">{item.index}</span>
                    {item.label}
                  </span>
                  <span className="text-xs text-[#6e6a61]">[VIEW]</span>
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
