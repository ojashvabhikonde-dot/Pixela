import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Maximize2,
  Star,
  Columns3,
  Sparkles,
  Aperture,
  Upload,
} from 'lucide-react';
import LightboxModal from '../components/LightboxModal';
import CrewUploadModal from '../components/CrewUploadModal';
import { supabase, GalleryUploadRow } from '../lib/supabase';
import { GALLERY_FRAMES, GalleryFrame } from '../data/clubData';

type GalleryCategory = 'All' | GalleryFrame['category'] | 'Selects';
type ViewMode = 'masonry' | 'sheet' | 'scattered';

const CATEGORIES: GalleryCategory[] = [

];

const SELECTS_KEY = 'pixela-gallery-selects';

// Deterministic playful tilt angle per frame for Scattered Wall mode
function getTilt(id: string, idx: number): number {
  let hash = idx * 17;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % 1000;
  }
  return ((hash % 9) - 4) * 1.15; // -4.6deg to +4.6deg
}

export default function PrismGalleryPage() {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('masonry');
  const [query] = useState('');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [liveFrames, setLiveFrames] = useState<GalleryFrame[]>([]);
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

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    const loadUploads = async () => {
      const { data, error } = await supabase!
        .from('gallery_uploads')
        .select('*')
        .eq('approved', true)
        .order('created_at', { ascending: false });
      if (!active || error || !data) return;
      setLiveFrames(
        (data as GalleryUploadRow[]).map((row) => ({
          id: `sb-${row.id}`,
          frameNumber: row.frame_number,
          title: row.title,
          category: row.category,
          photographer: row.photographer,
          unit: row.unit,
          eventOrPlace: row.event_or_place,
          date: row.date,
          camera: row.camera,
          lens: row.lens,
          aperture: row.aperture,
          shutter: row.shutter,
          iso: row.iso,
          image: row.image_url,
        }))
      );
    };
    loadUploads();
    return () => {
      active = false;
    };
  }, []);

  const allFrames = useMemo(() => [...liveFrames, ...GALLERY_FRAMES], [liveFrames]);

  const toggleSelect = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSelects((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const visibleFrames = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allFrames.filter((f) => {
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
  }, [allFrames, category, query, selects]);

  return (
    <div className="bg-[#070709] text-white min-h-screen relative overflow-hidden">
      {/* Subtle Ambient Prism Glow Behind Header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-gradient-to-r from-indigo-600/20 via-fuchsia-500/15 to-cyan-500/20 blur-[120px]"
      />

      {/* Header & Controls */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-8 pt-14 pb-8 border-b border-white/10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono-exif uppercase tracking-[0.22em] text-indigo-300">
              <Aperture className="w-3.5 h-3.5 animate-[spin_10s_linear_infinite]" />
              <span>EXHIBITION &amp; ARCHIVE · {visibleFrames.length} FRAMES</span>
            </div>
            <h1 className="font-syne font-extrabold text-4xl sm:text-6xl mt-2 tracking-tight">
              Pixela{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-rose-400 bg-clip-text text-transparent">
                Gallery
              </span>
            </h1>
            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mt-3">
              Every frame displayed in its natural aspect ratio. Hover to focus the viewfinder,
              switch between curated layouts, or star your favorite shots into Selects.
            </p>
          </div>

          {/* Layout Switcher + Surprise Me */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center p-1 rounded-xl bg-white/[0.04] border border-white/10">
              {(
                [
                  { id: 'masonry', label: 'Masonry', icon: Columns3 },
                  { id: 'scattered', label: 'Wall', icon: Sparkles },

                ] as const
              ).map(({ id, label, icon: Icon }) => {
                const active = viewMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setViewMode(id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all ${active
                      ? 'bg-gradient-to-r from-indigo-500 to-blue-600 text-white shadow-md shadow-indigo-500/25'
                      : 'text-zinc-400 hover:text-white'
                      }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setUploadOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-400 hover:to-blue-500 text-white shadow-lg shadow-indigo-500/25 cursor-pointer transition-all"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload (Crew)</span>
            </button>
          </div>
        </div>

        {/* Filters + Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-all inline-flex items-center gap-1.5 ${category === cat
                    ? 'bg-gradient-to-r from-indigo-500 to-blue-600 text-white shadow-lg shadow-indigo-500/25'
                    : 'bg-white/[0.04] border border-white/10 text-zinc-300 hover:border-indigo-400'
                    }`}
                >
                  {cat === 'Selects' && <Star className="w-3 h-3 fill-amber-400 text-amber-400" />}

                </button>
              );
            })}
          </div>


        </div>
      </section>

      {/* Gallery Canvas */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-8 py-12">
        {visibleFrames.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-12 text-center text-sm text-zinc-400">
            {category === 'Selects'
              ? 'No frames starred yet. Click the star icon on any photo to add it to your Selects.'
              : `No frames matched "${query}".`}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${viewMode}-${category}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onMouseLeave={() => setHoveredId(null)}
              className={
                viewMode === 'sheet'
                  ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3'
                  : viewMode === 'scattered'
                    ? 'columns-1 sm:columns-2 lg:columns-3 gap-9 space-y-9 py-4'
                    : 'columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6'
              }
            >
              {visibleFrames.map((frame, idx) => {
                const isPicked = selects.includes(frame.id);
                const isHovered = hoveredId === frame.id;
                const isDimmed = hoveredId !== null && !isHovered;
                const tilt = viewMode === 'scattered' ? getTilt(frame.id, idx) : 0;

                return (
                  <motion.article
                    key={frame.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min((idx % 6) * 0.05, 0.25),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onMouseEnter={() => setHoveredId(frame.id)}
                    onClick={() => setLightboxIdx(idx)}
                    style={{
                      transform:
                        viewMode === 'scattered'
                          ? isHovered
                            ? 'rotate(0deg) scale(1.04) translateY(-6px)'
                            : `rotate(${tilt}deg)`
                          : undefined,
                    }}
                    className={`group relative cursor-pointer transition-all duration-500 ease-out will-change-transform ${viewMode === 'sheet'
                      ? 'rounded-md bg-[#0f0f13] border border-white/15 p-2 hover:border-amber-400/70'
                      : viewMode === 'scattered'
                        ? 'break-inside-avoid mb-9 rounded-sm bg-[#f5f2eb] p-2.5 pb-10 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]'
                        : 'break-inside-avoid mb-6 rounded-2xl overflow-hidden bg-white/[0.03] border border-white/10 hover:border-indigo-400/70 hover:shadow-[0_24px_60px_-15px_rgba(99,102,241,0.45)]'
                      } ${isDimmed ? 'opacity-40 scale-[0.98] saturate-50' : 'opacity-100 z-10'}`}
                  >
                    {/* Proof sheet top sprocket/frame label */}
                    {viewMode === 'sheet' && (
                      <div className="flex items-center justify-between text-[9px] font-mono-exif text-amber-300/80 mb-1.5 px-0.5 tracking-widest">
                        <span>{frame.frameNumber}</span>
                        <span className="text-zinc-500">{frame.aperture}</span>
                      </div>
                    )}

                    <div
                      className={`relative overflow-hidden ${viewMode === 'sheet' ? 'rounded-sm' : viewMode === 'scattered' ? 'rounded-[2px]' : ''
                        }`}
                    >
                      <img
                        src={frame.image}
                        alt={frame.title}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-auto block transition-transform duration-700 ease-out ${isHovered && viewMode !== 'scattered' ? 'scale-[1.04]' : 'scale-100'
                          }`}
                      />

                      {/* Viewfinder corner brackets on hover */}
                      {viewMode === 'masonry' && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        >
                          <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/90" />
                          <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white/90" />
                          <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white/90" />
                          <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/90" />
                        </div>
                      )}

                      {/* Subtle top-left Star & top-right Maximize */}
                      <button
                        type="button"
                        onClick={(e) => toggleSelect(frame.id, e)}
                        aria-label={isPicked ? 'Remove from Selects' : 'Pick Select'}
                        className={`absolute top-3 left-3 p-1.5 rounded-lg border backdrop-blur-md transition-all cursor-pointer z-20 ${isPicked
                          ? 'bg-amber-400 border-amber-300 text-black opacity-100'
                          : 'bg-black/60 border-white/25 text-zinc-200 opacity-0 group-hover:opacity-100 hover:border-amber-300'
                          }`}
                      >
                        <Star className={`w-3.5 h-3.5 ${isPicked ? 'fill-black' : ''}`} />
                      </button>

                      <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-md border border-white/20 p-1.5 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity z-20">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>

                      {/* Floating cinematic caption overlay on Masonry hover */}
                      {viewMode === 'masonry' && (
                        <div className="absolute inset-x-0 bottom-0 p-4 pt-12 bg-gradient-to-t from-black/90 via-black/45 to-transparent opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                          <div className="flex items-center justify-between gap-2 text-[10px] font-mono-exif uppercase tracking-wider text-indigo-300">
                            <span>{frame.frameNumber} · {frame.eventOrPlace}</span>
                            <span className="text-zinc-300">
                              {frame.aperture} · {frame.iso}
                            </span>
                          </div>
                          <h3 className="font-syne font-bold text-base text-white mt-0.5 leading-snug">
                            {frame.title}
                          </h3>
                          <p className="text-[11px] text-zinc-300 mt-0.5">
                            {frame.photographer} · {frame.camera}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Polaroid handwritten-style caption for Scattered Wall */}
                    {viewMode === 'scattered' && (
                      <div className="absolute inset-x-3 bottom-2.5 flex items-baseline justify-between gap-2 text-[#1d1c1a]">
                        <span className="font-syne font-bold text-xs truncate">
                          {frame.title}
                        </span>
                        <span className="font-mono-exif text-[10px] text-[#6b655c] shrink-0">
                          {frame.frameNumber}
                        </span>
                      </div>
                    )}

                    {/* Proof sheet footer */}
                    {viewMode === 'sheet' && (
                      <p className="mt-1.5 px-0.5 text-[11px] text-zinc-300 truncate font-medium">
                        {frame.title}
                      </p>
                    )}
                  </motion.article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        )}
      </section>

      <LightboxModal
        frames={visibleFrames}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onSelect={(idx) => setLightboxIdx(idx)}
      />

      <CrewUploadModal
        open={uploadOpen}
        onClose={() => setUploadOpen(false)}
        onUploaded={(newFrame) => setLiveFrames((prev) => [newFrame, ...prev])}
      />
    </div>
  );
}
