import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Eye, EyeOff, Camera, Star, Search } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import LightboxModal from '../components/LightboxModal';
import { GALLERY_FRAMES, GalleryFrame } from '../data/clubData';

type GalleryCategory = 'All' | GalleryFrame['category'] | 'Selects';

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Shutter Stories Winners',
  'Crew Clicks',
  'Event Coverage',
  'Cinematography',
  'Selects',
];

const SELECTS_KEY = 'pixela-gallery-selects';

export default function GalleryPage() {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [query, setQuery] = useState('');
  const [showExif, setShowExif] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [selects, setSelects] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SELECTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SELECTS_KEY, JSON.stringify(selects));
    } catch {
      // ignore storage errors
    }
  }, [selects]);

  const toggleSelect = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelects((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const visibleFrames = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GALLERY_FRAMES.filter((f) => {
      const catMatch =
        category === 'All'
          ? true
          : category === 'Selects'
          ? selects.includes(f.id)
          : f.category === category;
      const textMatch =
        !q ||
        f.title.toLowerCase().includes(q) ||
        f.photographer.toLowerCase().includes(q) ||
        f.eventOrPlace.toLowerCase().includes(q) ||
        f.camera.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, query, selects]);

  return (
    <div className="bg-[#0d0d0c] text-[#f2efe9] min-h-screen">
      <PageHeader
        index="04"
        tag="Contact Sheet &amp; Exhibition"
        title="Pixela"
        italicAccent="Gallery"
        description="Selected photographs clicked by our crew members across street walks, architecture runs, and studio sessions—alongside official campus events covered by the Pixela team."
        metaRight={`${GALLERY_FRAMES.length} ARCHIVAL FRAMES · STAR SELECTS OR INSPECT`}
      />

      {/* CONTROLS BAR */}
      <section className="sticky top-16 sm:top-20 z-30 bg-[#0d0d0c]/92 backdrop-blur-md border-b border-[#f2efe9]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3">
          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const count =
                cat === 'All'
                  ? GALLERY_FRAMES.length
                  : cat === 'Selects'
                  ? selects.length
                  : GALLERY_FRAMES.filter((f) => f.category === cat).length;
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 font-mono-exif text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                    active
                      ? 'bg-[#e08a2b] text-[#0d0d0c] border-[#e08a2b] font-semibold'
                      : 'border-[#f2efe9]/18 text-[#d8d2c5] hover:border-[#e08a2b]'
                  }`}
                >
                  {cat === 'Selects' && (
                    <Star
                      className={`w-3 h-3 ${
                        active ? 'fill-[#0d0d0c]' : 'fill-[#e08a2b] text-[#e08a2b]'
                      }`}
                    />
                  )}
                  <span>
                    {cat} ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 text-[#a39e93] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search shot or crew..."
                className="w-full bg-[#151513] border border-[#f2efe9]/20 pl-8 pr-3 py-2 font-mono-exif text-xs text-[#f2efe9] placeholder:text-[#6e6a61] focus:outline-none focus:border-[#e08a2b]"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowExif((v) => !v)}
              className="inline-flex items-center gap-2 border border-[#f2efe9]/20 px-3.5 py-2 font-mono-exif text-xs uppercase tracking-[0.14em] text-[#d8d2c5] hover:border-[#e08a2b] hover:text-[#e08a2b] transition-colors cursor-pointer"
            >
              {showExif ? (
                <>
                  <Eye className="w-3.5 h-3.5 text-[#e08a2b]" />
                  <span>EXIF: On</span>
                </>
              ) : (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Clean Print</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* CONTACT SHEET MASONRY GRID */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {visibleFrames.length === 0 ? (
            <div className="border border-[#f2efe9]/15 bg-[#151513] p-12 text-center font-mono-exif text-sm text-[#a39e93]">
              {category === 'Selects'
                ? 'No frames marked as Select yet. Click the ★ icon on any frame to save it.'
                : `No frames matched "${query}".`}
            </div>
          ) : (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {visibleFrames.map((frame, index) => {
                const isPicked = selects.includes(frame.id);
                return (
                  <motion.article
                    key={frame.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: Math.min(index * 0.03, 0.25) }}
                    onClick={() => setLightboxIdx(index)}
                    className="break-inside-avoid group relative bg-[#151513] border border-[#f2efe9]/12 hover:border-[#e08a2b] transition-colors cursor-pointer overflow-hidden"
                  >
                    {showExif && (
                      <div className="flex items-center justify-between px-3.5 py-2 border-b border-[#f2efe9]/10 font-mono-exif text-[10px] uppercase tracking-[0.16em] text-[#a39e93]">
                        <span className="text-[#e08a2b] font-semibold">
                          {frame.frameNumber}
                        </span>
                        <span>{frame.category}</span>
                      </div>
                    )}

                    <div className="relative overflow-hidden">
                      <img
                        src={frame.image}
                        alt={frame.title}
                        loading="lazy"
                        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rule-of-thirds opacity-0 group-hover:opacity-75 transition-opacity duration-300"
                      />

                      <button
                        type="button"
                        onClick={(e) => toggleSelect(frame.id, e)}
                        aria-label={isPicked ? 'Remove Select' : 'Mark Select'}
                        className={`absolute top-3 left-3 p-1.5 border transition-all cursor-pointer ${
                          isPicked
                            ? 'bg-[#e08a2b] border-[#e08a2b] text-[#0d0d0c]'
                            : 'bg-[#0d0d0c]/85 border-[#f2efe9]/25 text-[#f2efe9] opacity-80 group-hover:opacity-100 hover:border-[#e08a2b]'
                        }`}
                      >
                        <Star
                          className={`w-3.5 h-3.5 ${isPicked ? 'fill-[#0d0d0c]' : ''}`}
                        />
                      </button>

                      <span className="absolute top-3 right-3 bg-[#0d0d0c]/85 border border-[#f2efe9]/25 p-1.5 text-[#f2efe9] opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div className="p-4 space-y-2">
                      <div>
                        <h3 className="font-syne font-bold text-base text-[#f2efe9] group-hover:text-[#e08a2b] transition-colors">
                          {frame.title}
                        </h3>
                        <p className="text-xs text-[#a39e93] mt-0.5">
                          {frame.eventOrPlace} ·{' '}
                          <span className="text-[#d8d2c5]">{frame.photographer}</span>
                        </p>
                      </div>

                      {showExif && (
                        <div className="pt-2 border-t border-[#f2efe9]/10 flex flex-wrap items-center justify-between gap-2 font-mono-exif text-[10px] text-[#6e6a61]">
                          <span className="inline-flex items-center gap-1 text-[#a39e93]">
                            <Camera className="w-3 h-3 text-[#e08a2b]" />
                            {frame.camera} · {frame.lens}
                          </span>
                          <span>
                            {frame.aperture} · {frame.shutter} · {frame.iso}
                          </span>
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <LightboxModal
        frames={visibleFrames}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelect={(idx) => setLightboxIdx(idx)}
      />
    </div>
  );
}
