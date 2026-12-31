import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  Award,
  Flame,
  ArrowRight,
  BatteryCharging,
  Sparkles,
  Calendar,
  MapPin,
  Layers,
} from 'lucide-react';
import {
  CLUB_META,
  SHUTTER_STORIES_DATA,
  DNA_PILLARS,
  CLUB_EVENTS,
} from '../data/clubData';
import HeroAssemblyBackground from '../components/HeroAssemblyBackground';
import CountUpNumber from '../components/CountUpNumber';
import KineticMarquee from '../components/KineticMarquee';

const EV_STEPS = [-2, -1, 0, 1, 2] as const;

const DNA_MEDIA = [
  {
    image: '/media/dna-01.webp',
    caption: '01 // AUTHENTIC VISION · UNSCRIPTED STREET FRAMING',
  },
  {
    image: '/media/dna-02.webp',
    caption: '02 // TECHNICAL PRECISION · OPTICS & 24FPS MOTION',
  },
  {
    image: '/media/dna-03.webp',
    caption: '03 // SHARED GROWTH · MANUABHAN TEKRI EXPEDITION',
  },
];

export default function PrismHomePage() {
  const [evValue, setEvValue] = useState<number>(0);
  const [activeDna, setActiveDna] = useState(0);
  const [posterTab, setPosterTab] = useState<'overview' | 'entries' | 'highlights'>('overview');

  const brightnessValue = 1 + evValue * 0.14;

  return (
    <div className="bg-[#070709] text-white">
      {/* HERO: PIXELA BEHIND THE GLASS + CONTINUOUS 21s-30s LOOPING CAMERA ASSEMBLY BG */}
      <section className="relative min-h-[calc(100svh-4rem)] flex flex-col justify-between px-4 sm:px-8 pt-6 pb-6 overflow-hidden border-b border-white/10">
        <HeroAssemblyBackground
          variant="prism"
          evBrightness={brightnessValue}
        />

        {/* Top Viewfinder HUD */}
        <div className="relative z-10 max-w-7xl w-full mx-auto flex items-center justify-between text-[11px] font-mono-exif tracking-widest text-zinc-400 pt-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span className="text-zinc-200 font-semibold">REC</span>
            <span>4K 60FPS</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span>SD 128GB</span>
            <span className="text-zinc-200">98%</span>
            <BatteryCharging className="w-4 h-4 text-emerald-400" />
          </div>
        </div>

        {/* Bottom Cinema Fade so the poster typography reads sharply while upper video stays 100% open */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] z-[1] bg-gradient-to-t from-[#070709] via-[#070709]/70 to-transparent"
        />

        {/* Subtle Left Vertical Cinema Coordinate */}
        <div
          aria-hidden="true"
          className="hidden lg:flex items-center gap-3 absolute right-8 top-1/2 -translate-y-1/2 z-10 [writing-mode:vertical-rl] text-[10px] font-mono-exif tracking-[0.35em] text-white/55 uppercase select-none"
        >
          <span>23.2599° N · 77.4126° E</span>
          <span className="w-px h-10 bg-white/30" />
          <span>OGI BHOPAL</span>
        </div>

        {/* Editorial Movie-Poster Hero anchored cleanly at bottom-left — ZERO boxy cards */}
        <div className="relative z-10 max-w-7xl w-full mx-auto mt-auto pt-32 pb-6">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {/* Giant PIXELA Brand Title */}
            <div className="flex items-center gap-4 sm:gap-5">
              <span className="w-3 sm:w-3.5 h-16 sm:h-24 lg:h-32 rounded-full bg-gradient-to-b from-cyan-400 via-indigo-400 to-rose-400 shrink-0" />
              <p className="font-syne font-extrabold text-7xl sm:text-9xl lg:text-[10rem] leading-[0.86] tracking-[0.14em] uppercase text-white [text-shadow:0_8px_36px_rgba(0,0,0,0.92)]">
                PIXELA
              </p>
            </div>

            {/* Smaller Kinetic Subtitle — Solid + Hollow Stroked Cinema Glass */}
            <h1 className="font-syne font-extrabold text-[clamp(2.4rem,6.8vw,5.25rem)] leading-[0.94] tracking-[0.05em] uppercase select-none">
              <span className="text-white [text-shadow:0_6px_24px_rgba(0,0,0,0.9)]">
                BEHIND THE{' '}
              </span>
              <span
                className="text-transparent transition-all duration-500 hover:text-white cursor-default"
                style={{
                  WebkitTextStroke: '1.5px rgba(255,255,255,0.95)',
                  filter: 'drop-shadow(0 6px 20px rgba(0,0,0,0.85))',
                }}
              >
                GLASS
              </span>
            </h1>
          </motion.div>
        </div>

        {/* Bottom Interactive Exposure Meter HUD */}
        <div className="relative z-10 max-w-7xl w-full mx-auto flex flex-wrap items-center justify-between gap-3 text-[10px] font-mono-exif text-zinc-400">
          <span>ISO {100 + Math.max(0, evValue) * 200}</span>

          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-1.5 bg-black/55 backdrop-blur-md border border-white/15 rounded-full px-3 py-1">
              {EV_STEPS.map((step) => (
                <button
                  key={step}
                  type="button"
                  onClick={() => setEvValue(step)}
                  className={`px-1.5 py-0.5 rounded-full transition-colors cursor-pointer ${evValue === step
                    ? 'bg-indigo-500 text-white font-bold'
                    : 'text-zinc-400 hover:text-white'
                    }`}
                >
                  {step > 0 ? `+${step}` : step}
                </button>
              ))}
            </div>
            <p className="tracking-[0.2em] text-[9px] text-zinc-400">
              + EXPOSURE METER ({evValue > 0 ? `+${evValue}` : evValue} EV)
            </p>
          </div>

          <span>OGI BHOPAL</span>
        </div>
      </section>

      <KineticMarquee variant="prism" />

      {/* SECTION 2: SHUTTER STORIES PHOTOGRAPHY EXHIBITION 2026 */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-20 sm:py-24 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1 text-[10px] font-mono-exif uppercase tracking-[0.16em] text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              {SHUTTER_STORIES_DATA.badge}
            </span>

            <div>
              <h2 className="font-syne font-extrabold text-4xl sm:text-5xl tracking-tight uppercase">
                {SHUTTER_STORIES_DATA.title}
              </h2>
              <p className="font-serif-editorial italic text-2xl sm:text-3xl bg-gradient-to-r from-indigo-400 via-rose-400 to-amber-400 bg-clip-text text-transparent mt-1">
                {SHUTTER_STORIES_DATA.subtitle}
              </p>
            </div>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {SHUTTER_STORIES_DATA.description}
            </p>

            {/* 3-Column Stats Bar */}
            <div className="grid grid-cols-3 border border-white/10 bg-white/[0.02] rounded-xl divide-x divide-white/10">
              {SHUTTER_STORIES_DATA.stats.map((st, idx) => (
                <motion.div
                  key={st.label}
                  whileHover={{ y: -2 }}
                  className="p-4 text-center"
                >
                  <p
                    className={`font-syne font-extrabold text-2xl sm:text-3xl ${idx === 0
                      ? 'text-white'
                      : idx === 1
                        ? 'text-indigo-400'
                        : 'text-amber-400'
                      }`}
                  >
                    <CountUpNumber value={st.value} />
                  </p>
                  <p className="font-mono-exif text-[9px] sm:text-[10px] tracking-wider text-zinc-400 mt-1">
                    {st.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-indigo-500 to-blue-600 text-white text-xs font-semibold tracking-[0.12em] uppercase hover:opacity-90 transition-opacity"
              >
                <span>EXPLORE EXHIBITION SHOWCASE</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/20 text-white text-xs font-semibold tracking-[0.12em] uppercase hover:border-indigo-400 transition-colors"
              >
                VIEW CLUB PORTFOLIO
              </Link>
            </div>
          </div>

          {/* Right: Interactive Tabbed Shutter Stories Poster Card */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative w-full max-w-md group">
              <div
                aria-hidden="true"
                className="absolute inset-0 -rotate-6 group-hover:-rotate-3 transition-transform duration-500 rounded-2xl bg-gradient-to-br from-amber-500/20 to-indigo-500/20 border border-white/10 scale-95"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rotate-6 group-hover:rotate-3 transition-transform duration-500 rounded-2xl bg-white/5 border border-white/10 scale-95"
              />

              <div className="relative rounded-2xl bg-[#111116] border border-white/15 p-6 space-y-4 shadow-2xl">
                <div className="flex items-center justify-between text-[10px] font-mono-exif text-amber-300 uppercase tracking-widest">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    SHUTTER STORIES DOSSIER
                  </span>
                  <Sparkles className="w-4 h-4" />
                </div>

                {/* Interactive Poster Tabs */}
                <div className="grid grid-cols-3 gap-1 bg-white/[0.04] p-1 rounded-xl border border-white/10">
                  {(
                    [
                      { id: 'overview', label: 'Poster' },
                      { id: 'entries', label: 'Categories' },
                      { id: 'highlights', label: 'Labs & Fun' },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setPosterTab(t.id)}
                      className={`py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${posterTab === t.id
                        ? 'bg-indigo-500 text-white'
                        : 'text-zinc-400 hover:text-white'
                        }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  {posterTab === 'overview' && (
                    <motion.div
                      key="overview"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3"
                    >
                      <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-white/10">
                        <img
                          src="/media/shutter-stories-team.webp"
                          alt="Shutter Stories Photography Exhibition"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex flex-col justify-end p-4">
                          <p className="font-serif-editorial italic text-3xl text-amber-200">
                            Shutter Stories
                          </p>
                          <p className="text-[11px] font-mono-exif text-zinc-200">
                            {SHUTTER_STORIES_DATA.dateTime}
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        Hosted at <strong className="text-white">{SHUTTER_STORIES_DATA.venue}</strong>.
                        Powered by {CLUB_META.institution}.
                      </p>
                    </motion.div>
                  )}

                  {posterTab === 'entries' && (
                    <motion.div
                      key="entries"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-3 py-2"
                    >
                      <p className="text-xs font-mono-exif text-zinc-400 uppercase">
                        Exhibition Entry Tiers
                      </p>
                      <div className="space-y-2.5">
                        {SHUTTER_STORIES_DATA.entryCategories.map((cat) => (
                          <div
                            key={cat.tier}
                            className="flex items-center justify-between rounded-xl bg-white/[0.04] border border-white/10 px-4 py-3"
                          >
                            <div>
                              <p className="font-syne font-bold text-sm text-white">
                                {cat.name}
                              </p>
                              <p className="text-[11px] text-zinc-400">{cat.note}</p>
                            </div>
                            <span className="font-syne font-extrabold text-xl text-amber-300">
                              {cat.price}
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {posterTab === 'highlights' && (
                    <motion.div
                      key="highlights"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="space-y-4 py-2"
                    >
                      <div>
                        <p className="text-xs font-semibold text-indigo-300 mb-2">
                          Free Masterclasses &amp; Event Highlights
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {SHUTTER_STORIES_DATA.highlights.map((h) => (
                            <span
                              key={h}
                              className="text-xs bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 px-2.5 py-1 rounded-full"
                            >
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-rose-300 mb-2">
                          Campus Attractions
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {SHUTTER_STORIES_DATA.attractions.map((a) => (
                            <span
                              key={a}
                              className="text-xs bg-rose-500/15 border border-rose-400/30 text-rose-200 px-2.5 py-1 rounded-full"
                            >
                              {a}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE OUR DNA — ARTISTIC VISION MEETS TECHNICAL MASTERY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-20 sm:py-24 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block rounded-full bg-indigo-500/10 border border-indigo-500/30 px-3.5 py-1 text-[10px] font-mono-exif uppercase tracking-[0.18em] text-indigo-300">
              {DNA_PILLARS.badge}
            </span>

            <h2 className="font-syne font-extrabold text-4xl sm:text-5xl leading-[1.02] uppercase">
              {DNA_PILLARS.headline}
            </h2>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {DNA_PILLARS.description}
            </p>

            <div className="space-y-2.5 pt-2">
              {DNA_PILLARS.items.map((item, idx) => {
                const Icon = idx === 0 ? Camera : idx === 1 ? Award : Flame;
                const isActive = activeDna === idx;
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setActiveDna(idx)}
                    onMouseEnter={() => setActiveDna(idx)}
                    className={`w-full text-left flex items-start gap-4 p-3.5 rounded-xl border transition-all cursor-pointer ${isActive
                      ? 'bg-white/[0.06] border-indigo-400/60'
                      : 'border-transparent hover:bg-white/[0.03]'
                      }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${isActive
                        ? 'bg-indigo-500/20 border-indigo-400 text-indigo-300'
                        : 'bg-white/5 border-white/10 text-zinc-400'
                        }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-syne font-bold text-sm uppercase tracking-wide text-white">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDna}
                initial={{ opacity: 0.25, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl"
              >
                <img
                  src={DNA_MEDIA[activeDna].image}
                  alt={DNA_MEDIA[activeDna].caption}
                  className="w-full aspect-[4/3] object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 bg-black/75 backdrop-blur-md border border-white/15 rounded-lg px-3.5 py-2 font-mono-exif text-[10px] tracking-wider text-indigo-200">
                  {DNA_MEDIA[activeDna].caption}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SECTION 4: PHOTOWALKS & CAMPUS COVERAGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10">
          <div>
            <p className="text-xs font-mono-exif uppercase tracking-widest text-indigo-400">
              FIELD EXPEDITIONS &amp; EVENTS
            </p>
            <h2 className="font-syne font-extrabold text-3xl sm:text-4xl mt-1">
              Photowalks &amp; Campus Coverage
            </h2>
          </div>
          <Link
            to="/gallery"
            className="text-xs font-mono-exif uppercase tracking-widest text-zinc-300 hover:text-white inline-flex items-center gap-1.5"
          >
            <span>VIEW ALL FRAMES</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLUB_EVENTS.slice(1, 4).map((ev, idx) => (
            <motion.div
              key={ev.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -6, scale: 1.015 }}
              className="rounded-2xl bg-white/[0.03] border border-white/10 overflow-hidden flex flex-col justify-between hover:border-indigo-400/50 transition-colors"
            >
              <div>
                <img
                  src={ev.image}
                  alt={ev.title}
                  className="w-full aspect-[16/10] object-cover"
                />
                <div className="p-5 space-y-2">
                  <div className="flex flex-wrap gap-3 text-[11px] font-mono-exif text-zinc-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-indigo-400" /> {ev.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-rose-400" /> {ev.location}
                    </span>
                  </div>
                  <h3 className="font-syne font-bold text-lg text-white">{ev.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{ev.summary}</p>
                </div>
              </div>
              <div className="px-5 py-3 border-t border-white/10 text-[11px] font-mono-exif text-indigo-300">
                {ev.outputSpecs}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
