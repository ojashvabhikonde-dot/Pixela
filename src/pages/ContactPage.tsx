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
  Globe,
  UserCheck,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import {
  CLUB_META,
  FACULTY_COORDINATORS,
  CURRENT_LEADERS,
} from '../data/clubData';

export default function ContactPage() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [senderName, setSenderName] = useState('');
  const [eventTitle, setEventTitle] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [unitNeeded, setUnitNeeded] = useState('Event Coverage (Stills + Aftermovie)');
  const [notes, setNotes] = useState('');
  const [copiedBrief, setCopiedBrief] = useState(false);

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const composedSubject = `[PIXELA] ${
    eventTitle.trim() || 'Club Inquiry'
  }${eventDate ? ` — ${eventDate}` : ''}`;

  const composedBody = [
    `Hello Pixela Photography Club (OGI Bhopal),`,
    ``,
    `From: ${senderName.trim() || 'N/A'}`,
    `Event / Topic: ${eventTitle.trim() || 'N/A'}`,
    `Date / Schedule: ${eventDate.trim() || 'Flexible'}`,
    `Request Type: ${unitNeeded}`,
    ``,
    `Details:`,
    notes.trim() || '(Add event or inquiry details here)',
  ].join('\n');

  const mailtoHref = `mailto:${CLUB_META.email}?subject=${encodeURIComponent(
    composedSubject
  )}&body=${encodeURIComponent(composedBody)}`;

  const handleCopyBrief = () => {
    navigator.clipboard.writeText(
      `To: ${CLUB_META.email}\nSubject: ${composedSubject}\n\n${composedBody}`
    );
    setCopiedBrief(true);
    setTimeout(() => setCopiedBrief(false), 2000);
  };

  return (
    <div className="bg-[#0d0d0c] text-[#f2efe9]">
      <PageHeader
        index="05"
        tag="Official Club Desk · OGI Bhopal"
        title="Contact"
        italicAccent="Pixela"
        description="Official club email, social channels, faculty & core leadership links, and a direct event-coverage mail composer for Oriental Group of Institutes (OGI), Bhopal."
        metaRight="PIXELA@ORIENTAL.AC.IN"
      />

      {/* OFFICIAL CLUB EMAIL & SOCIAL CHANNELS */}
      <section className="py-16 sm:py-20 border-b border-[#f2efe9]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div>
            <p className="font-mono-exif text-xs uppercase tracking-[0.22em] text-[#e08a2b]">
              01 // Official Contact &amp; Socials
            </p>
            <h2 className="font-display text-4xl sm:text-5xl uppercase mt-1.5">
              Reach Pixela Directly
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Official Email Card */}
            <div className="bg-[#151513] border border-[#e08a2b]/45 p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono-exif text-[10px] uppercase tracking-[0.16em] text-[#e08a2b]">
                  <span>Official Club Email</span>
                  <Mail className="w-4 h-4" />
                </div>
                <h3 className="font-syne font-bold text-xl text-[#f2efe9]">
                  Pixela Desk &amp; Super Admin
                </h3>
                <p className="font-mono-exif text-sm text-[#e08a2b] break-all">
                  {CLUB_META.email}
                </p>
                <p className="text-sm text-[#a39e93] leading-relaxed">
                  Used for event coverage requests, Shutter Stories inquiries, workshops, and
                  official Faculty Coordinator correspondence (Dr. Sumit Vasishtha &amp; Chief
                  Ojashva Bhikonde).
                </p>
              </div>
              <div className="flex items-center gap-2.5 pt-2 border-t border-[#f2efe9]/10">
                <a
                  href={`mailto:${CLUB_META.email}`}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#f2efe9] text-[#0d0d0c] px-3 py-2 font-mono-exif text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#e08a2b] transition-colors"
                >
                  <span>Send Mail</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('club-mail', CLUB_META.email)}
                  className="inline-flex items-center gap-1.5 border border-[#f2efe9]/20 px-3 py-2 font-mono-exif text-xs uppercase tracking-[0.12em] text-[#d8d2c5] hover:border-[#e08a2b] hover:text-[#e08a2b] transition-colors cursor-pointer"
                >
                  {copiedKey === 'club-mail' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#e08a2b]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Official Instagram */}
            <div className="bg-[#151513] border border-[#f2efe9]/12 p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono-exif text-[10px] uppercase tracking-[0.16em] text-[#e08a2b]">
                  <span>Instagram</span>
                  <Instagram className="w-4 h-4" />
                </div>
                <h3 className="font-syne font-bold text-xl text-[#f2efe9]">
                  {CLUB_META.instagramHandle}
                </h3>
                <p className="text-sm text-[#a39e93] leading-relaxed">
                  Daily reels, photowalk announcements (Manuabhan Tekri, ITH Bhopal), Shutter
                  Stories updates, and featured frames from our crew.
                </p>
              </div>
              <a
                href={CLUB_META.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#f2efe9]/25 px-4 py-2.5 font-mono-exif text-xs uppercase tracking-[0.14em] text-[#f2efe9] hover:border-[#e08a2b] hover:text-[#e08a2b] transition-colors"
              >
                <span>Open @pixela.jpeg</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Official LinkedIn */}
            <div className="bg-[#151513] border border-[#f2efe9]/12 p-6 flex flex-col justify-between space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between font-mono-exif text-[10px] uppercase tracking-[0.16em] text-[#e08a2b]">
                  <span>LinkedIn</span>
                  <Linkedin className="w-4 h-4" />
                </div>
                <h3 className="font-syne font-bold text-xl text-[#f2efe9]">
                  Pixela Photography Club
                </h3>
                <p className="text-sm text-[#a39e93] leading-relaxed">
                  Official institutional presence, alumni network updates, exhibition recaps, and
                  creative industry collaborations.
                </p>
              </div>
              <a
                href={CLUB_META.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#f2efe9]/25 px-4 py-2.5 font-mono-exif text-xs uppercase tracking-[0.14em] text-[#f2efe9] hover:border-[#e08a2b] hover:text-[#e08a2b] transition-colors"
              >
                <span>Open LinkedIn Page</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CAMPUS LOCATION + CORE & FACULTY CONTACTS + BRIEF COMPOSER */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Institution + Leadership Contacts */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="font-mono-exif text-xs uppercase tracking-[0.22em] text-[#e08a2b]">
                02 // Campus &amp; Key Contacts
              </p>
              <h2 className="font-display text-4xl sm:text-5xl uppercase mt-1.5">
                Campus &amp; Leadership Desk
              </h2>
            </div>

            <div className="bg-[#151513] border border-[#f2efe9]/12 p-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#e08a2b] shrink-0 mt-0.5" />
                <div>
                  <p className="font-syne font-bold text-base text-[#f2efe9]">
                    Oriental Group of Institutes (OGI), Bhopal
                  </p>
                  <p className="text-sm text-[#a39e93] mt-1 leading-relaxed">
                    Oriental Campus, Bhopal, Madhya Pradesh. Flagship exhibition venue:
                    Auditorium Hall, OGI Bhopal.
                  </p>
                </div>
              </div>

              <div className="border-t border-[#f2efe9]/10 pt-4 space-y-3">
                <p className="font-mono-exif text-[11px] uppercase tracking-[0.16em] text-[#e08a2b] flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5" />
                  Faculty Coordinator
                </p>
                <div className="text-sm">
                  <p className="font-syne font-semibold text-[#f2efe9]">
                    {FACULTY_COORDINATORS[0].name}
                  </p>
                  <p className="text-xs text-[#a39e93]">
                    {FACULTY_COORDINATORS[0].department}
                  </p>
                  <a
                    href={`mailto:${CLUB_META.email}`}
                    className="font-mono-exif text-xs text-[#e08a2b] hover:underline mt-1 inline-block"
                  >
                    {CLUB_META.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Current Core Leadership Quick Links */}
            <div className="bg-[#151513] border border-[#f2efe9]/12 p-6 space-y-4">
              <p className="font-mono-exif text-[11px] uppercase tracking-[0.18em] text-[#e08a2b]">
                Current Core Leadership Links
              </p>
              <div className="divide-y divide-[#f2efe9]/10">
                {CURRENT_LEADERS.map((lead) => (
                  <div key={lead.id} className="py-3 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-syne font-bold text-sm text-[#f2efe9]">
                        {lead.name}
                      </span>
                      <span className="font-mono-exif text-[10px] uppercase tracking-[0.14em] text-[#e08a2b]">
                        {lead.roleTitle}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {lead.instagram && (
                        <a
                          href={lead.instagram}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-exif text-[10px] uppercase border border-[#f2efe9]/15 px-2 py-1 text-[#a39e93] hover:text-[#e08a2b] hover:border-[#e08a2b]"
                        >
                          <Instagram className="w-3 h-3" /> IG
                        </a>
                      )}
                      {lead.linkedin && (
                        <a
                          href={lead.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-exif text-[10px] uppercase border border-[#f2efe9]/15 px-2 py-1 text-[#a39e93] hover:text-[#e08a2b] hover:border-[#e08a2b]"
                        >
                          <Linkedin className="w-3 h-3" /> LinkedIn
                        </a>
                      )}
                      {lead.portfolio && (
                        <a
                          href={lead.portfolio}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono-exif text-[10px] uppercase border border-[#f2efe9]/15 px-2 py-1 text-[#a39e93] hover:text-[#e08a2b] hover:border-[#e08a2b]"
                        >
                          <Globe className="w-3 h-3" /> Portfolio
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Frontend Mailto Composer */}
          <div className="lg:col-span-7">
            <div className="bg-[#151513] border border-[#f2efe9]/15 p-6 sm:p-8 space-y-6">
              <div>
                <p className="font-mono-exif text-xs uppercase tracking-[0.2em] text-[#e08a2b]">
                  03 // Direct Mail Composer (Frontend Only)
                </p>
                <h2 className="font-syne font-bold text-2xl sm:text-3xl text-[#f2efe9] mt-1">
                  Draft An Event Coverage Or Club Email
                </h2>
                <p className="text-sm text-[#a39e93] mt-1">
                  Prepare a structured inquiry addressed directly to{' '}
                  <span className="font-mono-exif text-[#f2efe9]">{CLUB_META.email}</span>{' '}
                  and open it in your email app or copy the formatted brief.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono-exif text-[11px] uppercase tracking-[0.16em] text-[#a39e93] mb-2">
                    Your Name / Department
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g., Cultural Committee · OGI"
                    className="w-full bg-[#0d0d0c] border border-[#f2efe9]/20 px-3.5 py-2.5 text-sm text-[#f2efe9] placeholder:text-[#6e6a61] focus:outline-none focus:border-[#e08a2b]"
                  />
                </div>

                <div>
                  <label className="block font-mono-exif text-[11px] uppercase tracking-[0.16em] text-[#a39e93] mb-2">
                    Event Name / Topic
                  </label>
                  <input
                    type="text"
                    value={eventTitle}
                    onChange={(e) => setEventTitle(e.target.value)}
                    placeholder="e.g., Oriental Tech Fest Coverage"
                    className="w-full bg-[#0d0d0c] border border-[#f2efe9]/20 px-3.5 py-2.5 text-sm text-[#f2efe9] placeholder:text-[#6e6a61] focus:outline-none focus:border-[#e08a2b]"
                  />
                </div>

                <div>
                  <label className="block font-mono-exif text-[11px] uppercase tracking-[0.16em] text-[#a39e93] mb-2">
                    Date / Schedule
                  </label>
                  <input
                    type="text"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    placeholder="e.g., 14 Nov · Auditorium Hall"
                    className="w-full bg-[#0d0d0c] border border-[#f2efe9]/20 px-3.5 py-2.5 text-sm text-[#f2efe9] placeholder:text-[#6e6a61] focus:outline-none focus:border-[#e08a2b]"
                  />
                </div>

                <div>
                  <label className="block font-mono-exif text-[11px] uppercase tracking-[0.16em] text-[#a39e93] mb-2">
                    Request Type
                  </label>
                  <select
                    value={unitNeeded}
                    onChange={(e) => setUnitNeeded(e.target.value)}
                    className="w-full bg-[#0d0d0c] border border-[#f2efe9]/20 px-3.5 py-2.5 text-sm text-[#f2efe9] focus:outline-none focus:border-[#e08a2b]"
                  >
                    <option>Event Coverage (Stills + Aftermovie)</option>
                    <option>Still Photography Only</option>
                    <option>Photowalk / Workshop Inquiry</option>
                    <option>Shutter Stories / Exhibition Query</option>
                    <option>Joining Pixela Crew</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-mono-exif text-[11px] uppercase tracking-[0.16em] text-[#a39e93] mb-2">
                    Venue, Schedule &amp; Notes
                  </label>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share venue inside OGI Bhopal, timings, deliverables, or questions..."
                    className="w-full bg-[#0d0d0c] border border-[#f2efe9]/20 px-3.5 py-2.5 text-sm text-[#f2efe9] placeholder:text-[#6e6a61] focus:outline-none focus:border-[#e08a2b]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 bg-[#e08a2b] text-[#0d0d0c] px-5 py-3 font-mono-exif text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#f2efe9] transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Open Email To {CLUB_META.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-2 border border-[#f2efe9]/25 px-5 py-3 font-mono-exif text-xs uppercase tracking-[0.16em] text-[#f2efe9] hover:border-[#e08a2b] hover:text-[#e08a2b] transition-colors cursor-pointer"
                >
                  {copiedBrief ? (
                    <>
                      <Check className="w-4 h-4 text-[#e08a2b]" />
                      <span>Brief Copied To Clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Formatted Brief</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
