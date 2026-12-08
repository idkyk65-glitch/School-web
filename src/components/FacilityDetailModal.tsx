import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Compass,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SafeImage } from './SafeImage';
import { TourFacility, TOUR_FACILITIES, SCHOOL_INFO } from '../data/schoolData';
import { soundEngine } from '../utils/soundEngine';

interface FacilityDetailModalProps {
  facility: TourFacility | null;
  onClose: () => void;
  onSelectFacility: (facility: TourFacility) => void;
  onScheduleVisit: () => void;
}

export function FacilityDetailModal({
  facility,
  onClose,
  onSelectFacility,
  onScheduleVisit,
}: FacilityDetailModalProps) {
  useEffect(() => {
    if (!facility) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const currentIndex = TOUR_FACILITIES.findIndex((f) => f.id === facility.id);
        const nextIndex = (currentIndex + 1) % TOUR_FACILITIES.length;
        soundEngine.playSfx('click');
        onSelectFacility(TOUR_FACILITIES[nextIndex]);
      } else if (e.key === 'ArrowLeft') {
        const currentIndex = TOUR_FACILITIES.findIndex((f) => f.id === facility.id);
        const prevIndex =
          (currentIndex - 1 + TOUR_FACILITIES.length) % TOUR_FACILITIES.length;
        soundEngine.playSfx('click');
        onSelectFacility(TOUR_FACILITIES[prevIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [facility, onClose, onSelectFacility]);

  if (!facility) return null;

  const currentIndex = TOUR_FACILITIES.findIndex((f) => f.id === facility.id);
  const prevFacility =
    TOUR_FACILITIES[(currentIndex - 1 + TOUR_FACILITIES.length) % TOUR_FACILITIES.length];
  const nextFacility =
    TOUR_FACILITIES[(currentIndex + 1) % TOUR_FACILITIES.length];

  const handleNext = () => {
    soundEngine.playSfx('click');
    onSelectFacility(nextFacility);
  };

  const handlePrev = () => {
    soundEngine.playSfx('click');
    onSelectFacility(prevFacility);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="facility-modal-title"
        className="fixed inset-0 z-50 bg-[#0A1A3A]/88 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-3xl my-auto rounded-3xl bg-[#FFFFFF] border-2 border-[#D4AF37]/65 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header Image Showcase with Scrim & Badges */}
          <div className="relative h-56 sm:h-72 w-full bg-[#0B1D42] overflow-hidden shrink-0">
            <SafeImage
              src={facility.image}
              alt={facility.name}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              fallbackLabel={facility.name}
            />

            {/* Contrast Gradient Scrim */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0B1D42] via-[#0B1D42]/40 to-transparent"
            />

            {/* Top Bar inside image */}
            <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-3 z-10">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#0B1D42]/92 text-[#FACC15] border border-[#FACC15]/40 shadow-sm">
                  <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Virtual Tour Spot {String(currentIndex + 1).padStart(2, '0')}</span>
                </span>
                <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-[#FFFFFF]/95 text-[#0B1D42] shadow-sm">
                  {facility.categoryLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close facility details"
                className="w-10 h-10 rounded-full bg-[#0B1D42]/85 hover:bg-[#1649B8] border border-[#FACC15]/50 text-[#FFFFFF] flex items-center justify-center transition-all duration-150 hover:scale-105 shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Bottom Title on Image */}
            <div className="absolute bottom-4 inset-x-4 sm:inset-x-6 text-[#FFFFFF] z-10">
              <p className="text-xs font-semibold text-[#FACC15] tracking-wide mb-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
                <span>
                  {facility.location} · {facility.floor}
                </span>
              </p>
              <h3
                id="facility-modal-title"
                className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#FFFFFF] leading-snug drop-shadow-sm"
              >
                {facility.name}
              </h3>
            </div>
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-5 sm:p-7 overflow-y-auto space-y-6 text-[#0B1D42]">
            {/* Tagline Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#FFFDF4] border border-[#D4AF37]/40 text-xs sm:text-sm">
              <span className="font-semibold text-[#9A6B06] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
                <span>{facility.tagline}</span>
              </span>
              <span className="font-mono text-xs font-bold text-[#1649B8] px-2.5 py-0.5 rounded-md bg-[#EFF4FF]">
                {facility.badge}
              </span>
            </div>

            {/* Four-Column Key Specifications Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl bg-[#F4F7FF] border border-[#1649B8]/20 p-3 flex flex-col justify-between">
                <span className="text-[11px] font-semibold text-[#3B4F7A] uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-[#1649B8]" aria-hidden="true" />
                  Capacity
                </span>
                <span className="font-display text-xs sm:text-sm font-bold text-[#0B1D42] leading-tight">
                  {facility.capacity}
                </span>
              </div>

              <div className="rounded-xl bg-[#F4F7FF] border border-[#1649B8]/20 p-3 flex flex-col justify-between">
                <span className="text-[11px] font-semibold text-[#3B4F7A] uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5 text-[#1649B8]" aria-hidden="true" />
                  Floor Area
                </span>
                <span className="font-display text-xs sm:text-sm font-bold text-[#0B1D42] leading-tight">
                  {facility.area}
                </span>
              </div>

              <div className="rounded-xl bg-[#F4F7FF] border border-[#1649B8]/20 p-3 flex flex-col justify-between">
                <span className="text-[11px] font-semibold text-[#3B4F7A] uppercase tracking-wider mb-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#1649B8]" aria-hidden="true" />
                  Timings
                </span>
                <span className="font-mono text-xs font-bold text-[#0B1D42] leading-tight">
                  {facility.timings}
                </span>
              </div>

              <div className="rounded-xl bg-[#F4F7FF] border border-[#1649B8]/20 p-3 flex flex-col justify-between">
                <span className="text-[11px] font-semibold text-[#3B4F7A] uppercase tracking-wider mb-1 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#1649B8]" aria-hidden="true" />
                  Mentorship
                </span>
                <span className="text-xs font-semibold text-[#0B1D42] leading-tight line-clamp-2">
                  {facility.mentorInCharge}
                </span>
              </div>
            </div>

            {/* Facility Detailed Narrative */}
            <div>
              <h4 className="font-display text-sm font-bold text-[#0B1D42] uppercase tracking-wider mb-2">
                Facility Overview &amp; Learning Environment
              </h4>
              <p className="text-sm text-[#3B4F7A] leading-relaxed">
                {facility.overview}
              </p>
              <div className="mt-3 p-3 rounded-xl bg-[#F8FAFC] border-l-2 border-[#1649B8] text-xs text-[#3B4F7A] leading-relaxed">
                <strong className="text-[#0B1D42] font-semibold">Pedagogical Value: </strong>
                {facility.pedagogicalBenefit}
              </div>
            </div>

            {/* Equipped Features & Infrastructure */}
            <div>
              <h4 className="font-display text-sm font-bold text-[#0B1D42] uppercase tracking-wider mb-2.5">
                Key Apparatus, Resources &amp; Equipment
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {facility.equipment.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2 text-xs sm:text-sm text-[#3B4F7A] p-2.5 rounded-lg bg-[#F4F7FF]/70 border border-[#1649B8]/15"
                  >
                    <Check className="w-4 h-4 text-[#1649B8] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Safety & Protocol Standards */}
            <div>
              <h4 className="font-display text-sm font-bold text-[#0B1D42] uppercase tracking-wider mb-2.5">
                Campus Safety &amp; Certified Maintenance Standards
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {facility.safetyFeatures.map((safety) => (
                  <div
                    key={safety}
                    className="flex items-start gap-2 text-xs text-[#3B4F7A] p-2 rounded-lg bg-[#FFFDF4] border border-[#D4AF37]/30"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#9A6B06] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{safety}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Modal Footer with Stepper & CTAs */}
          <div className="p-4 sm:p-5 border-t border-[#D8E2F6] bg-[#F8FAFC] flex flex-wrap items-center justify-between gap-3 shrink-0">
            {/* Step Navigation Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={`Previous facility: ${prevFacility.name}`}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-[#0B1D42] bg-[#FFFFFF] hover:bg-[#EFF4FF] border border-[#D8E2F6] transition-colors shadow-sm"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Previous</span>
              </button>

              <span className="px-2.5 text-xs font-mono text-[#3B4F7A] font-semibold tabular-nums">
                {currentIndex + 1} / {TOUR_FACILITIES.length}
              </span>

              <button
                type="button"
                onClick={handleNext}
                aria-label={`Next facility: ${nextFacility.name}`}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-[#0B1D42] bg-[#FFFFFF] hover:bg-[#EFF4FF] border border-[#D8E2F6] transition-colors shadow-sm"
              >
                <span className="hidden sm:inline">Next</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>

            {/* Action CTAs */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#3B4F7A] hover:bg-[#EFF4FF] transition-colors"
              >
                Back to Grid
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playSfx('click');
                  onClose();
                  onScheduleVisit();
                }}
                className="gold-btn-sheen inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-[#0B1D42] bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#D4AF37] hover:brightness-105 rounded-xl shadow-md transition-all whitespace-nowrap"
              >
                <span>Schedule Campus Visit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
