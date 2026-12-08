import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ACADEMIC_COURSES,
  GALLERY_PHOTOS,
  STATUTORY_DOCUMENTS,
} from '../data/schoolData';
import {
  calculateTotalSeats,
  filterCourses,
  filterDocuments,
  filterGalleryPhotos,
  generateReferenceCode,
  validateEnquiryForm,
  type EnquiryFormValues,
} from './admissions';

const validPayload: EnquiryFormValues = {
  applicantFirstName: 'Aarav',
  applicantLastName: 'Sharma',
  guardianName: 'Rajesh Sharma',
  email: 'aarav.sharma@example.com',
  phone: '9829012345',
  city: 'Civil Lines, Tonk, Rajasthan',
  programId: 'senior-secondary',
  qualificationPercent: '88',
  message: 'Interested in Class XI Science (PCM) admission and bus route details.',
};

test('calculateTotalSeats sums all CBSE wing seats accurately', () => {
  assert.equal(calculateTotalSeats(ACADEMIC_COURSES), 800);
});

test('filterCourses isolates foundational, middle-secondary, and senior-secondary wings', () => {
  const all = filterCourses(ACADEMIC_COURSES, 'all');
  assert.equal(all.length, 4);

  const foundational = filterCourses(ACADEMIC_COURSES, 'foundational');
  assert.equal(foundational.length, 1);
  assert.equal(foundational[0].totalSeats, 180);

  const middleSec = filterCourses(ACADEMIC_COURSES, 'middle-secondary');
  assert.equal(middleSec.length, 2);

  const senior = filterCourses(ACADEMIC_COURSES, 'senior-secondary');
  assert.equal(senior.length, 1);
  assert.equal(senior[0].totalSeats, 220);
});

test('filterDocuments supports CBSE category and search query filtering', () => {
  const safety = filterDocuments(STATUTORY_DOCUMENTS, 'safety');
  assert.equal(safety.length, 3);

  const affiliationSearch = filterDocuments(
    STATUTORY_DOCUMENTS,
    'cbse',
    'affiliation'
  );
  assert.equal(affiliationSearch.length, 1);
  assert.equal(affiliationSearch[0].clause, 'CBSE Code 1730206');
});

test('filterGalleryPhotos filters campus, cultural, and sports categories', () => {
  const campus = filterGalleryPhotos(GALLERY_PHOTOS, 'campus');
  assert.equal(campus.length, 6);

  const cultural = filterGalleryPhotos(GALLERY_PHOTOS, 'cultural');
  assert.equal(cultural.length, 3);

  const sports = filterGalleryPhotos(GALLERY_PHOTOS, 'sports');
  assert.equal(sports.length, 3);
});

test('validateEnquiryForm accepts valid input and rejects missing or malformed fields', () => {
  const ok = validateEnquiryForm(validPayload);
  assert.equal(ok.isValid, true);
  assert.deepEqual(ok.errors, {});

  const bad = validateEnquiryForm({
    ...validPayload,
    applicantFirstName: '',
    email: 'invalid-email',
    phone: '123',
    qualificationPercent: '120',
  });
  assert.equal(bad.isValid, false);
  assert.ok(bad.errors.applicantFirstName);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.qualificationPercent);
});

test('generateReferenceCode produces deterministic SSPS formatted code', () => {
  const code = generateReferenceCode('senior-secondary', 'Aarav');
  assert.match(code, /^SSPS-SEN-AA\d{4}$/);
});

test('filterTourFacilities correctly filters by category and search term', async () => {
  const { TOUR_FACILITIES, filterTourFacilities } = await import(
    '../data/schoolData'
  );
  assert.equal(TOUR_FACILITIES.length, 6);

  const labs = filterTourFacilities('labs');
  assert.equal(labs.length, 2);

  const librarySearch = filterTourFacilities('all', 'library');
  assert.equal(librarySearch.length, 1);
  assert.equal(librarySearch[0].id, 'facility-library');

  const sportsSearch = filterTourFacilities('all', 'sports field');
  assert.equal(sportsSearch.length, 1);
  assert.equal(sportsSearch[0].id, 'facility-sports-arena');

  // Verify all facilities have required fields
  for (const facility of TOUR_FACILITIES) {
    assert.ok(facility.id, 'Facility must have an id');
    assert.ok(facility.name, 'Facility must have a name');
    assert.ok(facility.image, 'Facility must have an image');
    assert.ok(facility.equipment.length > 0, 'Facility must have equipment items');
    assert.ok(facility.safetyFeatures.length > 0, 'Facility must have safety features');
    assert.ok(facility.overview.length > 20, 'Facility must have an overview');
  }
});
