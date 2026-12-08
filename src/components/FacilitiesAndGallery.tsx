import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, Film, Video, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CAMPUS_FACILITIES,
  GALLERY_PHOTOS,
  GalleryCategory,
  SCHOOL_INFO,
} from '../data/schoolData';
import { filterGalleryPhotos } from '../utils/admissions';
import { soundEngine } from '../utils/soundEngine';
import { resolveActiveFilm } from '../utils/videoArtifacts';
import { SafeImage } from './SafeImage';
import { Tilt3D } from './Tilt3D';

const GALLERY_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'campus', label: 'Campus & Labs' },
  { id: 'cultural', label: 'Annual & Cultural' },
  { id: 'sports', label: 'Sports & Grounds' },
];

const CAMPUS_FIELD_FILMS = [
  {
    id: 'civil-lines-campus',
    label: 'Civil Lines Campus Film',
    title: 'Our Civil Lines Campus — Where You Can Recall Your Memories',
    description:
      'Explore the green lawns, Kindergarten play area, academic blocks, yellow bus fleet, and school grounds at Civil Lines Road, Tonk.',
    iconType: 'film' as const,
    src: SCHOOL_INFO.heroCampusVideo,
    poster: SCHOOL_INFO.heroCampusPoster,
  },
  {
    id: 'care-for-child',
    label: 'Campus Care & Student Life',
    title: 'In Saint Soldier We Care For Our Child',
    description:
      'Inside the caring classrooms, Principal mentorship, Science & Robotics labs, and student milestones at Saint Soldier Public School.',
    iconType: 'film' as const,
    src: SCHOOL_INFO.heroCareVideo,
    poster: SCHOOL_INFO.heroCarePoster,
  },
  {
    id: 'aerial-drone-2',
    label: 'View 02 Aerial Drone',
    title: 'Aerial Flyover — School Wings & Playfields',
    description:
      'High-definition aerial perspective across our solar-powered academic blocks and green central lawn.',
    iconType: 'video' as const,
    src: SCHOOL_INFO.heroVideo2,
    poster: SCHOOL_INFO.heroImage2,
  },
];

export function FacilitiesAndGallery() {
  const [activeTab, setActiveTab] = useState<GalleryCategory>('all');
  const [activeFilmId, setActiveFilmId] = useState<string>(CAMPUS_FIELD_FILMS[0].id);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos = filterGalleryPhotos(GALLERY_PHOTOS, activeTab);
  const activeFilm = resolveActiveFilm(CAMPUS_FIELD_FILMS, activeFilmId);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visiblePhotos.length]);

  const activePhoto =
    lightboxIndex !== null ? visiblePhotos[lightboxIndex] ?? null : null;

  return (
    <section id="campus" className="py-16 sm:py-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Clean unboxed section kicker + golden divider */}
        <div className="flex items-center gap-4 mb-10">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6B06] whitespace-nowrap">
            Campus Infrastructure &amp; Field
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-[#D4AF37]/60 to-[#D8E2F6]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-12 rounded-3xl bg-[#FFFFFF]/90 border border-[#D8E2F6]/85 px-6 py-7 shadow-sm"
        >
          <h2
            className="font-display font-bold text-[#0B1D42] tracking-tight mb-3"
            style={{
              fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
              textWrap: 'balance',
            }}
          >
            Built for Curiosity, Character &amp; Athletics
          </h2>
          <p className="text-base text-[#3B4F7A]">
            Located at Civil Lines Road, Tal Katora Circle in Tonk — equipped with
            smart classrooms, Science &amp; Robotics labs, play zones, and yellow school buses.
          </p>
        </motion.div>

        {/* Integrated Campus Field Video Showcase */}
        <motion.div
          id="campus-video"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 rounded-3xl bg-gradient-to-br from-[#0B1D42] via-[#102E70] to-[#0B1D42] border-2 border-[#D4AF37]/70 p-5 sm:p-8 shadow-xl"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FACC15] mb-1">
                Campus Field Video Showcase
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FFFFFF]">
                {activeFilm.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#FFFFFF]/80 mt-1 max-w-2xl">
                {activeFilm.description}
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Select campus field film"
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#0A1A3A]/75 border border-[#D4AF37]/45 rounded-xl shrink-0"
            >
              {CAMPUS_FIELD_FILMS.map((film) => {
                const isSelected = activeFilm.id === film.id;
                return (
                  <button
                    key={film.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      soundEngine.playSfx('cinema');
                      setActiveFilmId(film.id);
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#D4AF37] text-[#0B1D42] shadow-sm'
                        : 'text-[#FFFFFF]/85 hover:text-[#FDE047] hover:bg-[#FFFFFF]/10'
                    }`}
                  >
                    {film.iconType === 'film' ? (
                      <Film className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Video className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{film.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#06122B] border border-[#D4AF37]/50 shadow-inner">
            <video
              key={activeFilm.src}
              src={activeFilm.src}
              poster={activeFilm.poster}
              aria-label={activeFilm.title}
              controls
              loop
              playsInline
              preload="auto"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#FFFFFF]/80">
            <span>
              <strong className="text-[#FACC15]">{SCHOOL_INFO.name}</strong> · Civil Lines
              Campus, Tonk (CBSE Aff. {SCHOOL_INFO.cbseAffiliation})
            </span>
            <span className="font-mono text-[#FACC15] font-semibold">
              Local HD Film · Zero Buffering
            </span>
          </div>
        </motion.div>

        {/* 3-Column Facilities Highlight */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {CAMPUS_FACILITIES.map((facility, idx) => {
            const galleryIdx = visiblePhotos.findIndex((p) => p.src === facility.image);
            return (
              <Tilt3D
                key={facility.id}
                maxDeg={6}
                mood={idx === 1 ? 'gold' : 'royal'}
                glareTone="gold"
                className="rounded-3xl"
              >
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  onClick={() => {
                    soundEngine.playSfx('modal');
                    if (galleryIdx >= 0) {
                      setLightboxIndex(galleryIdx);
                    } else {
                      setActiveTab('all');
                      const allIdx = GALLERY_PHOTOS.findIndex((p) => p.src === facility.image);
                      if (allIdx >= 0) setLightboxIndex(allIdx);
                    }
                  }}
                  className={`group h-full w-full text-left rounded-3xl overflow-hidden border transition-all duration-200 hover:shadow-xl flex flex-col focus-visible:outline-2 focus-visible:outline-[#1649B8] ${
                    idx === 1
                      ? 'bg-[#F4F7FF]/90 border-[#D4AF37]/65 hover:border-[#D4AF37]'
                      : 'bg-[#FFFFFF]/90 border-[#D8E2F6] hover:border-[#D4AF37]'
                  }`}
                >
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#E7EEFE]">
                    <SafeImage
                      src={facility.image}
                      alt={facility.title}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    <span className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-[#0B1D42]/90 border border-[#D4AF37]/60 text-[#FACC15] text-[11px] font-semibold opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150 inline-flex items-center gap-1.5">
                      <Expand className="w-3 h-3" aria-hidden="true" />
                      <span>Inspect Space</span>
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#9A6B06] mb-1">
                        {facility.metricLabel}
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#0B1D42] group-hover:text-[#1649B8] transition-colors mb-1">
                        {facility.title}
                      </h3>
                      <p className="text-xs font-semibold text-[#1649B8] mb-3">
                        {facility.subtitle}
                      </p>
                      <p className="text-sm text-[#3B4F7A] leading-relaxed">
                        {facility.description}
                      </p>
                    </div>
                  </div>
                </motion.button>
              </Tilt3D>
            );
          })}
        </div>

        {/* Interactive Photo Gallery */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 rounded-2xl bg-[#FFFFFF]/90 border border-[#D8E2F6]/85 px-6 py-5 shadow-sm">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6B06] mb-2">
                Our School Gallery
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1D42]">
                Life at{' '}
                <span className="bg-gradient-to-r from-[#A67404] via-[#D4AF37] to-[#9A6B06] bg-clip-text text-transparent">
                  {SCHOOL_INFO.name}
                </span>
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Filter school gallery photographs"
              className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#EFF4FF] border border-[#D8E2F6] rounded-xl"
            >
              {GALLERY_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      soundEngine.playSfx('click');
                      setActiveTab(tab.id);
                      setLightboxIndex(null);
                    }}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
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
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {visiblePhotos.map((photo, index) => (
                <Tilt3D
                  key={photo.id}
                  maxDeg={8}
                  mood="royal"
                  glareTone="gold"
                  className="rounded-2xl"
                >
                  <motion.button
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.25 }}
                    type="button"
                    onClick={() => {
                      soundEngine.playSfx('modal');
                      setLightboxIndex(index);
                    }}
                    aria-label={`Inspect photograph: ${photo.title}`}
                    className="group w-full h-full text-left rounded-2xl overflow-hidden border border-[#D8E2F6] bg-[#FFFFFF]/90 hover:border-[#D4AF37] hover:shadow-lg transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1649B8]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#E7EEFE]">
                      <SafeImage
                        src={photo.src}
                        alt={photo.title}
                        className={`w-full h-full object-cover transition-transform duration-300 ${
                          photo.objectPosition === 'top'
                            ? 'object-top group-hover:scale-105'
                            : 'object-center group-hover:scale-105'
                        }`}
                      />
                      <span className="absolute top-3 right-3 w-9 h-9 rounded-xl bg-[#0B1D42]/88 border border-[#D4AF37]/60 text-[#FACC15] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                        <Expand className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="p-4">
                      <h4 className="font-display text-sm font-bold text-[#0B1D42] group-hover:text-[#1649B8] transition-colors">
                        {photo.title}
                      </h4>
                      <p className="text-xs text-[#3B4F7A] mt-1 line-clamp-2">
                        {photo.caption}
                      </p>
                    </div>
                  </motion.button>
                </Tilt3D>
              ))}
            </div>
          </AnimatePresence>
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            className="fixed inset-0 z-50 bg-[#0A1A3A]/92 flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-4xl w-full bg-[#FFFFFF] rounded-3xl overflow-hidden shadow-2xl border border-[#D4AF37]/60"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#D8E2F6]">
                <div>
                  <p className="font-display text-base font-bold text-[#0B1D42]">
                    {activePhoto.title}
                  </p>
                  <p className="text-xs text-[#3B4F7A] mt-0.5">
                    {activePhoto.caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close gallery lightbox"
                  className="w-10 h-10 rounded-xl border border-[#D4AF37]/50 flex items-center justify-center text-[#0B1D42] hover:bg-[#F4F7FF] transition-colors shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="bg-[#0A1A3A] flex items-center justify-center max-h-[70vh] overflow-hidden">
                <SafeImage
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>

              <div className="px-6 py-3.5 bg-[#FFFFFF] border-t border-[#D8E2F6] flex items-center justify-between">
                <span className="font-mono text-xs text-[#3B4F7A] tabular-nums">
                  Photo {lightboxIndex + 1} of {visiblePhotos.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + visiblePhotos.length) %
                          visiblePhotos.length
                      )
                    }
                    aria-label="Previous photograph"
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#0B1D42] bg-[#F4F7FF] hover:bg-[#E7EEFE] rounded-lg transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % visiblePhotos.length)
                    }
                    aria-label="Next photograph"
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] bg-[#1649B8] hover:bg-[#103894] border border-[#D4AF37]/55 rounded-lg transition-colors"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
