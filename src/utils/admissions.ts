import {
  AcademicCourse,
  CourseCategory,
  DocumentCategory,
  GalleryCategory,
  GalleryPhoto,
  StatutoryDocument,
} from '../data/schoolData';

export interface EnquiryFormValues {
  applicantFirstName: string;
  applicantLastName: string;
  guardianName: string;
  email: string;
  phone: string;
  city: string;
  programId: string;
  qualificationPercent: string;
  message: string;
}

export type EnquiryFormErrors = Partial<Record<keyof EnquiryFormValues, string>>;

export function filterCourses(
  courses: AcademicCourse[],
  category: CourseCategory
): AcademicCourse[] {
  if (category === 'all') return courses;
  return courses.filter((course) => course.category === category);
}

export function filterDocuments(
  docs: StatutoryDocument[],
  category: DocumentCategory,
  query = ''
): StatutoryDocument[] {
  const normalizedQuery = query.trim().toLowerCase();
  return docs.filter((doc) => {
    const matchesCategory = category === 'all' || doc.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      doc.title.toLowerCase().includes(normalizedQuery) ||
      doc.clause.toLowerCase().includes(normalizedQuery) ||
      doc.session.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function filterGalleryPhotos(
  photos: GalleryPhoto[],
  category: GalleryCategory
): GalleryPhoto[] {
  if (category === 'all') return photos;
  return photos.filter((photo) => photo.category === category);
}

export function calculateTotalSeats(courses: AcademicCourse[]): number {
  return courses.reduce((sum, course) => sum + course.totalSeats, 0);
}

export function validateEnquiryForm(values: EnquiryFormValues): {
  isValid: boolean;
  errors: EnquiryFormErrors;
} {
  const errors: EnquiryFormErrors = {};

  if (!values.applicantFirstName.trim()) {
    errors.applicantFirstName = 'Please enter the student’s first name.';
  }
  if (!values.applicantLastName.trim()) {
    errors.applicantLastName = 'Please enter the student’s last name.';
  }
  if (!values.guardianName.trim()) {
    errors.guardianName = 'Please enter the father’s or guardian’s name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Please enter a valid email address.';
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a properly formatted email address.';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!digitsOnly) {
    errors.phone = 'Please enter a 10-digit contact number.';
  } else if (digitsOnly.length < 10 || digitsOnly.length > 13) {
    errors.phone = 'Contact number must be 10 to 13 digits.';
  }

  if (!values.city.trim()) {
    errors.city = 'Please enter your city or town.';
  }

  if (!values.programId.trim()) {
    errors.programId = 'Please choose a preferred academic program.';
  }

  if (values.qualificationPercent.trim()) {
    const pct = Number(values.qualificationPercent);
    if (Number.isNaN(pct) || pct < 0 || pct > 100) {
      errors.qualificationPercent = 'Enter a percentage between 0 and 100.';
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateReferenceCode(programId: string, applicantFirstName: string): string {
  const prefix = programId.slice(0, 3).toUpperCase() || 'ADM';
  const cleanName = applicantFirstName.trim().slice(0, 2).toUpperCase() || 'SS';
  const suffix = String(Math.floor(1000 + Math.random() * 9000));
  return `SSPS-${prefix}-${cleanName}${suffix}`;
}
