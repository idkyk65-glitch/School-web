import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  getHeroPlaybackState,
  isLocalVideoPath,
  resolveActiveFilm,
} from './videoArtifacts';
import {
  CAMPUS_FACILITIES,
  GALLERY_PHOTOS,
  LEADERSHIP_SPOTLIGHTS,
  SCHOOL_INFO,
  STUDENT_STORIES,
  TOUR_FACILITIES,
} from '../data/schoolData';

test('isLocalVideoPath accepts local /videos/*.mp4 and blob URLs, rejecting YouTube embeds', () => {
  assert.equal(isLocalVideoPath('/videos/civil-lines-campus.mp4'), true);
  assert.equal(isLocalVideoPath('/videos/campus-care-film.mp4'), true);
  assert.equal(isLocalVideoPath('blob:https://localhost/1234'), true);
  assert.equal(isLocalVideoPath('https://www.youtube.com/embed/GJgtLUQWEuc'), false);
  assert.equal(isLocalVideoPath(''), false);
});

test('all configured hero/campus videos and SSPS photos exist locally on disk with zero legacy college assets', () => {
  assert.equal(isLocalVideoPath(SCHOOL_INFO.heroCampusVideo), true);
  assert.equal(isLocalVideoPath(SCHOOL_INFO.heroCareVideo), true);
  assert.equal(isLocalVideoPath(SCHOOL_INFO.heroVideo2), true);

  const publicRoot = path.resolve(process.cwd(), 'public');
  const assetPaths = [
    SCHOOL_INFO.logoSrc,
    SCHOOL_INFO.heroImage1,
    SCHOOL_INFO.heroImage2,
    SCHOOL_INFO.heroCampusVideo,
    SCHOOL_INFO.heroCampusPoster,
    SCHOOL_INFO.heroCareVideo,
    SCHOOL_INFO.heroCarePoster,
    SCHOOL_INFO.heroVideo2,
    SCHOOL_INFO.directorImage,
    ...LEADERSHIP_SPOTLIGHTS.map((l) => l.photo),
    ...CAMPUS_FACILITIES.map((f) => f.image),
    ...GALLERY_PHOTOS.map((g) => g.src),
    ...STUDENT_STORIES.map((s) => s.avatar),
    ...TOUR_FACILITIES.map((t) => t.image),
  ];

  for (const rel of assetPaths) {
    assert.ok(!rel.includes('gallery-campus-'), `Unexpected legacy image: ${rel}`);
    assert.ok(!rel.includes('testimonial-'), `Unexpected legacy testimonial image: ${rel}`);
    const full = path.join(publicRoot, rel.replace(/^\//, ''));
    assert.equal(fs.existsSync(full), true, `Missing local asset on disk: ${rel}`);
  }
});

test('resolveActiveFilm returns matching film or safely falls back to the first item', () => {
  const list = [{ id: 'a' }, { id: 'b' }] as const;
  assert.deepEqual(resolveActiveFilm(list, 'b'), { id: 'b' });
  assert.deepEqual(resolveActiveFilm(list, 'missing'), { id: 'a' });
});

test('getHeroPlaybackState starts video on hero hover and hides letters on switcher hover or pin', () => {
  assert.deepEqual(
    getHeroPlaybackState({
      isHoveringHero: false,
      isHoveringVideoControl: false,
      isPinnedCinema: false,
    }),
    { isVideoPlaying: false, isLettersHidden: false }
  );

  assert.deepEqual(
    getHeroPlaybackState({
      isHoveringHero: true,
      isHoveringVideoControl: false,
      isPinnedCinema: false,
    }),
    { isVideoPlaying: true, isLettersHidden: false }
  );

  assert.deepEqual(
    getHeroPlaybackState({
      isHoveringHero: true,
      isHoveringVideoControl: true,
      isPinnedCinema: false,
    }),
    { isVideoPlaying: true, isLettersHidden: true }
  );
});
