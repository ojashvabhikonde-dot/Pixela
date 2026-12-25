import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Instagram, Linkedin } from 'lucide-react';
import { ApertureLogo } from './Navbar';
import { CLUB_META } from '../data/clubData';

export default function Footer() {
  return (
    <footer className="bg-[#0d0d0c] border-t border-[#f2efe9]/12 text-[#f2efe9]">
      <div className="sprocket-strip opacity-50 border-b border-[#f2efe9]/10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#f2efe9]/12">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <ApertureLogo className="w-8 h-8" />
              <div>
                <p className="font-syne font-extrabold tracking-[0.16em] text-lg">
                  PIXELA PHOTOGRAPHY CLUB
                </p>
                <p className="font-mono-exif text-[11px] uppercase tracking-[0.2em] text-[#e08a2b]">
                  &ldquo;{CLUB_META.tagline}&rdquo; · OIST Bhopal
                </p>
              </div>
            </div>
            <p className="text-sm text-[#a39e93] max-w-md leading-relaxed">
              Official student photography, cinematography, and visual storytelling collective
              of the Oriental Group of Institutes (OIST), Bhopal.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="font-mono-exif text-[11px] uppercase tracking-[0.2em] text-[#e08a2b]">
              Directory
            </p>
            <ul className="space-y-2 text-sm text-[#d8d2c5]">
              <li>
                <Link to="/" className="hover:text-[#e08a2b] transition-colors">
                  01 · Home &amp; Events
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#e08a2b] transition-colors">
                  02 · About &amp; Journey
                </Link>
              </li>
              <li>
                <Link to="/leadership" className="hover:text-[#e08a2b] transition-colors">
                  03 · Leadership, Crew &amp; Alumni
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#e08a2b] transition-colors">
                  04 · Contact Sheet Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#e08a2b] transition-colors">
                  05 · Contact &amp; Official Mail
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="font-mono-exif text-[11px] uppercase tracking-[0.2em] text-[#e08a2b]">
              Official Channels
            </p>
            <div className="space-y-2 text-sm">
              <a
                href={`mailto:${CLUB_META.email}`}
                className="flex items-center justify-between border border-[#f2efe9]/12 px-3.5 py-2.5 hover:border-[#e08a2b] transition-colors group"
              >
                <span className="flex items-center gap-2 font-mono-exif text-xs">
                  <Mail className="w-3.5 h-3.5 text-[#e08a2b]" />
                  {CLUB_META.email}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#a39e93] group-hover:text-[#e08a2b]" />
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={CLUB_META.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono-exif text-[#a39e93] hover:text-[#f2efe9] border border-[#f2efe9]/12 px-3 py-1.5"
              >
                <Instagram className="w-3.5 h-3.5 text-[#e08a2b]" /> {CLUB_META.instagramHandle}
              </a>
              <a
                href={CLUB_META.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono-exif text-[#a39e93] hover:text-[#f2efe9] border border-[#f2efe9]/12 px-3 py-1.5"
              >
                <Linkedin className="w-3.5 h-3.5 text-[#e08a2b]" /> LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col items-center text-center sm:flex-row sm:items-center sm:justify-between sm:text-left gap-3 font-mono-exif text-[11px] uppercase tracking-[0.14em] text-[#6e6a61]">
          <span>© 2026 Pixela Photography Club. Behind the Glass.</span>
          <span className="normal-case tracking-normal text-xs text-[#8a857c]">
            Designed by{' '}
            <a
              href="https://portfolio-ojashva.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="font-mono-exif font-semibold bg-gradient-to-r from-rose-400 via-pink-400 to-amber-300 bg-clip-text text-transparent hover:opacity-90 transition-opacity"
            >
              Ojashva Bhikonde
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
