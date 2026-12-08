import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { ACADEMIC_COURSES, SCHOOL_INFO } from '../data/schoolData';
import {
  EnquiryFormErrors,
  EnquiryFormValues,
  generateReferenceCode,
  validateEnquiryForm,
} from '../utils/admissions';
import { soundEngine } from '../utils/soundEngine';

interface EnquirySectionProps {
  selectedCourseId: string;
}

const INITIAL_FORM: EnquiryFormValues = {
  applicantFirstName: '',
  applicantLastName: '',
  guardianName: '',
  email: '',
  phone: '',
  city: '',
  programId: ACADEMIC_COURSES[0].id,
  qualificationPercent: '',
  message: '',
};

export function EnquirySection({ selectedCourseId }: EnquirySectionProps) {
  const [values, setValues] = useState<EnquiryFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (selectedCourseId) {
      setValues((prev) => ({ ...prev, programId: selectedCourseId }));
      setSubmittedRef(null);
    }
  }, [selectedCourseId]);

  const updateField = (field: keyof EnquiryFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateEnquiryForm(values);
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }
    const refCode = generateReferenceCode(
      values.programId,
      values.applicantFirstName
    );
    setErrors({});
    setSubmittedRef(refCode);
    soundEngine.playSfx('success');
  };

  const selectedCourse = ACADEMIC_COURSES.find((c) => c.id === values.programId);

  return (
    <section
      id="enquiry-form"
      className="py-16 sm:py-24 bg-[#F4F7FF]/72 border-y border-[#D4AF37]/35"
    >
      <div className="max-w-[920px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6B06] mb-2">
            CBSE Admission &amp; School Tour
          </p>
          <h2
            className="font-display font-bold text-[#0B1D42] tracking-tight mb-3"
            style={{
              fontSize: 'clamp(1.85rem, 3vw, 2.5rem)',
              textWrap: 'balance',
            }}
          >
            Reserve Your Admission Counseling Slot
          </h2>
          <p className="text-base text-[#3B4F7A] max-w-xl mx-auto">
            Submit parent and student details for Pre-Nursery through Class XII
            (Science PCM/PCB, Commerce &amp; Humanities) at{' '}
            <span className="font-semibold text-[#9A6B06]">
              {SCHOOL_INFO.name}
            </span>
            , Tonk.
          </p>
        </motion.div>

        {submittedRef ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            role="status"
            aria-live="polite"
            className="rounded-3xl bg-[#FFFFFF] border-2 border-[#D4AF37]/60 p-8 sm:p-10 shadow-md text-center"
          >
            <CheckCircle2
              className="w-12 h-12 text-[#1649B8] mx-auto mb-4"
              aria-hidden="true"
            />
            <p className="font-mono text-xs font-semibold text-[#9A6B06] uppercase tracking-wider mb-2">
              Enquiry Reference: {submittedRef}
            </p>
            <h3 className="font-display text-2xl font-bold text-[#0B1D42] mb-3">
              Thank You, {values.applicantFirstName} {values.applicantLastName}
            </h3>
            <p className="text-sm sm:text-base text-[#3B4F7A] max-w-lg mx-auto mb-6">
              Your admission query for{' '}
              <span className="font-semibold text-[#0B1D42]">
                {selectedCourse?.title ?? 'CBSE School Admission'}
              </span>{' '}
              has been recorded. Our admissions office in Tonk will reach out via{' '}
              <span className="font-mono">{values.phone}</span> or{' '}
              <span className="font-mono">{values.email}</span>.
            </p>

            <div className="rounded-2xl bg-[#F4F7FF] border border-[#D8E2F6] p-5 text-left max-w-md mx-auto mb-7 text-xs sm:text-sm space-y-2 text-[#3B4F7A]">
              <p>
                <strong className="text-[#0B1D42]">Parent / Guardian:</strong>{' '}
                {values.guardianName}
              </p>
              <p>
                <strong className="text-[#0B1D42]">City / Address:</strong>{' '}
                {values.city}
              </p>
              <p>
                <strong className="text-[#0B1D42]">School Desk:</strong>{' '}
                {SCHOOL_INFO.phone} · {SCHOOL_INFO.email}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setValues(INITIAL_FORM);
                setSubmittedRef(null);
              }}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#FFFFFF] bg-[#1649B8] hover:bg-[#103894] rounded-xl transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Submit Another Enquiry</span>
            </button>
          </motion.div>
        ) : (
          <form
            noValidate
            onSubmit={handleSubmit}
            className="rounded-3xl bg-[#FFFFFF] border border-[#D4AF37]/50 border-t-4 border-t-[#D4AF37] p-6 sm:p-10 shadow-sm space-y-8"
          >
            {/* Group 1: Student & Parent Details */}
            <div>
              <h3 className="font-display text-lg font-bold text-[#0B1D42] mb-4">
                Student &amp; Parent Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="applicantFirstName"
                    className="block text-xs font-semibold text-[#0B1D42] mb-1.5"
                  >
                    Student First Name *
                  </label>
                  <input
                    id="applicantFirstName"
                    type="text"
                    value={values.applicantFirstName}
                    onChange={(e) =>
                      updateField('applicantFirstName', e.target.value)
                    }
                    placeholder="e.g. Aarav"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#D8E2F6] bg-[#FFFFFF] text-[#0B1D42] placeholder:text-[#3B4F7A]/55 focus:outline-2 focus:outline-[#1649B8]"
                  />
                  {errors.applicantFirstName && (
                    <p className="text-xs text-[#B45309] font-medium mt-1">
                      {errors.applicantFirstName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="applicantLastName"
                    className="block text-xs font-semibold text-[#0B1D42] mb-1.5"
                  >
                    Student Last Name *
                  </label>
                  <input
                    id="applicantLastName"
                    type="text"
                    value={values.applicantLastName}
                    onChange={(e) =>
                      updateField('applicantLastName', e.target.value)
                    }
                    placeholder="e.g. Sharma"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#D8E2F6] bg-[#FFFFFF] text-[#0B1D42] placeholder:text-[#3B4F7A]/55 focus:outline-2 focus:outline-[#1649B8]"
                  />
                  {errors.applicantLastName && (
                    <p className="text-xs text-[#B45309] font-medium mt-1">
                      {errors.applicantLastName}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="guardianName"
                    className="block text-xs font-semibold text-[#0B1D42] mb-1.5"
                  >
                    Parent’s / Guardian’s Name *
                  </label>
                  <input
                    id="guardianName"
                    type="text"
                    value={values.guardianName}
                    onChange={(e) => updateField('guardianName', e.target.value)}
                    placeholder="Full name of father, mother, or guardian"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#D8E2F6] bg-[#FFFFFF] text-[#0B1D42] placeholder:text-[#3B4F7A]/55 focus:outline-2 focus:outline-[#1649B8]"
                  />
                  {errors.guardianName && (
                    <p className="text-xs text-[#B45309] font-medium mt-1">
                      {errors.guardianName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiryEmail"
                    className="block text-xs font-semibold text-[#0B1D42] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="enquiryEmail"
                    type="email"
                    value={values.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="parent@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#D8E2F6] bg-[#FFFFFF] text-[#0B1D42] placeholder:text-[#3B4F7A]/55 focus:outline-2 focus:outline-[#1649B8]"
                  />
                  {errors.email && (
                    <p className="text-xs text-[#B45309] font-medium mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiryPhone"
                    className="block text-xs font-semibold text-[#0B1D42] mb-1.5"
                  >
                    Contact Number *
                  </label>
                  <input
                    id="enquiryPhone"
                    type="tel"
                    value={values.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#D8E2F6] bg-[#FFFFFF] text-[#0B1D42] placeholder:text-[#3B4F7A]/55 focus:outline-2 focus:outline-[#1649B8] font-mono"
                  />
                  {errors.phone && (
                    <p className="text-xs text-[#B45309] font-medium mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiryCity"
                    className="block text-xs font-semibold text-[#0B1D42] mb-1.5"
                  >
                    Locality / Residential Address *
                  </label>
                  <input
                    id="enquiryCity"
                    type="text"
                    value={values.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="e.g. Civil Lines, Tonk, Rajasthan"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#D8E2F6] bg-[#FFFFFF] text-[#0B1D42] placeholder:text-[#3B4F7A]/55 focus:outline-2 focus:outline-[#1649B8]"
                  />
                  {errors.city && (
                    <p className="text-xs text-[#B45309] font-medium mt-1">
                      {errors.city}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Group 2: CBSE Wing & Academic Background */}
            <div className="pt-6 border-t border-[#D8E2F6]">
              <h3 className="font-display text-lg font-bold text-[#0B1D42] mb-4">
                CBSE Wing &amp; Grade Background
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="programSelect"
                    className="block text-xs font-semibold text-[#0B1D42] mb-1.5"
                  >
                    Admission Wing / Class *
                  </label>
                  <select
                    id="programSelect"
                    value={values.programId}
                    onChange={(e) => updateField('programId', e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#D8E2F6] bg-[#FFFFFF] text-[#0B1D42] focus:outline-2 focus:outline-[#1649B8]"
                  >
                    {ACADEMIC_COURSES.map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.title} — {course.subtitle}
                      </option>
                    ))}
                  </select>
                  {errors.programId && (
                    <p className="text-xs text-[#B45309] font-medium mt-1">
                      {errors.programId}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="qualificationPercent"
                    className="block text-xs font-semibold text-[#0B1D42] mb-1.5"
                  >
                    Previous Class Score % (Optional)
                  </label>
                  <input
                    id="qualificationPercent"
                    type="text"
                    inputMode="decimal"
                    value={values.qualificationPercent}
                    onChange={(e) =>
                      updateField('qualificationPercent', e.target.value)
                    }
                    placeholder="e.g. 88.5"
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#D8E2F6] bg-[#FFFFFF] text-[#0B1D42] placeholder:text-[#3B4F7A]/55 focus:outline-2 focus:outline-[#1649B8] font-mono"
                  />
                  {errors.qualificationPercent && (
                    <p className="text-xs text-[#B45309] font-medium mt-1">
                      {errors.qualificationPercent}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="enquiryMessage"
                    className="block text-xs font-semibold text-[#0B1D42] mb-1.5"
                  >
                    Questions, Bus Route, or Campus Visit Preferences
                  </label>
                  <textarea
                    id="enquiryMessage"
                    rows={3}
                    value={values.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Share target grade (e.g. Class VI, Class XI Science PCM, Kindergarten), school bus route, or preferred campus tour time..."
                    className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#D8E2F6] bg-[#FFFFFF] text-[#0B1D42] placeholder:text-[#3B4F7A]/55 focus:outline-2 focus:outline-[#1649B8]"
                  />
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#3B4F7A]">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Phone className="w-3.5 h-3.5 text-[#1649B8]" aria-hidden="true" />
                  {SCHOOL_INFO.phone}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#9A6B06]" aria-hidden="true" />
                  {SCHOOL_INFO.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#1649B8]" aria-hidden="true" />
                  Tonk, Raj.
                </span>
              </div>

              <button
                type="submit"
                className="gold-btn-sheen inline-flex items-center justify-center px-7 py-3.5 text-sm font-bold text-[#0B1D42] bg-gradient-to-r from-[#FDE047] via-[#FACC15] to-[#D4AF37] hover:brightness-105 rounded-xl shadow-md transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                Submit Enquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
