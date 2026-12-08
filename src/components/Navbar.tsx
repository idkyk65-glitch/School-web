import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  FileCheck2,
  Menu,
  Music,
  Pause,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { ACADEMIC_COURSES, SCHOOL_INFO, STATUTORY_DOCUMENTS } from '../data/schoolData';
import { calculateTotalSeats } from '../utils/admissions';
import { soundEngine, useSoundControls } from '../utils/soundEngine';
import { SafeImage } from './SafeImage';

interface NavbarProps {
  onQuickSelectCourse?: (courseId: string) => void;
}

type DropdownKey = 'programs' | 'documents' | null;

export function Navbar({ onQuickSelectCourse }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoverMenu, setHoverMenu] = useState<DropdownKey>(null);
  const [pinnedMenu, setPinnedMenu] = useState<DropdownKey>(null);
  const openMenu = pinnedMenu ?? hoverMenu;
  const navRef = useRef<HTMLDivElement>(null);
  const { musicEnabled, sfxEnabled, toggleMusic, toggleSfx } = useSoundControls();
  const totalSeats = calculateTotalSeats(ACADEMIC_COURSES);

  const closeAllMenus = () => {
    setHoverMenu(null);
    setPinnedMenu(null);
  };

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        closeAllMenus();
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAllMenus();
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const handleTriggerHover = (menu: Exclude<DropdownKey, null>) => {
    if (pinnedMenu && pinnedMenu !== menu) {
      setPinnedMenu(null);
    }
    setHoverMenu(menu);
  };

  const handleTriggerLeave = (menu: Exclude<DropdownKey, null>) => {
    setHoverMenu((prev) => (prev === menu ? null : prev));
  };

  const handleTriggerClick = (menu: Exclude<DropdownKey, null>) => {
    if (pinnedMenu === menu) {
      closeAllMenus();
    } else {
      setPinnedMenu(menu);
    }
  };

  const handleCourseJump = (courseId: string) => {
    soundEngine.playSfx('click');
    closeAllMenus();
    onQuickSelectCourse?.(courseId);
    document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-[#FFFFFF]/96 border-b border-[#D4AF37]/45 shadow-[0_1px_12px_-4px_rgba(11,29,66,0.08)]"
    >
      {/* Subtle royal-blue-to-gold finishing hairline */}
      <div
        aria-hidden="true"
        className="h-[2.5px] w-full bg-gradient-to-r from-[#1649B8] via-[#FACC15] to-[#D4AF37]"
      />

      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Golden Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 sm:gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1649B8] rounded-lg group min-w-0"
        >
          <SafeImage
            src={SCHOOL_INFO.logoSrc}
            alt="Saint Soldier Public School, Tonk crest"
            className="w-9 h-9 sm:w-10 sm:h-10 object-contain rounded-lg ring-1 ring-[#D4AF37]/75 bg-[#FFFFFF] p-0.5 transition-transform duration-200 group-hover:scale-105 shrink-0"
            fallbackLabel="SSPS"
          />
          <div className="flex flex-col leading-tight">
            <span className="font-display text-sm sm:text-base lg:text-lg font-extrabold tracking-tight bg-gradient-to-r from-[#A67404] via-[#D4AF37] to-[#8C6103] bg-clip-text text-transparent">
              {SCHOOL_INFO.name}
            </span>
            <span className="hidden sm:block text-[10px] font-mono font-semibold text-[#1649B8] tracking-wider uppercase">
              Tonk · CBSE Aff. {SCHOOL_INFO.cbseAffiliation}
            </span>
          </div>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#3B4F7A]"
        >
          <a
            href="#about"
            className="whitespace-nowrap shrink-0 py-1.5 hover:text-[#1649B8] transition-colors duration-150 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-gradient-to-r after:from-[#1649B8] after:to-[#D4AF37] hover:after:w-full after:transition-all after:duration-200 rounded-sm"
          >
            About
          </a>

          {/* Programs Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleTriggerHover('programs')}
            onMouseLeave={() => handleTriggerLeave('programs')}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'programs'}
              onClick={() => handleTriggerClick('programs')}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1.5 hover:text-[#1649B8] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1649B8] rounded-sm"
            >
              <span>Academics</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openMenu === 'programs' ? 'rotate-180 text-[#1649B8]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {openMenu === 'programs' && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 top-full pt-2 w-80 z-50"
                >
                  <div className="rounded-2xl bg-[#FFFFFF] border border-[#D4AF37]/45 shadow-xl p-2">
                    <p className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[#9A6B06]">
                      CBSE Wings · {totalSeats} Seats (Nursery–XII)
                    </p>
                    {ACADEMIC_COURSES.map((course) => (
                      <button
                        key={course.id}
                        type="button"
                        onClick={() => handleCourseJump(course.id)}
                        className="w-full text-left px-3 py-2.5 rounded-xl hover:bg-[#F4F7FF] transition-colors flex items-center justify-between gap-3 group"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#0B1D42] group-hover:text-[#1649B8] truncate">
                            {course.title}
                          </p>
                          <p className="text-xs text-[#3B4F7A] truncate">
                            {course.subtitle}
                          </p>
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#9A6B06] shrink-0 tabular-nums">
                          {course.totalSeats}
                        </span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Disclosures Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleTriggerHover('documents')}
            onMouseLeave={() => handleTriggerLeave('documents')}
          >
            <button
              type="button"
              aria-expanded={openMenu === 'documents'}
              onClick={() => handleTriggerClick('documents')}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1.5 hover:text-[#1649B8] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1649B8] rounded-sm"
            >
              <span>CBSE Info</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openMenu === 'documents' ? 'rotate-180 text-[#1649B8]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {openMenu === 'documents' && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute left-0 top-full pt-2 w-80 z-50"
                >
                  <div className="rounded-2xl bg-[#FFFFFF] border border-[#D4AF37]/45 shadow-xl p-2">
                    <p className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-[#9A6B06]">
                      CBSE Mandatory Disclosures
                    </p>
                    {STATUTORY_DOCUMENTS.slice(0, 4).map((doc) => (
                      <a
                        key={doc.id}
                        href="#documents"
                        onClick={closeAllMenus}
                        className="px-3 py-2 rounded-xl hover:bg-[#F4F7FF] transition-colors flex items-center justify-between gap-2 group"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-mono text-[#9A6B06]">
                            {doc.clause}
                          </p>
                          <p className="text-xs font-semibold text-[#0B1D42] group-hover:text-[#1649B8] truncate">
                            {doc.title}
                          </p>
                        </div>
                        <FileCheck2
                          className="w-3.5 h-3.5 text-[#1649B8] shrink-0"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                    <a
                      href="#documents"
                      onClick={closeAllMenus}
                      className="mt-1 block text-center py-2 text-xs font-semibold text-[#1649B8] hover:bg-[#F4F7FF] rounded-xl transition-colors"
                    >
                      Browse All {STATUTORY_DOCUMENTS.length} School Records →
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="#virtual-tour"
            className="whitespace-nowrap shrink-0 py-1.5 hover:text-[#1649B8] transition-colors duration-150 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-gradient-to-r after:from-[#1649B8] after:to-[#D4AF37] hover:after:w-full after:transition-all after:duration-200 rounded-sm"
          >
            Virtual Tour
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap shrink-0 py-1.5 hover:text-[#1649B8] transition-colors duration-150 relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[2px] after:bg-gradient-to-r after:from-[#1649B8] after:to-[#D4AF37] hover:after:w-full after:transition-all after:duration-200 rounded-sm"
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Sound / Music Controls + Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Website music and sound controls"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#F4F7FF] border border-[#D4AF37]/45"
          >
            <button
              type="button"
              onClick={() => void toggleMusic()}
              aria-pressed={musicEnabled}
              aria-label={musicEnabled ? 'Pause ambient music' : 'Play ambient music'}
              className={`inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 text-xs font-semibold rounded-lg transition-all duration-150 whitespace-nowrap ${
                musicEnabled
                  ? 'bg-[#0B1D42] text-[#FACC15] shadow-sm'
                  : 'text-[#0B1D42] hover:bg-[#E7EEFE]'
              }`}
            >
              {musicEnabled ? (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Music className="w-3.5 h-3.5 text-[#1649B8]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {musicEnabled ? 'Music On' : 'Music'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => toggleSfx()}
              aria-pressed={sfxEnabled}
              aria-label={sfxEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              title={sfxEnabled ? 'Sound effects enabled' : 'Sound effects muted'}
              className={`inline-flex items-center justify-center w-8 h-8 rounded-lg transition-colors ${
                sfxEnabled
                  ? 'text-[#9A6B06] bg-[#FFFDF4] border border-[#D4AF37]/40 hover:bg-[#FEF9C3]'
                  : 'text-[#3B4F7A]/60 hover:bg-[#E7EEFE]'
              }`}
            >
              {sfxEnabled ? (
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>

          <a
            href="#enquiry-form"
            onClick={() => soundEngine.playSfx('click')}
            className="gold-btn-sheen hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] bg-[#1649B8] hover:bg-[#103894] border border-[#D4AF37]/70 rounded-lg transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1649B8]"
          >
            Enquire Now
          </a>

          <button
            type="button"
            onClick={() => {
              soundEngine.playSfx('click');
              setMobileOpen((prev) => !prev);
            }}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D4AF37]/55 text-[#0B1D42] hover:bg-[#F4F7FF] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-[#D8E2F6] bg-[#FFFFFF] px-5 py-4 space-y-2"
          >
            {[
              { label: 'About', href: '#about' },
              { label: 'Academics (Nursery–XII)', href: '#programs' },
              { label: 'Virtual Campus Tour', href: '#virtual-tour' },
              { label: 'CBSE Disclosures', href: '#documents' },
              { label: 'Campus & Gallery', href: '#campus' },
              { label: 'Contact', href: '#contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 px-3 text-base font-medium text-[#0B1D42] hover:bg-[#F4F7FF] rounded-lg"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#enquiry-form"
              onClick={() => setMobileOpen(false)}
              className="mt-2 block w-full text-center py-3 px-4 text-sm font-bold text-[#0B1D42] bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#D4AF37] rounded-lg"
            >
              Enquire Now
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
