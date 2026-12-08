import { useState } from 'react';
import {
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Quote,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  LEADERSHIP_SPOTLIGHTS,
  SCHOOL_INFO,
  STUDENT_STORIES,
} from '../data/schoolData';
import { soundEngine } from '../utils/soundEngine';
import { SafeImage } from './SafeImage';
import { Tilt3D } from './Tilt3D';

export function DirectorAndStories() {
  const [storyIdx, setStoryIdx] = useState(0);
  const currentStory = STUDENT_STORIES[storyIdx];

  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 space-y-24">
        {/* Director's Desk Split Message */}
        <div id="director">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6B06] whitespace-nowrap">
              Founder &amp; Leadership Desk
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-[#D4AF37]/60 to-[#D8E2F6]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 rounded-3xl bg-[#FFFFFF]/90 border border-[#D8E2F6]/85 p-7 sm:p-9 shadow-sm"
            >
              <h2
                className="font-display font-bold text-[#0B1D42] tracking-tight mb-5"
                style={{
                  fontSize: 'clamp(1.85rem, 2.9vw, 2.5rem)',
                  textWrap: 'balance',
                }}
              >
                A Message From Our Founder &amp; Chairman
              </h2>
              <blockquote className="text-lg sm:text-xl text-[#1649B8] font-medium leading-relaxed mb-5">
                “{SCHOOL_INFO.directorQuote}”
              </blockquote>
              <p className="text-sm sm:text-base text-[#3B4F7A] leading-relaxed mb-6">
                Founded under {SCHOOL_INFO.trustName} ({SCHOOL_INFO.trustFoundedDate}),{' '}
                <span className="font-semibold text-[#9A6B06]">
                  {SCHOOL_INFO.name}
                </span>{' '}
                was established in 1995 to bring high-caliber CBSE K–12 school
                education, modern laboratories, and character-building mentorship to
                students and families across Tonk district.
              </p>
              <div className="flex items-center gap-4">
                <div>
                  <p className="font-display text-base font-bold text-[#0B1D42]">
                    {SCHOOL_INFO.founderName}
                  </p>
                  <p className="text-xs font-medium text-[#9A6B06]">
                    Founder &amp; Chairman · Saint Soldier Shiksha Samiti
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <Tilt3D
                maxDeg={7}
                mood="gold"
                glareTone="gold"
                className="rounded-3xl max-w-[440px] w-full mx-auto"
              >
                <div className="relative rounded-3xl overflow-hidden border-2 border-[#D4AF37]/70 bg-[#0B1D42] shadow-xl aspect-square w-full">
                  <SafeImage
                    src={SCHOOL_INFO.directorImage}
                    alt="Mr. B. L. Sharma, Founder and Chairman of Saint Soldier Public School, Tonk"
                    className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A1A3A]/85 via-[#0A1A3A]/10 to-transparent"
                  />
                  <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4 text-[#FFFFFF]">
                    <div>
                      <p className="text-xs font-semibold text-[#FACC15]">
                        Trust Legacy Since 1984
                      </p>
                      <p className="font-display text-lg font-bold">
                        {SCHOOL_INFO.founderName}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#FDE047]/90">
                      Tonk, Rajasthan
                    </span>
                  </div>
                </div>
              </Tilt3D>
            </motion.div>
          </div>

          {/* Leadership & Mentors Portrait Spotlights: Hitesh Sharma & Shipra Baregama */}
          <div className="mt-16 pt-14 border-t border-[#D8E2F6]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 rounded-2xl bg-[#FFFFFF]/90 border border-[#D8E2F6]/85 px-6 py-5 shadow-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6B06] mb-1.5">
                  School Leadership &amp; Mentors
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1D42]">
                  Mr. Hitesh Sharma &amp; Mrs. Shipra Baregama
                </h3>
              </div>
              <p className="text-sm text-[#3B4F7A] max-w-md">
                Meet the Managing Director and Principal guiding CBSE governance,
                student mentorship, and joyful learning at{' '}
                <span className="font-semibold text-[#9A6B06]">
                  {SCHOOL_INFO.name}
                </span>
                .
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
              {LEADERSHIP_SPOTLIGHTS.map((leader, idx) => (
                <Tilt3D
                  key={leader.id}
                  maxDeg={6}
                  mood="gold"
                  glareTone="gold"
                  className="rounded-3xl"
                >
                  <motion.article
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    onMouseEnter={() => soundEngine.playSfx('hover')}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group preserve-3d h-full rounded-3xl border border-[#D4AF37]/50 bg-[#FFFFFF]/92 shadow-[0_6px_22px_-8px_rgba(11,29,66,0.14)] hover:shadow-[0_28px_56px_-14px_rgba(11,29,66,0.28),0_10px_24px_-8px_rgba(212,175,55,0.28)] hover:border-[#D4AF37] transition-[border-color,box-shadow] duration-300 overflow-hidden flex flex-col justify-between will-change-transform"
                  >
                    <div>
                      {/* Executive Portrait Header */}
                      <div className="bg-gradient-to-br from-[#0A1A3A] via-[#102E70] to-[#0B1D42] p-6 sm:p-7 border-b border-[#D4AF37]/45 flex flex-col sm:flex-row items-center sm:items-end gap-5">
                        <div className="depth-layer-md w-36 h-44 sm:w-40 sm:h-48 rounded-2xl overflow-hidden border-2 border-[#D4AF37]/80 group-hover:border-[#FDE047] bg-[#06122B] shadow-lg group-hover:shadow-[0_14px_28px_-8px_rgba(250,204,21,0.35)] transition-all duration-300 shrink-0">
                          <SafeImage
                            src={leader.photo}
                            alt={leader.photoAlt}
                            className="w-full h-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.06]"
                          />
                        </div>

                      <div className="text-center sm:text-left">
                        <p className="text-xs font-mono font-semibold text-[#FACC15] mb-1">
                          {leader.role}
                        </p>
                        <h4 className="font-display text-2xl font-bold text-[#FFFFFF] group-hover:text-[#FDE047] transition-colors duration-200 mb-1.5">
                          {leader.name}
                        </h4>
                        <p className="text-xs sm:text-sm text-[#FFFFFF]/82 mb-2">
                          {leader.institution}
                        </p>
                        <p className="text-xs font-semibold text-[#FDE047] leading-snug">
                          {leader.tagline}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 sm:p-8">
                      <p className="text-sm text-[#3B4F7A] leading-relaxed mb-5">
                        {leader.summary}
                      </p>

                      <ul className="space-y-2">
                        {leader.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3B4F7A]"
                          >
                            <Check
                              className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 sm:px-8 py-4 bg-[#F4F7FF] group-hover:bg-[#EBF1FF] border-t border-[#D8E2F6] transition-colors duration-200 flex items-center justify-between gap-3">
                    <span className="text-xs font-mono text-[#3B4F7A]">
                      {leader.badgeNote}
                    </span>
                    <span className="text-xs font-semibold text-[#9A6B06]">
                      Tonk, Rajasthan
                    </span>
                  </div>
                  </motion.article>
                </Tilt3D>
              ))}
            </div>
          </div>
        </div>

        {/* Regal Royal-Blue & Gold Admissions Session Callout */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-gradient-to-br from-[#0B1D42] via-[#102E70] to-[#0B1D42] border-2 border-[#D4AF37]/65 px-6 py-12 sm:px-12 sm:py-16 text-center shadow-lg"
        >
          <div className="max-w-2xl mx-auto">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FACC15] mb-3">
              <Calendar className="w-4 h-4" aria-hidden="true" />
              <span>CBSE Admissions Session 2026–27</span>
            </p>
            <h2
              className="font-display font-bold text-[#FFFFFF] tracking-tight mb-4"
              style={{
                fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)',
                textWrap: 'balance',
              }}
            >
              Admissions Open for Pre-Nursery to Class XII
            </h2>
            <p className="text-base text-[#FFFFFF]/82 leading-relaxed mb-8">
              Schedule a parent counseling interaction, inspect our Science &amp; Atal
              Robotics labs, and review bus routes for{' '}
              <span className="text-[#FACC15] font-semibold">
                {SCHOOL_INFO.name}
              </span>
              , Civil Lines Road, Tonk.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#enquiry-form"
                className="gold-btn-sheen inline-flex items-center justify-center px-6 py-3.5 text-sm font-bold text-[#0B1D42] bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#D4AF37] hover:brightness-105 rounded-xl shadow-md transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap"
              >
                Submit Admission Query
              </a>
              <a
                href="#documents"
                className="inline-flex items-center justify-center px-5 py-3.5 text-sm font-semibold text-[#FFFFFF] bg-[#FFFFFF]/12 hover:bg-[#FFFFFF]/20 border border-[#D4AF37]/55 rounded-xl transition-colors whitespace-nowrap"
              >
                Inspect CBSE Disclosures
              </a>
            </div>
          </div>
        </motion.div>

        {/* Student & Parent Voices */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 rounded-2xl bg-[#FFFFFF]/90 border border-[#D8E2F6]/85 px-6 py-5 shadow-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6B06] mb-2">
                Student &amp; Parent Voices
              </p>
              <h2
                className="font-display font-bold text-[#0B1D42] tracking-tight"
                style={{
                  fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)',
                }}
              >
                Stories From Our School Community
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {STUDENT_STORIES.map((story, index) => (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playSfx('click');
                    setStoryIdx(index);
                  }}
                  aria-label={`Read testimonial from ${story.name}`}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                    storyIdx === index
                      ? 'bg-[#0B1D42] text-[#FACC15] border border-[#D4AF37]/60'
                      : 'bg-[#EFF4FF] text-[#3B4F7A] hover:text-[#0B1D42]'
                  }`}
                >
                  {story.name}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#D4AF37]/45 bg-[#FFFFFF]/90 p-7 sm:p-10 shadow-sm">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStory.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-4 mb-5">
                    <SafeImage
                      src={currentStory.avatar}
                      alt={currentStory.name}
                      className="w-16 h-16 rounded-2xl object-cover object-top border-2 border-[#D4AF37]/65 shrink-0"
                    />
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0B1D42]">
                        {currentStory.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#1649B8]">
                        {currentStory.role}
                      </p>
                      <p className="text-xs text-[#3B4F7A]">{currentStory.program}</p>
                    </div>
                  </div>
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#0B1D42] leading-snug">
                    {currentStory.headline}
                  </p>
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between gap-6">
                  <div className="relative">
                    <Quote
                      className="w-8 h-8 text-[#D4AF37]/65 mb-3"
                      aria-hidden="true"
                    />
                    <p className="text-base sm:text-lg text-[#3B4F7A] leading-relaxed">
                      {currentStory.quote}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-[#D8E2F6]">
                    <span className="font-mono text-xs text-[#9A6B06] font-semibold tabular-nums">
                      Story 0{storyIdx + 1} / 0{STUDENT_STORIES.length}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Previous student story"
                        onClick={() => {
                          soundEngine.playSfx('click');
                          setStoryIdx(
                            (storyIdx - 1 + STUDENT_STORIES.length) %
                              STUDENT_STORIES.length
                          );
                        }}
                        className="w-9 h-9 rounded-lg border border-[#D4AF37]/55 flex items-center justify-center text-[#0B1D42] hover:bg-[#F4F7FF] transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Next student story"
                        onClick={() => {
                          soundEngine.playSfx('click');
                          setStoryIdx((storyIdx + 1) % STUDENT_STORIES.length);
                        }}
                        className="w-9 h-9 rounded-lg border border-[#D4AF37]/55 flex items-center justify-center text-[#0B1D42] hover:bg-[#F4F7FF] transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
