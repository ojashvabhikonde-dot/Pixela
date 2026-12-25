import { Link } from 'react-router-dom';
import { Mail, Instagram, Linkedin } from 'lucide-react';
import { CLUB_META } from '../data/clubData';

export default function PrismFooter() {
  return (
    <footer className="bg-[#060608] border-t border-white/10 text-zinc-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          <div className="md:col-span-5 space-y-3">
            <p className="font-syne font-extrabold text-xl">
              <span className="text-white">Pixe</span>
              <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-rose-400 bg-clip-text text-transparent">
                la
              </span>
            </p>
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              {CLUB_META.heroDescription} Official photography club of {CLUB_META.institution}.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2 text-xs tracking-wider">
            <p className="text-white font-semibold uppercase">Navigation</p>
            <div className="flex flex-col gap-2 text-zinc-400">
              <Link to="/" className="hover:text-white">Home</Link>
              <Link to="/about" className="hover:text-white">About</Link>
              <Link to="/leadership" className="hover:text-white">Leadership</Link>
              <Link to="/gallery" className="hover:text-white">Gallery</Link>
              <Link to="/contact" className="hover:text-white">Contact</Link>
            </div>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-white">
              Official Channels
            </p>
            <a
              href={`mailto:${CLUB_META.email}`}
              className="inline-flex items-center gap-2 text-xs bg-white/5 border border-white/10 px-3.5 py-2 rounded-lg text-white hover:border-indigo-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-indigo-400" />
              {CLUB_META.email}
            </a>
            <div className="flex items-center gap-2.5">
              <a
                href={CLUB_META.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg hover:border-indigo-400"
              >
                <Instagram className="w-3.5 h-3.5 text-rose-400" /> {CLUB_META.instagramHandle}
              </a>
              <a
                href={CLUB_META.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg hover:border-indigo-400"
              >
                <Linkedin className="w-3.5 h-3.5 text-cyan-400" /> LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col items-center text-center sm:flex-row sm:items-center sm:justify-between sm:text-left gap-2.5 text-xs text-zinc-500">
          <span>© 2026 Pixela Photography Club. Behind the Glass.</span>
          <span>
            Designed by{' '}
            <a
              href="https://portfolio-ojashva.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="font-mono font-semibold bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 bg-clip-text text-transparent hover:opacity-90 transition-opacity"
            >
              Ojashva Bhikonde
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
