import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Camera, Aperture, Clock, Gauge } from 'lucide-react';
import { GalleryFrame } from '../data/clubData';

interface LightboxModalProps {
  frames: GalleryFrame[];
  activeIndex: number | null;
  onClose: () => void;
  onSelect: (idx: number) => void;
}

export default function LightboxModal({
  frames,
  activeIndex,
  onClose,
  onSelect,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && frames[activeIndex] !== undefined;
  const current = isOpen ? frames[activeIndex!] : null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelect((activeIndex! + 1) % frames.length);
      if (e.key === 'ArrowLeft')
        onSelect((activeIndex! - 1 + frames.length) % frames.length);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, activeIndex, frames.length, onClose, onSelect]);

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] bg-[#0a0a09]/96 backdrop-blur-md flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-[#f2efe9]/12">
            <div className="flex items-center gap-3 font-mono-exif text-xs uppercase tracking-[0.16em]">
              <span className="text-[#e08a2b]">{current.frameNumber}</span>
              <span className="text-[#6e6a61]">/</span>
              <span className="text-[#d8d2c5]">{current.category}</span>
              <span className="hidden sm:inline text-[#6e6a61]">
                · {activeIndex! + 1} OF {frames.length}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 border border-[#f2efe9]/20 px-3 py-1.5 font-mono-exif text-xs uppercase tracking-[0.14em] text-[#f2efe9] hover:border-[#e08a2b] hover:text-[#e08a2b] transition-colors cursor-pointer"
            >
              <span>Close</span>
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Main Stage */}
          <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 sm:p-6 lg:p-8 items-center">
            <div className="lg:col-span-9 relative h-full flex items-center justify-center min-h-[260px]">
              <button
                type="button"
                onClick={() =>
                  onSelect((activeIndex! - 1 + frames.length) % frames.length)
                }
                aria-label="Previous frame"
                className="absolute left-1 sm:left-3 z-10 p-2.5 bg-[#0d0d0c]/85 border border-[#f2efe9]/20 text-[#f2efe9] hover:border-[#e08a2b] hover:text-[#e08a2b] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.img
                key={current.id}
                initial={{ opacity: 0.35, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                src={current.image}
                alt={current.title}
                className="max-h-[62vh] lg:max-h-[68vh] w-auto max-w-full object-contain border border-[#f2efe9]/12 shadow-2xl"
              />

              <button
                type="button"
                onClick={() => onSelect((activeIndex! + 1) % frames.length)}
                aria-label="Next frame"
                className="absolute right-1 sm:right-3 z-10 p-2.5 bg-[#0d0d0c]/85 border border-[#f2efe9]/20 text-[#f2efe9] hover:border-[#e08a2b] hover:text-[#e08a2b] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* EXIF Sidebar */}
            <div className="lg:col-span-3 bg-[#151513] border border-[#f2efe9]/12 p-5 space-y-5 self-center">
              <div>
                <p className="font-mono-exif text-[11px] uppercase tracking-[0.18em] text-[#e08a2b]">
                  {current.eventOrPlace}
                </p>
                <h3 className="font-syne font-bold text-xl text-[#f2efe9] mt-1">
                  {current.title}
                </h3>
                <p className="text-sm text-[#a39e93] mt-1">
                  Clicked by <span className="text-[#f2efe9]">{current.photographer}</span> ·{' '}
                  {current.unit}
                </p>
              </div>

              <div className="border-t border-[#f2efe9]/10 pt-4 space-y-2.5 font-mono-exif text-xs">
                <div className="flex items-center justify-between text-[#d8d2c5]">
                  <span className="flex items-center gap-2 text-[#a39e93]">
                    <Camera className="w-3.5 h-3.5 text-[#e08a2b]" /> Body
                  </span>
                  <span>{current.camera}</span>
                </div>
                <div className="flex items-center justify-between text-[#d8d2c5]">
                  <span className="flex items-center gap-2 text-[#a39e93]">
                    <Aperture className="w-3.5 h-3.5 text-[#e08a2b]" /> Optics
                  </span>
                  <span>{current.lens}</span>
                </div>
                <div className="flex items-center justify-between text-[#d8d2c5]">
                  <span className="flex items-center gap-2 text-[#a39e93]">
                    <Clock className="w-3.5 h-3.5 text-[#e08a2b]" /> Exposure
                  </span>
                  <span>
                    {current.aperture} · {current.shutter}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[#d8d2c5]">
                  <span className="flex items-center gap-2 text-[#a39e93]">
                    <Gauge className="w-3.5 h-3.5 text-[#e08a2b]" /> Sensitivity
                  </span>
                  <span>
                    {current.iso} · {current.date}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Filmstrip Thumbnail Scrubber */}
          <div className="border-t border-[#f2efe9]/12 bg-[#0d0d0c] px-4 sm:px-8 py-3 overflow-x-auto">
            <div className="flex items-center gap-2 min-w-max">
              {frames.map((frame, i) => (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => onSelect(i)}
                  className={`relative w-16 h-11 overflow-hidden border transition-all cursor-pointer ${
                    i === activeIndex
                      ? 'border-[#e08a2b] ring-1 ring-[#e08a2b] scale-105'
                      : 'border-[#f2efe9]/15 opacity-55 hover:opacity-100'
                  }`}
                >
                  <img
                    src={frame.image}
                    alt={frame.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
