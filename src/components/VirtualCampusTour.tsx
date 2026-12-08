import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Cpu,
  Eye,
  Flame,
  Layers,
  MapPin,
  Search,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SafeImage } from './SafeImage';
import {
  TourCategory,
  TourFacility,
  TOUR_FACILITIES,
  SCHOOL_INFO,
} from '../data/schoolData';
import { soundEngine } from '../utils/soundEngine';
import { Tilt3D } from './Tilt3D';

interface VirtualCampusTourProps {
  onInspectFacility: (facility: TourFacility) => void;
}

const CATEGORY_TABS: { id: TourCategory; label: string; icon: typeof Compass }[] = [
  { id: 'all', label: 'All Facilities', icon: Compass },
  { id: 'labs', label: 'Labs & STEM', icon: Cpu },
  { id: 'academic', label: 'Library & Reading', icon: BookOpen },
  { id: 'sports', label: 'Sports Field', icon: Trophy },
  { id: 'campus', label: 'Foundational & Eco Campus', icon: Layers },
];

export function VirtualCampusTour({ onInspectFacility }: VirtualCampusTourProps) {
  const [activeCategory, setActiveCategory] = useState<TourCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredFacilities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TOUR_FACILITIES.filter((facility) => {
      const matchCat =
        activeCategory === 'all' || facility.category === activeCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        facility.name.toLowerCase().includes(q) ||
        facility.subtitle.toLowerCase().includes(q) ||
        facility.categoryLabel.toLowerCase().includes(q) ||
        facility.overview.toLowerCase().includes(q) ||
        facility.location.toLowerCase().includes(q) ||
        facility.equipment.some((item) => item.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  const handleOpenDetails = (facility: TourFacility) => {
    soundEngine.playSfx('click');
    onInspectFacility(facility);
  };

  return (
    <section
      id="virtual-tour"
      aria-labelledby="virtual-tour-heading"
      className="relative py-20 sm:py-28 bg-transparent overflow-hidden"
    >
      {/* Anchor alias for campus-tour */}
      <span id="campus-tour" className="sr-only">
        Virtual Campus Tour
      </span>

      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 rounded-3xl bg-[#FFFFFF]/90 border border-[#D8E2F6]/85 px-6 py-7 sm:px-10 sm:py-8 shadow-sm">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#FFFDF4] border border-[#D4AF37]/50 text-[#9A6B06] mb-4 shadow-sm">
            <Compass className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
            <span>Interactive Walkthrough · Civil Lines, Tonk</span>
          </div>

          <h2
            id="virtual-tour-heading"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0B1D42] leading-tight mb-4"
          >
            Explore Our World-Class{' '}
            <span className="bg-gradient-to-r from-[#A67404] via-[#D4AF37] to-[#8C6103] bg-clip-text text-transparent">
              Virtual Campus Tour
            </span>
          </h2>

          <p className="text-base sm:text-lg text-[#3B4F7A] leading-relaxed">
            Step inside our ~12,500 sq. meter CBSE Senior Secondary campus.
            From composite science laboratories and Atal robotics innovation to our quiet
            digital library, kindergarten play zone, and sprawling sports grounds—discover
            the spaces where our students thrive every day.
          </p>
        </div>

        {/* Filter Controls & Search Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6 rounded-2xl bg-[#FFFFFF]/90 border border-[#D8E2F6]/85 p-4 sm:p-5 shadow-sm">
          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter campus tour facilities"
            className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#F4F7FF] border border-[#1649B8]/20"
          >
            {CATEGORY_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeCategory === tab.id;
              const count =
                tab.id === 'all'
                  ? TOUR_FACILITIES.length
                  : TOUR_FACILITIES.filter((f) => f.category === tab.id).length;

              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    soundEngine.playSfx('hover');
                    setActiveCategory(tab.id);
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1649B8] ${
                    isActive
                      ? 'bg-[#0B1D42] text-[#FACC15] shadow-md'
                      : 'text-[#3B4F7A] hover:text-[#0B1D42] hover:bg-[#FFFFFF]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[11px] px-1.5 py-0.2 rounded ${
                      isActive
                        ? 'bg-[#FACC15]/20 text-[#FACC15]'
                        : 'bg-[#D8E2F6]/60 text-[#3B4F7A]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[240px] sm:min-w-[280px]">
            <Search
              className="w-4 h-4 text-[#3B4F7A]/65 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search library, labs, sports..."
              aria-label="Search campus facilities"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-xs sm:text-sm bg-[#FFFFFF] border border-[#D4AF37]/50 text-[#0B1D42] placeholder-[#3B4F7A]/60 focus:outline-none focus:ring-2 focus:ring-[#1649B8] shadow-sm transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#3B4F7A] hover:text-[#0B1D42]"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between text-xs sm:text-sm text-[#3B4F7A] mb-8">
          <span>
            Showing <strong className="text-[#0B1D42] font-semibold">{filteredFacilities.length}</strong> of{' '}
            {TOUR_FACILITIES.length} Campus Facilities
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#9A6B06] font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span>Click &apos;View Details&apos; to explore hardware, timings &amp; safety</span>
          </span>
        </div>

        {/* Facility Cards Grid */}
        {filteredFacilities.length === 0 ? (
          <div className="rounded-3xl border border-[#D8E2F6] bg-[#F8FAFC] p-12 text-center max-w-md mx-auto">
            <Compass className="w-10 h-10 text-[#3B4F7A]/40 mx-auto mb-3" aria-hidden="true" />
            <h3 className="font-display text-lg font-bold text-[#0B1D42] mb-1">
              No matching facility found
            </h3>
            <p className="text-xs sm:text-sm text-[#3B4F7A] mb-4">
              Try searching for &quot;library&quot;, &quot;labs&quot;, &quot;sports&quot;, or select another category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="px-4 py-2 text-xs font-semibold text-[#1649B8] bg-[#EFF4FF] hover:bg-[#D8E2F6] rounded-xl transition-colors"
            >
              Reset Search Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredFacilities.map((facility, idx) => (
              <Tilt3D
                key={facility.id}
                maxDeg={6}
                mood="royal"
                glareTone="gold"
                className="rounded-3xl"
              >
                <motion.article
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="group relative h-full flex flex-col rounded-3xl bg-[#FFFFFF]/92 border border-[#D4AF37]/45 hover:border-[#D4AF37] shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
                >
                  {/* Image Showcase Container */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1D42]">
                    <SafeImage
                      src={facility.image}
                      alt={facility.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      fallbackLabel={facility.name}
                    />

                    {/* Gradient Scrim */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B1D42]/85 via-[#0B1D42]/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300"
                    />

                    {/* Top Badges */}
                    <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2 z-10">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-[#0B1D42]/90 text-[#FACC15] border border-[#FACC15]/40">
                        {facility.categoryLabel}
                      </span>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold bg-[#FFFFFF]/95 text-[#0B1D42] shadow-sm">
                        {facility.badge}
                      </span>
                    </div>

                  {/* Bottom Floor / Location Tag */}
                  <div className="absolute bottom-3 inset-x-3.5 flex items-center justify-between text-[#FFFFFF] z-10">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FACC15] drop-shadow-sm">
                      <MapPin className="w-3.5 h-3.5 text-[#FACC15]" aria-hidden="true" />
                      <span>{facility.floor}</span>
                    </span>
                    <span className="text-[11px] font-mono text-[#FFFFFF]/85">
                      {facility.area}
                    </span>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B1D42] group-hover:text-[#1649B8] transition-colors leading-snug mb-1.5">
                      {facility.name}
                    </h3>
                    <p className="text-xs font-medium text-[#9A6B06] mb-2.5">
                      {facility.subtitle}
                    </p>
                    <p className="text-xs sm:text-sm text-[#3B4F7A] line-clamp-3 leading-relaxed mb-4">
                      {facility.overview}
                    </p>

                    {/* Quick Specs Strip */}
                    <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#D8E2F6]/60 text-xs text-[#3B4F7A]">
                      <div className="flex items-center gap-1.5 truncate">
                        <Users className="w-3.5 h-3.5 text-[#1649B8] shrink-0" aria-hidden="true" />
                        <span className="truncate">{facility.capacity}</span>
                      </div>
                      <div className="flex items-center gap-1.5 truncate">
                        <Flame className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" aria-hidden="true" />
                        <span className="truncate">{facility.timings}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Action Row: Interactive 'View Details' Button */}
                  <div className="pt-3 border-t border-[#D8E2F6] flex items-center justify-between gap-3">
                    <span className="text-[11px] font-mono font-semibold text-[#3B4F7A]/80 uppercase tracking-wider">
                      Tour Node 0{idx + 1}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleOpenDetails(facility)}
                      className="gold-btn-sheen inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#0B1D42] bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#D4AF37] hover:brightness-105 rounded-xl shadow-sm transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1649B8]"
                    >
                      <Eye className="w-4 h-4 text-[#0B1D42]" aria-hidden="true" />
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                </motion.article>
              </Tilt3D>
            ))}
          </div>
        )}

        {/* Bottom Campus Tour Callout Strip */}
        <div className="mt-14 sm:mt-18 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#0B1D42] via-[#0F2C6B] to-[#0A1A3A] border border-[#D4AF37]/50 shadow-xl text-[#FFFFFF] flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="max-w-2xl text-center lg:text-left">
            <span className="text-xs font-mono font-semibold text-[#FACC15] uppercase tracking-wider mb-2 block">
              Experience Saint Soldier Public School Firsthand
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight mb-2">
              Want to visit our campus in Civil Lines, Tonk?
            </h3>
            <p className="text-xs sm:text-sm text-[#FFFFFF]/85 leading-relaxed">
              We welcome parents and students for guided in-person campus walkthroughs,
              faculty interactions, laboratory inspections, and transport route verifications.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href="#enquiry-form"
              onClick={() => soundEngine.playSfx('click')}
              className="gold-btn-sheen inline-flex items-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-bold text-[#0B1D42] bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#D4AF37] hover:brightness-105 rounded-xl shadow-lg transition-transform hover:-translate-y-0.5"
            >
              <span>Book Campus Visit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={SCHOOL_INFO.whatsappHref}
              target="_blank"
              rel="noreferrer noopener"
              onClick={() => soundEngine.playSfx('click')}
              className="inline-flex items-center gap-2 px-5 py-3.5 text-xs sm:text-sm font-semibold text-[#FFFFFF] bg-[#1649B8]/70 hover:bg-[#1649B8] border border-[#D4AF37]/40 rounded-xl transition-colors"
            >
              <span>WhatsApp Admissions</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
