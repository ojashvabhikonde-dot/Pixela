import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Mail,
  Copy,
  Check,
  Instagram,
  Linkedin,
  Globe,
} from 'lucide-react';
import {
  FACULTY_COORDINATORS,
  CURRENT_LEADERS,
  CREW_MEMBERS,
  ALUMNI_LEADERS,
  CrewDeptGroup,
  AlumniLeader,
  CrewMember,
} from '../data/clubData';
import CrewProfileModal from '../components/CrewProfileModal';

const DEPT_FILTERS: Array<'All' | CrewDeptGroup> = [
  'All',
  'CSE & AIML',
  'Data Science',
  'Pharmacy & OIPR',
];

const TENURE_TABS: Array<'All' | AlumniLeader['tenure']> = [
  'All',
  '2025–2026',
  '2024–2025',
  '2023–2024',
];

export default function PrismLeadershipPage() {
  const [selectedDept, setSelectedDept] = useState<'All' | CrewDeptGroup>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTenure, setActiveTenure] = useState<'All' | AlumniLeader['tenure']>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedCrew, setSelectedCrew] = useState<CrewMember | null>(null);

  const handleCopy = (id: string, email: string) => {
    navigator.clipboard.writeText(email);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const filteredCrew = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CREW_MEMBERS.filter((m) => {
      const deptMatch = selectedDept === 'All' || m.deptGroup === selectedDept;
      const textMatch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.badges.some((b) => b.toLowerCase().includes(q));
      return deptMatch && textMatch;
    });
  }, [selectedDept, searchQuery]);

  const visibleTenures: AlumniLeader['tenure'][] =
    activeTenure === 'All'
      ? ['2025–2026', '2024–2025', '2023–2024']
      : [activeTenure];

  return (
    <div className="bg-[#070709] text-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-14 pb-10 border-b border-white/10">
        <p className="text-xs font-mono-exif uppercase tracking-[0.2em] text-indigo-400">
          OGI BHOPAL · OFFICIAL DIRECTORY
        </p>
        <h1 className="font-syne font-extrabold text-4xl sm:text-6xl mt-2">
          Leadership, Crew &amp; Alumni
        </h1>
        <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mt-3">
          Faculty Coordinator, Current Core Leadership (Prime, Co Prime, Chief), 12 active
          registered crew members, and Alumni grouped by tenure.
        </p>
      </section>

      {/* 1. FACULTY */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 border-b border-white/10 space-y-6">
        <h2 className="font-syne font-bold text-2xl sm:text-3xl">
          Faculty Coordinator
        </h2>
        <div className="w-full">
          {FACULTY_COORDINATORS.map((fac) => (
            <motion.div
              key={fac.id}
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl bg-white/[0.03] border border-white/10 hover:border-indigo-400/50 p-7 sm:p-10 flex flex-col md:flex-row gap-8 items-center transition-colors"
            >
              <div className="w-56 h-56 sm:w-68 sm:h-68 lg:w-76 lg:h-76 rounded-full overflow-hidden border-2 border-indigo-400/60 bg-[#0b0b10] p-1.5 shrink-0 shadow-2xl">
                <img
                  src={fac.image}
                  alt={fac.name}
                  className="w-full h-full object-contain rounded-full"
                />
              </div>
              <div className="space-y-3">
                <span className="inline-block text-xs font-mono-exif uppercase tracking-wider bg-indigo-500/15 text-indigo-300 border border-indigo-400/30 px-3 py-1 rounded-full">
                  {fac.designation}
                </span>
                <h3 className="font-syne font-bold text-3xl sm:text-4xl">{fac.name}</h3>
                <p className="text-sm text-zinc-400">{fac.department}</p>
                <p className="text-base text-zinc-300 leading-relaxed max-w-2xl">
                  {fac.note}
                </p>
                {fac.email && (
                  <div className="flex items-center gap-2 pt-1">
                    <a
                      href={`mailto:${fac.email}`}
                      className="inline-flex items-center gap-1.5 text-sm text-indigo-300 hover:underline"
                    >
                      <Mail className="w-4 h-4" /> {fac.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(fac.id, fac.email!)}
                      className="p-1.5 rounded border border-white/10 text-zinc-400 hover:text-white cursor-pointer"
                      aria-label="Copy faculty email"
                    >
                      {copiedId === fac.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 2. CURRENT CORE LEADERSHIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 border-b border-white/10 space-y-6">
        <h2 className="font-syne font-bold text-2xl sm:text-3xl">
          Current Core Student Leadership
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CURRENT_LEADERS.map((lead) => (
            <motion.div
              key={lead.id}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl bg-white/[0.03] border border-white/10 hover:border-indigo-400/50 overflow-hidden flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="relative aspect-[4/5] bg-[#0a0a0f] overflow-hidden border-b border-white/10">
                  <img
                    src={lead.image}
                    alt={lead.name}
                    className="w-full h-full object-contain"
                  />
                  <span className="absolute top-3 left-3 bg-gradient-to-r from-indigo-500 to-rose-500 text-white text-xs font-semibold px-3.5 py-1 rounded-full">
                    {lead.roleTitle}
                  </span>
                  {lead.badgeNote && (
                    <span className="absolute top-3 right-3 bg-black/75 border border-white/20 text-zinc-200 text-[10px] font-mono-exif uppercase px-2.5 py-1 rounded-full">
                      {lead.badgeNote}
                    </span>
                  )}
                </div>
                <div className="p-6 space-y-2.5">
                  <h3 className="font-syne font-bold text-2xl sm:text-3xl">{lead.name}</h3>
                  <p className="text-xs font-mono-exif text-indigo-300">{lead.skills}</p>
                  <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {lead.bio}
                  </p>
                </div>
              </div>
              <div className="px-5 py-3.5 border-t border-white/10 flex flex-wrap gap-2">
                {lead.instagram && (
                  <a
                    href={lead.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg hover:border-indigo-400"
                  >
                    <Instagram className="w-3.5 h-3.5 text-rose-400" /> IG
                  </a>
                )}
                {lead.linkedin && (
                  <a
                    href={lead.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg hover:border-indigo-400"
                  >
                    <Linkedin className="w-3.5 h-3.5 text-cyan-400" /> LinkedIn
                  </a>
                )}
                {lead.portfolio && (
                  <a
                    href={lead.portfolio}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg hover:border-indigo-400"
                  >
                    <Globe className="w-3.5 h-3.5 text-indigo-400" /> Portfolio
                  </a>
                )}
                {lead.email && (
                  <a
                    href={`mailto:${lead.email}`}
                    className="inline-flex items-center gap-1 text-xs bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg hover:border-indigo-400"
                  >
                    <Mail className="w-3.5 h-3.5 text-indigo-400" /> Mail
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. ACTIVE REGISTERED CREW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 border-b border-white/10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="font-syne font-bold text-2xl sm:text-3xl">
            Active Crew Members ({CREW_MEMBERS.length} Official · 70+ Community)
          </h2>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, dept, badge..."
              className="w-full bg-white/[0.04] border border-white/15 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-indigo-400"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {DEPT_FILTERS.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setSelectedDept(dept)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${selectedDept === dept
                ? 'bg-indigo-500 text-white'
                : 'bg-white/[0.04] border border-white/10 text-zinc-300 hover:border-indigo-400'
                }`}
            >
              {dept}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
          {filteredCrew.map((m) => (
            <motion.div
              key={m.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setSelectedCrew(m)}
              className="h-[310px] sm:h-[330px] rounded-2xl bg-white/[0.03] border border-white/10 hover:border-indigo-400/50 overflow-hidden flex flex-col transition-colors cursor-pointer"
            >
              <div className="relative h-[70%] w-full bg-[#0a0a0f] border-b border-white/10 overflow-hidden shrink-0">
                {m.image ? (
                  <img
                    src={m.image}
                    alt={m.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      const fallback = e.currentTarget.nextElementSibling as HTMLElement | null;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                    style={{
                      objectPosition: m.imagePosition || '50% 18%',
                      transform: m.imageScale ? `scale(${m.imageScale})` : undefined,
                    }}
                    className="w-full h-full object-cover"
                  />
                ) : null}
                <div
                  style={{ display: m.image ? 'none' : 'flex' }}
                  className="w-full h-full items-center justify-center bg-indigo-500/15 text-indigo-200 font-syne font-extrabold text-3xl"
                >
                  {m.name
                    .split(' ')
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((n) => n[0].toUpperCase())
                    .join('')}
                </div>
                <span className="absolute top-2 left-2 bg-black/75 border border-white/15 px-2 py-0.5 rounded-full text-[9px] font-mono-exif text-indigo-300 font-semibold">
                  {m.code}
                </span>
              </div>

              <div className="h-[30%] p-2.5 flex flex-col justify-between overflow-hidden">
                <div className="min-w-0">
                  <h3 className="font-syne font-bold text-sm text-white truncate">
                    {m.name}
                  </h3>
                  <p className="text-[10px] text-zinc-400 truncate">
                    {m.department} · {m.yearSem}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-1 pt-1 border-t border-white/10">
                  <div className="flex items-center gap-1.5 min-w-0 overflow-hidden">
                    {m.instagram && (
                      <a
                        href={m.instagram}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${m.name} Instagram`}
                        title="Instagram"
                        className="inline-flex items-center gap-1 text-[9px] px-1.5 py-0.5 rounded border border-white/15 text-zinc-300 hover:border-rose-400 hover:text-white"
                      >
                        <Instagram className="w-3 h-3 text-rose-400" />
                      </a>
                    )}
                    {m.linkedin && (
                      <a
                        href={m.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${m.name} LinkedIn`}
                        title="LinkedIn"
                        className="inline-flex items-center gap-1 text-[9px] px-1.5 py-0.5 rounded border border-white/15 text-zinc-300 hover:border-cyan-400 hover:text-white"
                      >
                        <Linkedin className="w-3 h-3 text-cyan-400" />
                      </a>
                    )}
                    {m.portfolio && (
                      <a
                        href={m.portfolio}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${m.name} Portfolio`}
                        title="Portfolio"
                        className="inline-flex items-center gap-1 text-[9px] px-1.5 py-0.5 rounded border border-white/15 text-zinc-300 hover:border-indigo-400 hover:text-white"
                      >
                        <Globe className="w-3 h-3 text-indigo-400" />
                      </a>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(m.id, m.email)}
                    className="p-0.5 rounded border border-white/10 text-zinc-400 hover:text-white shrink-0 cursor-pointer"
                    aria-label={`Copy ${m.name} email`}
                    title={m.email}
                  >
                    {copiedId === m.id ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. ALUMNI BY INTERACTIVE TENURE TABS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-mono-exif uppercase tracking-widest text-indigo-400">
              PAST LEADERS
            </p>
            <h2 className="font-syne font-bold text-2xl sm:text-3xl mt-1">
              Alumni Of Pixela
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {TENURE_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTenure(tab)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition-colors ${activeTenure === tab
                  ? 'bg-gradient-to-r from-indigo-500 to-blue-600 text-white'
                  : 'bg-white/[0.04] border border-white/10 text-zinc-300 hover:border-indigo-400'
                  }`}
              >
                {tab === 'All' ? 'All Tenures' : `Tenure ${tab}`}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTenure}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="space-y-8"
          >
            {visibleTenures.map((tenure) => {
              const group = ALUMNI_LEADERS.filter((a) => a.tenure === tenure);
              return (
                <div key={tenure} className="space-y-4">
                  <h3 className="font-syne font-bold text-xl border-b border-white/10 pb-2">
                    Tenure {tenure}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {group.map((alum) => (
                      <div
                        key={alum.id}
                        className="rounded-2xl bg-white/[0.03] border border-white/10 hover:border-indigo-400/40 overflow-hidden flex flex-col justify-between transition-colors"
                      >
                        <div>
                          <div className="relative h-48 sm:h-52 bg-[#0a0a0f] overflow-hidden border-b border-white/10">
                            {alum.image ? (
                              <img
                                src={alum.image}
                                alt={alum.name}
                                className="w-full h-full object-contain"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-indigo-500/15 text-indigo-200 font-syne font-extrabold text-3xl">
                                {alum.name
                                  .split(' ')
                                  .map((n) => n[0])
                                  .join('')}
                              </div>
                            )}
                            <span className="absolute top-2.5 left-2.5 bg-black/75 border border-white/15 text-rose-300 text-[10px] font-mono-exif px-2.5 py-0.5 rounded-full">
                              {alum.pastRole}
                            </span>
                          </div>
                          <div className="p-3.5 space-y-0.5">
                            <h4 className="font-syne font-bold text-base truncate">
                              {alum.name}
                            </h4>
                            <p className="text-xs text-zinc-400">{alum.currentProfession}</p>
                          </div>
                        </div>
                        {(alum.instagram || alum.linkedin) && (
                          <div className="flex gap-1.5 mx-3.5 mb-3.5 pt-2.5 border-t border-white/10">
                            {alum.instagram && (
                              <a
                                href={alum.instagram}
                                target="_blank"
                                rel="noreferrer"
                                className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-indigo-400"
                              >
                                Instagram
                              </a>
                            )}
                            {alum.linkedin && (
                              <a
                                href={alum.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                className="text-[11px] px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 hover:border-indigo-400"
                              >
                                LinkedIn
                              </a>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </section>

      <CrewProfileModal
        member={selectedCrew}
        onClose={() => setSelectedCrew(null)}
        variant="prism"
      />
    </div>
  );
}
