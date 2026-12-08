import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AMBIENT_CHORD_ROOTS_HZ,
  AMBIENT_MELODY_STEPS,
  AMBIENT_SCALE_HZ,
  clampVolume,
  getChordFrequencies,
  getSfxSignature,
  getStepNoteFrequency,
} from './soundEngine';

test('clampVolume bounds gains cleanly between 0 and 1', () => {
  assert.equal(clampVolume(0.45), 0.45);
  assert.equal(clampVolume(-0.3), 0);
  assert.equal(clampVolume(2.5), 1);
  assert.equal(clampVolume(Number.NaN), 0);
});

test('getStepNoteFrequency wraps melody pattern cleanly and maps to scale frequencies', () => {
  assert.equal(getStepNoteFrequency(0), AMBIENT_SCALE_HZ[AMBIENT_MELODY_STEPS[0]]);
  assert.equal(
    getStepNoteFrequency(AMBIENT_MELODY_STEPS.length),
    getStepNoteFrequency(0)
  );
  assert.equal(getStepNoteFrequency(-1), getStepNoteFrequency(AMBIENT_MELODY_STEPS.length - 1));
});

test('getChordFrequencies cycles cleanly across 8-step musical phrases', () => {
  assert.deepEqual(getChordFrequencies(0), AMBIENT_CHORD_ROOTS_HZ[0]);
  assert.deepEqual(getChordFrequencies(8), AMBIENT_CHORD_ROOTS_HZ[1]);
  assert.deepEqual(getChordFrequencies(16), AMBIENT_CHORD_ROOTS_HZ[2]);
  assert.deepEqual(getChordFrequencies(32), AMBIENT_CHORD_ROOTS_HZ[0]);
});

test('getSfxSignature defines ascending chords for cinema and success cues', () => {
  const hover = getSfxSignature('hover');
  const cinema = getSfxSignature('cinema');
  const success = getSfxSignature('success');

  assert.equal(hover.freqs.length, 1);
  assert.ok(hover.gain < 0.05);
  assert.equal(cinema.freqs.length, 3);
  assert.equal(success.freqs.length, 4);
  assert.ok(success.freqs[3] > success.freqs[0]);
});
