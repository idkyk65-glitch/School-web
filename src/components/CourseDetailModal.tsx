import { useEffect } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AcademicCourse, SCHOOL_INFO } from '../data/schoolData';

interface CourseDetailModalProps {
  course: AcademicCourse | null;
  onClose: () => void;
  onEnquire: (courseId: string) => void;
}

export function CourseDetailModal({
  course,
  onClose,
  onEnquire,
}: CourseDetailModalProps) {
  useEffect(() => {
    if (!course) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [course, onClose]);

  return (
    <AnimatePresence>
      {course && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-modal-title"
          className="fixed inset-0 z-50 bg-[#0A1A3A]/85 flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl rounded-3xl bg-[#FFFFFF] border-2 border-[#D4AF37]/60 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 sm:px-8 py-5 border-b border-[#D8E2F6] flex items-start justify-between gap-4 bg-[#F4F7FF]">
              <div>
                <p className="font-mono text-xs font-semibold text-[#9A6B06] mb-1">
                  {course.code} · {course.duration}
                </p>
                <h3
                  id="course-modal-title"
                  className="font-display text-2xl font-bold text-[#0B1D42]"
                >
                  {course.title}
                </h3>
                <p className="text-sm text-[#3B4F7A] mt-0.5">{course.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close wing details"
                className="w-10 h-10 rounded-xl border border-[#D4AF37]/50 bg-[#FFFFFF] flex items-center justify-center text-[#0B1D42] hover:bg-[#EFF4FF] transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#FFFDF4] border border-[#D4AF37]/45 p-4">
                  <p className="text-xs text-[#3B4F7A] mb-1">Wing Intake &amp; Focus</p>
                  <p className="font-mono text-2xl font-bold text-[#0B1D42] tabular-nums">
                    {course.totalSeats} Seats
                  </p>
                  <p className="font-mono text-xs text-[#9A6B06] mt-1">
                    {course.seatBreakdown}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#F4F7FF] border border-[#1649B8]/25 p-4">
                  <p className="text-xs text-[#3B4F7A] mb-1">Campus &amp; Counseling</p>
                  <p className="font-display text-sm font-bold text-[#9A6B06]">
                    {SCHOOL_INFO.name}
                  </p>
                  <p className="font-mono text-xs text-[#1649B8] mt-1 tabular-nums">
                    CBSE Aff. {SCHOOL_INFO.cbseAffiliation} · {SCHOOL_INFO.phone}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-display text-sm font-bold text-[#0B1D42] mb-2">
                  CBSE Admission Guidelines
                </h4>
                <p className="text-sm text-[#3B4F7A] leading-relaxed">
                  {course.eligibility}
                </p>
              </div>

              <div>
                <h4 className="font-display text-sm font-bold text-[#0B1D42] mb-2.5">
                  Academic Highlights
                </h4>
                <ul className="space-y-2">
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
                <span className="text-xs font-semibold text-[#9A6B06]">
                  {course.intakeNote}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onEnquire(course.id);
                  }}
                  className="gold-btn-sheen inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-[#0B1D42] bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#D4AF37] hover:brightness-105 rounded-xl shadow-sm transition-colors whitespace-nowrap"
                >
                  <span>Apply for Admission</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
