import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { motion } from 'motion/react';
import { SCHOOL_INFO } from '../data/schoolData';
import { SafeImage } from './SafeImage';

export function Footer() {
  return (
    <footer id="contact" className="bg-[#FFFFFF]/92 border-t border-[#D4AF37]/30 pt-20 pb-12">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Pre-Footer Editorial Invitation */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto pb-20 border-b border-[#D4AF37]/35"
        >
          <h2
            className="font-display font-bold text-[#0B1D42] tracking-tight leading-[1.15]"
            style={{
              fontSize: 'clamp(1.85rem, 3.2vw, 2.75rem)',
              textWrap: 'balance',
            }}
          >
            Begin a bright CBSE learning journey at{' '}
            <span className="relative inline-block bg-gradient-to-r from-[#A67404] via-[#D4AF37] to-[#9A6B06] bg-clip-text text-transparent">
              {SCHOOL_INFO.name}
              <svg
                aria-hidden="true"
                viewBox="0 0 320 14"
                className="w-full h-3 -mt-0.5"
                fill="none"
              >
                <defs>
                  <linearGradient id="footerGoldWave" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#1649B8" />
                    <stop offset="50%" stopColor="#FACC15" />
                    <stop offset="100%" stopColor="#D4AF37" />
                  </linearGradient>
                </defs>
                <path
                  d="M2 10C95 3 220 2 318 8"
                  stroke="url(#footerGoldWave)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>{' '}
            in Tonk
          </h2>
        </motion.div>

        {/* Structured Footer Grid */}
        <div className="pt-14 pb-12 grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand & Tonk Address */}
          <div className="md:col-span-4 space-y-4">
            <a href="#top" className="inline-flex items-center gap-3">
              <SafeImage
                src={SCHOOL_INFO.logoSrc}
                alt="Saint Soldier Public School, Tonk crest"
                className="w-12 h-12 object-contain rounded-lg ring-1 ring-[#D4AF37]/60 p-0.5 bg-[#FFFFFF]"
              />
              <div>
                <p className="font-display text-base font-extrabold bg-gradient-to-r from-[#A67404] via-[#D4AF37] to-[#8C6103] bg-clip-text text-transparent">
                  {SCHOOL_INFO.name}
                </p>
                <p className="text-xs text-[#3B4F7A]">
                  CBSE Aff. {SCHOOL_INFO.cbseAffiliation} · {SCHOOL_INFO.trustName}
                </p>
              </div>
            </a>

            <div className="space-y-2 text-sm text-[#3B4F7A] pt-2">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#9A6B06] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <span className="block">{SCHOOL_INFO.addressLine1},</span>
                  <span className="block">{SCHOOL_INFO.addressLine2}</span>
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone
                  className="w-4 h-4 text-[#1649B8] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="hover:text-[#0B1D42] font-mono tabular-nums transition-colors"
                >
                  {SCHOOL_INFO.phone}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail
                  className="w-4 h-4 text-[#9A6B06] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={SCHOOL_INFO.emailHref}
                  className="hover:text-[#0B1D42] transition-colors"
                >
                  {SCHOOL_INFO.email}
                </a>
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={SCHOOL_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Saint Soldier Public School on Facebook"
                className="w-9 h-9 rounded-lg border border-[#D4AF37]/50 flex items-center justify-center text-[#3B4F7A] hover:text-[#1649B8] hover:border-[#1649B8] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={SCHOOL_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Saint Soldier Public School on Instagram"
                className="w-9 h-9 rounded-lg border border-[#D4AF37]/50 flex items-center justify-center text-[#3B4F7A] hover:text-[#9A6B06] hover:border-[#D4AF37] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SCHOOL_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Saint Soldier Education Group on YouTube"
                className="w-9 h-9 rounded-lg border border-[#D4AF37]/50 flex items-center justify-center text-[#3B4F7A] hover:text-[#1649B8] hover:border-[#1649B8] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
            <div>
              <h3 className="font-display font-bold text-[#0B1D42] mb-3.5">
                Quick Links
              </h3>
              <ul className="space-y-2.5 text-[#3B4F7A]">
                <li>
                  <a href="#top" className="hover:text-[#1649B8] transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#1649B8] transition-colors">
                    About School
                  </a>
                </li>
                <li>
                  <a
                    href="#programs"
                    className="hover:text-[#1649B8] transition-colors"
                  >
                    CBSE Wings
                  </a>
                </li>
                <li>
                  <a
                    href="#virtual-tour"
                    className="hover:text-[#1649B8] transition-colors"
                  >
                    Virtual Campus Tour
                  </a>
                </li>
                <li>
                  <a
                    href="#campus"
                    className="hover:text-[#1649B8] transition-colors"
                  >
                    Campus Gallery
                  </a>
                </li>
                <li>
                  <a
                    href="#enquiry-form"
                    className="hover:text-[#1649B8] transition-colors"
                  >
                    Admission Query
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-[#0B1D42] mb-3.5">
                CBSE Streams
              </h3>
              <ul className="space-y-2.5 text-[#3B4F7A]">
                <li>
                  <a
                    href="#programs"
                    className="hover:text-[#1649B8] transition-colors"
                  >
                    Pre-Nursery to II
                  </a>
                </li>
                <li>
                  <a
                    href="#programs"
                    className="hover:text-[#1649B8] transition-colors"
                  >
                    Primary &amp; Middle (III–VIII)
                  </a>
                </li>
                <li>
                  <a
                    href="#programs"
                    className="hover:text-[#1649B8] transition-colors"
                  >
                    Secondary (IX – X)
                  </a>
                </li>
                <li>
                  <a
                    href="#programs"
                    className="hover:text-[#1649B8] transition-colors"
                  >
                    XI–XII (PCM / PCB / Com. / Arts)
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-[#0B1D42] mb-3.5">
                CBSE &amp; Safety
              </h3>
              <ul className="space-y-2.5 text-[#3B4F7A]">
                <li>
                  <a
                    href="#documents"
                    className="hover:text-[#1649B8] transition-colors"
                  >
                    Affiliation No. 1730206
                  </a>
                </li>
                <li>
                  <a
                    href="#documents"
                    className="hover:text-[#1649B8] transition-colors"
                  >
                    Faculty &amp; SMC Roster
                  </a>
                </li>
                <li>
                  <a
                    href="#documents"
                    className="hover:text-[#1649B8] transition-colors"
                  >
                    Academic Calendar &amp; PTM
                  </a>
                </li>
                <li>
                  <a
                    href="#documents"
                    className="hover:text-[#1649B8] transition-colors"
                  >
                    PWD &amp; Fire Safety
                  </a>
                </li>
                <li>
                  <a
                    href="#documents"
                    className="hover:text-[#1649B8] transition-colors"
                  >
                    State Govt. NOC
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display font-bold text-[#0B1D42] mb-3.5">
                School Hours
              </h3>
              <ul className="space-y-2.5 text-[#3B4F7A]">
                <li>Mon – Sat: 7:45 AM – 2:00 PM</li>
                <li>Admissions Helpdesk Open</li>
                <li>
                  <a
                    href={SCHOOL_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1649B8] font-semibold hover:underline"
                  >
                    WhatsApp School Office
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#D4AF37]/35 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#3B4F7A]">
          <p>
            © {new Date().getFullYear()}{' '}
            <span className="font-bold text-[#9A6B06]">{SCHOOL_INFO.name}</span>, Tonk
            (Rajasthan). All rights reserved.
          </p>
          <p className="font-semibold text-[#9A6B06]">
            Motto: {SCHOOL_INFO.motto} · CBSE Aff. 1730206 · Est. 1995
          </p>
        </div>
      </div>
    </footer>
  );
}
