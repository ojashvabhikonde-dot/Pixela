import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Maximize2, Search, Star } from 'lucide-react';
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

export default function PrismGalleryPage() {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [query, setQuery] = useState('');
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
    <div className="bg-[#070709] text-white min-h-screen">
      <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-14 pb-8 border-b border-white/10">
        <p className="text-xs font-mono-exif uppercase tracking-[0.2em] text-indigo-400">
          EXHIBITION &amp; PORTFOLIO
        </p>
        <h1 className="font-syne font-extrabold text-4xl sm:text-6xl mt-2">
          Pixela Gallery
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mt-3">
          Curated frames by our crew members alongside official event coverage. Star frames to
          build your own Selects reel, or click any photo to open the EXIF lightbox.
        </p>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const count =
                cat === 'All'
                  ? GALLERY_FRAMES.length
                  : cat === 'Selects'
                  ? selects.length
                  : GALLERY_FRAMES.filter((f) => f.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors inline-flex items-center gap-1.5 ${
                    category === cat
                      ? 'bg-gradient-to-r from-indigo-500 to-blue-600 text-white'
                      : 'bg-white/[0.04] border border-white/10 text-zinc-300 hover:border-indigo-400'
                  }`}
                >
                  {cat === 'Selects' && <Star className="w-3 h-3 fill-amber-400 text-amber-400" />}
                  <span>
                    {cat} ({count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search photographer, event..."
              className="w-full bg-white/[0.04] border border-white/15 rounded-lg pl-9 pr-4 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-400"
            />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        {visibleFrames.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-12 text-center text-sm text-zinc-400">
            {category === 'Selects'
              ? 'No frames starred yet. Click the star icon on any photo to add it to your Selects.'
              : `No frames matched "${query}".`}
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {visibleFrames.map((frame, idx) => {
              const isPicked = selects.includes(frame.id);
              return (
                <motion.article
                  key={frame.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setLightboxIdx(idx)}
                  className="break-inside-avoid mb-6 group rounded-2xl bg-white/[0.03] border border-white/10 overflow-hidden cursor-pointer hover:border-indigo-400/60 transition-colors"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={frame.image}
                      alt={frame.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto block transition-transform duration-500 group-hover:scale-105"
                    />
                    <button
                      type="button"
                      onClick={(e) => toggleSelect(frame.id, e)}
                      aria-label={isPicked ? 'Remove from Selects' : 'Pick Select'}
                      className={`absolute top-3 left-3 p-1.5 rounded-lg border transition-all cursor-pointer ${
                        isPicked
                          ? 'bg-amber-400/90 border-amber-300 text-black'
                          : 'bg-black/70 border-white/20 text-zinc-200 opacity-80 group-hover:opacity-100 hover:border-amber-300'
                      }`}
                    >
                      <Star
                        className={`w-3.5 h-3.5 ${isPicked ? 'fill-black' : ''}`}
                      />
                    </button>
                    <span className="absolute top-3 right-3 bg-black/75 p-1.5 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="p-4 space-y-1">
                    <p className="text-[11px] font-mono-exif text-indigo-300">
                      {frame.eventOrPlace}
                    </p>
                    <h3 className="font-syne font-bold text-base text-white">
                      {frame.title}
                    </h3>
                    <p className="text-xs text-zinc-400">
                      {frame.photographer} · {frame.camera} · {frame.aperture}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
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
