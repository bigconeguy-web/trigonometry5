export type ProxyUiShellId =
  | 'vux-amoled'
  | 'emerald-minimalist'
  | 'interstellar-cosmic'
  | 'nebula-glass-dock'
  | 'doge-browser-first'
  | 'lucide-sleek-split'
  | 'fern-nature-glass'
  | 'pyrus-neon-cyber'
  | 'rammerhead-classic'
  | 'utopia-futuristic'
  | 'shuttle-space'
  | 'shadow-stealth'
  | 'arc-vertical'
  | 'studyhub-academic'
  | 'google-stealth';

export type ShellPreviewKind =
  | 'amoled-sidebar'
  | 'minimal-corner'
  | 'cosmic-top'
  | 'macos-dock'
  | 'chrome-bookmarks'
  | 'compact-split'
  | 'right-organic'
  | 'cyber-angled'
  | 'retro-bar'
  | 'utopia-clock'
  | 'shuttle-dual'
  | 'shadow-cloak'
  | 'arc-tabs'
  | 'studyhub-portal'
  | 'google-search';

export interface ProxyUiShellPreset {
  id: ProxyUiShellId;
  name: string;
  category: 'Dark Glass' | 'Minimal' | 'Browser & Workspace' | 'Cosmic & Cyber' | 'Stealth';
  tagline: string;
  navMode: 'left' | 'right' | 'top' | 'dock' | 'compact-left' | 'hidden-min';
  homeLayout: 'split' | 'normal' | 'side' | 'minimal';
  radius: number;
  glassBlur: number;
  previewKind: ShellPreviewKind;
  palette: {
    bg: string;
    bgSec: string;
    surface: string;
    text: string;
    muted: string;
    accent: string;
    border: string;
    isLight?: boolean;
  };
}

export const PROXY_UI_SHELLS: readonly ProxyUiShellPreset[] = [
  {
    id: 'vux-amoled',
    name: 'Vux AMOLED',
    category: 'Dark Glass',
    tagline: 'Pitch-black #000000 glassmorphic OS with collapsible left sidebar and full docks.',
    navMode: 'left',
    homeLayout: 'split',
    radius: 12,
    glassBlur: 14,
    previewKind: 'amoled-sidebar',
    palette: {
      bg: '#000000',
      bgSec: '#050505',
      surface: '#0a0a0a',
      text: '#ffffff',
      muted: '#9ca3af',
      accent: '#ffffff',
      border: '#1f1f1f',
    },
  },
  {
    id: 'emerald-minimalist',
    name: 'Emerald Minimalist',
    category: 'Minimal',
    tagline: 'Centered floating search pill, top-corner mini pills, and auto-hiding rail.',
    navMode: 'hidden-min',
    homeLayout: 'normal',
    radius: 16,
    glassBlur: 16,
    previewKind: 'minimal-corner',
    palette: {
      bg: '#030d09',
      bgSec: '#06160f',
      surface: '#0a1f16',
      text: '#ecfdf5',
      muted: '#6ee7b7',
      accent: '#10b981',
      border: '#133828',
    },
  },
  {
    id: 'interstellar-cosmic',
    name: 'Interstellar Cosmic',
    category: 'Cosmic & Cyber',
    tagline: 'Sleek top horizontal nav bar, glowing cosmic search bar, and circular app grid.',
    navMode: 'top',
    homeLayout: 'normal',
    radius: 16,
    glassBlur: 16,
    previewKind: 'cosmic-top',
    palette: {
      bg: '#060514',
      bgSec: '#0c0b24',
      surface: '#131233',
      text: '#f5f3ff',
      muted: '#a5b4fc',
      accent: '#818cf8',
      border: '#272459',
    },
  },
  {
    id: 'nebula-glass-dock',
    name: 'Nebula Glass Dock',
    category: 'Dark Glass',
    tagline: 'Minimalist centered clock + search paired with a magnifying macOS bottom dock.',
    navMode: 'dock',
    homeLayout: 'normal',
    radius: 18,
    glassBlur: 18,
    previewKind: 'macos-dock',
    palette: {
      bg: '#080512',
      bgSec: '#100a21',
      surface: '#17102e',
      text: '#faf5ff',
      muted: '#c4b5fd',
      accent: '#c084fc',
      border: '#2d2054',
    },
  },
  {
    id: 'doge-browser-first',
    name: 'Doge Browser-First',
    category: 'Browser & Workspace',
    tagline: 'Classic Chrome-style top tab strip, bookmark ribbon beneath chrome, and wide omnibox.',
    navMode: 'top',
    homeLayout: 'split',
    radius: 10,
    glassBlur: 12,
    previewKind: 'chrome-bookmarks',
    palette: {
      bg: '#0c1018',
      bgSec: '#131a27',
      surface: '#182132',
      text: '#f8fafc',
      muted: '#94a3b8',
      accent: '#60a5fa',
      border: '#26344d',
    },
  },
  {
    id: 'lucide-sleek-split',
    name: 'Lucide Sleek Split',
    category: 'Minimal',
    tagline: 'Crisp monochrome dark UI, compact left icon rail, and floating dual card grid.',
    navMode: 'compact-left',
    homeLayout: 'side',
    radius: 12,
    glassBlur: 12,
    previewKind: 'compact-split',
    palette: {
      bg: '#09090b',
      bgSec: '#101014',
      surface: '#16161b',
      text: '#fafafa',
      muted: '#a1a1aa',
      accent: '#e4e4e7',
      border: '#27272a',
    },
  },
  {
    id: 'fern-nature-glass',
    name: 'Fern Nature Glass',
    category: 'Dark Glass',
    tagline: 'Deep emerald dark glass, soft organic corners, and right-side quick-action rail.',
    navMode: 'right',
    homeLayout: 'split',
    radius: 18,
    glassBlur: 16,
    previewKind: 'right-organic',
    palette: {
      bg: '#04100b',
      bgSec: '#071b13',
      surface: '#0b261b',
      text: '#ecfdf5',
      muted: '#86efac',
      accent: '#34d399',
      border: '#17402e',
    },
  },
  {
    id: 'pyrus-neon-cyber',
    name: 'Pyrus Neon Cyber',
    category: 'Cosmic & Cyber',
    tagline: 'High-contrast cyber grid, glowing neon borders, angled sci-fi tabs, and telemetry strip.',
    navMode: 'top',
    homeLayout: 'split',
    radius: 6,
    glassBlur: 12,
    previewKind: 'cyber-angled',
    palette: {
      bg: '#07030a',
      bgSec: '#110618',
      surface: '#180a22',
      text: '#fdf4ff',
      muted: '#f0abfc',
      accent: '#f43f5e',
      border: '#4c1238',
    },
  },
  {
    id: 'rammerhead-classic',
    name: 'Rammerhead Classic Retro',
    category: 'Browser & Workspace',
    tagline: 'Lightweight classic proxy bar with crisp rectangular URL input and fast text shortcuts.',
    navMode: 'top',
    homeLayout: 'normal',
    radius: 4,
    glassBlur: 0,
    previewKind: 'retro-bar',
    palette: {
      bg: '#0f172a',
      bgSec: '#172236',
      surface: '#1e293b',
      text: '#f8fafc',
      muted: '#94a3b8',
      accent: '#38bdf8',
      border: '#334155',
    },
  },
  {
    id: 'utopia-futuristic',
    name: 'Utopia Futuristic',
    category: 'Cosmic & Cyber',
    tagline: 'Wide glassmorphic command bar, giant digital clock hero, and bottom pill switcher.',
    navMode: 'dock',
    homeLayout: 'normal',
    radius: 16,
    glassBlur: 18,
    previewKind: 'utopia-clock',
    palette: {
      bg: '#040914',
      bgSec: '#081224',
      surface: '#0c1b33',
      text: '#f0f9ff',
      muted: '#7dd3fc',
      accent: '#22d3ee',
      border: '#163554',
    },
  },
  {
    id: 'shuttle-space',
    name: 'Shuttle Space',
    category: 'Cosmic & Cyber',
    tagline: 'Deep midnight space theme with dual-pill search bar and top-right utility drawer.',
    navMode: 'hidden-min',
    homeLayout: 'normal',
    radius: 14,
    glassBlur: 16,
    previewKind: 'shuttle-dual',
    palette: {
      bg: '#04050e',
      bgSec: '#090c1c',
      surface: '#0f142b',
      text: '#eef2ff',
      muted: '#a5b4fc',
      accent: '#a78bfa',
      border: '#252952',
    },
  },
  {
    id: 'shadow-stealth',
    name: 'Shadow Stealth',
    category: 'Stealth',
    tagline: 'Ultra-dark matte charcoal chrome with front-and-center Instant Cloak and Boss Doc.',
    navMode: 'compact-left',
    homeLayout: 'minimal',
    radius: 8,
    glassBlur: 6,
    previewKind: 'shadow-cloak',
    palette: {
      bg: '#09090b',
      bgSec: '#0f0f12',
      surface: '#151519',
      text: '#e4e4e7',
      muted: '#71717a',
      accent: '#d4d4d8',
      border: '#24242b',
    },
  },
  {
    id: 'arc-vertical',
    name: 'Arc Vertical Workspace',
    category: 'Browser & Workspace',
    tagline: 'Vertical sidebar stack with pinned favorite tiles, live synced open tabs, and clean frame.',
    navMode: 'left',
    homeLayout: 'split',
    radius: 14,
    glassBlur: 16,
    previewKind: 'arc-tabs',
    palette: {
      bg: '#0b0c14',
      bgSec: '#111320',
      surface: '#171a2b',
      text: '#f8fafc',
      muted: '#94a3b8',
      accent: '#fb7185',
      border: '#262b45',
    },
  },
  {
    id: 'studyhub-academic',
    name: 'StudyHub Academic Stealth',
    category: 'Stealth',
    tagline: 'Clean study-portal layout with built-in Pomodoro timer and quick scratchpad homepage.',
    navMode: 'top',
    homeLayout: 'normal',
    radius: 10,
    glassBlur: 10,
    previewKind: 'studyhub-portal',
    palette: {
      bg: '#0d1117',
      bgSec: '#151b23',
      surface: '#1b222c',
      text: '#f0f6fc',
      muted: '#8b949e',
      accent: '#f59e0b',
      border: '#30363d',
    },
  },
  {
    id: 'google-stealth',
    name: 'Google Search Stealth',
    category: 'Stealth',
    tagline: 'Disguised search-engine homepage with classic search buttons and stealth app menu.',
    navMode: 'hidden-min',
    homeLayout: 'normal',
    radius: 24,
    glassBlur: 10,
    previewKind: 'google-search',
    palette: {
      bg: '#202124',
      bgSec: '#171717',
      surface: '#303134',
      text: '#e8eaed',
      muted: '#9aa0a6',
      accent: '#8ab4f8',
      border: '#3c4043',
    },
  },
];

export const PROXY_UI_SHELL_CATEGORIES = [
  'Dark Glass',
  'Minimal',
  'Browser & Workspace',
  'Cosmic & Cyber',
  'Stealth',
] as const;

export function resolveProxyUiShellById(id: string | undefined | null): ProxyUiShellPreset {
  const clean = String(id || '').trim();
  return PROXY_UI_SHELLS.find((s) => s.id === clean) || PROXY_UI_SHELLS[0];
}

export function pickRandomProxyUiShell(excludeId?: string | null): ProxyUiShellPreset {
  const pool = excludeId ? PROXY_UI_SHELLS.filter((s) => s.id !== excludeId) : PROXY_UI_SHELLS;
  const list = pool.length ? pool : PROXY_UI_SHELLS;
  return list[Math.floor(Math.random() * list.length)];
}
