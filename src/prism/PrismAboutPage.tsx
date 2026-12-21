import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import {
  HISTORY_ERAS,
  DNA_PILLARS,
  CLUB_META,
  FACULTY_COORDINATORS,
  CURRENT_LEADERS,
} from '../data/clubData';

export default function PrismAboutPage() {
  return (
    <div className="bg-[#070709] text-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-14 pb-12 border-b border-white/10">
        <p className="text-xs font-mono-exif uppercase tracking-[0.2em] text-indigo-400">
          ABOUT PIXELA · {CLUB_META.foundedLabel}
        </p>
        <h1 className="font-syne font-extrabold text-4xl sm:text-6xl mt-2">
          Behind the Glass at{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-rose-400 bg-clip-text text-transparent">
            OGI Bhopal
          </span>
        </h1>
        <p className="text-sm sm:text-base text-zinc-300 max-w-2xl mt-4 leading-relaxed">
          Pixela Photography Club is the official student photography, cinematography, and
          visual storytelling collective of the {CLUB_META.institution}.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-b border-white/10">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-syne font-bold text-3xl">Who Started &amp; Who Manages</h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Founded by <strong className="text-white">Ishu Yadav</strong> (Ex Prime, Founder
            &amp; Creative Director) alongside{' '}
            <strong className="text-white">Gourav Choudhary</strong> (Ex Co Prime) in the
            2023–2024 tenure, Pixela began with a small circle of students passionate about
            visual storytelling.
          </p>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Today it is mentored by{' '}
            <strong className="text-white">{FACULTY_COORDINATORS[0].name}</strong> (HOD AIML,
            OGI Bhopal) and managed by{' '}
            <strong className="text-white">
              {CURRENT_LEADERS.map((l) => `${l.name} (${l.roleTitle})`).join(', ')}
            </strong>{' '}
            alongside 12 active official crew members and a 70+ wider community.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {DNA_PILLARS.items.map((p) => (
              <div
                key={p.title}
                className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-1"
              >
                <p className="text-xs font-bold text-indigo-300">{p.title}</p>
                <p className="text-xs text-zinc-400">{p.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4">
          <img
            src="/media/pixela-emblem.webp"
            alt="Pixela Photography Club emblem — Behind the Glass"
            className="col-span-2 aspect-[618/580] w-full object-contain bg-[#09090c] rounded-2xl border border-white/10"
          />
          <img
            src="/media/camera1.webp"
            alt="Camera heritage"
            className="aspect-[4/3] w-full object-cover rounded-2xl border border-white/10"
          />
          <img
            src="/media/camera2.webp"
            alt="35mm optics"
            className="aspect-[4/3] w-full object-cover rounded-2xl border border-white/10"
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-16 space-y-8">
        <div>
          <p className="text-xs font-mono-exif uppercase tracking-widest text-indigo-400">
            TIMELINE
          </p>
          <h2 className="font-syne font-extrabold text-3xl sm:text-4xl mt-1">
            The Journey of Pixela
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HISTORY_ERAS.map((era) => (
            <div
              key={era.years}
              className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 space-y-3"
            >
              <span className="inline-block text-[11px] font-mono-exif bg-indigo-500/15 border border-indigo-400/30 text-indigo-300 px-3 py-1 rounded-full">
                {era.years} · {era.era}
              </span>
              <h3 className="font-syne font-bold text-xl">{era.title}</h3>
              <p className="text-xs text-rose-300">{era.stewards}</p>
              <p className="text-sm text-zinc-300 leading-relaxed">{era.story}</p>
              <p className="text-xs text-zinc-400 pt-2 border-t border-white/10">
                <strong className="text-white">Milestone:</strong> {era.milestone}
              </p>
            </div>
          ))}
        </div>

        <Link
          to="/leadership"
          className="inline-flex items-center gap-2 rounded-lg bg-white text-black px-6 py-3 text-xs font-semibold uppercase tracking-widest hover:bg-indigo-100"
        >
          <span>Meet Leadership, Crew &amp; Alumni</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
