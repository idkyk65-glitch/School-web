import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeElementNormalizedCenter,
  computePointerParallax,
  computeScrollChoreography,
  computeTiltTransform,
} from './spatial3d';

test('computeScrollChoreography interpolates smoothly across scroll waypoints', () => {
  const start = computeScrollChoreography(0, 0);
  assert.equal(start.sculpturePos[0], 5.25);
  assert.equal(start.cameraPos[2], 11.8);
  assert.equal(start.velocitySpinBoost, 0);

  const mid = computeScrollChoreography(0.25, 1000);
  // Between waypoint 0.16 (x=-5.15) and 0.34 (x=5.05)
  assert.ok(mid.sculpturePos[0] > -5.15 && mid.sculpturePos[0] < 5.05);
  assert.ok(mid.velocitySpinBoost > 0);

  const end = computeScrollChoreography(1.5, -9000);
  assert.equal(end.sculpturePos[0], -5.0);
  assert.ok(end.velocitySpinBoost >= -3.5);
});

test('computePointerParallax reacts to cursor and active element hover impulse', () => {
  const resting = computePointerParallax({
    nx: 0,
    ny: 0,
    hoverActive: false,
    hoverNx: 0.8,
    hoverNy: 0.5,
    hoverStrength: 1,
  });
  assert.equal(resting.ringExpansion, 1);
  assert.equal(resting.magneticShiftX, 0);

  const hovered = computePointerParallax({
    nx: 0.5,
    ny: -0.5,
    hoverActive: true,
    hoverNx: 0.8,
    hoverNy: 0.4,
    hoverStrength: 1,
  });
  assert.ok(hovered.ringExpansion > 1.1);
  assert.ok(hovered.magneticShiftX > 0.3);
  assert.ok(hovered.cameraOffsetX > 0.3);
});

test('computeTiltTransform computes clamped 3D perspective angles and glare coordinates', () => {
  const center = computeTiltTransform(0.5, 0.5, 8, true);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);
  assert.equal(center.glareX, 50);
  assert.equal(center.glareY, 50);

  const topRight = computeTiltTransform(1, 0, 10, true);
  assert.equal(topRight.rotateX, 10);
  assert.equal(topRight.rotateY, 10);
  assert.equal(topRight.glareX, 100);
  assert.equal(topRight.glareY, 0);

  const inactive = computeTiltTransform(1, 0, 10, false);
  assert.equal(inactive.rotateX, 0);
  assert.equal(inactive.rotateY, 0);
  assert.equal(inactive.scale, 1);
});

test('computeElementNormalizedCenter maps DOMRect centers into NDC [-1, 1]', () => {
  const center = computeElementNormalizedCenter(
    { left: 620, top: 350, width: 200, height: 200 },
    1440,
    900
  );
  assert.ok(Math.abs(center.nx) < 0.01);
  assert.ok(Math.abs(center.ny) < 0.01);

  const topLeft = computeElementNormalizedCenter(
    { left: 0, top: 0, width: 100, height: 100 },
    1440,
    900
  );
  assert.ok(topLeft.nx < -0.8);
  assert.ok(topLeft.ny > 0.8);
});
