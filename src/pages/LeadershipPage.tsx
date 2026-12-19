import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Mail,
  Award,
  Instagram,
  Linkedin,
  Globe,
  GraduationCap,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ViewfinderCard from '../components/ViewfinderCard';
import CrewProfileModal from '../components/CrewProfileModal';
import {
  FACULTY_COORDINATORS,
  CURRENT_LEADERS,
  CREW_MEMBERS,
  ALUMNI_LEADERS,
  CrewDeptGroup,
  AlumniLeader,
  CrewMember,
} from '../data/clubData';

const DEPT_FILTERS: Array<'All' | CrewDeptGroup> = [
  'All',
  'CSE & AIML',
  'Data Science',
  'Pharmacy & OIPR',
];

const TENURE_ORDER: AlumniLeader['tenure'][] = [
  '2025–2026',
  '2024–2025',
  '2023–2024',
];

export default function LeadershipPage() {
  const [selectedDept, setSelectedDept] = useState<'All' | CrewDeptGroup>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCrew, setSelectedCrew] = useState<CrewMember | null>(null);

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

  const deptCounts = useMemo(() => {
    const counts: Record<string, number> = { All: CREW_MEMBERS.length };
    for (const m of CREW_MEMBERS) {
      counts[m.deptGroup] = (counts[m.deptGroup] || 0) + 1;
    }
    return counts;
  }, []);

  return (
    <div className="bg-[#0d0d0c] text-[#f2efe9]">
      <PageHeader
        index="03"
        tag="OGI Bhopal · Official Directory"
        title="Leadership,"
        italicAccent="Crew & Alumni"
        description="Guided by institutional faculty mentorship, led by our Prime, Co Prime, and Chief, backed by 12 official registered crew members (within a 70+ community) and past alumni leaders."
        metaRight="1 FACULTY · 3 CORE LEADS · 12 CREW · 10 ALUMNI"
      />

      {/* 1. FACULTY COORDINATOR */}
      <section className="py-16 sm:py-20 border-b border-[#f2efe9]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between flex-wrap gap-4 pb-10">
            <div>
              <p className="font-mono-exif text-xs uppercase tracking-[0.22em] text-[#e08a2b]">
                01 // Institutional Mentorship
              </p>
              <h2 className="font-display text-4xl sm:text-5xl uppercase mt-1.5">
                Faculty Coordinator
              </h2>
            </div>
            <span className="font-mono-exif text-xs text-[#a39e93] border border-[#f2efe9]/15 px-3 py-1.5">
              ORIENTAL GROUP OF INSTITUTES (OGI), BHOPAL
            </span>
          </div>

          <div className="w-full">
            {FACULTY_COORDINATORS.map((fac, idx) => (
              <ViewfinderCard key={fac.id} delay={idx * 0.08} className="p-7 sm:p-10 lg:p-12">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
                  <div className="md:col-span-5 flex justify-center">
                    <div className="w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-2 border-[#e08a2b]/70 bg-[#0d0d0c] p-1.5 shadow-2xl">
                      <img
                        src={fac.image}
                        alt={fac.name}
                        className="w-full h-full object-contain rounded-full"
                      />
                    </div>
                  </div>
                  <div className="md:col-span-7 space-y-4">
                    <span className="inline-block font-mono-exif text-xs uppercase tracking-[0.18em] bg-[#e08a2b]/15 text-[#e08a2b] border border-[#e08a2b]/35 px-3 py-1.5">
                      {fac.designation}
                    </span>
                    <div>
                      <h3 className="font-syne font-bold text-3xl sm:text-4xl text-[#f2efe9]">
                        {fac.name}
                      </h3>
                      <p className="font-mono-exif text-xs sm:text-sm text-[#a39e93] mt-1.5">
                        {fac.department}
                      </p>
                    </div>
                    <p className="text-base text-[#d8d2c5] leading-relaxed max-w-2xl">
                      {fac.note}
                    </p>
                    {fac.email && (
                      <a
                        href={`mailto:${fac.email}`}
                        className="inline-flex items-center gap-2 font-mono-exif text-sm text-[#f2efe9] hover:text-[#e08a2b] transition-colors pt-1"
                      >
                        <Mail className="w-4 h-4 text-[#e08a2b]" />
                        {fac.email}
                      </a>
                    )}
                  </div>
                </div>
              </ViewfinderCard>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CURRENT CORE STUDENT LEADERSHIP: PRIME, CO PRIME, CHIEF */}
      <section className="py-16 sm:py-24 border-b border-[#f2efe9]/12 bg-[#151513]/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between flex-wrap gap-4 pb-10">
            <div>
              <p className="font-mono-exif text-xs uppercase tracking-[0.22em] text-[#e08a2b]">
                02 // Core Student Leadership
              </p>
              <h2 className="font-display text-4xl sm:text-5xl uppercase mt-1.5">
                Prime · Co Prime · Chief
              </h2>
            </div>
            <span className="font-mono-exif text-xs text-[#f2efe9] bg-[#c93b2b]/20 border border-[#c93b2b]/50 px-3 py-1.5">
              CURRENT CLUB COMMAND
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {CURRENT_LEADERS.map((leader, idx) => (
              <ViewfinderCard
                key={leader.id}
                delay={idx * 0.08}
                showGridOnHover
                className="bg-[#0d0d0c] flex flex-col"
              >
                <div className="relative aspect-[4/5] overflow-hidden border-b border-[#f2efe9]/12 bg-[#090908]">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                  <span className="absolute top-3 left-3 bg-[#e08a2b] text-[#0d0d0c] font-mono-exif text-[11px] font-bold uppercase tracking-[0.16em] px-3 py-1">
                    {leader.roleTitle}
                  </span>
                  {leader.badgeNote && (
                    <span className="absolute top-3 right-3 bg-[#0d0d0c]/90 border border-[#f2efe9]/25 text-[#f2efe9] font-mono-exif text-[10px] uppercase tracking-[0.12em] px-2.5 py-1">
                      {leader.badgeNote}
                    </span>
                  )}
                </div>

                <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <h3 className="font-syne font-bold text-2xl sm:text-3xl text-[#f2efe9]">
                      {leader.name}
                    </h3>
                    <p className="font-mono-exif text-xs uppercase tracking-[0.14em] text-[#e08a2b]">
                      {leader.skills}
                    </p>
                    <p className="text-sm sm:text-base text-[#d8d2c5] leading-relaxed pt-1">
                      {leader.bio}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#f2efe9]/10 flex flex-wrap gap-2">
                    {leader.instagram && (
                      <a
                        href={leader.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono-exif text-[11px] border border-[#f2efe9]/18 px-2.5 py-1.5 text-[#d8d2c5] hover:border-[#e08a2b] hover:text-[#e08a2b] transition-colors"
                      >
                        <Instagram className="w-3.5 h-3.5" /> IG
                      </a>
                    )}
                    {leader.linkedin && (
                      <a
                        href={leader.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono-exif text-[11px] border border-[#f2efe9]/18 px-2.5 py-1.5 text-[#d8d2c5] hover:border-[#e08a2b] hover:text-[#e08a2b] transition-colors"
                      >
                        <Linkedin className="w-3.5 h-3.5" /> LinkedIn
                      </a>
                    )}
                    {leader.portfolio && (
                      <a
                        href={leader.portfolio}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono-exif text-[11px] border border-[#f2efe9]/18 px-2.5 py-1.5 text-[#d8d2c5] hover:border-[#e08a2b] hover:text-[#e08a2b] transition-colors"
                      >
                        <Globe className="w-3.5 h-3.5" /> Portfolio
                      </a>
                    )}
                    {leader.email && (
                      <a
                        href={`mailto:${leader.email}`}
                        className="inline-flex items-center gap-1.5 font-mono-exif text-[11px] border border-[#f2efe9]/18 px-2.5 py-1.5 text-[#d8d2c5] hover:border-[#e08a2b] hover:text-[#e08a2b] transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" /> Mail
                      </a>
                    )}
                  </div>
                </div>
              </ViewfinderCard>
            ))}
          </div>
        </div>
      </section>

      {/* 3. ACTIVE REGISTERED CREW MEMBERS (12 OFFICIAL CREW) */}
      <section className="py-16 sm:py-24 border-b border-[#f2efe9]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8">
            <div>
              <p className="font-mono-exif text-xs uppercase tracking-[0.22em] text-[#e08a2b]">
                03 // Verified Official Crew Directory
              </p>
              <h2 className="font-display text-4xl sm:text-6xl uppercase mt-1.5 flex flex-wrap items-center gap-3">
                <span>Active Crew Members</span>
                <span className="font-mono-exif text-sm sm:text-base text-[#e08a2b] border border-[#e08a2b]/40 px-3 py-1">
                  {CREW_MEMBERS.length} REGISTERED · 70+ COMMUNITY
                </span>
              </h2>
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-[#a39e93] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, dept, or email..."
                aria-label="Search crew members"
                className="w-full bg-[#151513] border border-[#f2efe9]/20 pl-10 pr-4 py-2.5 text-sm text-[#f2efe9] placeholder:text-[#6e6a61] focus:outline-none focus:border-[#e08a2b] font-mono-exif"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pb-8">
            {DEPT_FILTERS.map((dept) => {
              const active = selectedDept === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDept(dept)}
                  className={`px-3.5 py-2 font-mono-exif text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer ${active
                    ? 'bg-[#e08a2b] text-[#0d0d0c] border-[#e08a2b] font-semibold'
                    : 'border-[#f2efe9]/15 text-[#d8d2c5] hover:border-[#e08a2b]'
                    }`}
                >
                  {dept} ({deptCounts[dept] ?? 0})
                </button>
              );
            })}
          </div>

          {filteredCrew.length === 0 ? (
            <div className="border border-[#f2efe9]/15 bg-[#151513] p-10 text-center font-mono-exif text-sm text-[#a39e93]">
              No crew member matched &ldquo;{searchQuery}&rdquo;.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredCrew.map((member) => (
                <motion.div
                  key={member.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => setSelectedCrew(member)}
                  className="bg-[#151513] border border-[#f2efe9]/12 hover:border-[#e08a2b]/70 transition-colors flex flex-col justify-between overflow-hidden cursor-pointer"
                >
                  <div>
                    <div className="relative h-44 sm:h-48 bg-[#0d0d0c] border-b border-[#f2efe9]/12 overflow-hidden">
                      {member.image ? (
                        <img
                          src={member.image}
                          alt={member.name}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            const fallback = e.currentTarget.nextElementSibling as HTMLElement | null;
                            if (fallback) fallback.style.display = 'flex';
                          }}
                          style={{
                            objectPosition: member.imagePosition || '50% 18%',
                            transform: member.imageScale ? `scale(${member.imageScale})` : undefined,
                          }}
                          className="w-full h-full object-cover"
                        />
                      ) : null}
                      <div
                        style={{ display: member.image ? 'none' : 'flex' }}
                        className="w-full h-full items-center justify-center bg-[#0d0d0c] text-[#e08a2b] font-syne font-extrabold text-3xl"
                      >
                        {member.name
                          .split(' ')
                          .filter(Boolean)
                          .slice(0, 2)
                          .map((n) => n[0].toUpperCase())
                          .join('')}
                      </div>
                      <span className="absolute top-2 left-2 bg-[#0d0d0c]/88 border border-[#f2efe9]/20 px-2 py-0.5 font-mono-exif text-[9px] uppercase tracking-[0.14em] text-[#e08a2b] font-semibold">
                        {member.code}
                      </span>
                      <span className="absolute top-2 right-2 bg-[#0d0d0c]/88 border border-[#f2efe9]/20 px-2 py-0.5 font-mono-exif text-[9px] text-[#d8d2c5]">
                        {member.yearSem}
                      </span>
                    </div>

                    <div className="p-4 space-y-2">
                      <div>
                        <h3 className="font-syne font-bold text-base text-[#f2efe9] truncate">
                          {member.name}
                        </h3>
                        <p className="text-[11px] font-mono-exif text-[#a39e93] truncate mt-0.5">
                          {member.role} · {member.department}
                        </p>
                      </div>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {member.badges.map((badge) => (
                        <span
                          key={badge}
                          className={`inline-flex items-center gap-1 font-mono-exif text-[10px] uppercase tracking-[0.1em] px-2 py-0.5 border ${badge === 'Exhibition Curator'
                            ? 'bg-[#e08a2b]/15 text-[#e08a2b] border-[#e08a2b]/35'
                            : 'bg-[#0d0d0c] text-[#d8d2c5] border-[#f2efe9]/15'
                            }`}
                        >
                          <ShieldCheck className="w-3 h-3 text-[#e08a2b]" />
                          {badge}
                        </span>
                      ))}
                    </div>

                    {member.eventCoverage && (
                      <p className="font-mono-exif text-[11px] text-[#e08a2b] bg-[#0d0d0c] border border-[#f2efe9]/10 px-2.5 py-1.5 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 shrink-0" />
                        <span>{member.eventCoverage}</span>
                      </p>
                    )}
                  </div>
                  </div>

                  <div className="mx-4 mb-4 pt-2.5 border-t border-[#f2efe9]/10 space-y-2">
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-1.5 font-mono-exif text-[11px] text-[#d8d2c5] hover:text-[#e08a2b] truncate"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#e08a2b] shrink-0" />
                      <span className="truncate">{member.email}</span>
                    </a>

                    <div className="flex flex-wrap gap-2">
                      {member.instagram && (
                        <a
                          href={member.instagram}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-exif text-[10px] uppercase border border-[#f2efe9]/15 px-2 py-1 text-[#a39e93] hover:text-[#e08a2b] hover:border-[#e08a2b]"
                        >
                          <Instagram className="w-3 h-3" /> IG
                        </a>
                      )}
                      {member.portfolioIg && (
                        <a
                          href={member.portfolioIg}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-exif text-[10px] uppercase border border-[#f2efe9]/15 px-2 py-1 text-[#a39e93] hover:text-[#e08a2b] hover:border-[#e08a2b]"
                        >
                          <Instagram className="w-3 h-3" /> vgclicks_04
                        </a>
                      )}
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-exif text-[10px] uppercase border border-[#f2efe9]/15 px-2 py-1 text-[#a39e93] hover:text-[#e08a2b] hover:border-[#e08a2b]"
                        >
                          <Linkedin className="w-3 h-3" /> LinkedIn
                        </a>
                      )}
                      {member.portfolio && (
                        <a
                          href={member.portfolio}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-exif text-[10px] uppercase border border-[#f2efe9]/15 px-2 py-1 text-[#a39e93] hover:text-[#e08a2b] hover:border-[#e08a2b]"
                        >
                          <Globe className="w-3 h-3" /> Portfolio
                        </a>
                      )}
                      {member.pinterest && (
                        <a
                          href={member.pinterest}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-exif text-[10px] uppercase border border-[#f2efe9]/15 px-2 py-1 text-[#a39e93] hover:text-[#e08a2b] hover:border-[#e08a2b]"
                        >
                          <Globe className="w-3 h-3" /> Pinterest
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. ALUMNI OF PIXELA (GROUPED BY TENURE) */}
      <section className="py-16 sm:py-24 bg-[#f2efe9] text-[#0d0d0c]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#0d0d0c]/15">
            <div>
              <p className="font-mono-exif text-xs uppercase tracking-[0.22em] text-[#9b550e] font-semibold flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                <span>04 // Past Leaders By Tenure</span>
              </p>
              <h2 className="font-display text-4xl sm:text-6xl uppercase mt-2">
                Alumni Of Pixela
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base text-[#3d3a34]">
              Former Prime, Co Prime, and Chief leaders across the 2023–2024, 2024–2025, and
              2025–2026 tenures at OGI Bhopal.
            </p>
          </div>

          {TENURE_ORDER.map((tenure) => {
            const group = ALUMNI_LEADERS.filter((a) => a.tenure === tenure);
            return (
              <div key={tenure} className="space-y-5">
                <div className="flex items-center justify-between border-b border-[#0d0d0c]/15 pb-3">
                  <h3 className="font-syne font-bold text-2xl text-[#0d0d0c]">
                    Tenure {tenure}
                  </h3>
                  <span className="font-mono-exif text-xs uppercase tracking-[0.14em] bg-[#0d0d0c] text-[#f2efe9] px-3 py-1">
                    {group.length} Leaders
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {group.map((alum) => (
                    <div
                      key={alum.id}
                      className="bg-[#e6e0d4] border border-[#0d0d0c]/20 overflow-hidden flex flex-col justify-between hover:border-[#0d0d0c] transition-colors"
                    >
                      <div>
                        <div className="relative h-48 sm:h-52 bg-[#161513] overflow-hidden border-b border-[#0d0d0c]/15">
                          {alum.image ? (
                            <img
                              src={alum.image}
                              alt={alum.name}
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-[#0d0d0c] text-[#f2efe9] font-syne font-extrabold text-3xl">
                              {alum.name
                                .split(' ')
                                .map((n) => n[0])
                                .join('')}
                            </div>
                          )}
                          <span className="absolute top-2.5 left-2.5 bg-[#0d0d0c] text-[#f2efe9] font-mono-exif text-[9px] uppercase tracking-[0.14em] px-2 py-0.5">
                            {alum.pastRole}
                          </span>
                        </div>

                        <div className="p-3.5 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-syne font-bold text-base text-[#0d0d0c] truncate">
                              {alum.name}
                            </h4>
                            <Award className="w-3.5 h-3.5 text-[#9b550e] shrink-0" />
                          </div>
                          <p className="text-xs text-[#3d3a34]">{alum.currentProfession}</p>
                        </div>
                      </div>

                      {(alum.instagram || alum.linkedin) && (
                        <div className="mx-3.5 mb-3.5 pt-2.5 border-t border-[#0d0d0c]/15 flex items-center gap-1.5">
                          {alum.instagram && (
                            <a
                              href={alum.instagram}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 font-mono-exif text-[10px] border border-[#0d0d0c]/25 px-2 py-0.5 hover:bg-[#0d0d0c] hover:text-[#f2efe9] transition-colors"
                            >
                              <Instagram className="w-3 h-3" /> IG
                            </a>
                          )}
                          {alum.linkedin && (
                            <a
                              href={alum.linkedin}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 font-mono-exif text-[10px] border border-[#0d0d0c]/25 px-2 py-0.5 hover:bg-[#0d0d0c] hover:text-[#f2efe9] transition-colors"
                            >
                              <Linkedin className="w-3 h-3" /> LinkedIn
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
        </div>
      </section>

      <CrewProfileModal
        member={selectedCrew}
        onClose={() => setSelectedCrew(null)}
        variant="darkroom"
      />
    </div>
  );
}
