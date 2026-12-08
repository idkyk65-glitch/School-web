import { ChangeEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Film,
  MapPin,
  Phone,
  Play,
  Upload,
  Video,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SCHOOL_INFO } from '../data/schoolData';
import { soundEngine } from '../utils/soundEngine';
import { getHeroPlaybackState } from '../utils/videoArtifacts';
import { SafeImage } from './SafeImage';
import { Tilt3D } from './Tilt3D';

interface HeroVideoView {
  id: string;
  shortLabel: string;
  src: string;
  poster: string;
  ariaLabel: string;
}

const DEFAULT_HERO_VIEWS: HeroVideoView[] = [
  {
    id: 'campus-local-film',
    shortLabel: 'Campus Film',
    src: SCHOOL_INFO.heroCampusVideo,
    poster: SCHOOL_INFO.heroCampusPoster,
    ariaLabel:
      'Saint Soldier Public School Civil Lines Campus — Local Aerial Campus Tour in Tonk',
  },
  {
    id: 'drone-2',
    shortLabel: 'View 02 Drone',
    src: SCHOOL_INFO.heroVideo2,
    poster: SCHOOL_INFO.heroImage2,
    ariaLabel:
      'Drone Shot 02 — Aerial flyover of Saint Soldier Public School wings and courtyard',
  },
];

export function HeroSection() {
  const [heroViews, setHeroViews] = useState<HeroVideoView[]>(DEFAULT_HERO_VIEWS);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHoveringHero, setIsHoveringHero] = useState(false);
  const [isHoveringVideoControl, setIsHoveringVideoControl] = useState(false);
  const [isPinnedCinema, setIsPinnedCinema] = useState(false);

  const videoRefs = useRef<(HTMLVideoElement | null)[]>([null, null]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeView = heroViews[activeIdx] ?? heroViews[0];
  const { isVideoPlaying, isLettersHidden } = getHeroPlaybackState({
    isHoveringHero,
    isHoveringVideoControl,
    isPinnedCinema,
  });

  useEffect(() => {
    videoRefs.current.forEach((videoEl, idx) => {
      if (!videoEl) return;
      if (idx === activeIdx && isVideoPlaying) {
        videoEl.play().catch(() => {
          // Guard if browser defers playback before first user gesture
        });
      } else {
        videoEl.pause();
      }
    });
  }, [activeIdx, isVideoPlaying, heroViews]);

  const handleHeroEnter = () => {
    setIsHoveringHero(true);
    void soundEngine.unlockFromUserInteraction();
  };

  const handleHeroLeave = () => {
    setIsHoveringHero(false);
    setIsHoveringVideoControl(false);
  };

  const handleVideoControlHover = (index: number) => {
    setActiveIdx(index);
    setIsHoveringHero(true);
    setIsHoveringVideoControl(true);
    soundEngine.playSfx('hover');
  };

  const handleVideoClick = (index: number) => {
    soundEngine.playSfx('cinema');
    void soundEngine.unlockFromUserInteraction();
    if (activeIdx === index) {
      setIsPinnedCinema((prev) => !prev);
    } else {
      setActiveIdx(index);
      setIsPinnedCinema(true);
    }
  };

  const handleUploadCustomVideo = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setHeroViews((prev) =>
      prev.map((item, idx) =>
        idx === activeIdx ? { ...item, src: objectUrl } : item
      )
    );
    setIsPinnedCinema(true);
    soundEngine.playSfx('cinema');
    e.target.value = '';
  };

  return (
    <section id="top" className="pt-5 pb-12 sm:pt-7 sm:pb-16">
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8">
        <div
          onMouseEnter={handleHeroEnter}
          onMouseLeave={handleHeroLeave}
          data-video-playing={isVideoPlaying ? 'true' : 'false'}
          className="relative overflow-hidden rounded-3xl bg-[#0A1A3A] border-2 border-[#D4AF37]/60 shadow-[0_24px_60px_-18px_rgba(11,29,66,0.34)] min-h-[480px] lg:min-h-[530px] flex items-end"
        >
          {/* Local HTML5 Aerial Campus Videos (zero external iframe loading) */}
          {heroViews.map((view, index) => {
            const isActive = activeIdx === index;
            return (
              <video
                key={view.id}
                ref={(el) => {
                  videoRefs.current[index] = el;
                }}
                src={view.src}
                poster={view.poster}
                aria-label={view.ariaLabel}
                muted
                loop
                playsInline
                preload="auto"
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
                  isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
              />
            );
          })}

          {/* Measured directional sapphire scrim — dissolves cleanly when viewing video unobstructed */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 bg-gradient-to-r from-[#0A1A3A]/90 via-[#0F2C6B]/68 to-[#0A1A3A]/18 transition-opacity duration-300 pointer-events-none ${
              isLettersHidden ? 'opacity-0' : isVideoPlaying ? 'opacity-75' : 'opacity-100'
            }`}
          />
          <div
            aria-hidden="true"
            className={`absolute inset-0 bg-gradient-to-t from-[#0A1A3A]/85 via-transparent to-[#0A1A3A]/18 transition-opacity duration-300 pointer-events-none ${
              isLettersHidden ? 'opacity-15' : 'opacity-100'
            }`}
          />

          {/* Golden Cinema Frame Corners revealed when letters disappear */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-4 sm:inset-6 rounded-2xl border border-[#FACC15]/50 transition-opacity duration-300 ${
              isLettersHidden ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Content Container */}
          <div className="relative z-10 w-full p-7 sm:p-12 lg:p-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            {/* Hero Letters & Copy — smoothly disappear when hovering video switcher */}
            <div
              aria-hidden={isLettersHidden}
              data-hero-copy="true"
              className={`max-w-3xl transition-all duration-300 ease-out ${
                isLettersHidden
                  ? 'opacity-0 -translate-y-3 pointer-events-none'
                  : 'opacity-100 translate-y-0'
              }`}
            >
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold tracking-wide mb-4"
              >
                <span className="bg-gradient-to-r from-[#FEF08A] via-[#FACC15] to-[#D4AF37] bg-clip-text text-transparent font-bold">
                  {SCHOOL_INFO.name}
                </span>
                <span aria-hidden="true" className="text-[#D4AF37]/70">·</span>
                <span className="text-[#FFFFFF]/90">
                  CBSE Aff. No. {SCHOOL_INFO.cbseAffiliation} · Est. 1995, Tonk
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-bold text-[#FFFFFF] tracking-tight leading-[1.08] mb-5"
                style={{
                  fontSize: 'clamp(2.05rem, 3.6vw, 3.3rem)',
                  textWrap: 'balance',
                }}
              >
                Shaping Bright Futures at
                <br className="hidden sm:inline" />{' '}
                <span className="relative inline-block bg-gradient-to-r from-[#FEF08A] via-[#FACC15] to-[#D4AF37] bg-clip-text text-transparent sm:whitespace-nowrap">
                  Saint Soldier Public School
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 360 16"
                    className="w-full h-3.5 -mt-1"
                    fill="none"
                  >
                    <defs>
                      <linearGradient id="heroGoldWave" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#FACC15" />
                        <stop offset="50%" stopColor="#D4AF37" />
                        <stop offset="100%" stopColor="#FEF08A" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      d="M3 12C100 3 245 2 357 9"
                      stroke="url(#heroGoldWave)"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg text-[#FFFFFF]/88 leading-relaxed max-w-xl mb-7"
              >
                Co-educational CBSE Senior Secondary School from Pre-Nursery to Class XII
                in Civil Lines, Tonk. Offering Science (PCM &amp; PCB), Commerce, Humanities,
                Atal Robotics, and holistic athletics since 1995.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-4"
              >
                <a
                  href="#enquiry-form"
                  tabIndex={isLettersHidden ? -1 : 0}
                  onClick={() => soundEngine.playSfx('click')}
                  className="gold-btn-sheen inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-[#0B1D42] bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#D4AF37] hover:brightness-105 rounded-xl shadow-lg transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFFFFF]"
                >
                  <span>Apply for Admissions</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="#campus-video"
                  tabIndex={isLettersHidden ? -1 : 0}
                  onClick={() => soundEngine.playSfx('click')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#FFFFFF] bg-[#1649B8]/82 hover:bg-[#1649B8] border border-[#D4AF37]/55 rounded-xl transition-all duration-150 hover:-translate-y-0.5"
                >
                  Watch Campus Film
                </a>
              </motion.div>

              <div className="mt-8 pt-5 border-t border-[#FACC15]/25 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#FFFFFF]/85">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
                  <span>{SCHOOL_INFO.addressLine1}, Tonk</span>
                </span>
                <a
                  href={SCHOOL_INFO.phoneHref}
                  tabIndex={isLettersHidden ? -1 : 0}
                  onClick={() => soundEngine.playSfx('click')}
                  className="inline-flex items-center gap-2 hover:text-[#FDE047] transition-colors font-mono tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#FACC15]" aria-hidden="true" />
                  <span>{SCHOOL_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Right-side Crest & Interactive Hover Video Switcher */}
            <div className="flex lg:flex-col items-center lg:items-end gap-3 shrink-0">
              <Tilt3D
                maxDeg={10}
                mood="gold"
                glareTone="gold"
                className={`hidden lg:block rounded-2xl transition-all duration-300 ${
                  isLettersHidden
                    ? 'opacity-0 translate-y-2 pointer-events-none'
                    : 'opacity-100 translate-y-0'
                }`}
              >
                <div className="flex items-center gap-3 bg-[#0A1A3A]/88 border border-[#D4AF37]/55 rounded-2xl p-3 shadow-lg">
                  <SafeImage
                    src={SCHOOL_INFO.logoSrc}
                    alt="Saint Soldier Public School Crest"
                    className="w-12 h-12 rounded-lg object-contain bg-[#FFFFFF] p-0.5 ring-1 ring-[#D4AF37]/60"
                  />
                  <div className="text-left pr-2">
                    <p className="text-xs font-semibold text-[#FACC15]">
                      {SCHOOL_INFO.motto}
                    </p>
                    <p className="text-xs text-[#FFFFFF]/85">
                      CBSE Aff. No. {SCHOOL_INFO.cbseAffiliation}
                    </p>
                  </div>
                </div>
              </Tilt3D>

              {/* Hoverable Campus Video Switcher Dock */}
              <Tilt3D maxDeg={7} mood="royal" glareTone="gold" className="rounded-2xl">
                <div
                  onMouseLeave={() => setIsHoveringVideoControl(false)}
                  className="flex flex-col items-end gap-2"
                >
                  <div
                    role="group"
                    aria-label="Campus film and aerial drone video switcher"
                    className={`inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl border transition-all duration-200 ${
                      isLettersHidden
                        ? 'bg-[#0A1A3A]/92 border-[#FACC15] shadow-[0_0_24px_rgba(250,204,21,0.35)]'
                        : 'bg-[#0A1A3A]/86 border-[#D4AF37]/50'
                    }`}
                  >
                  {heroViews.map((view, index) => {
                    const isSelected = activeIdx === index;
                    const isActiveCinema = isSelected && isVideoPlaying;
                    return (
                      <button
                        key={view.id}
                        type="button"
                        onMouseEnter={() => handleVideoControlHover(index)}
                        onFocus={() => handleVideoControlHover(index)}
                        onBlur={() => setIsHoveringVideoControl(false)}
                        onClick={() => handleVideoClick(index)}
                        aria-pressed={isSelected && isLettersHidden}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl transition-all duration-150 whitespace-nowrap ${
                          isSelected && isLettersHidden
                            ? 'bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#D4AF37] text-[#0B1D42] shadow-sm'
                            : isActiveCinema
                            ? 'bg-[#1649B8] text-[#FACC15] border border-[#FACC15]/70'
                            : isSelected
                            ? 'bg-[#1649B8] text-[#FFFFFF] border border-[#D4AF37]/60'
                            : 'text-[#FFFFFF]/85 hover:text-[#FDE047] hover:bg-[#FFFFFF]/10'
                        }`}
                      >
                        {isActiveCinema ? (
                          <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                        ) : index === 0 ? (
                          <Film className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <Video className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{view.shortLabel}</span>
                      </button>
                    );
                  })}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/mp4,video/webm,video/*"
                    onChange={handleUploadCustomVideo}
                    aria-label="Load custom video file for active view"
                    className="sr-only"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    title={`Load custom .mp4 video into ${activeView.shortLabel}`}
                    aria-label={`Replace ${activeView.shortLabel} video`}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-xl text-[#FACC15] hover:bg-[#FFFFFF]/15 border border-[#D4AF37]/35 transition-colors"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono bg-[#0A1A3A]/75 px-3 py-1 rounded-lg border border-[#D4AF37]/35">
                  <span className="text-[#FDE047]">
                    {isLettersHidden
                      ? `Playing ${activeView.shortLabel} · Move cursor away to restore text`
                      : isVideoPlaying
                      ? `Playing ${activeView.shortLabel} · Hover buttons above for full-frame`
                      : 'Move cursor here to play campus video'}
                  </span>
                  <span aria-hidden="true" className="text-[#D4AF37]/50">·</span>
                  <a
                    href="#campus-video"
                    onClick={() => soundEngine.playSfx('click')}
                    className="inline-flex items-center gap-1 text-[#FFFFFF]/90 hover:text-[#FACC15] transition-colors whitespace-nowrap"
                  >
                    <span>Campus Theater</span>
                  </a>
                  </div>
                </div>
              </Tilt3D>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
