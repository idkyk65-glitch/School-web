export type CourseCategory =
  | 'all'
  | 'foundational'
  | 'middle-secondary'
  | 'senior-secondary';

export interface AcademicCourse {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: Exclude<CourseCategory, 'all'>;
  duration: string;
  totalSeats: number;
  seatBreakdown: string;
  eligibility: string;
  intakeNote: string;
  highlights: string[];
  accentColor: 'cobalt' | 'terracotta' | 'ochre' | 'mahogany';
}

export type DocumentCategory = 'all' | 'cbse' | 'safety';

export interface StatutoryDocument {
  id: string;
  clause: string;
  title: string;
  category: Exclude<DocumentCategory, 'all'>;
  reference: string;
  session: string;
}

export type GalleryCategory = 'all' | 'campus' | 'cultural' | 'sports';

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  src: string;
  objectPosition?: 'center' | 'top';
  cropBottomStamp?: boolean;
}

export interface StudentStory {
  id: string;
  name: string;
  role: string;
  program: string;
  headline: string;
  quote: string;
  avatar: string;
}

export interface CampusFacility {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  metricLabel: string;
  cropBottomStamp?: boolean;
}

export const SCHOOL_INFO = {
  name: 'Saint Soldier Public School',
  shortName: 'Saint Soldier Public School',
  cbseAffiliation: '1730206',
  trustName: 'Saint Soldier Shiksha Samiti, Tonk (Raj.)',
  foundedDate: '1995 (Society Est. 9 Nov 1984)',
  trustFoundedDate: '9th November, 1984',
  founderName: 'Mr. B. L. Sharma',
  motto: 'Swayameva Mrigendrata',
  phone: '+91 74120 35005',
  phoneHref: 'tel:+917412035005',
  whatsappHref: 'https://wa.me/917412035005',
  email: 'sspstonk@yahoo.in',
  emailHref: 'mailto:sspstonk@yahoo.in',
  addressLine1: 'Civil Lines Road, Tal Katora Circle',
  addressLine2: 'Tonk (Rajasthan) - 304001',
  fullAddress: 'Civil Lines Road, Tal Katora Circle, Tonk (Raj.) - 304001',
  logoSrc: '/images/saintsoldier/logo.jpg',
  heroImage1: '/images/saintsoldier/hero-campus-1.jpg',
  heroImage2: '/images/saintsoldier/hero-campus-2.jpg',
  heroCampusVideo: '/videos/civil-lines-campus.mp4',
  heroCampusPoster: '/images/saintsoldier/civil-lines-poster.jpg',
  heroCareVideo: '/videos/campus-care-film.mp4',
  heroCarePoster: '/images/saintsoldier/care-video-poster.jpg',
  heroVideo2: '/videos/drone-shot-2.mp4',
  directorImage: '/images/saintsoldier/about-campus.jpg',
  socials: {
    facebook: 'https://www.facebook.com/StSoldier/',
    twitter: 'https://twitter.com/StSoldierTonk',
    instagram: 'https://www.instagram.com/StSoldierTonk',
    youtube: 'https://www.youtube.com/@StSoldier',
  },
  directorQuote:
    'Each moment is a golden opportunity—an opportunity to learn, to care, to discover, and to grow with character. School education today thrives beyond classroom walls through curiosity, discipline, and compassion.',
  aboutSummary:
    'Saint Soldier Public School, Tonk (Rajasthan) is a premier co-educational CBSE Senior Secondary English-medium school (Affiliation No. 1730206) established in 1995 under the aegis of Saint Soldier Shiksha Samiti (est. 1984 by Founder Mr. B. L. Sharma).',
  aboutExtended:
    'Spread across a lush ~12,500 sq. meter campus at Civil Lines Road, Tal Katora Circle, our school nurtures learners from Pre-Nursery through Class XII in Science (PCM & PCB), Commerce, and Humanities alongside smart classes, Atal Tinkering robotics, sports, and day-cum-boarding support.',
};

export const VALUE_PILLARS = [
  {
    id: 'academic-rigor',
    index: '01',
    title: 'CBSE Senior Secondary Excellence',
    description:
      'Affiliated to CBSE New Delhi (Code 1730206) from Pre-Nursery to Class XII with structured Science (PCM/PCB), Commerce & Humanities streams.',
    tone: 'cobalt' as const,
  },
  {
    id: 'grounded-values',
    index: '02',
    title: 'Nayi Soch, Nayi Shuruat',
    description:
      'Guided by Saint Soldier Shiksha Samiti’s four-decade legacy in Tonk—uniting joyful foundational habits, discipline, PTM partnership, and ethics.',
    tone: 'terracotta' as const,
  },
  {
    id: 'holistic-growth',
    index: '03',
    title: 'Labs, Sports & Holistic Life',
    description:
      'Atal Tinkering & gesture-robotics projects, Chemistry & Physics labs, spacious green playfields, NCC/Scouts, Annual Day theatre & safe school buses.',
    tone: 'ochre' as const,
  },
];

export const ACADEMIC_COURSES: AcademicCourse[] = [
  {
    id: 'foundational-wing',
    code: 'CBSE-01',
    title: 'Pre-Primary & Foundational',
    subtitle: 'Pre-Nursery · LKG · UKG · Classes I – II',
    category: 'foundational',
    duration: 'NEP 5-Year Foundational Stage',
    totalSeats: 180,
    seatBreakdown: 'Activity Classrooms · Play Zone · Smart Audio-Visual Rooms',
    eligibility:
      'Age-appropriate admission as per NEP 2020 & CBSE guidelines for Pre-Nursery through Class II with friendly interaction & birth certificate verification.',
    intakeNote: '180 Seats · Activity & Play-Way Learning',
    highlights: [
      'Safe Kindergarten play area with outdoor slides & lawns',
      'Phonics, numeracy games, art, music & storytelling',
      'Regular Parent-Teacher Meetings (PTM) & caring mentors',
    ],
    accentColor: 'cobalt',
  },
  {
    id: 'primary-middle',
    code: 'CBSE-02',
    title: 'Primary & Middle Wing',
    subtitle: 'Classes III – V (Preparatory) · Classes VI – VIII (Middle)',
    category: 'middle-secondary',
    duration: 'CBSE Preparatory & Middle Stages',
    totalSeats: 240,
    seatBreakdown: 'English Medium · Coding, Robotics & Olympiad Mentorship',
    eligibility:
      'Previous class report card and transfer certificate (TC) from a recognized school, followed by baseline readiness interaction.',
    intakeNote: '240 Seats · Classes III to VIII',
    highlights: [
      'Hands-on Atal Tinkering / Robotics & Computer literacy',
      'House system sports, Kho-Kho, Cricket & Annual Day stage',
      'Science exhibitions, Scouts/Guides & Legal Literacy clubs',
    ],
    accentColor: 'terracotta',
  },
  {
    id: 'secondary-cbse',
    code: 'CBSE-03',
    title: 'Secondary CBSE Wing',
    subtitle: 'Classes IX – X (Board Foundation & Labs)',
    category: 'middle-secondary',
    duration: '2 Years · CBSE Class X Board',
    totalSeats: 160,
    seatBreakdown: 'Mathematics · Science · Social Studies · English · IT/Hindi',
    eligibility:
      'Successful completion of Class VIII from a CBSE or equivalent recognized board with valid Transfer Certificate and academic record.',
    intakeNote: '160 Seats · CBSE Board Preparation',
    highlights: [
      'Structured CBSE practicals in Physics, Chemistry & Biology labs',
      'Focused board test series, doubt-clearing & remedial clinics',
      'NTSE, Science Olympiad & Youth Parliament readiness',
    ],
    accentColor: 'ochre',
  },
  {
    id: 'senior-secondary',
    code: 'CBSE-04',
    title: 'Senior Secondary (XI – XII)',
    subtitle: 'Science (PCM / PCB) · Commerce · Humanities',
    category: 'senior-secondary',
    duration: '2 Years · CBSE Class XII Board',
    totalSeats: 220,
    seatBreakdown: 'PCM 80 · PCB 60 · Commerce 40 · Humanities 40',
    eligibility:
      'Class X pass from CBSE or recognized state/central board; Science & Commerce subject allocation follows Class X merit and counseling.',
    intakeNote: '220 Seats · Career & Competitive Streams',
    highlights: [
      'Dedicated JEE/NEET Science concepts & CBSE board mastery',
      'Accountancy, Business Studies, Economics & Applied Maths',
      'Modern Science laboratories, library & career counseling',
    ],
    accentColor: 'mahogany',
  },
];

export const STATUTORY_DOCUMENTS: StatutoryDocument[] = [
  {
    id: 'cbse-affiliation',
    clause: 'CBSE Code 1730206',
    title: 'CBSE Senior Secondary Affiliation Record (Est. 1995)',
    category: 'cbse',
    reference: 'Aff. No. 1730206',
    session: 'Active · Renewed',
  },
  {
    id: 'society-registration',
    clause: 'Trust Reg. 1984',
    title: 'Saint Soldier Shiksha Samiti Registration & Deed',
    category: 'cbse',
    reference: 'Tonk Society Act',
    session: 'Since 09 Nov 1984',
  },
  {
    id: 'state-noc',
    clause: 'State NOC',
    title: 'Government of Rajasthan Education Department NOC',
    category: 'cbse',
    reference: 'Secondary Ed. Raj.',
    session: 'Permanent NOC',
  },
  {
    id: 'smc-committee',
    clause: 'CBSE Appendix IX',
    title: 'School Management Committee (SMC) & PTA Charter',
    category: 'cbse',
    reference: 'Governance Record',
    session: '2025–26',
  },
  {
    id: 'academic-calendar',
    clause: 'CBSE Academic',
    title: 'Annual Academic Calendar, PTM Schedule & Fee Norms',
    category: 'cbse',
    reference: 'Pre-Nursery – XII',
    session: '2025–26',
  },
  {
    id: 'faculty-roster',
    clause: 'CBSE Staff',
    title: 'Qualified PGT / TGT / PRT Faculty Qualifications Roster',
    category: 'cbse',
    reference: 'CBSE Norms',
    session: 'Current',
  },
  {
    id: 'campus-infra',
    clause: 'Infrastructure',
    title: '12,500 Sq. Meter Campus, Classrooms & Labs Statement',
    category: 'cbse',
    reference: 'Civil Lines, Tonk',
    session: 'Verified',
  },
  {
    id: 'safety-building',
    clause: 'Safety 01',
    title: 'PWD Building Structural Safety Certificate',
    category: 'safety',
    reference: 'District PWD, Tonk',
    session: 'Verified',
  },
  {
    id: 'safety-fire',
    clause: 'Safety 02',
    title: 'Municipal Fire Safety Compliance Certificate',
    category: 'safety',
    reference: 'Tonk Fire Dept.',
    session: 'Verified',
  },
  {
    id: 'safety-water',
    clause: 'Safety 03',
    title: 'Safe Drinking Water, Sanitation & Health Hygiene Record',
    category: 'safety',
    reference: 'PHED & Health Dept.',
    session: 'Verified',
  },
];

export const CAMPUS_FACILITIES: CampusFacility[] = [
  {
    id: 'science-robotics-labs',
    title: 'Science, Robotics & Smart Labs',
    subtitle: 'Physics · Chemistry · Biology · Atal Innovation',
    description:
      'Well-equipped CBSE laboratories and hands-on STEM innovation corners where students conduct practical experiments, coding, and gesture-detection robotics projects.',
    image: '/images/saintsoldier/school-science-lab.jpg',
    metricLabel: 'STEM & CBSE Practicals',
  },
  {
    id: 'kindergarten-wing',
    title: 'Pre-Primary & Smart Classrooms',
    subtitle: 'Safe Play Zone · Activity-Based Foundational Wing',
    description:
      'Bright, cheerful learning wings featuring dedicated Kindergarten play equipment, audio-visual teaching aids, and caring mentorship for young scholars.',
    image: '/images/saintsoldier/school-kindergarten-playzone.jpg',
    metricLabel: 'Pre-Nursery – Class XII',
  },
  {
    id: 'grounds-and-transport',
    title: 'Expansive Grounds & Bus Fleet',
    subtitle: 'Sports Turf · Assemblies · Yellow School Buses',
    description:
      'Lush green fields for morning assemblies, inter-house relays, basketball, and athletics—paired with GPS-assisted school buses serving Tonk routes.',
    image: '/images/saintsoldier/school-campus-buses.jpg',
    metricLabel: '12,500 Sq.m. · Transport',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'aerial-overview',
    title: 'Saint Soldier Public School Campus & Bus Fleet',
    caption:
      'Aerial view of academic wings, lush central green ground, playground slides, and yellow school buses at Civil Lines Road, Tonk.',
    category: 'campus',
    src: '/images/saintsoldier/hero-campus-1.jpg',
  },
  {
    id: 'main-block-aerial',
    title: 'Main Entrance Wing & Courtyard',
    caption:
      'Senior academic block and landscaped entry staircase welcoming students every morning in Civil Lines, Tonk.',
    category: 'campus',
    src: '/images/saintsoldier/school-entrance-aerial.jpg',
  },
  {
    id: 'kindergarten-zone',
    title: 'Pre-Primary Play Zone & Foundational Wing',
    caption:
      'Dedicated lawn and outdoor play equipment adjacent to our Pre-Primary and Primary classrooms.',
    category: 'campus',
    src: '/images/saintsoldier/school-kindergarten-playzone.jpg',
  },
  {
    id: 'science-lab-practicals',
    title: 'Senior Secondary Chemistry & Science Lab',
    caption:
      'Students in Saint Soldier lab coats conducting guided practical titrations and laboratory investigations.',
    category: 'campus',
    src: '/images/saintsoldier/school-science-lab.jpg',
    objectPosition: 'top',
  },
  {
    id: 'atal-robotics-lab',
    title: 'Atal Innovation & Gesture Robotics Project',
    caption:
      'Saint Soldier Public School students presenting their classroom Gesture Detection science project.',
    category: 'campus',
    src: '/images/saintsoldier/school-robotics-atal.jpg',
    objectPosition: 'top',
  },
  {
    id: 'ptm-parent-connect',
    title: 'Parent–Teacher Partnership (PTM)',
    caption:
      'Collaborative academic progress reviews connecting parents and teachers at Saint Soldier Public School, Tonk.',
    category: 'campus',
    src: '/images/saintsoldier/school-ptm-connect.jpg',
    objectPosition: 'top',
  },
  {
    id: 'annual-day-soldiers',
    title: 'Annual Celebration — Young Saint Soldiers',
    caption:
      'Students performing on the 40-year Saint Soldier Shiksha Samiti milestone stage in Tonk.',
    category: 'cultural',
    src: '/images/saintsoldier/school-annual-soldiers.jpg',
  },
  {
    id: 'annual-day-dance',
    title: 'Annual Day Folk & Stage Showcase',
    caption:
      'Vibrant group performance celebrating creativity, rhythm, and confidence on school stage.',
    category: 'cultural',
    src: '/images/saintsoldier/school-annual-cultural.jpg',
  },
  {
    id: 'dandiya-mahotsav',
    title: 'Campus Cultural Canopy & Utsav',
    caption:
      'Colorful festive pavilion erected across the main school lawn for community celebrations.',
    category: 'cultural',
    src: '/images/saintsoldier/school-dandiya-lawn.jpg',
  },
  {
    id: 'rolling-ball-sports',
    title: 'Inter-House Sports & Agility Relay',
    caption:
      'Students in Saint Soldier house & sports tracksuits competing on the outdoor court.',
    category: 'sports',
    src: '/images/saintsoldier/school-sports-relay.jpg',
    objectPosition: 'top',
  },
  {
    id: 'principal-lawn-activity',
    title: 'Morning Warmup with Principal Ma’am',
    caption:
      'Principal Mrs. Shipra Baregama leading joyful outdoor student activity on the campus turf.',
    category: 'sports',
    src: '/images/saintsoldier/school-principal-students.jpg',
    objectPosition: 'top',
  },
  {
    id: 'solar-campus-buses',
    title: 'Solar-Powered Wings & Fleet Buses',
    caption:
      'Eco-friendly solar rooftops, spacious green playfields, and organized bus fleet for Tonk neighborhoods.',
    category: 'sports',
    src: '/images/saintsoldier/school-campus-buses.jpg',
  },
];

export const STUDENT_STORIES: StudentStory[] = [
  {
    id: 'stem-innovators',
    name: 'Atal Robotics Cohort',
    role: 'Secondary Scholars · Class IX–X',
    program: 'Science & Innovation Wing',
    headline: 'Hands-on robotics & CBSE science beyond textbooks',
    quote:
      'Building projects like gesture detection inside our school lab gave us the confidence to speak on camera, experiment freely, and prepare eagerly for CBSE board science and technology competitions.',
    avatar: '/images/saintsoldier/school-robotics-atal.jpg',
  },
  {
    id: 'senior-science',
    name: 'Senior Secondary Lab Batch',
    role: 'Class XI–XII · Science Stream',
    program: 'CBSE PCM & PCB Track',
    headline: 'Focused board preparation & regular practical mastery',
    quote:
      'Every week our teachers guide us step by step in the Chemistry, Physics, and Biology labs while keeping our Class XII concepts clear for board exams and competitive tests.',
    avatar: '/images/saintsoldier/school-science-lab.jpg',
  },
  {
    id: 'tonk-parents',
    name: 'Tonk Parent Community',
    role: 'Parents · Primary & Secondary Wings',
    program: 'Civil Lines Campus, Tonk',
    headline: 'Caring teachers, regular PTMs & safe school transport',
    quote:
      'From attentive Parent-Teacher Meetings with Principal Mrs. Shipra Baregama to reliable yellow bus routes across Tonk, Saint Soldier Public School feels like a second home for our children.',
    avatar: '/images/saintsoldier/school-ptm-connect.jpg',
  },
];

export interface LeadershipSpotlight {
  id: string;
  name: string;
  role: string;
  institution: string;
  tagline: string;
  photo: string;
  photoAlt: string;
  badgeNote: string;
  summary: string;
  highlights: string[];
}

export const LEADERSHIP_SPOTLIGHTS: LeadershipSpotlight[] = [
  {
    id: 'hitesh-sharma',
    name: 'Mr. Hitesh Sharma',
    role: 'Managing Director (M.D.)',
    institution: 'Saint Soldier Public School · Shiksha Samiti, Tonk',
    tagline: 'Guiding Institutional Growth & Modern CBSE Governance',
    photo: '/images/saintsoldier/hitesh-sharma.jpg',
    photoAlt:
      'Mr. Hitesh Sharma, Managing Director of Saint Soldier Public School, Tonk',
    badgeNote: 'Saint Soldier Shiksha Samiti · Tonk',
    summary:
      'Serving alongside Founder & Chairman Mr. B. L. Sharma, Managing Director Mr. Hitesh Sharma oversees strategic development, campus infrastructure, and academic excellence at Saint Soldier Public School, Civil Lines Road, Tonk—bringing modern labs, solar-powered classrooms, sports facilities, and safe transport together.',
    highlights: [
      'Strategic oversight of Saint Soldier Public School & Trust institutions in Tonk',
      'Modernizing science labs, robotics corners, libraries & safe GPS school buses',
      'Committed to accessible, ethical, and future-ready CBSE education for Tonk families',
    ],
  },
  {
    id: 'shipra-baregama',
    name: 'Mrs. Shipra Baregama',
    role: 'Principal',
    institution: 'Saint Soldier Public School · Tonk (CBSE Aff. 1730206)',
    tagline: '“Nayi Soch, Nayi Shuruat” — Nurturing Confident Young Learners',
    photo: '/images/saintsoldier/shipra-baregama.jpg',
    photoAlt:
      'Mrs. Shipra Baregama, Principal of Saint Soldier Public School, Tonk',
    badgeNote: 'CBSE Aff. 1730206 · Civil Lines Campus',
    summary:
      'As Principal of Saint Soldier Public School, Tonk (est. 1995), Mrs. Shipra Baregama champions a warm yet structured educational environment where academic foundations, co-curricular expression, and personal confidence grow side by side. Known as a hands-on mentor, she leads daily assemblies, PTM dialogues, and joyful milestones from Nursery to Class XII.',
    highlights: [
      'CBSE Senior Secondary leadership (Affiliation No. 1730206) in Civil Lines, Tonk',
      'Active faculty & student mentorship across academics, assemblies, and culture',
      'Building joyful foundational habits, articulation, and character inside school life',
    ],
  },
];

export type TourCategory = 'all' | 'academic' | 'labs' | 'sports' | 'campus';

export interface TourFacility {
  id: string;
  name: string;
  subtitle: string;
  tagline: string;
  category: Exclude<TourCategory, 'all'>;
  categoryLabel: string;
  badge: string;
  image: string;
  location: string;
  floor: string;
  capacity: string;
  area: string;
  timings: string;
  mentorInCharge: string;
  overview: string;
  equipment: string[];
  safetyFeatures: string[];
  pedagogicalBenefit: string;
  accentColor: 'cobalt' | 'gold' | 'emerald' | 'amber';
}

export const TOUR_FACILITIES: TourFacility[] = [
  {
    id: 'facility-library',
    name: 'Central Knowledge Library & Digital Commons',
    subtitle: 'Over 12,000 Volumes · Digital Catalog · Reading Nooks',
    tagline: 'Fostering Independent Research, Curiosity & Literacy',
    category: 'academic',
    categoryLabel: 'Library & Research',
    badge: '12,000+ Books',
    image: '/images/saintsoldier/school-library-commons.jpg',
    location: 'Main Academic Block, West Wing',
    floor: '1st Floor',
    capacity: '120 Readers simultaneously',
    area: '2,800 sq. ft.',
    timings: '8:00 AM – 3:30 PM (Mon – Sat)',
    mentorInCharge: 'Mrs. R. Pareek (Chief Librarian & Resource Mentor)',
    overview:
      'Our spacious, naturally illuminated library serves as the intellectual heart of Saint Soldier Public School. Housing over 12,000 curriculum reference textbooks, CBSE question banks, Olympiad and competitive exam resources (JEE/NEET/NTSE), literary classics, and national science journals, it provides a quiet sanctuary for student scholarship.',
    equipment: [
      'OPAC computerized cataloguing & barcode-assisted circulation',
      'Ergonomic individual reading carrels & collaborative research tables',
      'Dedicated junior reading corner with illustrated phonics & storybooks',
      'National science periodicals, daily newspapers & encyclopedic compendiums',
    ],
    safetyFeatures: [
      'Dual emergency escape routes with illuminated exit signs',
      'Flame-resistant modular shelving and modern ABC fire extinguishers',
      'Natural cross-ventilation and glare-reducing UV window treatments',
    ],
    pedagogicalBenefit:
      'Instills a lifelong love for reading, develops critical research ability, and deepens independent study habits beyond textbooks.',
    accentColor: 'gold',
  },
  {
    id: 'facility-science-lab',
    name: 'Senior Secondary Composite Science Laboratories',
    subtitle: 'Physics, Chemistry & Biology CBSE Board Practicals',
    tagline: 'Experiential STEM Learning & Analytical Investigation',
    category: 'labs',
    categoryLabel: 'Composite Labs',
    badge: 'CBSE Board Standards',
    image: '/images/saintsoldier/school-science-lab.jpg',
    location: 'Science & Innovation Block',
    floor: 'Ground Floor · North Wing',
    capacity: '45 Students per practical batch',
    area: '3,200 sq. ft.',
    timings: '8:30 AM – 2:00 PM',
    mentorInCharge: 'Senior PGT Faculty & Laboratory Demonstrators',
    overview:
      'Equipped to exacting CBSE Class IX–XII Senior Secondary practical standards, our science laboratories empower students to perform hands-on chemical titrations, optical physics experiments, and biological specimen dissections in a safety-first professional setting.',
    equipment: [
      'Granite titration benches with individual Bunsen burners and chemical reagent racks',
      'Precision digital electronic balances, pipettes, and spectrophotometric glassware',
      'Optical benches, prisms, convex/concave lenses, and electrical circuit boards',
      'High-resolution compound microscopes and preserved biological specimen collections',
    ],
    safetyFeatures: [
      'Emergency eyewash stations, neutralizing sand buckets, and Class B/C fire safety units',
      'High-velocity fume exhaust hoods and strict PPE/lab coat protocols',
      'Shatter-resistant tempered chemical storage cabinets with double security locks',
    ],
    pedagogicalBenefit:
      'Transforms abstract scientific formulas into tangible empirical understanding, preparing students thoroughly for board examinations and STEM entrance tests.',
    accentColor: 'cobalt',
  },
  {
    id: 'facility-robotics-lab',
    name: 'Atal Tinkering & Robotics Innovation Hub',
    subtitle: 'Gesture Sensing · Microcontrollers · Coding Workstations',
    tagline: 'Hands-On Prototyping & Future-Ready Problem Solving',
    category: 'labs',
    categoryLabel: 'Innovation & Robotics',
    badge: 'Atal STEM Lab',
    image: '/images/saintsoldier/school-robotics-atal.jpg',
    location: 'Tech Excellence Block',
    floor: '2nd Floor · South Wing',
    capacity: '36 Innovators per session',
    area: '1,800 sq. ft.',
    timings: '9:00 AM – 2:30 PM',
    mentorInCharge: 'Er. K. Sharma (STEM & Robotics Mentor)',
    overview:
      'A dynamic innovation incubator where Saint Soldier students explore robotics, internet-of-things (IoT), coding, and applied automation. Students work in teams to design gesture-detection controllers, robotic rovers, and sensor-driven environmental monitors.',
    equipment: [
      'Gesture-detection sensor kits, infrared sensors, and ultrasonic rangers',
      'Arduino UNO, Mega, and Raspberry Pi embedded development boards',
      'Dedicated coding terminals configured with Python, C++, and Scratch',
      'Precision soldering stations with active fume extraction and mechanical hand tools',
    ],
    safetyFeatures: [
      'Low-voltage DC isolated power supplies and antistatic ESD workbenches',
      'Comprehensive eye protection goggles and thermal heat-resistant mats',
      'Automatic circuit breakers and dedicated master emergency cut-off switches',
    ],
    pedagogicalBenefit:
      'Cultivates design-thinking, computational logic, and teamwork through competitive science fairs and real-world engineering prototypes.',
    accentColor: 'cobalt',
  },
  {
    id: 'facility-sports-arena',
    name: 'Championship Athletics Turf & Sports Arena',
    subtitle: '200m Track · Kho-Kho & Cricket Nets · Multi-Sport Turf',
    tagline: 'Athletic Excellence, Discipline, Sportsmanship & Agility',
    category: 'sports',
    categoryLabel: 'Athletics & Sports Field',
    badge: '12,500 Sq.m. Grounds',
    image: '/images/saintsoldier/school-sports-relay.jpg',
    location: 'Central Campus Grounds',
    floor: 'Outdoor Sports Complex',
    capacity: '500+ Students simultaneously',
    area: '65,000+ sq. ft.',
    timings: '6:45 AM – 8:00 AM & 2:00 PM – 4:30 PM',
    mentorInCharge: 'Coach D. Singh (Head of Physical Education & Sports)',
    overview:
      'Our sprawling athletic complex provides students with tournament-standard playing surfaces for outdoor field games, track and field events, and inter-house leagues. It features specialized training zones for cricket, football, volleyball, basketball, and traditional Indian athletics like Kho-Kho.',
    equipment: [
      '200-meter multi-lane running track for sprint and relay competitions',
      'Enclosed concrete cricket practice pitch with tournament-grade nylon nets',
      'Regulation Kho-Kho court with professional boundary marking and referee towers',
      'Agility training hurdles, relay batons, medicine balls & gym mats',
    ],
    safetyFeatures: [
      'Soft-landing perimeter turf buffers and immediate sports first-aid station',
      'Continuous chilled RO drinking water stations and shaded spectator canopies',
      'Regular ground levelling and non-skid athletic footwear requirements',
    ],
    pedagogicalBenefit:
      'Enhances physical stamina, motor coordination, tactical leadership, and resilience under competitive sporting pressure.',
    accentColor: 'emerald',
  },
  {
    id: 'facility-kindergarten',
    name: 'Pre-Primary Kindergarten Play Zone & Activity Lawn',
    subtitle: 'Child-Safe Play Towers · Spiral Slides · Sensory Lawns',
    tagline: 'Joyful Foundational Discovery for Early Learners',
    category: 'campus',
    categoryLabel: 'Pre-Primary & Foundational',
    badge: 'Pre-Nursery to Class II',
    image: '/images/saintsoldier/school-kindergarten-playzone.jpg',
    location: 'Foundational Wing Garden Enclosure',
    floor: 'Ground Floor Courtyard',
    capacity: '60 Young Scholars per play period',
    area: '4,500 sq. ft.',
    timings: '8:00 AM – 1:00 PM',
    mentorInCharge: 'Mrs. S. Gupta (Early Childhood Coordinator)',
    overview:
      'Tailored specifically for our youngest students in Pre-Nursery, LKG, UKG, and Classes I–II, this vibrant play area provides safe, exploratory play equipment that encourages joyful movement, cooperative games, and sensory discoveries under the watchful care of trained educators.',
    equipment: [
      'Multi-feature composite play castle with dual spiral and wave slides',
      'Heavy-duty toddler swing sets with secure harness supports and see-saws',
      'Tactile sensory stepping paths with alphabet and number hopscotch courts',
      'Outdoor storytelling amphitheater circle surrounded by manicured lawns',
    ],
    safetyFeatures: [
      'Shock-absorbent grassy turf cushioning with zero sharp metallic corners',
      'Gated perimeter enclosure with continuous female caregiver supervision',
      'Daily equipment sanitization and non-toxic UV-stabilized polymer materials',
    ],
    pedagogicalBenefit:
      'Strengthens gross motor skills, emotional socialization, curiosity, and joyful engagement with school life.',
    accentColor: 'amber',
  },
  {
    id: 'facility-campus-fleet',
    name: 'Solar-Powered Eco Campus & Fleet Transit Bay',
    subtitle: 'Green Energy Generation · GPS Yellow Bus Fleet · 24x7 Security',
    tagline: 'Sustainable Infrastructure, Clean Energy & Punctual Safety',
    category: 'campus',
    categoryLabel: 'Eco Campus & Transport',
    badge: 'Solar Powered & Safe Fleet',
    image: '/images/saintsoldier/school-campus-buses.jpg',
    location: 'East Campus Perimeter & Transit Bay',
    floor: 'Campus Grounds & Rooftops',
    capacity: '15+ Buses · 600+ Commuters Daily',
    area: '~12,500 sq. meter Campus',
    timings: 'All School Operations',
    mentorInCharge: 'Mr. M. L. Verma (Transport & Estate Operations Head)',
    overview:
      'A benchmark for sustainable educational infrastructure in Tonk, featuring rooftop solar photovoltaic arrays providing renewable electricity to smart classrooms, paired with a modern, GPS-tracked fleet of yellow school buses connecting Tonk and surrounding residential corridors safely.',
    equipment: [
      '15+ Yellow school buses equipped with AIS-140 GPS and automated speed limiters',
      'High-capacity grid-tied solar photovoltaic panels on academic building rooftops',
      'Dedicated covered student boarding platforms with organized queue railings',
      'High-definition 360° security surveillance network covering all entry and exit gates',
    ],
    safetyFeatures: [
      'Mandatory female conductor/attendant on every junior transport route',
      'Daily vehicle fitness checkups, emergency first-aid kits, and onboard fire extinguishers',
      'Breath-analyzer driver verification and direct school control room GPS sync',
    ],
    pedagogicalBenefit:
      'Provides seamless parent peace of mind while educating students in real-time ecological stewardship and environmental science.',
    accentColor: 'emerald',
  },
];

export function filterTourFacilities(
  category: TourCategory,
  query: string = ''
): TourFacility[] {
  const normalizedQuery = query.trim().toLowerCase();
  return TOUR_FACILITIES.filter((facility) => {
    const matchesCategory = category === 'all' || facility.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      facility.name.toLowerCase().includes(normalizedQuery) ||
      facility.subtitle.toLowerCase().includes(normalizedQuery) ||
      facility.categoryLabel.toLowerCase().includes(normalizedQuery) ||
      facility.overview.toLowerCase().includes(normalizedQuery) ||
      facility.location.toLowerCase().includes(normalizedQuery) ||
      facility.equipment.some((eq) => eq.toLowerCase().includes(normalizedQuery))
    );
  });
}

