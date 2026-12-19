import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Film, Camera, Sparkles, Calendar, MapPin } from 'lucide-react';
import {
  CORE_PILLARS,
  CLUB_EVENTS,
  CLUB_STATS,
  GALLERY_FRAMES,
} from '../data/clubData';
import ViewfinderCard from '../components/ViewfinderCard';
import HeroAssemblyBackground from '../components/HeroAssemblyBackground';
import CountUpNumber from '../components/CountUpNumber';
import KineticMarquee from '../components/KineticMarquee';

export default function HomePage() {
  const [activePillar, setActivePillar] = useState(CORE_PILLARS[0]);
  const [eventFilter, setEventFilter] = useState<
    'All' | 'Created by Pixela' | 'Photowalks & Labs' | 'Campus Coverage'
  >('All');

  const filteredEvents =
    eventFilter === 'All'
      ? CLUB_EVENTS
      : CLUB_EVENTS.filter((e) => e.category === eventFilter);

  return (
    <div className="bg-[#0d0d0c] text-[#f2efe9]">
      {/* HERO: BOLD INTRO + CONTINUOUS 21s-30s LOOPING CAMERA ASSEMBLY BG */}
      <section className="relative min-h-[90vh] flex flex-col justify-between pt-24 sm:pt-28 pb-8 overflow-hidden border-b border-[#f2efe9]/12">
        <HeroAssemblyBackground variant="darkroom" />

          {/* BOLD HERO STATEMENT */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto py-8 sm:py-12">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <h1 className="font-display font-bold text-[3.4rem] sm:text-[5.5rem] md:text-[7rem] lg:text-[8.6rem] leading-[0.88] tracking-tight text-[#f2efe9] uppercase">
                WE ARE{' '}
                <span className="text-[#e08a2b]">PIXELA</span>
                <br />
                PHOTOGRAPHY CLUB
              </h1>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-3 items-end">
                <p className="md:col-span-7 text-base sm:text-lg text-[#d8d2c5] leading-relaxed max-w-2xl">
                  The official student photography, cinematography, and visual storytelling
                  collective of OGI Bhopal—exploring light, camera craft, and human emotion
                  across 120+ covered events, outdoor photowalks, and Shutter Stories 2026.
                </p>

                <div className="md:col-span-5 flex flex-wrap md:justify-end gap-3">
                  <a
                    href="#events"
                    className="inline-flex items-center gap-2 bg-[#f2efe9] text-[#0d0d0c] px-5 py-3 font-mono-exif text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#e08a2b] transition-colors"
                  >
                    <span>Events &amp; Photowalks</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <Link
                    to="/gallery"
                    className="inline-flex items-center gap-2 border border-[#f2efe9]/30 bg-[#0d0d0c]/70 text-[#f2efe9] px-5 py-3 font-mono-exif text-xs uppercase tracking-[0.16em] hover:border-[#e08a2b] hover:text-[#e08a2b] transition-colors"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Open Gallery</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Hero Bottom Viewfinder Meter */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 font-mono-exif text-[11px] text-[#a39e93] border-t border-[#f2efe9]/12 pt-4">
            <div className="flex items-center gap-4">
              <span>
                EV [ -2 · 1 · <strong className="text-[#e08a2b]">0</strong> · 1 · +2 ]
              </span>
            </div>
            <div className="flex items-center gap-6">
              <span>12K+ SHOTS · 120+ EVENTS</span>
            </div>
          </div>
      </section>

      <KineticMarquee variant="darkroom" />

      {/* 35MM FILMSTRIP CONTACT REEL MARQUEE */}
      <section className="bg-[#151513] border-b border-[#f2efe9]/12 overflow-hidden">
        <div className="sprocket-strip opacity-55" />
        <div className="py-5 overflow-hidden">
          <div className="flex gap-4 w-max animate-reel">
            {[...GALLERY_FRAMES.slice(0, 8), ...GALLERY_FRAMES.slice(0, 8)].map(
              (frame, idx) => (
                <Link
                  key={`${frame.id}-${idx}`}
                  to="/gallery"
                  className="group relative w-56 sm:w-64 shrink-0 border border-[#f2efe9]/15 bg-[#0d0d0c] p-2 hover:border-[#e08a2b] transition-colors"
                >
                  <div className="flex items-center justify-between font-mono-exif text-[10px] text-[#a39e93] pb-1.5">
                    <span className="text-[#e08a2b]">{frame.frameNumber}</span>
                    <span>{frame.date}</span>
                  </div>
                  <div className="aspect-[3/2] overflow-hidden">
                    <img
                      src={frame.image}
                      alt={frame.title}
                      className="w-full h-full object-cover grayscale-[25%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                    />
                  </div>
                  <p className="font-mono-exif text-[10px] uppercase tracking-[0.12em] text-[#d8d2c5] truncate pt-1.5">
                    {frame.eventOrPlace}
                  </p>
                </Link>
              )
            )}
          </div>
        </div>
        <div className="sprocket-strip opacity-55" />
      </section>

      {/* WHAT WE DO & CORE PILLARS */}
      <section className="py-20 sm:py-28 border-b border-[#f2efe9]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#f2efe9]/12">
            <div>
              <p className="font-mono-exif text-xs uppercase tracking-[0.22em] text-[#e08a2b]">
                01 // Core Pillars &amp; Craft
              </p>
              <h2 className="font-display text-4xl sm:text-6xl text-[#f2efe9] mt-2 uppercase">
                What We Do In Pixela
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-[#a39e93]">
              Documents campus life at OGI Bhopal, conducts outdoor photowalks, curates
              exhibitions, and mentors creators in photography, videography, editing, and
              visual design.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 items-start">
            <div className="lg:col-span-6 divide-y divide-[#f2efe9]/12 border-y border-[#f2efe9]/12">
              {CORE_PILLARS.map((item) => {
                const active = activePillar.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActivePillar(item)}
                    onMouseEnter={() => setActivePillar(item)}
                    className={`w-full text-left py-6 px-4 transition-colors cursor-pointer flex items-start justify-between gap-4 ${
                      active ? 'bg-[#151513]' : 'hover:bg-[#151513]/50'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <span
                        className={`font-mono-exif text-[11px] uppercase tracking-[0.2em] ${
                          active ? 'text-[#e08a2b]' : 'text-[#6e6a61]'
                        }`}
                      >
                        {item.code}
                      </span>
                      <h3 className="font-syne font-bold text-xl sm:text-2xl text-[#f2efe9]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#a39e93]">{item.subtitle}</p>
                    </div>
                    <ArrowUpRight
                      className={`w-5 h-5 shrink-0 mt-1 transition-transform ${
                        active
                          ? 'text-[#e08a2b] translate-x-0.5 -translate-y-0.5'
                          : 'text-[#6e6a61]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="bg-[#151513] border border-[#f2efe9]/15 p-5 sm:p-6 space-y-5"
                >
                  <div className="relative aspect-[16/10] overflow-hidden border border-[#f2efe9]/12">
                    <img
                      src={activePillar.image}
                      alt={activePillar.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 bg-[#0d0d0c]/85 border border-[#f2efe9]/20 px-2.5 py-1 font-mono-exif text-[10px] uppercase tracking-[0.18em] text-[#e08a2b]">
                      {activePillar.code}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-syne font-bold text-2xl text-[#f2efe9]">
                      {activePillar.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#d8d2c5] leading-relaxed">
                      {activePillar.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#f2efe9]/10">
                    <p className="font-mono-exif text-[10px] uppercase tracking-[0.2em] text-[#a39e93] mb-2.5">
                      Focus Areas
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activePillar.highlights.map((d) => (
                        <span
                          key={d}
                          className="font-mono-exif text-xs border border-[#f2efe9]/15 bg-[#0d0d0c] px-3 py-1.5 text-[#f2efe9]"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* EVENTS CREATED, PHOTOWALKS & CAMPUS COVERAGE */}
      <section id="events" className="py-20 sm:py-28 border-b border-[#f2efe9]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
            <div>
              <p className="font-mono-exif text-xs uppercase tracking-[0.22em] text-[#e08a2b]">
                02 // Exhibitions, Walks &amp; Coverage
              </p>
              <h2 className="font-display text-4xl sm:text-6xl text-[#f2efe9] mt-2 uppercase">
                Events We Created &amp; Covered
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                ['All', 'Created by Pixela', 'Photowalks & Labs', 'Campus Coverage'] as const
              ).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setEventFilter(tab)}
                  className={`px-3.5 py-2 font-mono-exif text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                    eventFilter === tab
                      ? 'bg-[#e08a2b] text-[#0d0d0c] border-[#e08a2b] font-semibold'
                      : 'border-[#f2efe9]/18 text-[#d8d2c5] hover:border-[#e08a2b]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((ev, index) => (
              <ViewfinderCard
                key={ev.id}
                delay={index * 0.05}
                showGridOnHover
                className="flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-[#f2efe9]/12">
                  <img
                    src={ev.image}
                    alt={ev.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0c]/85 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="bg-[#0d0d0c]/88 border border-[#f2efe9]/20 px-2.5 py-1 font-mono-exif text-[10px] uppercase tracking-[0.15em] text-[#e08a2b]">
                      {ev.code}
                    </span>
                    <span className="bg-[#0d0d0c]/88 border border-[#f2efe9]/20 px-2.5 py-1 font-mono-exif text-[10px] uppercase tracking-[0.12em] text-[#f2efe9]">
                      {ev.category}
                    </span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-exif text-[11px] text-[#a39e93]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#e08a2b]" />
                        {ev.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#e08a2b]" />
                        {ev.location}
                      </span>
                    </div>
                    <h3 className="font-syne font-bold text-xl text-[#f2efe9] group-hover:text-[#e08a2b] transition-colors">
                      {ev.title}
                    </h3>
                    <p className="text-sm text-[#a39e93] leading-relaxed">
                      {ev.summary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#f2efe9]/10 space-y-1 font-mono-exif text-[11px]">
                    <p className="text-[#f2efe9] flex items-center gap-1.5">
                      <Film className="w-3.5 h-3.5 text-[#e08a2b] shrink-0" />
                      <span>{ev.outputSpecs}</span>
                    </p>
                    <p className="text-[#6e6a61] uppercase tracking-[0.12em]">
                      Lead: {ev.leadUnit}
                    </p>
                  </div>
                </div>
              </ViewfinderCard>
            ))}
          </div>
        </div>
      </section>

      {/* SILVER PAPER CONTRAST BAND */}
      <section className="bg-[#f2efe9] text-[#0d0d0c] py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="font-mono-exif text-xs uppercase tracking-[0.22em] text-[#9b550e] font-semibold">
                03 // Oriental Group Of Institutes · Bhopal
              </p>
              <h2 className="font-display text-5xl sm:text-7xl leading-[0.9] uppercase">
                Behind The Glass Across{' '}
                <span className="font-serif-editorial italic font-normal lowercase">
                  twelve thousand
                </span>{' '}
                Frames
              </h2>
              <p className="text-base sm:text-lg text-[#3d3a34] max-w-2xl leading-relaxed">
                Explore how Ishu Yadav and Gourav Choudhary started Pixela at OGI Bhopal, meet
                Faculty Coordinator Dr. Sumit Vasishtha, our Prime, Co Prime, Chief, 12
                official crew members, and our alumni across three tenures.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-[#0d0d0c] text-[#f2efe9] px-5 py-3 font-mono-exif text-xs uppercase tracking-[0.16em] hover:bg-[#c93b2b] transition-colors"
                >
                  <span>Read Club Journey</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/leadership"
                  className="inline-flex items-center gap-2 border border-[#0d0d0c]/35 px-5 py-3 font-mono-exif text-xs uppercase tracking-[0.16em] hover:bg-[#0d0d0c] hover:text-[#f2efe9] transition-colors"
                >
                  <span>Leadership, Crew &amp; Alumni</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 border border-[#0d0d0c]/35 px-5 py-3 font-mono-exif text-xs uppercase tracking-[0.16em] hover:bg-[#0d0d0c] hover:text-[#f2efe9] transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Contact Club Desk</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {CLUB_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-[#0d0d0c]/20 bg-[#e6e0d4] p-5 sm:p-6 space-y-1"
                >
                  <p className="font-display text-5xl sm:text-6xl text-[#0d0d0c]">
                    <CountUpNumber value={stat.num} />
                  </p>
                  <p className="font-mono-exif text-[11px] uppercase tracking-[0.14em] text-[#4d4940]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
