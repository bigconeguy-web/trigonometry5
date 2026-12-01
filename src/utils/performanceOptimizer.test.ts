import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildActiveGoogleFontHref,
  detectLowEndHardware,
  getRecommendedLiteDefaults,
  getRecommendedTierDefaults,
  normalizePerformanceTier,
  paginateItems,
  shouldPauseBackgroundCanvas,
} from './performanceOptimizer';

test('detectLowEndHardware triggers ultra-low-end on <=2 cores or <=2GB RAM and lite on <=4 cores/RAM, ChromeOS, reduced-motion, or <35 FPS', () => {
  const fullRes = detectLowEndHardware({ hardwareConcurrency: 8, deviceMemory: 16, prefersReducedMotion: false, userAgent: 'Mozilla/5.0 (Windows NT 10.0)', initialFps: 60 });
  assert.equal(fullRes.isLowEnd, false);
  assert.equal(fullRes.tier, 'normal');

  const ultraCpu = detectLowEndHardware({ hardwareConcurrency: 2, deviceMemory: 8 });
  assert.equal(ultraCpu.isLowEnd, true);
  assert.equal(ultraCpu.tier, 'ultra-low-end');
  assert.ok(ultraCpu.reasons.includes('ultra-low-cpu-cores'));

  const ultraRam = detectLowEndHardware({ hardwareConcurrency: 4, deviceMemory: 2 });
  assert.equal(ultraRam.isLowEnd, true);
  assert.equal(ultraRam.tier, 'ultra-low-end');
  assert.ok(ultraRam.reasons.includes('ultra-low-ram'));

  const cpuRes = detectLowEndHardware({ hardwareConcurrency: 4, deviceMemory: 8 });
  assert.equal(cpuRes.isLowEnd, true);
  assert.equal(cpuRes.tier, 'lite');
  assert.ok(cpuRes.reasons.includes('low-cpu-cores'));

  const ramRes = detectLowEndHardware({ hardwareConcurrency: 8, deviceMemory: 4 });
  assert.equal(ramRes.isLowEnd, true);
  assert.equal(ramRes.tier, 'lite');
  assert.ok(ramRes.reasons.includes('low-ram'));

  const rmRes = detectLowEndHardware({ hardwareConcurrency: 8, prefersReducedMotion: true });
  assert.equal(rmRes.isLowEnd, true);
  assert.ok(rmRes.reasons.includes('prefers-reduced-motion'));

  const crosRes = detectLowEndHardware({
    hardwareConcurrency: 8,
    userAgent: 'Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36',
  });
  assert.equal(crosRes.isLowEnd, true);
  assert.ok(crosRes.reasons.includes('chromeos'));

  const fpsRes = detectLowEndHardware({ hardwareConcurrency: 8, deviceMemory: 8, initialFps: 29 });
  assert.equal(fpsRes.isLowEnd, true);
  assert.ok(fpsRes.reasons.includes('low-initial-fps'));
});

test('getRecommendedTierDefaults and getRecommendedLiteDefaults return correct defaults across normal, lite, and ultra-low-end', () => {
  const potato = getRecommendedTierDefaults('ultra-low-end');
  assert.equal(potato.perfMode, 'ultra-low-end');
  assert.equal(potato.ultraLowEnd, true);
  assert.equal(potato.liteMode, true);
  assert.equal(potato.glassBlur, 0);
  assert.equal(potato.cursorTrail, 'off');
  assert.equal(potato.autoSleepTabs, true);
  assert.equal(potato.particleDensityScale, 0);

  const lite = getRecommendedLiteDefaults(true);
  assert.equal(lite.perfMode, 'lite');
  assert.equal(lite.ultraLowEnd, false);
  assert.equal(lite.liteMode, true);
  assert.equal(lite.glassBlur, 0);
  assert.equal(lite.cursorTrail, 'off');
  assert.equal(lite.autoSleepTabs, true);
  assert.ok(lite.particleDensityScale > 0 && lite.particleDensityScale < 1);

  const full = getRecommendedLiteDefaults(false);
  assert.equal(full.perfMode, 'normal');
  assert.equal(full.liteMode, false);
  assert.equal(full.glassBlur, 14);
  assert.equal(full.cursorTrail, 'glow');
  assert.equal(full.autoSleepTabs, false);

  assert.equal(normalizePerformanceTier('potato'), 'ultra-low-end');
  assert.equal(normalizePerformanceTier('ultra-low-end'), 'ultra-low-end');
  assert.equal(normalizePerformanceTier('lite'), 'lite');
  assert.equal(normalizePerformanceTier(undefined, true), 'lite');
  assert.equal(normalizePerformanceTier(undefined, false), 'normal');
});

test('shouldPauseBackgroundCanvas pauses when hidden, game/movie/retro/proxy/AI is active, or motion reduced', () => {
  assert.equal(shouldPauseBackgroundCanvas({}), false);
  assert.equal(shouldPauseBackgroundCanvas({ isHidden: true }), true);
  assert.equal(shouldPauseBackgroundCanvas({ moduleOverlayOpen: true }), true);
  assert.equal(shouldPauseBackgroundCanvas({ movieOverlayOpen: true }), true);
  assert.equal(shouldPauseBackgroundCanvas({ retroRunning: true }), true);
  assert.equal(shouldPauseBackgroundCanvas({ activeProxyTab: true }), true);
  assert.equal(shouldPauseBackgroundCanvas({ aiForeground: true }), true);
  assert.equal(shouldPauseBackgroundCanvas({ reducedMotion: true }), true);
});

test('buildActiveGoogleFontHref generates single CSS2 font URL only when active font is specified', () => {
  assert.equal(buildActiveGoogleFontHref(''), '');
  assert.equal(
    buildActiveGoogleFontHref('"Dancing Script"'),
    'https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;600;700&display=swap'
  );
});

test('paginateItems batches items in increments of 48', () => {
  const arr = Array.from({ length: 120 }, (_, i) => i + 1);
  const p1 = paginateItems(arr, 48, 48);
  assert.equal(p1.visible.length, 48);
  assert.equal(p1.hasMore, true);
  assert.equal(p1.nextCount, 96);

  const p2 = paginateItems(arr, 96, 48);
  assert.equal(p2.visible.length, 96);
  assert.equal(p2.hasMore, true);
  assert.equal(p2.nextCount, 120);

  const p3 = paginateItems(arr, 120, 48);
  assert.equal(p3.visible.length, 120);
  assert.equal(p3.hasMore, false);
});
