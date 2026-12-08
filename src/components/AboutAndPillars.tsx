import { BookOpenCheck, Compass, GraduationCap, MessageCircle, PhoneCall } from 'lucide-react';
import { motion } from 'motion/react';
import { SCHOOL_INFO, VALUE_PILLARS } from '../data/schoolData';
import { SafeImage } from './SafeImage';
import { Tilt3D } from './Tilt3D';

const PILLAR_STYLES = {
  cobalt: {
    cardBg: 'bg-[#F4F7FF] border-[#1649B8]/25 hover:border-[#D4AF37]',
    iconColor: 'text-[#1649B8]/15',
    indexColor: 'text-[#1649B8]',
    titleColor: 'text-[#0B1D42]',
    descColor: 'text-[#3B4F7A]',
    Icon: GraduationCap,
  },
  terracotta: {
    cardBg: 'bg-[#FFFBEF] border-[#D4AF37]/45 hover:border-[#1649B8]',
    iconColor: 'text-[#D4AF37]/25',
    indexColor: 'text-[#9A6B06]',
    titleColor: 'text-[#0B1D42]',
    descColor: 'text-[#3B4F7A]',
    Icon: Compass,
  },
  ochre: {
    cardBg: 'bg-[#0B1D42] border-[#D4AF37]/55 hover:border-[#FACC15]',
    iconColor: 'text-[#FACC15]/15',
    indexColor: 'text-[#FACC15]',
    titleColor: 'text-[#FFFFFF]',
    descColor: 'text-[#FFFFFF]/80',
    Icon: BookOpenCheck,
  },
};

export function AboutAndPillars() {
  return (
    <section id="about" className="py-16 sm:py-24 overflow-hidden">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Centered narrative flanked by tilted authentic SSPS Tonk photographs */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left tilted photo: Atal Tinkering Robotics Lab */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex lg:col-span-3 justify-start"
          >
            <Tilt3D
              maxDeg={11}
              mood="royal"
              glareTone="gold"
              className="rounded-3xl"
            >
              <div className="animate-float-gentle w-60 h-60 rounded-3xl overflow-hidden shadow-lg border-4 border-[#FFFFFF] ring-2 ring-[#D4AF37]/60 -rotate-6 transition-transform duration-300 hover:rotate-0">
                <SafeImage
                  src="/images/saintsoldier/school-robotics-atal.jpg"
                  alt="Saint Soldier Public School students presenting their Gesture Detection innovation project"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </Tilt3D>
          </motion.div>

          {/* Center narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 text-center max-w-2xl mx-auto rounded-3xl bg-[#FFFFFF]/90 border border-[#D8E2F6]/85 p-7 sm:p-9 shadow-[0_12px_36px_-14px_rgba(11,29,66,0.08)]"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6B06] mb-3">
              About{' '}
              <span className="bg-gradient-to-r from-[#A67404] via-[#D4AF37] to-[#8C6103] bg-clip-text text-transparent font-bold">
                {SCHOOL_INFO.name}
              </span>{' '}
              · Est. 1995
            </p>
            <h2
              className="font-display font-bold text-[#0B1D42] tracking-tight leading-[1.15] mb-6"
              style={{
                fontSize: 'clamp(1.85rem, 3vw, 2.65rem)',
                textWrap: 'balance',
              }}
            >
              Inspiring Young Minds at{' '}
              <span className="bg-gradient-to-r from-[#A67404] via-[#D4AF37] to-[#9A6B06] bg-clip-text text-transparent">
                Saint Soldier Public School
              </span>
            </h2>

            <p className="text-base text-[#3B4F7A] leading-relaxed mb-4">
              {SCHOOL_INFO.aboutSummary}
            </p>
            <p className="text-base text-[#3B4F7A] leading-relaxed mb-8">
              {SCHOOL_INFO.aboutExtended}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#enquiry-form"
                className="gold-btn-sheen inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#1649B8] hover:bg-[#103894] border border-[#D4AF37]/60 rounded-xl transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap shadow-sm"
              >
                Enquire Now
              </a>
              <a
                href={SCHOOL_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#0B1D42] bg-[#FFFDF2] hover:bg-[#FEF6D5] border border-[#D4AF37]/55 rounded-xl transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#9A6B06]" aria-hidden="true" />
                <span>Ask Admissions on WhatsApp</span>
              </a>
              <a
                href={SCHOOL_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#3B4F7A] hover:text-[#1649B8] transition-colors whitespace-nowrap font-mono tabular-nums"
              >
                <PhoneCall className="w-4 h-4 text-[#1649B8]" aria-hidden="true" />
                <span>{SCHOOL_INFO.phone}</span>
              </a>
            </div>
          </motion.div>

          {/* Right tilted photo: Annual Day Students */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex lg:col-span-3 justify-end"
          >
            <Tilt3D
              maxDeg={11}
              mood="gold"
              glareTone="gold"
              className="rounded-3xl"
            >
              <div className="animate-float-gentle w-60 h-60 rounded-3xl overflow-hidden shadow-lg border-4 border-[#FFFFFF] ring-2 ring-[#D4AF37]/60 rotate-6 transition-transform duration-300 hover:rotate-0">
                <SafeImage
                  src="/images/saintsoldier/school-annual-soldiers.jpg"
                  alt="Saint Soldier Public School students performing in soldier uniforms at Annual Day in Tonk"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </Tilt3D>
          </motion.div>
        </div>

        {/* 3 Value Pillar Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {VALUE_PILLARS.map((pillar, idx) => {
            const style = PILLAR_STYLES[pillar.tone];
            const Icon = style.Icon;
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Tilt3D
                  maxDeg={8}
                  mood={idx === 2 ? 'navy' : idx === 1 ? 'gold' : 'royal'}
                  glareTone={idx === 0 ? 'royal' : 'gold'}
                  className={`group preserve-3d relative overflow-hidden rounded-2xl border p-8 pt-12 flex flex-col justify-end min-h-[220px] transition-all duration-200 hover:shadow-xl ${style.cardBg}`}
                >
                  <Icon
                    aria-hidden="true"
                    className={`absolute -top-4 -left-4 w-32 h-32 transition-transform duration-200 group-hover:scale-110 group-hover:rotate-3 ${style.iconColor}`}
                    strokeWidth={1.35}
                  />
                  <div className="relative z-10 depth-layer-sm">
                    <span
                      className={`font-mono text-xs font-semibold tracking-wider ${style.indexColor}`}
                    >
                      {pillar.index}
                    </span>
                    <h3 className={`font-display text-xl font-bold mt-1 mb-2.5 ${style.titleColor}`}>
                      {pillar.title}
                    </h3>
                    <p className={`text-sm leading-relaxed ${style.descColor}`}>
                      {pillar.description}
                    </p>
                  </div>
                </Tilt3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
