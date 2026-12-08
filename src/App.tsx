import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { soundEngine } from './utils/soundEngine';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndPillars } from './components/AboutAndPillars';
import { CoursesSection } from './components/CoursesSection';
import { AwardsAndDocuments } from './components/AwardsAndDocuments';
import { FacilitiesAndGallery } from './components/FacilitiesAndGallery';
import { VirtualCampusTour } from './components/VirtualCampusTour';
import { FacilityDetailModal } from './components/FacilityDetailModal';
import { DirectorAndStories } from './components/DirectorAndStories';
import { EnquirySection } from './components/EnquirySection';
import { Footer } from './components/Footer';
import { SectionRail } from './components/SectionRail';
import { SpatialBackground3D } from './components/SpatialBackground3D';
import { CourseDetailModal } from './components/CourseDetailModal';
import {
  ACADEMIC_COURSES,
  AcademicCourse,
  TourFacility,
} from './data/schoolData';

export default function App() {
  const [selectedCourseId, setSelectedCourseId] = useState<string>(
    ACADEMIC_COURSES[0].id
  );
  const [inspectedCourse, setInspectedCourse] = useState<AcademicCourse | null>(
    null
  );
  const [inspectedFacility, setInspectedFacility] =
    useState<TourFacility | null>(null);

  useEffect(() => {
    soundEngine.initAutoMusic();
  }, []);

  const handleEnquireFromModal = (courseId: string) => {
    setSelectedCourseId(courseId);
    document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-transparent text-[#0B1D42] overflow-x-clip">
        {/* Interactive Three.js 3D Spatial Backdrop (scroll, pointer & hover responsive) */}
        <SpatialBackground3D />

        {/* Subtle royal-blue-to-gold architectural curved ribbon path */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 4200"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-0 w-full h-full opacity-[0.05] z-[1]"
        >
          <defs>
            <linearGradient id="ribbonBlueGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1649B8" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#1649B8" />
            </linearGradient>
          </defs>
          <path
            d="M680 0 C 1180 650, 1280 1250, 620 1750 C 120 2120, 220 2780, 920 3250 C 1280 3500, 1140 3900, 740 4200"
            stroke="url(#ribbonBlueGold)"
            strokeWidth="44"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative z-10">
          <Navbar onQuickSelectCourse={setSelectedCourseId} />
          <main>
            <HeroSection />
            <AboutAndPillars />
            <CoursesSection
              onSelectCourse={setSelectedCourseId}
              onInspectCourse={setInspectedCourse}
            />
            <AwardsAndDocuments />
            <VirtualCampusTour onInspectFacility={setInspectedFacility} />
            <FacilitiesAndGallery />
            <DirectorAndStories />
            <EnquirySection selectedCourseId={selectedCourseId} />
          </main>
          <Footer />
        </div>

        <SectionRail />
        <CourseDetailModal
          course={inspectedCourse}
          onClose={() => setInspectedCourse(null)}
          onEnquire={handleEnquireFromModal}
        />
        <FacilityDetailModal
          facility={inspectedFacility}
          onClose={() => setInspectedFacility(null)}
          onSelectFacility={setInspectedFacility}
          onScheduleVisit={() => {
            document
              .getElementById('enquiry-form')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      </div>
    </MotionConfig>
  );
}
