import { useState } from 'react';
import {
  Mail,
  Copy,
  Check,
  MapPin,
  Instagram,
  Linkedin,
  Send,
  ExternalLink,
} from 'lucide-react';
import { CLUB_META, FACULTY_COORDINATORS, CURRENT_LEADERS } from '../data/clubData';

export default function PrismContactPage() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [eventTitle, setEventTitle] = useState('');
  const [notes, setNotes] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(CLUB_META.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const mailtoHref = `mailto:${CLUB_META.email}?subject=${encodeURIComponent(
    `[PIXELA] ${eventTitle.trim() || 'Club Inquiry'}`
  )}&body=${encodeURIComponent(
    `Hello Pixela Team,\n\nFrom: ${senderName.trim() || 'N/A'}\n\n${
      notes.trim() || '(Add your message here)'
    }`
  )}`;

  return (
    <div className="bg-[#070709] text-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-14 pb-10 border-b border-white/10">
        <p className="text-xs font-mono-exif uppercase tracking-[0.2em] text-indigo-400">
          CONTACT · {CLUB_META.institution}
        </p>
        <h1 className="font-syne font-extrabold text-4xl sm:text-6xl mt-2">
          Contact Pixela
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mt-3">
          Official club email, social handles, and event-coverage inquiry desk for OGI Bhopal.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 space-y-3">
            <p className="text-xs font-mono-exif uppercase tracking-wider text-indigo-400">
              Official Email
            </p>
            <p className="font-syne font-bold text-xl break-all">{CLUB_META.email}</p>
            <p className="text-sm text-zinc-400">
              Faculty Coordinator {FACULTY_COORDINATORS[0].name} &amp; Chief{' '}
              {CURRENT_LEADERS[2].name} (Pixela Super Admin).
            </p>
            <div className="flex gap-2 pt-2">
              <a
                href={`mailto:${CLUB_META.email}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white text-black px-4 py-2 text-xs font-semibold hover:bg-indigo-100"
              >
                <Mail className="w-3.5 h-3.5" /> Send Mail
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium hover:border-indigo-400 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy Email'}
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-6 space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-sm">{CLUB_META.institution}</p>
                <p className="text-xs text-zinc-400 mt-1">
                  Auditorium Hall &amp; Oriental Campus, Bhopal.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <a
                href={CLUB_META.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg hover:border-indigo-400"
              >
                <Instagram className="w-3.5 h-3.5 text-rose-400" /> {CLUB_META.instagramHandle}
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={CLUB_META.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg hover:border-indigo-400"
              >
                <Linkedin className="w-3.5 h-3.5 text-cyan-400" /> LinkedIn
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 space-y-5">
          <div>
            <h2 className="font-syne font-bold text-2xl">Direct Inquiry Draft</h2>
            <p className="text-sm text-zinc-400 mt-1">
              Opens your mail app addressed to {CLUB_META.email}.
            </p>
          </div>

          <div className="space-y-4">
            <input
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="Your Name / Department"
              className="w-full bg-white/[0.04] border border-white/15 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-400"
            />
            <input
              type="text"
              value={eventTitle}
              onChange={(e) => setEventTitle(e.target.value)}
              placeholder="Event Name or Inquiry Subject"
              className="w-full bg-white/[0.04] border border-white/15 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-400"
            />
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share event date, venue at OGI Bhopal, or questions..."
              className="w-full bg-white/[0.04] border border-white/15 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-400"
            />
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-blue-600 text-white px-6 py-3 text-xs font-semibold uppercase tracking-widest hover:opacity-90"
            >
              <Send className="w-4 h-4" />
              <span>Open Email App</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
