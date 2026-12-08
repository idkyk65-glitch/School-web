import { useState } from 'react';
import { Award, CheckCircle2, FileText, Search, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import {
  DocumentCategory,
  SCHOOL_INFO,
  STATUTORY_DOCUMENTS,
} from '../data/schoolData';
import { filterDocuments } from '../utils/admissions';
import { SafeImage } from './SafeImage';
import { Tilt3D } from './Tilt3D';

const DOC_TABS: { id: DocumentCategory; label: string }[] = [
  { id: 'all', label: 'All Records (10)' },
  { id: 'cbse', label: 'CBSE & Trust (7)' },
  { id: 'safety', label: 'Campus Safety (3)' },
];

export function AwardsAndDocuments() {
  const [docCategory, setDocCategory] = useState<DocumentCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllRows, setShowAllRows] = useState(false);

  const filteredDocs = filterDocuments(STATUTORY_DOCUMENTS, docCategory, searchQuery);
  const displayedDocs = showAllRows ? filteredDocs : filteredDocs.slice(0, 6);

  return (
    <section id="documents" className="py-16 sm:py-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
        {/* Section kicker + golden-blue hairline divider */}
        <div className="flex items-center gap-4 mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6B06] whitespace-nowrap">
            CBSE Affiliation &amp; Mandatory Disclosures
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-[#D4AF37]/60 to-[#D8E2F6]" />
        </div>

        {/* Split Section: Golden Circular Showcase + CBSE Recognition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <Tilt3D
              maxDeg={9}
              mood="gold"
              glareTone="gold"
              className="rounded-full"
            >
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full overflow-hidden border-8 border-[#FFFFFF] ring-4 ring-[#D4AF37]/75 shadow-xl bg-[#0B1D42]">
                <SafeImage
                  src="/images/saintsoldier/school-entrance-aerial.jpg"
                  alt="Saint Soldier Public School main building entrance and courtyard at Civil Lines Road, Tonk"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            </Tilt3D>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-3xl bg-[#FFFFFF]/88 border border-[#D8E2F6]/85 p-6 sm:p-8 shadow-sm"
          >
            <h2
              className="font-display font-bold text-[#0B1D42] tracking-tight mb-4"
              style={{
                fontSize: 'clamp(1.75rem, 2.8vw, 2.35rem)',
                textWrap: 'balance',
              }}
            >
              Three Decades of CBSE Governance &amp; Trusted School Care
            </h2>
            <p className="text-base text-[#3B4F7A] leading-relaxed mb-8 max-w-2xl">
              Founded in 1995 under {SCHOOL_INFO.trustName} (est. 1984),{' '}
              <span className="font-semibold text-[#9A6B06]">
                {SCHOOL_INFO.name}
              </span>{' '}
              upholds full CBSE Senior Secondary standards (Affiliation No.{' '}
              {SCHOOL_INFO.cbseAffiliation}) across academic governance, qualified faculty,
              fire &amp; structural safety, and transparent parent communication.
            </p>

            {/* 3 Recognition / Statutory Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
              <Tilt3D
                maxDeg={9}
                mood="gold"
                glareTone="gold"
                className="rounded-2xl border border-[#D4AF37]/50 bg-[#FFFDF4]/90 p-5"
              >
                <Award className="w-6 h-6 text-[#D4AF37] mb-3" aria-hidden="true" />
                <p className="font-display text-sm font-bold text-[#0B1D42]">
                  CBSE Code 1730206
                </p>
                <p className="text-xs text-[#3B4F7A] mt-1">
                  Senior Secondary (Nursery–XII) since 1995
                </p>
              </Tilt3D>
              <Tilt3D
                maxDeg={9}
                mood="royal"
                glareTone="royal"
                className="rounded-2xl border border-[#1649B8]/25 bg-[#F4F7FF]/90 p-5"
              >
                <ShieldCheck className="w-6 h-6 text-[#1649B8] mb-3" aria-hidden="true" />
                <p className="font-display text-sm font-bold text-[#0B1D42]">
                  12,500 Sq.m. Campus
                </p>
                <p className="text-xs text-[#3B4F7A] mt-1">
                  Labs, smart rooms, turf grounds &amp; buses
                </p>
              </Tilt3D>
              <Tilt3D
                maxDeg={9}
                mood="gold"
                glareTone="gold"
                className="rounded-2xl border border-[#D4AF37]/50 bg-[#FFFFFF]/90 p-5"
              >
                <FileText className="w-6 h-6 text-[#9A6B06] mb-3" aria-hidden="true" />
                <p className="font-display text-sm font-bold text-[#0B1D42]">
                  PWD, Fire &amp; NOC
                </p>
                <p className="text-xs text-[#3B4F7A] mt-1">
                  Verified building, fire &amp; drinking water safety
                </p>
              </Tilt3D>
            </div>
          </motion.div>
        </div>

        {/* Interactive CBSE & School Safety Disclosure Vault */}
        <div className="rounded-3xl border border-[#D8E2F6] bg-[#F4F7FF]/82 p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-7">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1D42]">
                CBSE Mandatory Public Disclosure &amp; Safety Records
              </h3>
              <p className="text-sm text-[#3B4F7A] mt-1">
                Inspect institutional accreditation, society trust charter, and verified
                campus safety records for Saint Soldier Public School, Tonk.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#3B4F7A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <label htmlFor="doc-search" className="sr-only">
                  Search CBSE disclosures and records
                </label>
                <input
                  id="doc-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowAllRows(true);
                  }}
                  placeholder="Filter by code or record..."
                  className="w-full sm:w-60 pl-10 pr-4 py-2 text-sm bg-[#FFFFFF] border border-[#D8E2F6] rounded-xl text-[#0B1D42] placeholder:text-[#3B4F7A]/70 focus:outline-2 focus:outline-[#1649B8]"
                />
              </div>

              <div
                role="tablist"
                aria-label="Filter CBSE disclosure documents"
                className="inline-flex items-center gap-1 p-1 bg-[#E7EEFE] border border-[#D8E2F6] rounded-xl"
              >
                {DOC_TABS.map((tab) => {
                  const active = docCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setDocCategory(tab.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#0B1D42] text-[#FACC15] shadow-sm'
                          : 'text-[#3B4F7A] hover:text-[#0B1D42]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {displayedDocs.length === 0 ? (
            <div className="py-12 text-center bg-[#FFFFFF] rounded-2xl border border-[#D8E2F6]">
              <p className="text-sm font-medium text-[#0B1D42]">
                No school records match “{searchQuery}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setDocCategory('all');
                }}
                className="mt-3 text-xs font-semibold text-[#1649B8] hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {displayedDocs.map((doc) => (
                <a
                  key={doc.id}
                  href="#enquiry-form"
                  className="group flex items-center justify-between gap-4 p-4 rounded-2xl bg-[#FFFFFF] border border-[#D8E2F6] hover:border-[#D4AF37] hover:shadow-md transition-all duration-150"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#3B4F7A] mb-1">
                      <span className="font-semibold text-[#9A6B06]">{doc.clause}</span>
                      <span aria-hidden="true">·</span>
                      <span>{doc.session}</span>
                    </div>
                    <p className="text-sm font-semibold text-[#0B1D42] group-hover:text-[#1649B8] transition-colors truncate">
                      {doc.title}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1649B8] shrink-0 whitespace-nowrap">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#9A6B06]" aria-hidden="true" />
                    <span>{doc.reference}</span>
                  </span>
                </a>
              ))}
            </div>
          )}

          {filteredDocs.length > 6 && (
            <div className="mt-6 text-center">
              <button
                type="button"
                onClick={() => setShowAllRows((prev) => !prev)}
                className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold text-[#0B1D42] bg-[#FFFFFF] hover:bg-[#FFFDF4] border border-[#D4AF37]/60 rounded-xl transition-colors"
              >
                {showAllRows
                  ? 'Show Fewer Records'
                  : `View All ${filteredDocs.length} School Disclosures`}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
