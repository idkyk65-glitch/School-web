import { useState } from 'react';
import {
  ArrowRight,
  Atom,
  BookOpen,
  Calculator,
  Check,
  Cpu,
  FlaskConical,
  Globe2,
  GraduationCap,
  Leaf,
  Microscope,
  Palette,
  Scale,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ACADEMIC_COURSES,
  AcademicCourse,
  CourseCategory,
} from '../data/schoolData';
import { calculateTotalSeats, filterCourses } from '../utils/admissions';
import { soundEngine } from '../utils/soundEngine';
import { SafeImage } from './SafeImage';
import { Tilt3D } from './Tilt3D';

interface CoursesSectionProps {
  onSelectCourse: (courseId: string) => void;
  onInspectCourse: (course: AcademicCourse) => void;
}

const CATEGORY_TABS: { id: CourseCategory; label: string }[] = [
  { id: 'all', label: 'All Wings' },
  { id: 'foundational', label: 'Pre-Primary (Nursery–II)' },
  { id: 'middle-secondary', label: 'Primary to X' },
  { id: 'senior-secondary', label: 'Class XI–XII Streams' },
];

const ACCENT_RING: Record<AcademicCourse['accentColor'], string> = {
  cobalt: 'text-[#1649B8]',
  terracotta: 'text-[#9A6B06]',
  ochre: 'text-[#9A6B06]',
  mahogany: 'text-[#0B1D42]',
};

const DISCIPLINE_TILES = [
  {
    id: 'tile-nursery',
    name: 'Nursery – UKG',
    seats: 'Play Zone',
    courseId: 'foundational-wing',
    bg: 'bg-gradient-to-br from-[#FDE047] to-[#D4AF37] text-[#0B1D42]',
    Icon: Palette,
  },
  {
    id: 'tile-primary',
    name: 'Classes I – V',
    seats: 'Foundational',
    courseId: 'primary-middle',
    bg: 'bg-[#1649B8] text-[#FFFFFF]',
    Icon: BookOpen,
  },
  {
    id: 'tile-middle',
    name: 'Classes VI–VIII',
    seats: 'Robotics & Coding',
    courseId: 'primary-middle',
    bg: 'bg-[#0B1D42] text-[#FACC15]',
    Icon: Cpu,
  },
  {
    id: 'tile-cbse-x',
    name: 'CBSE IX – X',
    seats: 'Board Prep',
    courseId: 'secondary-cbse',
    bg: 'bg-[#103894] text-[#FFFFFF]',
    Icon: GraduationCap,
  },
  {
    id: 'tile-physics',
    name: 'XI–XII Physics',
    seats: 'PCM & PCB',
    courseId: 'senior-secondary',
    bg: 'bg-[#0B1D42] text-[#FACC15]',
    Icon: Atom,
  },
  {
    id: 'tile-chem',
    name: 'Chemistry Lab',
    seats: 'Practical Lab',
    courseId: 'senior-secondary',
    bg: 'bg-[#1649B8] text-[#FFFFFF]',
    Icon: FlaskConical,
  },
  {
    id: 'tile-maths',
    name: 'Mathematics',
    seats: 'PCM Track',
    courseId: 'senior-secondary',
    bg: 'bg-gradient-to-br from-[#FDE047] to-[#D4AF37] text-[#0B1D42]',
    Icon: Calculator,
  },
  {
    id: 'tile-biology',
    name: 'Biology (PCB)',
    seats: 'Medical Track',
    courseId: 'senior-secondary',
    bg: 'bg-[#1E3A8A] text-[#FFFFFF]',
    Icon: Leaf,
  },
  {
    id: 'tile-commerce',
    name: 'Commerce',
    seats: '40 Seats',
    courseId: 'senior-secondary',
    bg: 'bg-[#0B1D42] text-[#FACC15]',
    Icon: Scale,
  },
  {
    id: 'tile-humanities',
    name: 'Humanities',
    seats: '40 Seats',
    courseId: 'senior-secondary',
    bg: 'bg-[#1649B8] text-[#FFFFFF]',
    Icon: Globe2,
  },
];

export function CoursesSection({
  onSelectCourse,
  onInspectCourse,
}: CoursesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('all');
  const [hoveredTileId, setHoveredTileId] = useState<string | null>(null);
  const visibleCourses = filterCourses(ACADEMIC_COURSES, activeCategory);
  const totalSeats = calculateTotalSeats(ACADEMIC_COURSES);

  const handleEnquireCourse = (courseId: string) => {
    soundEngine.playSfx('click');
    onSelectCourse(courseId);
    const formEl = document.getElementById('enquiry-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const activeHoverTile = DISCIPLINE_TILES.find((t) => t.id === hoveredTileId);

  return (
    <section id="programs" className="py-16 sm:py-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Dual Feature Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl overflow-hidden border border-[#D4AF37]/50 bg-[#FFFFFF]/88 shadow-sm"
        >
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="relative min-h-[260px] p-8 sm:p-10 flex flex-col justify-end overflow-hidden border-b md:border-b-0 md:border-r border-[#D8E2F6]">
              <SafeImage
                src="/images/saintsoldier/school-kindergarten-playzone.jpg"
                alt="Foundational and Primary Wing at Saint Soldier Public School, Tonk"
                className="absolute inset-0 w-full h-full object-cover opacity-22"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/88 to-[#1649B8]/12"
              />
              <div className="relative z-10">
                <p className="font-mono text-xs font-semibold text-[#1649B8] mb-1.5">
                  Stage 01 · Foundational &amp; Middle School
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1D42] mb-2">
                  Pre-Nursery to Class VIII
                </h3>
                <p className="text-sm text-[#3B4F7A] font-mono tabular-nums">
                  Play-Way Kindergarten · Smart Classes · Atal Innovation
                </p>
              </div>
            </div>

            <div className="relative min-h-[260px] p-8 sm:p-10 flex flex-col justify-end overflow-hidden">
              <SafeImage
                src="/images/saintsoldier/school-science-lab.jpg"
                alt="Senior Secondary Science Laboratory at Saint Soldier Public School, Tonk"
                className="absolute inset-0 w-full h-full object-cover object-top opacity-22"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF] via-[#FFFFFF]/88 to-[#FACC15]/18"
              />
              <div className="relative z-10 md:text-right">
                <p className="font-mono text-xs font-semibold text-[#9A6B06] mb-1.5">
                  Stage 02 · CBSE Board &amp; Senior Secondary
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1D42] mb-2">
                  Classes IX – XII (All Streams)
                </h3>
                <p className="text-sm text-[#3B4F7A] font-mono tabular-nums">
                  Science (PCM / PCB) · Commerce · Humanities (CBSE 1730206)
                </p>
              </div>
            </div>
          </div>

          <div className="hidden md:flex absolute left-1/2 top-0 -translate-x-1/2 px-6 py-2.5 rounded-b-2xl bg-[#0B1D42] border-x border-b border-[#D4AF37]/65 shadow-sm items-center justify-center pointer-events-none">
            <span className="font-display text-xs font-bold text-[#FACC15] whitespace-nowrap">
              CBSE K–12 Curriculum
            </span>
          </div>
        </motion.div>

        {/* Interactive Wings & Senior Subjects Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 rounded-3xl border border-[#D8E2F6] bg-[#F4F7FF]/82 p-6 sm:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6B06] mb-1.5">
                Pre-Nursery to Class XII · One Campus
              </p>
              <h3 className="font-display text-2xl font-bold text-[#0B1D42]">
                Hover or Click Any Wing or Stream to Inspect CBSE Details
              </h3>
            </div>

            <div className="min-h-[44px] flex items-center px-4 py-2 rounded-xl bg-[#FFFFFF]/95 border border-[#D4AF37]/45 text-xs font-mono text-[#3B4F7A]">
              {activeHoverTile ? (
                <span className="text-[#0B1D42]">
                  <strong className="text-[#1649B8]">{activeHoverTile.name}</strong>{' '}
                  · {activeHoverTile.seats} — Click tile for full admission &amp; syllabus details
                </span>
              ) : (
                <span>
                  Hover over any stage or stream below, or click for full admission guidelines
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-3.5">
            {DISCIPLINE_TILES.map((tile) => {
              const Icon = tile.Icon;
              const parentCourse = ACADEMIC_COURSES.find(
                (c) => c.id === tile.courseId
              );
              return (
                <Tilt3D
                  key={tile.id}
                  maxDeg={13}
                  mood="gold"
                  glareTone="gold"
                  scaleOnHover={1.06}
                  className="rounded-2xl"
                >
                  <button
                    type="button"
                    onMouseEnter={() => {
                      setHoveredTileId(tile.id);
                      soundEngine.playSfx('hover');
                    }}
                    onMouseLeave={() => setHoveredTileId(null)}
                    onFocus={() => setHoveredTileId(tile.id)}
                    onBlur={() => setHoveredTileId(null)}
                    onClick={() => {
                      soundEngine.playSfx('modal');
                      if (parentCourse) onInspectCourse(parentCourse);
                    }}
                    className="group w-full preserve-3d flex flex-col items-center text-center p-2 rounded-2xl transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#1649B8]"
                  >
                    <span
                      className={`depth-layer-md w-14 h-14 rounded-2xl ${tile.bg} flex items-center justify-center shadow-sm ring-1 ring-[#D4AF37]/35 transition-all duration-150 group-hover:ring-2 group-hover:ring-[#FACC15] group-hover:shadow-lg`}
                    >
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </span>
                    <span className="mt-2 text-xs font-semibold text-[#0B1D42] group-hover:text-[#1649B8] transition-colors">
                      {tile.name}
                    </span>
                    <span className="text-[11px] font-mono text-[#3B4F7A] tabular-nums">
                      {tile.seats}
                    </span>
                  </button>
                </Tilt3D>
              );
            })}
          </div>
        </motion.div>

        {/* Interactive CBSE Wings & Streams Explorer */}
        <div className="mt-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 rounded-2xl bg-[#FFFFFF]/90 border border-[#D8E2F6]/85 px-6 py-5 shadow-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6B06] mb-2">
                Academic Wings &amp; Admissions
              </p>
              <h2
                className="font-display font-bold text-[#0B1D42] tracking-tight"
                style={{
                  fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)',
                  textWrap: 'balance',
                }}
              >
                Explore CBSE Classes &amp; Streams
              </h2>
              <p className="text-sm text-[#3B4F7A] mt-2 font-mono tabular-nums">
                {totalSeats} Annual Admission Seats Across 4 School Wings (Aff. No. 1730206)
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter CBSE academic wings"
              className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#EFF4FF] border border-[#D8E2F6] rounded-xl"
            >
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      soundEngine.playSfx('click');
                      setActiveCategory(tab.id);
                    }}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#0B1D42] text-[#FACC15] shadow-sm border border-[#D4AF37]/50'
                        : 'text-[#3B4F7A] hover:text-[#0B1D42]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="popLayout">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {visibleCourses.map((course) => (
                <Tilt3D
                  key={course.id}
                  maxDeg={5}
                  mood="royal"
                  glareTone="gold"
                  className="rounded-2xl"
                >
                  <motion.article
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="group h-full rounded-2xl border border-[#D8E2F6] bg-[#FFFFFF]/90 p-7 flex flex-col justify-between transition-all duration-200 hover:shadow-xl hover:border-[#D4AF37]"
                  >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-mono text-[#3B4F7A] mb-1.5">
                          <span className={`font-semibold ${ACCENT_RING[course.accentColor]}`}>
                            {course.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{course.duration}</span>
                        </div>
                        <h3 className="font-display text-2xl font-bold text-[#0B1D42] group-hover:text-[#1649B8] transition-colors">
                          {course.title}
                        </h3>
                        <p className="text-sm font-medium text-[#3B4F7A] mt-0.5">
                          {course.subtitle}
                        </p>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="font-mono text-xl font-bold text-[#0B1D42] tabular-nums">
                          {course.totalSeats}
                        </p>
                        <p className="text-xs font-semibold text-[#9A6B06]">Seats</p>
                      </div>
                    </div>

                    <div className="py-3 px-4 rounded-xl bg-[#F4F7FF] border border-[#D8E2F6] text-xs sm:text-sm text-[#0B1D42] font-mono tabular-nums mb-4">
                      {course.seatBreakdown}
                    </div>

                    <p className="text-sm text-[#3B4F7A] leading-relaxed mb-5">
                      <span className="font-semibold text-[#0B1D42]">Admission Note: </span>
                      {course.eligibility}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {course.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#3B4F7A]"
                        >
                          <Check
                            className="w-4 h-4 text-[#1649B8] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#D8E2F6] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playSfx('modal');
                        onInspectCourse(course);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A6B06] hover:text-[#1649B8] transition-colors whitespace-nowrap"
                    >
                      <Microscope className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Quick View Popup</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEnquireCourse(course.id)}
                      className="gold-btn-sheen inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#FFFFFF] bg-[#1649B8] hover:bg-[#103894] border border-[#D4AF37]/60 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
                    >
                      <span>Enquire for Admission</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  </motion.article>
                </Tilt3D>
              ))}
            </div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
