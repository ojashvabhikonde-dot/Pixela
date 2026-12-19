import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Mail,
  Copy,
  Check,
  Instagram,
  Linkedin,
  Globe,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import { CrewMember } from '../data/clubData';

interface CrewProfileModalProps {
  member: CrewMember | null;
  onClose: () => void;
  variant?: 'darkroom' | 'prism';
}

export default function CrewProfileModal({
  member,
  onClose,
  variant = 'prism',
}: CrewProfileModalProps) {
  const [copied, setCopied] = useState(false);
  const isPrism = variant === 'prism';

  useEffect(() => {
    if (!member) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [member, onClose]);

  const handleCopy = (email: string) => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <AnimatePresence>
      {member && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={member.name}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-2xl overflow-hidden border shadow-2xl grid grid-cols-1 sm:grid-cols-12 ${
              isPrism
                ? 'rounded-2xl bg-[#0e0e14] border-white/15 text-white'
                : 'bg-[#151513] border-[#f2efe9]/20 text-[#f2efe9]'
            }`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close crew profile"
              className={`absolute top-3 right-3 z-10 p-2 border cursor-pointer transition-colors ${
                isPrism
                  ? 'rounded-full bg-black/70 border-white/20 text-white hover:border-indigo-400'
                  : 'bg-[#0d0d0c]/90 border-[#f2efe9]/25 text-[#f2efe9] hover:border-[#e08a2b]'
              }`}
            >
              <X className="w-4 h-4" />
            </button>

            {/* Full Portrait */}
            <div
              className={`sm:col-span-5 relative aspect-[4/5] sm:aspect-auto sm:min-h-[340px] flex items-center justify-center overflow-hidden ${
                isPrism
                  ? 'bg-[#070709] border-b sm:border-b-0 sm:border-r border-white/10'
                  : 'bg-[#0d0d0c] border-b sm:border-b-0 sm:border-r border-[#f2efe9]/12'
              }`}
            >
              {member.image ? (
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-contain"
                />
              ) : (
                <span
                  className={`font-syne font-extrabold text-5xl ${
                    isPrism ? 'text-indigo-300' : 'text-[#e08a2b]'
                  }`}
                >
                  {member.name
                    .split(' ')
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((n) => n[0].toUpperCase())
                    .join('')}
                </span>
              )}
              <span
                className={`absolute top-3 left-3 px-2.5 py-1 font-mono-exif text-[10px] font-semibold uppercase ${
                  isPrism
                    ? 'rounded-full bg-indigo-500 text-white'
                    : 'bg-[#e08a2b] text-[#0d0d0c]'
                }`}
              >
                {member.code}
              </span>
            </div>

            {/* Crew Details */}
            <div className="sm:col-span-7 p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div>
                  <p
                    className={`font-mono-exif text-[11px] uppercase tracking-[0.16em] ${
                      isPrism ? 'text-indigo-300' : 'text-[#e08a2b]'
                    }`}
                  >
                    {member.role} · {member.department}
                  </p>
                  <h3 className="font-syne font-bold text-2xl sm:text-3xl mt-1">
                    {member.name}
                  </h3>
                  <p
                    className={`text-xs mt-0.5 ${
                      isPrism ? 'text-zinc-400' : 'text-[#a39e93]'
                    }`}
                  >
                    {member.yearSem}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {member.badges.map((b) => (
                    <span
                      key={b}
                      className={`inline-flex items-center gap-1 text-[11px] px-2.5 py-0.5 border ${
                        isPrism
                          ? 'rounded-full bg-white/5 border-white/15 text-zinc-200'
                          : 'bg-[#0d0d0c] border-[#f2efe9]/15 text-[#d8d2c5]'
                      }`}
                    >
                      <ShieldCheck
                        className={`w-3 h-3 ${
                          isPrism ? 'text-indigo-400' : 'text-[#e08a2b]'
                        }`}
                      />
                      {b}
                    </span>
                  ))}
                </div>

                {member.eventCoverage && (
                  <p
                    className={`text-xs px-3 py-2 border flex items-center gap-2 ${
                      isPrism
                        ? 'rounded-xl bg-amber-500/10 border-amber-400/25 text-amber-200'
                        : 'bg-[#0d0d0c] border-[#e08a2b]/35 text-[#e08a2b]'
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span>{member.eventCoverage}</span>
                  </p>
                )}
              </div>

              <div
                className={`pt-4 border-t space-y-3 ${
                  isPrism ? 'border-white/10' : 'border-[#f2efe9]/12'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <a
                    href={`mailto:${member.email}`}
                    className={`inline-flex items-center gap-2 text-xs truncate ${
                      isPrism
                        ? 'text-zinc-300 hover:text-indigo-300'
                        : 'text-[#d8d2c5] hover:text-[#e08a2b]'
                    }`}
                  >
                    <Mail
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isPrism ? 'text-indigo-400' : 'text-[#e08a2b]'
                      }`}
                    />
                    <span className="truncate">{member.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(member.email)}
                    className={`px-2 py-1 text-[10px] border cursor-pointer inline-flex items-center gap-1 ${
                      isPrism
                        ? 'rounded border-white/15 text-zinc-300 hover:border-indigo-400'
                        : 'border-[#f2efe9]/20 text-[#d8d2c5] hover:border-[#e08a2b]'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" /> Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {member.instagram && (
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 border ${
                        isPrism
                          ? 'rounded-lg bg-white/5 border-white/15 hover:border-rose-400'
                          : 'border-[#f2efe9]/20 hover:border-[#e08a2b]'
                      }`}
                    >
                      <Instagram className="w-3.5 h-3.5 text-rose-400" /> Instagram
                    </a>
                  )}
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 border ${
                        isPrism
                          ? 'rounded-lg bg-white/5 border-white/15 hover:border-cyan-400'
                          : 'border-[#f2efe9]/20 hover:border-[#e08a2b]'
                      }`}
                    >
                      <Linkedin className="w-3.5 h-3.5 text-cyan-400" /> LinkedIn
                    </a>
                  )}
                  {member.portfolio && (
                    <a
                      href={member.portfolio}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 border ${
                        isPrism
                          ? 'rounded-lg bg-white/5 border-white/15 hover:border-indigo-400'
                          : 'border-[#f2efe9]/20 hover:border-[#e08a2b]'
                      }`}
                    >
                      <Globe className="w-3.5 h-3.5 text-indigo-400" /> Portfolio
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
