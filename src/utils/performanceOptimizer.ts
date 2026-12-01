export type PerformanceTier = 'normal' | 'lite' | 'ultra-low-end';

export interface HardwareProfile {
  hardwareConcurrency?: number;
  deviceMemory?: number;
  prefersReducedMotion?: boolean;
  userAgent?: string;
  initialFps?: number;
}

export interface LowEndDetectionResult {
  isLowEnd: boolean;
  tier: PerformanceTier;
  reasons: string[];
}

export interface LiteModeDefaults {
  perfMode: PerformanceTier;
  ultraLowEnd: boolean;
  liteMode: boolean;
  glassBlur: number;
  cursorTrail: 'off' | 'glow';
  autoSleepTabs: boolean;
  particleDensityScale: number;
}

export interface BackgroundCanvasActivityState {
  isHidden?: boolean;
  moduleOverlayOpen?: boolean;
  movieOverlayOpen?: boolean;
  retroRunning?: boolean;
  activeProxyTab?: boolean;
  aiForeground?: boolean;
  liteMode?: boolean;
  ultraLowEnd?: boolean;
  reducedMotion?: boolean;
  animBgOff?: boolean;
}

export function normalizePerformanceTier(
  raw: string | null | undefined,
  legacyLiteMode?: boolean
): PerformanceTier {
  const val = String(raw || '').trim().toLowerCase();
  if (val === 'ultra-low-end' || val === 'potato' || val === 'extra-low-end') {
    return 'ultra-low-end';
  }
  if (val === 'lite') return 'lite';
  if (val === 'normal') return 'normal';
  return legacyLiteMode ? 'lite' : 'normal';
}

export function detectLowEndHardware(profile: HardwareProfile): LowEndDetectionResult {
  const reasons: string[] = [];
  let isUltraLowEnd = false;

  if (
    typeof profile.hardwareConcurrency === 'number' &&
    Number.isFinite(profile.hardwareConcurrency) &&
    profile.hardwareConcurrency > 0
  ) {
    if (profile.hardwareConcurrency <= 2) {
      isUltraLowEnd = true;
      reasons.push('ultra-low-cpu-cores');
    } else if (profile.hardwareConcurrency <= 4) {
      reasons.push('low-cpu-cores');
    }
  }

  if (
    typeof profile.deviceMemory === 'number' &&
    Number.isFinite(profile.deviceMemory) &&
    profile.deviceMemory > 0
  ) {
    if (profile.deviceMemory <= 2) {
      isUltraLowEnd = true;
      reasons.push('ultra-low-ram');
    } else if (profile.deviceMemory <= 4) {
      reasons.push('low-ram');
    }
  }

  if (profile.prefersReducedMotion) {
    reasons.push('prefers-reduced-motion');
  }

  if (typeof profile.userAgent === 'string' && /CrOS/i.test(profile.userAgent)) {
    reasons.push('chromeos');
  }

  if (
    typeof profile.initialFps === 'number' &&
    Number.isFinite(profile.initialFps) &&
    profile.initialFps > 0 &&
    profile.initialFps < 35
  ) {
    reasons.push('low-initial-fps');
  }

  const tier: PerformanceTier = isUltraLowEnd
    ? 'ultra-low-end'
    : reasons.length > 0
      ? 'lite'
      : 'normal';

  return {
    isLowEnd: reasons.length > 0,
    tier,
    reasons,
  };
}

export function getRecommendedTierDefaults(tierOrLowEnd: PerformanceTier | boolean): LiteModeDefaults {
  const tier: PerformanceTier =
    typeof tierOrLowEnd === 'boolean' ? (tierOrLowEnd ? 'lite' : 'normal') : tierOrLowEnd;
  const ultra = tier === 'ultra-low-end';
  const lite = tier === 'lite' || ultra;
  return {
    perfMode: tier,
    ultraLowEnd: ultra,
    liteMode: lite,
    glassBlur: lite ? 0 : 14,
    cursorTrail: lite ? 'off' : 'glow',
    autoSleepTabs: lite,
    particleDensityScale: ultra ? 0 : lite ? 0.35 : 1,
  };
}

export function getRecommendedLiteDefaults(isLowEnd: boolean): LiteModeDefaults {
  return getRecommendedTierDefaults(isLowEnd ? 'lite' : 'normal');
}

export function shouldPauseBackgroundCanvas(state: BackgroundCanvasActivityState): boolean {
  if (!state) return false;
  if (state.isHidden) return true;
  if (state.reducedMotion) return true;
  if (state.animBgOff) return true;
  if (state.moduleOverlayOpen) return true;
  if (state.movieOverlayOpen) return true;
  if (state.retroRunning) return true;
  if (state.activeProxyTab) return true;
  if (state.aiForeground) return true;
  return false;
}

export function buildActiveGoogleFontHref(fontFamily: string): string {
  const clean = String(fontFamily || '').replace(/['"]/g, '').trim();
  if (!clean) return '';
  return `https://fonts.googleapis.com/css2?family=${encodeURIComponent(clean).replace(/%20/g, '+')}:wght@400;600;700&display=swap`;
}

export function paginateItems<T>(
  items: readonly T[],
  loadedCount: number,
  batchSize = 48
): { visible: T[]; hasMore: boolean; nextCount: number } {
  const safeBatch = Math.max(1, Math.floor(batchSize));
  const safeCount = Math.max(safeBatch, Math.floor(loadedCount || safeBatch));
  const end = Math.min(items.length, safeCount);
  return {
    visible: items.slice(0, end),
    hasMore: end < items.length,
    nextCount: Math.min(items.length, end + safeBatch),
  };
}
