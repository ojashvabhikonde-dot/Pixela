import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Film, Users, History, Compass } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ViewfinderCard from '../components/ViewfinderCard';
import {
  HISTORY_ERAS,
  CORE_PILLARS,
  CURRENT_LEADERS,
  FACULTY_COORDINATORS,
  CLUB_META,
} from '../data/clubData';

export default function AboutPage() {
  return (
    <div className="bg-[#0d0d0c] text-[#f2efe9]">
      <PageHeader
        index="02"
        tag="Behind The Glass · OGI Bhopal"
        title="The Story Of"
        italicAccent="Pixela"
        description="The official student photography, cinematography, and visual storytelling collective of the Oriental Group of Institutes (OGI), Bhopal."
        metaRight={CLUB_META.foundedLabel}
      />

      {/* WHO STARTED & WHAT IS PIXELA */}
      <section className="py-16 sm:py-24 border-b border-[#f2efe9]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 font-mono-exif text-xs uppercase tracking-[0.2em] text-[#e08a2b]">
                <History className="w-4 h-4" />
                <span>How It Started · 2023–2024 Tenure (EST. 2024)</span>
              </div>

              <h2 className="font-display text-4xl sm:text-6xl leading-[0.95] uppercase">
                Started By Ishu Yadav &amp; Gourav Choudhary At Oriental Campus
              </h2>

              <div className="space-y-4 text-[#d8d2c5] leading-relaxed text-base">
                <p>
                  <strong className="text-[#f2efe9]">Pixela Photography Club</strong>{' '}
                  (&ldquo;Behind the Glass&rdquo;) began with founder{' '}
                  <strong className="text-[#f2efe9]">Ishu Yadav</strong> (Ex Prime, Founder
                  &amp; Creative Director) alongside{' '}
                  <strong className="text-[#f2efe9]">Gourav Choudhary</strong> (Ex Co Prime)
                  and a small circle of students at{' '}
                  <strong className="text-[#f2efe9]">
                    Oriental Group of Institutes (OGI), Bhopal
                  </strong>{' '}
                  who shared a deep passion for photography and visual storytelling.
                </p>
                <p>
                  More than a camera club, Pixela grew into a creative ecosystem exploring the
                  intersection of light, camera technology, and human emotion—documenting 120+
                  campus events, running photowalks at Manuabhan Tekri and ITH Bhopal, hosting{' '}
                  <span className="text-[#e08a2b]">Shutter Stories 2026</span>, and mentoring
                  creators across photography, videography, editing, and visual design.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  { label: 'Founder (Ex Prime)', value: 'Ishu Yadav' },
                  { label: 'Co-Founder (Ex Co Prime)', value: 'Gourav Choudhary' },
                  { label: 'Campus Home', value: 'OGI, Bhopal' },
                ].map((fact) => (
                  <div
                    key={fact.label}
                    className="bg-[#151513] border border-[#f2efe9]/12 p-4"
                  >
                    <p className="font-mono-exif text-[10px] uppercase tracking-[0.18em] text-[#e08a2b]">
                      {fact.label}
                    </p>
                    <p className="font-syne font-semibold text-sm text-[#f2efe9] mt-1">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <ViewfinderCard className="col-span-2 aspect-[618/580]" showGridOnHover>
                <img
                  src="/media/pixela-emblem.webp"
                  alt="Pixela Photography Club emblem — Behind the Glass"
                  className="w-full h-full object-contain bg-[#09090c]"
                />
                <div className="absolute bottom-3 left-3 bg-[#0d0d0c]/88 border border-[#f2efe9]/20 px-3 py-1 font-mono-exif text-[10px] uppercase tracking-[0.16em] text-[#f2efe9]">
                  PIXELA · BEHIND THE GLASS · OGI BHOPAL
                </div>
              </ViewfinderCard>
              <ViewfinderCard className="aspect-[4/3]">
                <img
                  src="/media/camera1.webp"
                  alt="35mm film camera heritage"
                  className="w-full h-full object-cover"
                />
              </ViewfinderCard>
              <ViewfinderCard className="aspect-[4/3]">
                <img
                  src="/media/camera2.webp"
                  alt="SLR optics"
                  className="w-full h-full object-cover"
                />
              </ViewfinderCard>
            </div>
          </div>
        </div>
      </section>

      {/* THREE CORE PILLARS */}
      <section className="py-16 border-b border-[#f2efe9]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="pb-8">
            <p className="font-mono-exif text-xs uppercase tracking-[0.22em] text-[#e08a2b]">
              Creative Philosophy
            </p>
            <h2 className="font-display text-4xl sm:text-5xl uppercase mt-1.5">
              Core Pillars Of Pixela
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CORE_PILLARS.slice(0, 3).map((pillar) => (
              <div
                key={pillar.id}
                className="bg-[#151513] border border-[#f2efe9]/12 p-6 space-y-3"
              >
                <p className="font-mono-exif text-[11px] uppercase tracking-[0.18em] text-[#e08a2b]">
                  {pillar.code}
                </p>
                <h3 className="font-syne font-bold text-xl text-[#f2efe9]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#a39e93] leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PAST MANAGEMENT TO PRESENT MANAGEMENT TIMELINE */}
      <section className="py-16 sm:py-24 border-b border-[#f2efe9]/12 bg-[#151513]/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl pb-12">
            <p className="font-mono-exif text-xs uppercase tracking-[0.22em] text-[#e08a2b]">
              Generational Stewardship
            </p>
            <h2 className="font-display text-4xl sm:text-6xl uppercase mt-2">
              The Journey Of Pixela — Past To Present
            </h2>
          </div>

          <div className="relative space-y-8 before:hidden md:before:block before:absolute before:left-[18px] before:top-4 before:bottom-4 before:w-px before:bg-[#f2efe9]/15">
            {HISTORY_ERAS.map((era, idx) => (
              <motion.article
                key={era.years}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="relative md:pl-14"
              >
                <span
                  aria-hidden="true"
                  className={`hidden md:flex absolute left-0 top-6 w-9 h-9 items-center justify-center border font-mono-exif text-xs ${
                    idx === HISTORY_ERAS.length - 1
                      ? 'bg-[#e08a2b] text-[#0d0d0c] border-[#e08a2b] font-bold'
                      : 'bg-[#0d0d0c] text-[#e08a2b] border-[#f2efe9]/25'
                  }`}
                >
                  0{idx + 1}
                </span>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#0d0d0c] border border-[#f2efe9]/12 p-5 sm:p-7">
                  <div className="lg:col-span-8 space-y-3">
                    <div className="flex flex-wrap items-center gap-3 font-mono-exif text-xs">
                      <span className="bg-[#e08a2b]/15 text-[#e08a2b] border border-[#e08a2b]/35 px-2.5 py-1 uppercase tracking-[0.16em]">
                        {era.years}
                      </span>
                      <span className="text-[#a39e93] uppercase tracking-[0.18em]">
                        // {era.era}
                      </span>
                    </div>

                    <h3 className="font-syne font-bold text-2xl sm:text-3xl text-[#f2efe9]">
                      {era.title}
                    </h3>

                    <p className="font-mono-exif text-xs text-[#e08a2b]">{era.stewards}</p>

                    <p className="text-sm sm:text-base text-[#d8d2c5] leading-relaxed">
                      {era.story}
                    </p>

                    <p className="pt-2 border-t border-[#f2efe9]/10 font-mono-exif text-xs text-[#a39e93]">
                      <strong className="text-[#f2efe9]">Milestone:</strong> {era.milestone}
                    </p>
                  </div>

                  <div className="lg:col-span-4 aspect-[16/10] lg:aspect-auto overflow-hidden border border-[#f2efe9]/12">
                    <img
                      src={era.image}
                      alt={era.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* WHO MANAGES NOW SUMMARY */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#f2efe9] text-[#0d0d0c] p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-mono-exif text-xs uppercase tracking-[0.2em] text-[#9b550e] font-semibold">
                Present Management · OGI Bhopal
              </p>
              <h2 className="font-display text-4xl sm:text-6xl leading-[0.92] uppercase">
                Who Manages Everything Today
              </h2>
              <p className="text-[#3d3a34] text-base leading-relaxed">
                Pixela is guided by Faculty Coordinator{' '}
                <strong className="text-[#0d0d0c]">
                  {FACULTY_COORDINATORS[0].name}
                </strong>{' '}
                (HOD of AIML, OGI Bhopal) and led by{' '}
                <strong className="text-[#0d0d0c]">
                  {CURRENT_LEADERS[0].name} (Prime)
                </strong>
                ,{' '}
                <strong className="text-[#0d0d0c]">
                  {CURRENT_LEADERS[1].name} (Co Prime)
                </strong>
                , and{' '}
                <strong className="text-[#0d0d0c]">
                  {CURRENT_LEADERS[2].name} (Chief)
                </strong>{' '}
                alongside 12 active official crew members and a 70+ wider community.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
              <Link
                to="/leadership"
                className="inline-flex items-center justify-between bg-[#0d0d0c] text-[#f2efe9] px-5 py-4 font-mono-exif text-xs uppercase tracking-[0.16em] hover:bg-[#c93b2b] transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-[#e08a2b]" />
                  Faculty, Leaders, 12 Crew &amp; Alumni
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/gallery"
                className="inline-flex items-center justify-between border border-[#0d0d0c]/30 px-5 py-4 font-mono-exif text-xs uppercase tracking-[0.16em] hover:bg-[#0d0d0c] hover:text-[#f2efe9] transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Film className="w-4 h-4" />
                  Browse Crew Clicks &amp; Events
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-between border border-[#0d0d0c]/30 px-5 py-4 font-mono-exif text-xs uppercase tracking-[0.16em] hover:bg-[#0d0d0c] hover:text-[#f2efe9] transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Compass className="w-4 h-4" />
                  Official Contact (pixela@oriental.ac.in)
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
