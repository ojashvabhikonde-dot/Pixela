export interface CorePillar {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
}

export interface ClubEvent {
  id: string;
  code: string;
  title: string;
  category: 'Created by Pixela' | 'Photowalks & Labs' | 'Campus Coverage';
  date: string;
  location: string;
  summary: string;
  outputSpecs: string;
  leadUnit: string;
  image: string;
}

export interface HistoryEra {
  years: string;
  era: string;
  stewards: string;
  title: string;
  story: string;
  milestone: string;
  image: string;
}

export interface FacultyCoordinator {
  id: string;
  name: string;
  designation: string;
  department: string;
  note: string;
  email?: string;
  image: string;
}

export interface LeaderMember {
  id: string;
  roleTitle: 'Prime' | 'Co Prime' | 'Chief';
  badgeNote?: string;
  name: string;
  skills: string;
  bio: string;
  email?: string;
  instagram?: string;
  linkedin?: string;
  portfolio?: string;
  image: string;
}

export type CrewDeptGroup = 'CSE & AIML' | 'Data Science' | 'Pharmacy & OIPR';

export interface CrewMember {
  id: string;
  code: string;
  name: string;
  role: string;
  department: string;
  deptGroup: CrewDeptGroup;
  yearSem: string;
  email: string;
  instagram?: string;
  portfolioIg?: string;
  linkedin?: string;
  portfolio?: string;
  pinterest?: string;
  badges: string[];
  eventCoverage?: string;
  image?: string;
  imagePosition?: string;
  imageScale?: number;
}

export interface AlumniLeader {
  id: string;
  name: string;
  tenure: '2025–2026' | '2024–2025' | '2023–2024';
  pastRole: string;
  currentProfession: string;
  instagram?: string;
  linkedin?: string;
  image?: string;
}

export interface GalleryFrame {
  id: string;
  frameNumber: string;
  title: string;
  category:
    | 'Shutter Stories Winners'
    | 'Crew Clicks'
    | 'Event Coverage'
    | 'Cinematography';
  photographer: string;
  unit: string;
  eventOrPlace: string;
  date: string;
  camera: string;
  lens: string;
  aperture: string;
  shutter: string;
  iso: string;
  image: string;
}

export const CLUB_META = {
  name: 'Pixela Photography Club',
  tagline: 'Behind the Glass',
  heroDescription:
    'A collective of visual storytellers capturing the unseen rhythms of the city. Precision technology meets raw artistic expression.',
  institution: 'Oriental Group of Institutes (OGI), Bhopal',
  foundedLabel: 'EST. 2024 · 2023–2024 Founding Tenure',
  email: 'pixela@oriental.ac.in',
  instagram: 'https://www.instagram.com/pixela.jpeg?igsh=dXl3eG94ejViNzBj',
  instagramHandle: '@pixela.jpeg',
  linkedin: 'https://www.linkedin.com/company/pixelaphotographyclub/',
};

export const SHUTTER_STORIES_DATA = {
  badge: 'SUCCESSFULLY CONCLUDED • EVENT SHOWCASE',
  title: 'SHUTTER STORIES',
  subtitle: 'photography exhibition 2026',
  description:
    "Pixela's landmark first self-organized public photography exhibition at Oriental Campus was a massive success! Explore the curated prints, photo walk moments, and upcoming winner hall of fame.",
  dateTime: '10:00 AM | 11th September',
  venue: 'Auditorium Hall, Oriental Campus (OGI), Bhopal',
  stats: [
    { value: '120+', label: 'EXHIBITED PRINTS' },
    { value: '600+', label: 'ATTENDEES' },
    { value: '6', label: 'AWARD CATEGORIES' },
  ],
  entryCategories: [
    { tier: '01', name: 'Single Entry', price: '₹79', note: '1 Entry' },
    { tier: '02', name: 'Up to 3 Entries', price: '₹149', note: 'Max 3 Entries' },
    { tier: '03', name: 'Up to 8 Entries', price: '₹309', note: 'Max 8 Entries' },
  ],
  highlights: ['Animation', 'VFX Pipelines', 'Graphic Design', 'Photography Labs', 'Live Jury Critiques'],
  attractions: ['Artist Showcase', 'Food Stalls', 'Fun Games'],
};

export const DNA_PILLARS = {
  badge: 'OUR DNA',
  headline: 'ARTISTIC VISION MEETS TECHNICAL MASTERY.',
  description:
    "At Pixela, we believe photography is more than just capturing light; it's about the conscious decision of what to leave out. Our community is built on three core pillars that define every shutter click.",
  items: [
    {
      title: 'AUTHENTIC VISION',
      description:
        'Honest storytelling through unmanipulated, raw compositions that challenge the eye.',
    },
    {
      title: 'TECHNICAL PRECISION',
      description:
        'Mastery over the glass. We push the boundaries of gear to achieve professional grade results.',
    },
    {
      title: 'SHARED GROWTH',
      description:
        'A collaborative ecosystem where members mentor each other to refine their craft.',
    },
  ],
};

export const CLUB_STATS = [
  { num: '12K+', label: 'Shots Photographed' },
  { num: '120+', label: 'Events Covered' },
  { num: '450+', label: 'Exhibition Submissions' },
  { num: '70+', label: 'Wider Community · 12 Crew' },
];

export const CORE_PILLARS: CorePillar[] = [
  {
    id: 'vision',
    code: 'PILLAR // 01',
    title: 'Authentic Vision',
    subtitle: 'Honest storytelling & raw compositions',
    description:
      'Honest storytelling through unmanipulated, raw compositions that challenge the eye—from quiet morning corridors at OGI Bhopal to high-energy fest stages.',
    highlights: ['Candid Documentation', 'Street & Horizon Framing', 'Visual Storytelling'],
    image: '/media/street1.webp',
  },
  {
    id: 'precision',
    code: 'PILLAR // 02',
    title: 'Technical Precision',
    subtitle: 'Mastery over the glass & gear',
    description:
      'Mastery over the glass. We push the boundaries of gear, exposure, lighting contrast, Lightroom color grading, and 4K event aftermovies to achieve professional grade results.',
    highlights: ['Lightroom Color Grading', '4K Event Aftermovies', 'VFX & Editing Pipelines'],
    image: '/media/cinema1.webp',
  },
  {
    id: 'growth',
    code: 'PILLAR // 03',
    title: 'Shared Growth',
    subtitle: 'Collaborative peer mentorship',
    description:
      'A collaborative ecosystem where members mentor each other across CSE, AIML, Data Science, Pharmacy, OIPR, and OCP to refine their craft in photography, cinematography, editing, and visual design.',
    highlights: ['12+ Workshops & Walks', 'Peer Frame Critiques', 'Cross-Department Crew'],
    image: '/media/darkroom.webp',
  },
  {
    id: 'exhibitions',
    code: 'PILLAR // 04',
    title: 'Exhibitions & Campus Coverage',
    subtitle: 'Shutter Stories 2026 & Oriental Fest Archives',
    description:
      'From documenting 120+ campus events to organizing Shutter Stories—OGI Bhopal’s landmark first self-organized public photography exhibition—Pixela brings student vision onto gallery walls.',
    highlights: ['120+ Exhibited Prints', '600+ Attendees', '6 Award Categories'],
    image: '/media/concert1.webp',
  },
];

export const CLUB_EVENTS: ClubEvent[] = [
  {
    id: 'shutter-stories-2026',
    code: 'EVT // FLAGSHIP',
    title: 'Shutter Stories Photography Exhibition 2026',
    category: 'Created by Pixela',
    date: '11th September · 10:00 AM',
    location: 'Auditorium Hall, Oriental Campus (OGI), Bhopal',
    summary:
      "Pixela's landmark first self-organized public photography exhibition at Oriental Campus—featuring Single Entry (₹79), 3 Entries (₹149), and 8 Entries (₹309), Artist Showcase, Food Stalls, Fun Games, and free masterclasses in Animation, VFX, Graphic Design, and Photography Labs.",
    outputSpecs: '120+ Exhibited Prints · 600+ Attendees · 6 Award Categories',
    leadUnit: 'Pixela Core & Exhibition Curators',
    image: '/media/shutter-stories-team.webp',
  },
  {
    id: 'manuabhan-tekri',
    code: 'WALK // 01',
    title: 'Manuabhan Tekri Photowalk',
    category: 'Photowalks & Labs',
    date: '2025–2026',
    location: 'Manuabhan Tekri, Bhopal',
    summary:
      'Outdoor golden-hour and horizon expedition above Bhopal focused on natural backlighting, silhouette framing, and wide landscape perspective.',
    outputSpecs: 'Hilltop Horizon Studies · Crew Critique Session',
    leadUnit: 'Anugya Jha & Still Crew',
    image: '/media/photowalk-manuabhan.webp',
  },
  {
    id: 'ith-bhopal',
    code: 'WALK // 02',
    title: 'ITH Bhopal Heritage Photowalk',
    category: 'Photowalks & Labs',
    date: '2025–2026',
    location: 'ITH, Bhopal',
    summary:
      'Architectural study exploring symmetrical stone corridors, heritage textures, directional daylight shadows, and geometric composition.',
    outputSpecs: 'Architectural Symmetry & Monochrome Prints',
    leadUnit: 'Pixela Photography Circle',
    image: '/media/photowalk-ith.webp',
  },
  {
    id: 'campus-exhibition-sep26',
    code: 'EVT // COVERAGE',
    title: 'Campus Exhibition Coverage',
    category: 'Campus Coverage',
    date: 'September 22, 2026',
    location: 'Oriental Campus, Bhopal',
    summary:
      'Official visual documentation of the September campus exhibition led on the floor by verified Pixela crew shooters and curators.',
    outputSpecs: 'Lead Shooter: Naman Sable · Curated Event Set',
    leadUnit: 'Exhibition Crew Unit',
    image: '/media/campus-exhibition-coverage.webp',
  },
  {
    id: 'OGI-aftermovies',
    code: 'EVT // CINEMA',
    title: 'OGI Cultural Fests & Aftermovies',
    category: 'Campus Coverage',
    date: 'Ongoing · 120+ Events',
    location: 'Oriental Group of Institutes, Bhopal',
    summary:
      'Full-scale still photography and directed visual aftermovies for Oriental Campus fests, technical symposiums, guest sessions, and student showcases.',
    outputSpecs: '12K+ Shots Captured · Multi-Cam Fest Aftermovies',
    leadUnit: 'Sarthak Gargav & Cinema Crew',
    image: '/media/concert2.webp',
  },
  {
    id: 'lightroom-masterclasses',
    code: 'LAB // CRAFT',
    title: 'Lightroom, VFX & Visual Design Labs',
    category: 'Photowalks & Labs',
    date: '2024–2026 · 12+ Sessions',
    location: 'OGI Bhopal',
    summary:
      'Open-floor student sessions covering manual exposure, Lightroom color grading, visual design, and post-production workflows for incoming creators.',
    outputSpecs: '12+ Workshops & Photowalks · 150+ Global Artists Highlighted',
    leadUnit: 'Core Leadership & Senior Crew',
    image: '/media/cinema2.webp',
  },
];

export const HISTORY_ERAS: HistoryEra[] = [
  {
    years: '2023 — 2024',
    era: 'FOUNDATION ERA',
    stewards: 'Founded by Ishu Yadav (Ex Prime) & Gourav Choudhary (Ex Co Prime)',
    title: 'Where "Behind The Glass" Began',
    story:
      'Pixela Photography Club started at Oriental Group of Institutes (OGI), Bhopal when founder Ishu Yadav (Ex Prime, Founder & Creative Director) and Gourav Choudhary (Ex Co Prime) brought together a small group of students who shared a passion for light, camera craft, and honest visual storytelling.',
    milestone: 'Established Pixela’s founding charter, identity, and first campus shoots.',
    image: '/media/camera1.webp',
  },
  {
    years: '2024 — 2025',
    era: 'CAMPUS EXPANSION',
    stewards: 'Managed by Shivansh Yadav (Ex Prime) & Shrey Shrivastava (Ex Co Prime)',
    title: 'Expanding Footprint Across Events & Cinema',
    story:
      'Led by Shivansh Yadav and Shrey Shrivastava, Pixela expanded beyond casual campus shoots into structured event coverage, cinematography, and cohesive media strategy across Oriental Campus.',
    milestone: 'Formalized event cinematography & visual design workflows at OGI Bhopal.',
    image: '/media/camera2.webp',
  },
  {
    years: '2025 — 2026',
    era: 'SCALING & SHUTTER STORIES',
    stewards:
      'Managed by Dev Bhagat (Ex Prime), Vaishnavi Shukla (Ex Co Prime) & Chiefs Anshul Kushwaha, Devashish Jumle, Om Pachori, Prem Raj',
    title: '70+ Community & Shutter Stories 2026',
    story:
      'Under Dev Bhagat, Vaishnavi Shukla, and four Chiefs (Anshul Kushwaha, Devashish Jumle, Om Pachori, and Prem Raj), Pixela scaled into a 70+ member community spanning photography, cinematography, editing, web engineering, and design—organizing Manuabhan Tekri and ITH Bhopal photowalks and hosting Shutter Stories Photography Exhibition 2026 (120+ curated prints from 450+ submissions, 600+ attendees).',
    milestone: '12K+ shots photographed · 120+ events covered · Shutter Stories 2026.',
    image: '/media/darkroom.webp',
  },
  {
    years: 'PRESENT',
    era: 'CURRENT TENURE',
    stewards:
      'Mentored by Dr. Sumit Vasishtha · Led by Sarthak Gargav (Prime), Anugya Jha (Co Prime) & Ojashva Bhikonde (Chief)',
    title: 'Creative Craft Meets Digital Ecosystem',
    story:
      'Today, under Faculty Coordinator Dr. Sumit Vasishtha (HOD of AIML, OGI Bhopal), Pixela is steered by Prime Sarthak Gargav, Co Prime Anugya Jha, and Chief Ojashva Bhikonde alongside 12 active registered crew members across CSE, AIML, Data Science, Pharmacy, OIPR, and OCP.',
    milestone: 'Active 12-member official crew · 70+ community · pixela@oriental.ac.in.',
    image: '/media/macro1.webp',
  },
];

export const FACULTY_COORDINATORS: FacultyCoordinator[] = [
  {
    id: 'fac-1',
    name: 'Dr. Sumit Vasishtha',
    designation: 'Faculty Coordinator',
    department: 'HOD of AIML Department · OGI Bhopal',
    note: 'Guides Pixela’s institutional vision, official campus media coverage, and creative growth across the Oriental Group of Institutes.',
    email: 'Sumitvashishtha@oriental.ac.in',
    image: '/media/faculty-sumit.webp',
  },
];

export const CURRENT_LEADERS: LeaderMember[] = [
  {
    id: 'lead-prime',
    roleTitle: 'Prime',
    name: 'Sarthak Gargav',
    skills: 'Cinematography · Lightroom · Direction',
    bio: 'Oversees overall club operations, sets equipment standards, and directs visual aftermovies for prime college events.',
    instagram: 'https://www.instagram.com/shuttterbugg_?igsh=MTQ1aXh4Z2I3eWd6Zw==',
    linkedin:
      'https://www.linkedin.com/in/sarthak-gargav-6a95a42b7?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    image: '/media/leader-sarthak.webp',
  },
  {
    id: 'lead-coprime',
    roleTitle: 'Co Prime',
    name: 'Anugya Jha',
    skills: 'Portraiture · Social Media · Curation',
    bio: 'Curates photography guidelines, hosts campus photowalks, and supervises exhibition curation entries.',
    instagram: 'https://www.instagram.com/anugyajhaaaa',
    linkedin: 'https://www.linkedin.com/in/anugya-jha-ba4a02342',
    image: '/media/leader-anugya.webp',
  },
  {
    id: 'lead-chief',
    roleTitle: 'Chief',
    name: 'Ojashva Bhikonde',
    skills: 'Photographer · Tech Guy · Event Planner',
    bio: 'Directs full-stack web architectures, digital platform systems, and automated event booking workflows for Pixela.',
    email: 'pixela@oriental.ac.in',
    instagram: 'https://www.instagram.com/mr_ojashva?igsh=emwwdGl4M2Nxd21u',
    linkedin: 'https://www.linkedin.com/in/ojashva-bhikonde-947a48331',
    portfolio: 'https://portfolio-ojashva.vercel.app/',
    image: '/media/leader-ojashva.webp',
  },
];

export const CREW_MEMBERS: CrewMember[] = [
  {
    id: 'c01',
    code: 'PX-01',
    name: 'naman sable',
    role: 'Crew',
    department: 'CSE',
    deptGroup: 'CSE & AIML',
    yearSem: '3rd Year (5 Sem)',
    email: 'namansable140@gmail.com',
    instagram: 'https://www.instagram.com/mai_nikkuuuuu?stkn=MWpybjlhN2djb3l5eA==',
    badges: ['Verified Crew', 'Exhibition Curator'],
  image: '/media/crew-namansable140.webp'
  },
  {
    id: 'c02',
    code: 'PX-02',
    name: 'Aman Yadav',
    role: 'Crew',
    department: 'Data Science / CSE-DS',
    deptGroup: 'Data Science',
    yearSem: '3rd Year (5 Sem)',
    email: 'ay6674144@gmail.com',
    instagram: 'https://www.instagram.com/_amann__46?stkn=MXAyeTBoMXI0dnFreQ%3D%3D&utm_source=qr',
    linkedin:
      'https://www.linkedin.com/in/aman-yadav-393343363?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
    badges: ['Verified Crew'],
    image: '/media/crew-ay6674144.webp',
  },
  {
    id: 'c11',
    code: 'PX-03',
    name: 'Oshine Noriya',
    role: 'Crew',
    department: 'OCP',
    deptGroup: 'Pharmacy & OIPR',
    yearSem: 'Second Year (2 Sem)',
    email: 'oshinenoriya@gmail.com',
    instagram: 'https://www.instagram.com/capturebyoshine?cnvx=bmd0YTkxMXUzZ3Zp',
    portfolio: 'https://drive.google.com/drive/folders/1ebxNKQj9Oddi9siAorvuCQLVOvT7mvE2',
    badges: ['Verified Crew'],
    image: '/media/crew-oshinenoriya.webp',
  },
  {
    id: 'c03',
    code: 'PX-04',
    name: 'Chandra Mohan Parihar',
    role: 'Crew',
    department: 'CSE',
    deptGroup: 'CSE & AIML',
    yearSem: 'Second Year (3 Sem)',
    email: 'parihar.chandramohan14906@gmail.com',
    instagram: 'https://www.instagram.com/its.cm.parihar',
    linkedin: 'https://www.linkedin.com/in/chandra-mohan-parihar-',
    badges: ['Verified Crew'],
    image: '/media/crew-pariharchandramohan14906.webp',
  },
  {
    id: 'c05',
    code: 'PX-05',
    name: 'Jaywardhan Singh Thakur',
    role: 'Crew',
    department: 'CSE',
    deptGroup: 'CSE & AIML',
    yearSem: 'Second Year (3 Sem)',
    email: 'thakurjaywardhansingh@gmail.com',
    instagram: 'https://www.instagram.com/aadiikun',
    linkedin: 'https://www.linkedin.com/in/jaywardhan-singh-thakur-990a9227a',
    portfolio: 'https://drive.google.com/file/d/1367xy-RdRo9egxJurZHSOiZHORapNXTH/view?usp=drivesdk',
    badges: ['Verified Crew'],
    image: '/media/crew-thakurjaywardhansingh.webp',
  },
  {
    id: 'c06',
    code: 'PX-06',
    name: 'Shivang Ahirwar',
    role: 'Crew',
    department: 'OIPR',
    deptGroup: 'Pharmacy & OIPR',
    yearSem: 'Second Year (3 Sem)',
    email: 'shivangahirwar1@gmail.com',
    instagram: 'https://www.instagram.com/_shivang_000',
    linkedin: 'https://www.linkedin.com/in/shivang-ahirwar-b634ba3b7',
    badges: ['Verified Crew'],
    image: '/media/crew-shivangahirwar1.webp',
  },
  {
    id: 'c07',
    code: 'PX-07',
    name: 'Vishal Singh Gurjar',
    role: 'Crew',
    department: 'Pharmacy',
    deptGroup: 'Pharmacy & OIPR',
    yearSem: 'Third Year (5 Sem)',
    email: 'vishalgurjar11111111@gmail.com',
    instagram: 'https://www.instagram.com/vishalgurjar_04',
    portfolioIg: 'https://www.instagram.com/vgclicks_04?hvrq=MXNob3JheGwxcTB0ZA==',
    pinterest: 'https://pin.it/3osoeD2jY',
    badges: ['Verified Crew'],
    image: '/media/crew-vishalgurjar11111111.webp',
  },
  {
    id: 'c08',
    code: 'PX-08',
    name: 'Shivam Kumar Dubey',
    role: 'Crew',
    department: 'CSE AIML',
    deptGroup: 'CSE & AIML',
    yearSem: 'Third Year (5 Sem)',
    email: 'shivamofficial8001@gmail.com',
    instagram: 'https://www.instagram.com/shivologyzz',
    linkedin: 'https://www.linkedin.com/in/shivam-kumar-dubey-244206378',
    badges: ['Verified Crew'],
    image: '/media/crew-shivamofficial8001.webp',
  },
  {
    id: 'c09',
    code: 'PX-09',
    name: 'Ghratika Bopche',
    role: 'Crew',
    department: 'Computer Science and Engineering',
    deptGroup: 'CSE & AIML',
    yearSem: 'Second Year (3 Sem)',
    email: 'ghratikabopche198@gmail.com',
    instagram: 'https://www.instagram.com/ghratika_19',
    linkedin: 'https://www.linkedin.com/in/ghratika-bopche-59642a385',
    badges: ['Verified Crew'],
    image: '/media/crew-ghratikabopche198.webp',
  },
  {
    id: 'c10',
    code: 'PX-10',
    name: 'Tushar Ambastha',
    role: 'Crew',
    department: 'Computer Science and Engineering',
    deptGroup: 'CSE & AIML',
    yearSem: 'Third Year (5 Sem)',
    email: 'ambasthatushar@gmail.com',
    instagram: 'https://www.instagram.com/batmanhuyarrr_',
    linkedin: 'https://www.linkedin.com/in/tushar-ambastha-909019330',
    portfolio: 'https://tusharambastha.github.io/portfolio/',
    badges: ['Verified Crew'],
    image: '/media/crew-ambasthatushar.webp',
  },
  {
    id: 'c04',
    code: 'PX-11',
    name: 'Anvesha Shrivastava',
    role: 'Crew',
    department: 'CSE - AIML',
    deptGroup: 'CSE & AIML',
    yearSem: 'Third Year (5 Sem)',
    email: 'anveshakhushi1455@gmail.com',
    instagram: 'https://www.instagram.com/pocket.lens_dairy',
    linkedin: 'https://www.linkedin.com/in/anvesha-shrivastava-861987303',
    badges: ['Verified Crew'],
    image: '/media/crew-anveshakhushi1455.webp',
    imagePosition: '50% 25%',
  },
  {
    id: 'c12',
    code: 'PX-12',
    name: 'Sarthak Satpute',
    role: 'Crew',
    department: 'OCP',
    deptGroup: 'Pharmacy & OIPR',
    yearSem: 'Third Year (5 Sem)',
    email: 'sarthaksatpute2007@gmail.com',
    instagram: 'https://www.instagram.com/clickwithsarthak?bqrl=MTZqczA2c3VnemEyOQ==',
    badges: ['Verified Crew'],
    image: '/media/crew-sarthaksatpute2007.webp',
  },
  {
    "id": "c13",
    "code": "PX-13",
    "name": "Ayushi singh",
    "role": "Crew",
    "department": "CSE",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (3rd Sem)",
    "email": "ayush",
    "instagram": "https://www.instagram.com/whoz.ayuzhi?hvrq=MTFhMG55MWViNGNsMQ==",
    "portfolio": "https://ayuzhii.carrd.co",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-ayush.webp',
  },
  {
    "id": "c14",
    "code": "PX-14",
    "name": "Naman Chourey",
    "role": "Crew",
    "department": "AIML",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (3rd Sem)",
    "email": "naman.1812006@gmail.com",
    "instagram": "https://www.instagram.com/_namanchourey?bqrl=MXB0cmYxODFoNHV5cQ==",
    "linkedin": "https://www.linkedin.com/in/naman-chourey-6b310935a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-naman1812006.webp',
  },
  {
    "id": "c15",
    "code": "PX-15",
    "name": "Shreyansh Jaiswal",
    "role": "Crew",
    "department": "B-Pharmacy",
    "deptGroup": "Pharmacy & OIPR",
    "yearSem": "First Year (1st Sem)",
    "email": "shreyansh440@gmail.com",
    "instagram": "https://www.instagram.com/shrey4nsh._?fqnt=MWpxYzNnMXRvYzVpNw==",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-shreyansh440.webp',
  },
  {
    "id": "c16",
    "code": "PX-16",
    "name": "Anshita",
    "role": "Crew",
    "department": "AIML",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (3rd Sem)",
    "email": "anshitaanshi11@gmail.com",
    "instagram": "https://www.instagram.com/anshitaanshi.1110?jplx=MXBsbDNjMmZ4eWNtcg==",
    "linkedin": "https://www.linkedin.com/in/anshita-00b550380?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-anshitaanshi11.webp',
  },
  {
    "id": "c17",
    "code": "PX-17",
    "name": "Janhavi Khilwani",
    "role": "Crew",
    "department": "Computer science core",
    "deptGroup": "CSE & AIML",
    "yearSem": "First Year (1st Sem)",
    "email": "khiljanhavi@gmail.com",
    "instagram": "https://www.instagram.com/dumpsby_jj?fqnt=ejY1eG5oZHllZGx1",
    "linkedin": "https://www.linkedin.com/in/janhavi-khilwani-b686aa36b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-khiljanhavi.webp',
  },
  {
    "id": "c18",
    "code": "PX-18",
    "name": "Lakshya Kalbhor",
    "role": "Crew",
    "department": "CSE",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (3rd Sem)",
    "email": "lakshyakalbhor7@gmail.com",
    "instagram": "https://www.instagram.com/lakshya_klb1?jplx=MWoxZ2d6dTYwaHJwcQ==",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-lakshyakalbhor7.webp',
  },
  {
    "id": "c19",
    "code": "PX-19",
    "name": "Anya jain",
    "role": "Crew",
    "department": "AIML",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (3rd Sem)",
    "email": "anyajain1812@gmail.com",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-anyajain1812.webp',
  },
  {
    "id": "c20",
    "code": "PX-20",
    "name": "Shubh Vishwakarma",
    "role": "Crew",
    "department": "Basic science “aiml”",
    "deptGroup": "CSE & AIML",
    "yearSem": "First Year (1st Sem)",
    "email": "shubh.vishwakarma789@gmail.com",
    "instagram": "https://www.instagram.com/_shhubhh._?fqnt=MXEwbmozOHk2ZjUwNg%3D%3D&utm_source=qr",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-shubhvishwakarma789.webp',
  },
  {
    "id": "c21",
    "code": "PX-21",
    "name": "Atharv nema",
    "role": "Crew",
    "department": "Cse",
    "deptGroup": "CSE & AIML",
    "yearSem": "First Year (1st Sem)",
    "email": "nemaa593@gmail.com",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-nemaa593.webp',
  },
  {
    "id": "c22",
    "code": "PX-22",
    "name": "Shantanu vishwas",
    "role": "Crew",
    "department": "AIML",
    "deptGroup": "CSE & AIML",
    "yearSem": "First Year (1st Sem)",
    "email": "bshantanu48@gmail.com",
    "instagram": "https://www.instagram.com/shantanu_91207?hvrq=Njh5NHBtY3J3Z2Jr",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-bshantanu48.webp',
  },
  {
    "id": "c23",
    "code": "PX-23",
    "name": "Vishesh Sahu",
    "role": "Crew",
    "department": "Cse",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (3rd Sem)",
    "email": "visheshsahu123s@gmail.com",
    "instagram": "https://www.instagram.com/vishesh13x?fqnt=bjl1M2c4N2Rxbmpk",
    "linkedin": "https://www.linkedin.com/in/vishesh-sahu-754b093a0?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-visheshsahu123s.webp',
  },
  {
    "id": "c24",
    "code": "PX-24",
    "name": "Anuj Choudhary",
    "role": "Crew",
    "department": "CSE",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (III Sem)",
    "email": "anujchoudharyac007@gmail.com",
    "instagram": "https://www.instagram.com/a.anuj_2638?hvrq=cjZ0b3owYnVtbWJk",
    "linkedin": "https://www.linkedin.com/in/anuj-choudhary-798a18399?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "portfolio": "https://effervescent-starlight-c1161a.netlify.app/",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-anujchoudharyac007.webp',
  },
  {
    "id": "c25",
    "code": "PX-25",
    "name": "Gouri rai",
    "role": "Crew",
    "department": "Oist",
    "deptGroup": "CSE & AIML",
    "yearSem": "First Year (First Sem)",
    "email": "gourirai11052007@gmail.com",
    "instagram": "https://www.instagram.com/___trisha_12?evlk=MTJyZWk4MDBuNWo5ZA==",
    "portfolio": "https://pin.it/5uOopgrJw",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-gourirai11052007.webp',
  },
  {
    "id": "c26",
    "code": "PX-26",
    "name": "Rahul Raj",
    "role": "Crew",
    "department": "CS",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (3rd Sem)",
    "email": "rahul47.in@gmail.com",
    "instagram": "https://www.instagram.com/rahulllllll_xyz?knvt=aHQ0bzZrZWZudHBz",
    "linkedin": "https://www.linkedin.com/in/rahul-raj-6b5ab3358?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-rahul47in.webp',
  },
  {
    "id": "c27",
    "code": "PX-27",
    "name": "Prisha Pandey",
    "role": "Crew",
    "department": "CSE-AIML",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (3 Sem)",
    "email": "prishapandey1601@gmail.com",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-prishapandey1601.webp',
  },
  {
    "id": "c28",
    "code": "PX-28",
    "name": "Abhay Raj Singh",
    "role": "Crew",
    "department": "CSE",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (3rd Sem)",
    "email": "abhayraj0014@gmail.com",
    "instagram": "https://www.instagram.com/its_abhayrajj?fqnt=YWNsd3Y5cHN3cWJt",
    "linkedin": "https://www.linkedin.com/in/abhay-raj-296a3438b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-abhayraj0014.webp',
  },
  {
    "id": "c29",
    "code": "PX-29",
    "name": "Poorva Vyas",
    "role": "Crew",
    "department": "CSE-AIML",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (third Sem)",
    "email": "poorvavyas22@gmail.com",
    "instagram": "https://www.instagram.com/poorva_vyas22?cnvx=ZjI2YXB6NDN3eTY0",
    "linkedin": "https://www.linkedin.com/in/poorva-vyas-b899123a1?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-poorvavyas22.webp',
  },
  {
    "id": "c30",
    "code": "PX-30",
    "name": "Akshat tripathi",
    "role": "Crew",
    "department": "Mechanical engineering",
    "deptGroup": "CSE & AIML",
    "yearSem": "First Year (1st Sem)",
    "email": "meetutripathi670@gmail.com",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-meetutripathi670.webp',
  },
  {
    "id": "c31",
    "code": "PX-31",
    "name": "Nyalika chhabda",
    "role": "Crew",
    "department": "Csds B",
    "deptGroup": "Data Science",
    "yearSem": "First Year (1st Sem)",
    "email": "nyalikachhabda04@gmail.com",
    "instagram": "https://www.instagram.com/gunnn.chhabda_?avpt=dWd4NnduaXpsMmh2",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-nyalikachhabda04.webp',
    imagePosition: '55% 25%',
  },
  {
    "id": "c32",
    "code": "PX-32",
    "name": "Arun Mewada",
    "role": "Crew",
    "department": "AIML",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (III Sem)",
    "email": "arunrajput9165@gmail.com",
    "instagram": "https://www.instagram.com/kunwar.aarun.singh?avpt=N3lmaWxjcmRteXY4&utm_source=qr",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-arunrajput9165.webp',
  },
  {
    "id": "c33",
    "code": "PX-33",
    "name": "Ayush Gupta",
    "role": "Crew",
    "department": "AIML",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (3rd Sem)",
    "email": "ayushgupta10205@gmail.com",
    "instagram": "https://www.instagram.com/framebyayushh?bqrl=ODltdHM4cWJpNnl1",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-ayushgupta10205.webp',
  },
  {
    "id": "c34",
    "code": "PX-34",
    "name": "Shiv gupta",
    "role": "Crew",
    "department": "EC",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (3rd Sem)",
    "email": "shivg1208@gmail.com",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-shivg1208.webp',
  },
  {
    "id": "c35",
    "code": "PX-35",
    "name": "Aryan Verma",
    "role": "Crew",
    "department": "DS",
    "deptGroup": "Data Science",
    "yearSem": "Second Year (3 Sem)",
    "email": "vermaaryan4803@gmail.co",
    "instagram": "https://www.instagram.com/avaryxn.fx?dmpr=NHRzZXgwdTJxZnd0",
    "portfolio": "https://drive.google.com/file/d/1fvDKHEBWximLglfcAvEwh_WsVmEngx6r/view?usp=drivesdk",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-vermaaryan4803.webp',
  },
  {
    "id": "c36",
    "code": "PX-36",
    "name": "Abhishek Kumar Mourya",
    "role": "Crew",
    "department": "CSE",
    "deptGroup": "CSE & AIML",
    "yearSem": "First Year (1st Sem)",
    "email": "abhishekmourya2103@gmail.com",
    "instagram": "https://www.instagram.com/abhishex.fx?fqnt=MW01NXg2Z2pvbWdmag==",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-abhishekmourya2103.webp',
  },
  {
    "id": "c37",
    "code": "PX-37",
    "name": "Sanidhya Gupta",
    "role": "Crew",
    "department": "IT",
    "deptGroup": "CSE & AIML",
    "yearSem": "Third Year (Vth Sem)",
    "email": "sanidhyagupta1500@gmail.com",
    "instagram": "https://www.instagram.com/sanidhyagupta__06?bqrl=amZqNXc0cmt0bG52",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-sanidhyagupta1500.webp',
    imagePosition: '50% 15%',
    imageScale: 1.85,
  },
  {
    "id": "c38",
    "code": "PX-38",
    "name": "Bhoomi Rathore",
    "role": "Crew",
    "department": "CSE",
    "deptGroup": "CSE & AIML",
    "yearSem": "Third Year (5th Sem)",
    "email": "bhoomirathoresjc@gmail.com",
    "instagram": "https://www.instagram.com/bhoomii._.rathore/?hl=en",
    "linkedin": "https://www.linkedin.com/in/bhoomi-rathore-772281331/",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-bhoomirathoresjc.webp',
  },
  {
    "id": "c39",
    "code": "PX-39",
    "name": "Nazim Mansoori",
    "role": "Crew",
    "department": "Computer Science and Engineering",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (3rd Sem)",
    "email": "mynameisnazim9977@gmail.com",
    "instagram": "https://www.instagram.com/naaazim.02?bqrl=N2wxdmZocXpzNjA1",
    "linkedin": "https://www.linkedin.com/in/nazim  -mansoori-780583382",
    "badges": [
      "Verified Crew"
    ],
    "image": "/media/crew-mynameisnazim9977.webp",
    "imagePosition": "50% 25%"
  },
  {
    "id": "c40",
    "code": "PX-40",
    "name": "Lukesh bopche",
    "role": "Crew",
    "department": "OCM",
    "deptGroup": "CSE & AIML",
    "yearSem": "First Year (1 Sem)",
    "email": "lukeshdocm2026@gmail.com",
    "instagram": "https://www.instagram.com/lukesh_bopche?avpt=MWVnY2lqdXpna3BjaA==",
    "linkedin": "https://www.linkedin.com/in/lukesh-bopche-7072b9442?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-lukeshdocm2026.webp',
  },
  {
    "id": "c41",
    "code": "PX-41",
    "name": "Hasan Imam",
    "role": "Crew",
    "department": "CSE",
    "deptGroup": "CSE & AIML",
    "yearSem": "Third Year (5th Sem)",
    "email": "hasanimam03565@gmail.com",
    "linkedin": "https://www.linkedin.com/in/hasan-imam-4910213a6?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-hasanimam03565.webp',
  },
  {
    "id": "c42",
    "code": "PX-42",
    "name": "Navya singh chauhan",
    "role": "Crew",
    "department": "Data science",
    "deptGroup": "Data Science",
    "yearSem": "Third Year (5th Sem)",
    "email": "khushichauhan083@gmail.com",
    "instagram": "https://www.instagram.com/notsononchalaaaant?cnvx=OGlqeDdydmxnZHc2",
    "badges": [
      "Verified Crew"
    ],
    image: '/media/crew-khushichauhan083.webp',
    imagePosition: '43% 56%',
    imageScale: 1.55,
  },
  {
    "id": "c43",
    "code": "PX-43",
    "name": "Richal Dongre",
    "role": "Crew",
    "department": "CSDS",
    "deptGroup": "Data Science",
    "yearSem": "Second Year (3rd Sem)",
    "email": "richaldongre12@gmail.com",
    "instagram": "https://www.instagram.com/callme_richal_?dmpr=cjF6bmo0ZnF3aGx",
    "badges": [
      "Verified Crew"
    ],
    "image": "/media/crew-richaldongre12.webp",
    "imagePosition": "50% 25%"
  }
,
  {
    "id": "c44",
    "code": "PX-44",
    "name": "Himanshu Sharma",
    "role": "Crew",
    "department": "CSE",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (3rd Sem)",
    "email": "himanshsrma1313@gmail.com",
    "badges": [
      "Verified Crew"
    ],
    "image": "/media/crew-himanshsrma1313.webp",
    "imagePosition": "50% 25%"
  },
  {
    "id": "c45",
    "code": "PX-45",
    "name": "Kushagra Dangiwal",
    "role": "Crew",
    "department": "CSE",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (3rd Sem)",
    "email": "dangiwal7@gmail.com",
    "instagram": "https://www.instagram.com/kushagra_dangiwal?cnvx=MmhxdmJnZHVsbDRn",
    "linkedin": "https://www.linkedin.com/in/kushagra-dangiwal-927662390",
    "badges": [
      "Verified Crew"
    ],
    "image": "/media/crew-dangiwal7.webp",
    "imagePosition": "50% 25%"
  },
  {
    "id": "c46",
    "code": "PX-46",
    "name": "Sushil Anand",
    "role": "Crew",
    "department": "OCP",
    "deptGroup": "Pharmacy & OIPR",
    "yearSem": "Second Year (3rd Sem)",
    "email": "Sushilanand411@gmail.com",
    "instagram": "https://www.instagram.com/Sushill_anand",
    "badges": [
      "Verified Crew"
    ],
    "image": "/media/crew-sushilanand411.webp",
    "imagePosition": "50% 25%"
  },
  {
    "id": "c47",
    "code": "PX-47",
    "name": "Anshika Singh Baghel",
    "role": "Crew",
    "department": "B.Pharma",
    "deptGroup": "Pharmacy & OIPR",
    "yearSem": "Second Year (3rd Sem)",
    "email": "anshikasinghbaghel41@gmail.com",
    "instagram": "https://www.instagram.com/Anshisocial",
    "badges": [
      "Verified Crew"
    ],
    "image": "/media/crew-anshikasinghbaghel41.webp",
    "imagePosition": "50% 25%"
  },
  {
    "id": "c48",
    "code": "PX-48",
    "name": "Harshita Pali",
    "role": "Crew",
    "department": "CSE",
    "deptGroup": "CSE & AIML",
    "yearSem": "First Year (1st Sem)",
    "email": "paliharshita04@gmail.com",
    "instagram": "https://www.instagram.com/harshiii.iso",
    "badges": [
      "Verified Crew"
    ],
    "image": "/media/crew-paliharshita04.webp",
    "imagePosition": "50% 25%"
  },
  {
    "id": "c49",
    "code": "PX-49",
    "name": "Chaitanya Raghuwanshi",
    "role": "Crew",
    "department": "B.Pharmacy",
    "deptGroup": "Pharmacy & OIPR",
    "yearSem": "Second Year (3rd Sem)",
    "email": "chaitanya98266@gmail.com",
    "instagram": "https://www.instagram.com/imnot_chaitanya?cnvx=NWEwbHJ4eTVocTlh",
    "badges": [
      "Verified Crew"
    ],
    "image": "/media/crew-chaitanya98266.webp",
    "imagePosition": "50% 25%"
  },
  {
    "id": "c50",
    "code": "PX-50",
    "name": "Nikhil Gawande",
    "role": "Crew",
    "department": "Civil",
    "deptGroup": "CSE & AIML",
    "yearSem": "Third Year (5th Sem)",
    "email": "nikhilgawande051@gmail.com",
    "instagram": "https://www.instagram.com/btech_babua?bqrl=amRjajZpNHNtd25p",
    "badges": [
      "Verified Crew"
    ],
    "image": "/media/crew-nikhilgawande051.webp",
    "imagePosition": "50% 25%"
  },
  {
    "id": "c51",
    "code": "PX-51",
    "name": "Pankaj Sharma",
    "role": "Crew",
    "department": "CSE - AIML",
    "deptGroup": "CSE & AIML",
    "yearSem": "Third Year (5th Sem)",
    "email": "sharmapankaj9575@gmail.com",
    "instagram": "https://www.instagram.com/__pankaj__2520?bqrl=MW9ocTN5N3h4Ym9hdA==",
    "badges": [
      "Verified Crew"
    ],
    "image": "/media/crew-sharmapankaj9575.webp",
    "imagePosition": "50% 25%"
  },
  {
    "id": "c52",
    "code": "PX-52",
    "name": "Deepak Joshi",
    "role": "Crew",
    "department": "AIML",
    "deptGroup": "CSE & AIML",
    "yearSem": "Second Year (3rd Sem)",
    "email": "mr.deepakjoshi0990@gmail.com",
    "instagram": "https://www.instagram.com/empty.deepak?jplx=MW42MHUwbnl2bmZ4MA==",
    "portfolio": "https://www.instagram.com/empty.deepak?jplx=MW42MHUwbnl2bmZ4MA==",
    "badges": [
      "Verified Crew"
    ],
    "image": "/media/crew-deepakjoshi0990.webp",
    "imagePosition": "50% 25%"
  }
];

export const ALUMNI_LEADERS: AlumniLeader[] = [
  // Tenure 2025-2026
  {
    id: 'al-25-1',
    name: 'Dev Bhagat',
    tenure: '2025–2026',
    pastRole: 'Ex Prime',
    currentProfession: 'Senior Media Director',
    instagram: 'https://www.instagram.com/sirffdev?igsh=MWJwbm9rejk3M3prNg==',
    linkedin:
      'https://www.linkedin.com/in/dev-bhagat-386a27281?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    image: '/media/alum-dev.webp',
  },
  {
    id: 'al-25-2',
    name: 'Vaishnavi Shukla',
    tenure: '2025–2026',
    pastRole: 'Ex Co Prime',
    currentProfession: 'Independent Cinematographer',
    instagram: 'https://www.instagram.com/_thecurlylens_?igsh=MWNjZ2w2dDRrd21naA==',
    linkedin:
      'https://www.linkedin.com/in/vaishnavi-shukla-b623ab290?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    image: '/media/alum-vaishnavi.webp',
  },
  {
    id: 'al-25-3',
    name: 'Anshul Kushwaha',
    tenure: '2025–2026',
    pastRole: 'Ex Chief',
    currentProfession: 'Lead Web Engineer',
    instagram: 'https://www.instagram.com/_anshhulerror404_?igsh=MWczdXQ0MXJ2MTV0YQ==',
    linkedin:
      'https://www.linkedin.com/in/anshul-kushwaha-771430295?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    image: '/media/alum-anshul.webp',
  },
  {
    id: 'al-25-4',
    name: 'Devashish Jumle',
    tenure: '2025–2026',
    pastRole: 'Ex Chief',
    currentProfession: 'Cloud Consultant',
    instagram: 'https://www.instagram.com/theshutterbug_devashish?igsh=N2EybmJyNm44MWNw',
    linkedin:
      'https://www.linkedin.com/in/devashish-j-2512a7216?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    image: '/media/alum-devashish.webp',
  },
  {
    id: 'al-25-5',
    name: 'Om Pachori',
    tenure: '2025–2026',
    pastRole: 'Ex Chief',
    currentProfession: 'Visual Designer & Editor',
    instagram: 'https://www.instagram.com/_ompachori?igsh=anlxb2E3aGlpeWZ2',
    linkedin:
      'https://www.linkedin.com/in/om-pachori-b30b703b2?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    image: '/media/alum-om.webp',
  },
  {
    id: 'al-25-6',
    name: 'Prem Raj',
    tenure: '2025–2026',
    pastRole: 'Ex Chief',
    currentProfession: 'Cinematographer & Media Specialist',
    instagram: 'https://www.instagram.com/mai.premraj?igsh=MWJ2MW50eGd5ZWo2bQ==',
    linkedin:
      'https://www.linkedin.com/in/maipremraj?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    image: '/media/alum-prem.webp',
  },
  // Tenure 2024-2025
  {
    id: 'al-24-1',
    name: 'Shivansh Yadav',
    tenure: '2024–2025',
    pastRole: 'Ex Prime',
    currentProfession: 'Cinematographer & Creative Producer',
    instagram: 'https://www.instagram.com/theshivanshyadav?igsh=MW50cmR3Zm03OGQ2aQ==',
    image: '/media/alum-shivansh.webp',
  },
  {
    id: 'al-24-2',
    name: 'Shrey Shrivastava',
    tenure: '2024–2025',
    pastRole: 'Ex Co Prime',
    currentProfession: 'Visual Designer & Media Strategist',
    instagram: 'https://www.instagram.com/shrey.draft?igsh=MXV3a2FoMTVmbXh5Ng==',
    image: '/media/alum-shrey.webp',
  },
  {
    id: 'al-24-3',
    name: 'Shivansh Rajak',
    tenure: '2024–2025',
    pastRole: 'Ex Chief',
    currentProfession: 'Photographer & Visual Storyteller',
    instagram: 'https://www.instagram.com/shotbyshivansh_?gwpx=MThvZDFocm1qcnNqeA==',
    image: '/media/alumni-shivansh-rajak.webp',
  },
  // Tenure 2023-2024
  {
    id: 'al-23-1',
    name: 'Ishu Yadav',
    tenure: '2023–2024',
    pastRole: 'Ex Prime',
    currentProfession: 'Founder & Creative Director',
    instagram: 'https://www.instagram.com/ishuyadvv?hvrq=MWI3d3JldGJ6a3ZjOQ==',
    image: '/media/alumni-ishu-yadav.webp',
  },
  {
    id: 'al-23-2',
    name: 'Gourav Choudhary',
    tenure: '2023–2024',
    pastRole: 'Ex Co Prime',
    currentProfession: 'Media Consultant & Visual Artist',
    instagram: 'https://www.instagram.com/gourav7509?hvrq=MWdtaWY3eWRhenhmbw==',
    image: '/media/alumni-gourav-choudhary.webp',
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: 'win-01',
    frameNumber: 'WIN_01',
    title: 'Strength & Shelter — Monochrome Study',
    category: 'Shutter Stories Winners',
    photographer: 'Pixela Crew',
    unit: 'Shutter Stories 2026 Winner',
    eventOrPlace: 'Shutter Stories Exhibition 2026 · OGI Bhopal',
    date: 'Sep 2026',
    camera: 'Exhibition Winner',
    lens: 'Street Portrait',
    aperture: 'f/2.8',
    shutter: '1/250s',
    iso: 'ISO 400',
    image: '/media/winner-01.webp',
  },
  {
    id: 'win-02',
    frameNumber: 'WIN_02',
    title: 'Sunlight Through The Heritage Pavilion',
    category: 'Shutter Stories Winners',
    photographer: 'Pixela Crew',
    unit: 'Shutter Stories 2026 Winner',
    eventOrPlace: 'Shutter Stories Exhibition 2026 · OGI Bhopal',
    date: 'Sep 2026',
    camera: 'Exhibition Winner',
    lens: 'Architecture & Light',
    aperture: 'f/5.6',
    shutter: '1/320s',
    iso: 'ISO 200',
    image: '/media/winner-02.webp',
  },
  {
    id: 'win-03',
    frameNumber: 'WIN_03',
    title: 'Kingfisher On Steel Perch',
    category: 'Shutter Stories Winners',
    photographer: 'Pixela Crew',
    unit: 'Shutter Stories 2026 Winner',
    eventOrPlace: 'Shutter Stories Exhibition 2026 · OGI Bhopal',
    date: 'Sep 2026',
    camera: 'Exhibition Winner',
    lens: 'Wildlife Telephoto',
    aperture: 'f/5.6',
    shutter: '1/1000s',
    iso: 'ISO 400',
    image: '/media/winner-03.webp',
  },
  {
    id: 'win-04',
    frameNumber: 'WIN_04',
    title: 'Through The Woven Net',
    category: 'Shutter Stories Winners',
    photographer: 'Pixela Crew',
    unit: 'Shutter Stories 2026 Winner',
    eventOrPlace: 'Shutter Stories Exhibition 2026 · OGI Bhopal',
    date: 'Sep 2026',
    camera: 'Exhibition Winner',
    lens: 'Wide Perspective',
    aperture: 'f/4.0',
    shutter: '1/500s',
    iso: 'ISO 200',
    image: '/media/winner-04.webp',
  },
  {
    id: 'win-05',
    frameNumber: 'WIN_05',
    title: 'Boat Crossing Golden Waters',
    category: 'Shutter Stories Winners',
    photographer: 'Pixela Crew',
    unit: 'Shutter Stories 2026 Winner',
    eventOrPlace: 'Shutter Stories Exhibition 2026 · OGI Bhopal',
    date: 'Sep 2026',
    camera: 'Exhibition Winner',
    lens: 'Golden Hour Lake',
    aperture: 'f/6.3',
    shutter: '1/640s',
    iso: 'ISO 100',
    image: '/media/winner-05.webp',
  },
  {
    id: 'win-06',
    frameNumber: 'WIN_06',
    title: 'Canopy Against Drift Clouds',
    category: 'Shutter Stories Winners',
    photographer: 'Pixela Crew',
    unit: 'Shutter Stories 2026 Winner',
    eventOrPlace: 'Shutter Stories Exhibition 2026 · OGI Bhopal',
    date: 'Sep 2026',
    camera: 'Exhibition Winner',
    lens: 'Nature & Sky',
    aperture: 'f/8.0',
    shutter: '1/800s',
    iso: 'ISO 100',
    image: '/media/winner-06.webp',
  },
  {
    id: 'win-07',
    frameNumber: 'WIN_07',
    title: 'Mirror Reflection After Monsoon',
    category: 'Shutter Stories Winners',
    photographer: 'Pixela Crew',
    unit: 'Shutter Stories 2026 Winner',
    eventOrPlace: 'Shutter Stories Exhibition 2026 · OGI Bhopal',
    date: 'Sep 2026',
    camera: 'Exhibition Winner',
    lens: 'Symmetry & Reflection',
    aperture: 'f/5.6',
    shutter: '1/400s',
    iso: 'ISO 200',
    image: '/media/winner-07.webp',
  },
  {
    id: 'win-08',
    frameNumber: 'WIN_08',
    title: 'Under The Bursting Sky',
    category: 'Shutter Stories Winners',
    photographer: 'Pixela Crew',
    unit: 'Shutter Stories 2026 Winner',
    eventOrPlace: 'Shutter Stories Exhibition 2026 · OGI Bhopal',
    date: 'Sep 2026',
    camera: 'Exhibition Winner',
    lens: 'Night & Emotion',
    aperture: 'f/2.0',
    shutter: '1/160s',
    iso: 'ISO 1600',
    image: '/media/winner-08.webp',
  },
  {
    id: 'g17',
    frameNumber: 'PX_0173',
    title: 'Golden Hour Campus Frame',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'OGI Bhopal',
    date: '2026',
    camera: 'Digital SLR',
    lens: '50mm Prime',
    aperture: 'f/2.2',
    shutter: '1/500s',
    iso: 'ISO 100',
    image: '/media/gallery-drive-01.webp',
  },
  {
    id: 'g18',
    frameNumber: 'PX_0174',
    title: 'Light & Shadow Composition',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'OGI Bhopal',
    date: '2026',
    camera: 'Digital SLR',
    lens: '35mm Prime',
    aperture: 'f/2.8',
    shutter: '1/640s',
    iso: 'ISO 200',
    image: '/media/gallery-drive-02.webp',
  },
  {
    id: 'g19',
    frameNumber: 'PX_0175',
    title: 'Quiet Perspective',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'OGI Bhopal',
    date: '2026',
    camera: 'Digital SLR',
    lens: '50mm Prime',
    aperture: 'f/2.0',
    shutter: '1/400s',
    iso: 'ISO 100',
    image: '/media/gallery-drive-03.webp',
  },
  {
    id: 'g20',
    frameNumber: 'PX_0176',
    title: 'Morning Walk Study',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Bhopal Photowalk',
    date: '2026',
    camera: 'Digital SLR',
    lens: '24-70mm f/2.8',
    aperture: 'f/4.0',
    shutter: '1/800s',
    iso: 'ISO 100',
    image: '/media/gallery-drive-04.webp',
  },
  {
    id: 'g21',
    frameNumber: 'PX_0177',
    title: 'Horizon & Contrast',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Bhopal Photowalk',
    date: '2026',
    camera: 'Digital SLR',
    lens: '24-70mm f/2.8',
    aperture: 'f/5.6',
    shutter: '1/1000s',
    iso: 'ISO 100',
    image: '/media/gallery-drive-05.webp',
  },
  {
    id: 'g22',
    frameNumber: 'PX_0178',
    title: 'Chitransh Frame',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'OGI Bhopal',
    date: '2026',
    camera: 'Digital SLR',
    lens: '50mm Prime',
    aperture: 'f/2.0',
    shutter: '1/500s',
    iso: 'ISO 160',
    image: '/media/gallery-drive-06.webp',
  },
  {
    id: 'g23',
    frameNumber: 'PX_0179',
    title: 'Stillness in Frame',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'OGI Bhopal',
    date: '2026',
    camera: 'Digital SLR',
    lens: '35mm Prime',
    aperture: 'f/2.8',
    shutter: '1/320s',
    iso: 'ISO 200',
    image: '/media/gallery-drive-07.webp',
  },
  {
    id: 'g24',
    frameNumber: 'PX_0180',
    title: 'Afternoon Geometry',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'OGI Bhopal',
    date: '2026',
    camera: 'Digital SLR',
    lens: '24-70mm f/2.8',
    aperture: 'f/4.5',
    shutter: '1/500s',
    iso: 'ISO 100',
    image: '/media/gallery-drive-08.webp',
  },
  {
    id: 'g25',
    frameNumber: 'PX_0181',
    title: 'Candid Moment IV',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'OGI Bhopal',
    date: '2026',
    camera: 'Digital SLR',
    lens: '50mm Prime',
    aperture: 'f/1.8',
    shutter: '1/400s',
    iso: 'ISO 200',
    image: '/media/gallery-drive-10.webp',
  },
  {
    id: 'g26',
    frameNumber: 'PX_0182',
    title: 'Candid Moment VIII',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'OGI Bhopal',
    date: '2026',
    camera: 'Digital SLR',
    lens: '50mm Prime',
    aperture: 'f/2.0',
    shutter: '1/500s',
    iso: 'ISO 200',
    image: '/media/gallery-drive-11.webp',
  },
  {
    id: 'g27',
    frameNumber: 'PX_0183',
    title: 'Through the Lens',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'OGI Bhopal',
    date: '2026',
    camera: 'Digital SLR',
    lens: '35mm Prime',
    aperture: 'f/2.8',
    shutter: '1/640s',
    iso: 'ISO 100',
    image: '/media/gallery-drive-12.webp',
  },
  {
    id: 'g28',
    frameNumber: 'PX_0184',
    title: 'Sony Alpha Study I',
    category: 'Event Coverage',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Campus Coverage',
    date: '2026',
    camera: 'Sony Alpha',
    lens: '50mm f/1.8',
    aperture: 'f/2.0',
    shutter: '1/500s',
    iso: 'ISO 250',
    image: '/media/gallery-drive-13.webp',
  },
  {
    id: 'g29',
    frameNumber: 'PX_0185',
    title: 'Sony Alpha Study II',
    category: 'Event Coverage',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Campus Coverage',
    date: '2026',
    camera: 'Sony Alpha',
    lens: '50mm f/1.8',
    aperture: 'f/2.2',
    shutter: '1/640s',
    iso: 'ISO 200',
    image: '/media/gallery-drive-14.webp',
  },
  {
    id: 'g30',
    frameNumber: 'PX_0186',
    title: 'Morning Light Walk',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Bhopal Photowalk',
    date: '2026',
    camera: 'Digital SLR',
    lens: '28mm Prime',
    aperture: 'f/4.0',
    shutter: '1/800s',
    iso: 'ISO 100',
    image: '/media/gallery-drive-15.webp',
  },
  {
    id: 'g31',
    frameNumber: 'PX_0187',
    title: 'Urban Frame',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'OGI Bhopal',
    date: '2026',
    camera: 'Digital SLR',
    lens: '35mm Prime',
    aperture: 'f/2.8',
    shutter: '1/500s',
    iso: 'ISO 160',
    image: '/media/gallery-drive-16.webp',
  },
  {
    id: 'g32',
    frameNumber: 'PX_0188',
    title: 'Dawn Silhouettes I',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Bhopal Photowalk',
    date: '2026',
    camera: 'Digital SLR',
    lens: '24-70mm f/2.8',
    aperture: 'f/5.6',
    shutter: '1/1000s',
    iso: 'ISO 100',
    image: '/media/gallery-drive-17.webp',
  },
  {
    id: 'g33',
    frameNumber: 'PX_0189',
    title: 'Dawn Silhouettes II',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Bhopal Photowalk',
    date: '2026',
    camera: 'Digital SLR',
    lens: '24-70mm f/2.8',
    aperture: 'f/4.0',
    shutter: '1/800s',
    iso: 'ISO 100',
    image: '/media/gallery-drive-18.webp',
  },
  {
    id: 'g34',
    frameNumber: 'PX_0190',
    title: 'Dawn Silhouettes III',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Bhopal Photowalk',
    date: '2026',
    camera: 'Digital SLR',
    lens: '24-70mm f/2.8',
    aperture: 'f/4.5',
    shutter: '1/640s',
    iso: 'ISO 125',
    image: '/media/gallery-drive-19.webp',
  },
  {
    id: 'g35',
    frameNumber: 'PX_0191',
    title: 'Midday Contrast',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'OGI Bhopal',
    date: '2026',
    camera: 'Digital SLR',
    lens: '50mm Prime',
    aperture: 'f/2.8',
    shutter: '1/1000s',
    iso: 'ISO 100',
    image: '/media/gallery-drive-20.webp',
  },
  {
    id: 'g36',
    frameNumber: 'PX_0192',
    title: 'Himalayan Valley Overlook',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Hilltop Expedition',
    date: '2026',
    camera: 'Digital SLR',
    lens: '24mm Wide',
    aperture: 'f/8.0',
    shutter: '1/1000s',
    iso: 'ISO 100',
    image: '/media/gallery-extra-01.webp',
  },
  {
    id: 'g37',
    frameNumber: 'PX_0193',
    title: 'Mountain Ridge Villa',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Hilltop Expedition',
    date: '2026',
    camera: 'Digital SLR',
    lens: '24mm Wide',
    aperture: 'f/7.1',
    shutter: '1/800s',
    iso: 'ISO 100',
    image: '/media/gallery-extra-02.webp',
  },
  {
    id: 'g38',
    frameNumber: 'PX_0194',
    title: 'Ghat & Riverside Dusk',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Riverfront Walk',
    date: '2026',
    camera: 'Digital SLR',
    lens: '35mm Prime',
    aperture: 'f/4.0',
    shutter: '1/500s',
    iso: 'ISO 200',
    image: '/media/gallery-extra-03.webp',
  },
  {
    id: 'g39',
    frameNumber: 'PX_0195',
    title: 'Street Market Evening',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Street Photowalk',
    date: '2026',
    camera: 'Digital SLR',
    lens: '28mm Prime',
    aperture: 'f/3.5',
    shutter: '1/320s',
    iso: 'ISO 400',
    image: '/media/gallery-extra-04.webp',
  },
  {
    id: 'g40',
    frameNumber: 'PX_0196',
    title: 'Ridge Terrace & Pines',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Hilltop Expedition',
    date: '2026',
    camera: 'Digital SLR',
    lens: '24mm Wide',
    aperture: 'f/8.0',
    shutter: '1/1000s',
    iso: 'ISO 100',
    image: '/media/gallery-extra-05.webp',
  },
  {
    id: 'g41',
    frameNumber: 'PX_0197',
    title: 'Unexpected Wildlife',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Campus Nature',
    date: '2026',
    camera: 'Digital SLR',
    lens: '50mm Prime',
    aperture: 'f/2.8',
    shutter: '1/500s',
    iso: 'ISO 200',
    image: '/media/gallery-extra-06.webp',
  },
  {
    id: 'g42',
    frameNumber: 'PX_0198',
    title: 'Heritage Facade at Night',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Night Architecture',
    date: '2026',
    camera: 'Digital SLR',
    lens: '24mm Wide',
    aperture: 'f/2.8',
    shutter: '1/60s',
    iso: 'ISO 800',
    image: '/media/gallery-extra-07.webp',
  },
  {
    id: 'g43',
    frameNumber: 'PX_0199',
    title: 'Warm Diya Lights',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Festive Evening',
    date: '2026',
    camera: 'Digital SLR',
    lens: '50mm Prime',
    aperture: 'f/2.0',
    shutter: '1/125s',
    iso: 'ISO 640',
    image: '/media/gallery-extra-08.webp',
  },
  {
    id: 'g44',
    frameNumber: 'PX_0200',
    title: 'Midnight Heritage Street',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Night Architecture',
    date: '2026',
    camera: 'Digital SLR',
    lens: '28mm Prime',
    aperture: 'f/2.8',
    shutter: '1/80s',
    iso: 'ISO 800',
    image: '/media/gallery-extra-09.webp',
  },
  {
    id: 'g45',
    frameNumber: 'PX_0201',
    title: 'Cliffside Trail',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Pixela Collective',
    eventOrPlace: 'Bhopal Photowalk',
    date: '2026',
    camera: 'Digital SLR',
    lens: '28mm Prime',
    aperture: 'f/5.6',
    shutter: '1/640s',
    iso: 'ISO 100',
    image: '/media/gallery-extra-10.webp',
  },
  {
    id: 'g46',
    frameNumber: 'PX_0202',
    title: 'Dragonfly Macro Study',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Mobile Photography',
    eventOrPlace: 'Outdoor Macro',
    date: '2026',
    camera: 'Smartphone',
    lens: 'Mobile Macro',
    aperture: 'f/1.8',
    shutter: '1/500s',
    iso: 'ISO 100',
    image: '/media/gallery-naman-01.webp',
  },
  {
    id: 'g47',
    frameNumber: 'PX_0203',
    title: 'Pink Bougainvillea Bloom',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Mobile Photography',
    eventOrPlace: 'Golden Hour Garden',
    date: '2026',
    camera: 'Smartphone',
    lens: 'Mobile Portrait',
    aperture: 'f/1.8',
    shutter: '1/640s',
    iso: 'ISO 100',
    image: '/media/gallery-naman-02.webp',
  },
  {
    id: 'g48',
    frameNumber: 'PX_0204',
    title: 'Lotus Canopy & Floral Stage',
    category: 'Event Coverage',
    photographer: 'Pixela Crew',
    unit: 'Mobile Photography',
    eventOrPlace: 'Outdoor Decor',
    date: '2026',
    camera: 'Smartphone',
    lens: 'Wide Mobile',
    aperture: 'f/1.8',
    shutter: '1/1000s',
    iso: 'ISO 100',
    image: '/media/gallery-naman-03.webp',
  },
  {
    id: 'g49',
    frameNumber: 'PX_0205',
    title: 'White Bougainvillea Study',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Mobile Photography',
    eventOrPlace: 'Botanical Frame',
    date: '2026',
    camera: 'Smartphone',
    lens: 'Mobile Main',
    aperture: 'f/1.8',
    shutter: '1/400s',
    iso: 'ISO 125',
    image: '/media/gallery-naman-04.webp',
  },
  {
    id: 'g50',
    frameNumber: 'PX_0206',
    title: 'Perched Macaws at Dusk',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Mobile Photography',
    eventOrPlace: 'Evening Sky',
    date: '2026',
    camera: 'Smartphone',
    lens: 'Mobile Tele',
    aperture: 'f/2.2',
    shutter: '1/320s',
    iso: 'ISO 200',
    image: '/media/gallery-naman-05.webp',
  },
  {
    id: 'g51',
    frameNumber: 'PX_0207',
    title: 'River Rapids & Rock Outcrop',
    category: 'Crew Clicks',
    photographer: 'Pixela Crew',
    unit: 'Mobile Photography',
    eventOrPlace: 'Riverside Trail',
    date: '2026',
    camera: 'Smartphone',
    lens: 'Wide Mobile',
    aperture: 'f/1.8',
    shutter: '1/800s',
    iso: 'ISO 100',
    image: '/media/gallery-naman-06.webp',
  },
];
