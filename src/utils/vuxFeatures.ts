export interface VuxSharePayload {
  presetId?: string;
  customAccent?: string | null;
  animBgId?: string;
  dynBgId?: string;
  fontId?: string;
  layoutId?: string;
  cursorTrail?: string;
  customCss?: string;
}

export interface VuxChatChannel {
  id: 'general' | 'games' | 'movies' | 'links-and-themes';
  name: string;
  topic: string;
}

export interface VuxChatMessage {
  id: string;
  channelId: VuxChatChannel['id'];
  author: string;
  avatarColor: string;
  text: string;
  timestamp: number;
  replyToAuthor?: string;
  replyToSnippet?: string;
  reactions: Record<string, number>;
}

export interface VuxUserStats {
  streakDays: number;
  lastVisitDate: string;
  tabsOpened: number;
  gamesLaunched: number;
  themesTried: number;
  messagesSent: number;
  tracksPlayed: number;
}

export interface VuxBadgeDef {
  id: string;
  name: string;
  description: string;
  check: (stats: VuxUserStats) => boolean;
}

export const VUX_CHAT_CHANNELS: readonly VuxChatChannel[] = [
  { id: 'general', name: 'general', topic: 'Hangout, chill & share Vux tips' },
  { id: 'games', name: 'games', topic: 'Discuss gn-math, Seraph high scores & co-op links' },
  { id: 'movies', name: 'movies', topic: 'Cinema watchlists, embeds & show recommendations' },
  { id: 'links-and-themes', name: 'links-and-themes', topic: 'Share VUX1 theme codes & proxy bookmarks' },
];

export const VUX_BADGE_DEFS: readonly VuxBadgeDef[] = [
  { id: 'first-launch', name: 'First Launch', description: 'Opened the isolated Vux workspace', check: () => true },
  { id: 'tab-explorer', name: 'Tab Explorer', description: 'Opened 5+ proxy tabs', check: (s) => s.tabsOpened >= 5 },
  { id: 'arcade-regular', name: 'Arcade Regular', description: 'Launched 3+ games', check: (s) => s.gamesLaunched >= 3 },
  { id: 'style-architect', name: 'Style Architect', description: 'Tried 3+ themes or backgrounds', check: (s) => s.themesTried >= 3 },
  { id: 'chatterbox', name: 'Chatterbox', description: 'Sent 3+ messages in Vux Chat', check: (s) => s.messagesSent >= 3 },
  { id: 'audiophile', name: 'Audiophile', description: 'Played music in StudyHub MP3 Player', check: (s) => s.tracksPlayed >= 1 },
  { id: 'streak-3', name: '3-Day Streak', description: 'Visited Vux 3 days in a row', check: (s) => s.streakDays >= 3 },
  { id: 'power-user', name: 'Vux Power User', description: '10+ combined tabs & games launched', check: (s) => s.tabsOpened + s.gamesLaunched >= 10 },
];

export function encodeVuxShareCode(payload: VuxSharePayload): string {
  const clean: VuxSharePayload = {
    presetId: payload.presetId || 'coral-default',
    customAccent: payload.customAccent || null,
    animBgId: payload.animBgId || 'off',
    dynBgId: payload.dynBgId || 'off',
    fontId: payload.fontId || 'plus-jakarta-sans',
    layoutId: payload.layoutId || 'left-collapsible-default',
    cursorTrail: payload.cursorTrail || 'off',
    customCss: String(payload.customCss || '').slice(0, 1800),
  };
  const json = JSON.stringify(clean);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) {
    bin += String.fromCharCode(bytes[i]);
  }
  const b64 = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  return `VUX1:${b64}`;
}

export function decodeVuxShareCode(code: string | null | undefined): VuxSharePayload | null {
  const raw = String(code || '').trim();
  if (!raw.startsWith('VUX1:')) return null;
  const b64Part = raw.slice(5).replace(/-/g, '+').replace(/_/g, '/');
  if (!b64Part) return null;
  try {
    const padded = b64Part + '='.repeat((4 - (b64Part.length % 4)) % 4);
    const bin = atob(padded);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) {
      bytes[i] = bin.charCodeAt(i);
    }
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return null;
    return {
      presetId: typeof parsed.presetId === 'string' ? parsed.presetId : undefined,
      customAccent: typeof parsed.customAccent === 'string' ? parsed.customAccent : null,
      animBgId: typeof parsed.animBgId === 'string' ? parsed.animBgId : undefined,
      dynBgId: typeof parsed.dynBgId === 'string' ? parsed.dynBgId : undefined,
      fontId: typeof parsed.fontId === 'string' ? parsed.fontId : undefined,
      layoutId: typeof parsed.layoutId === 'string' ? parsed.layoutId : undefined,
      cursorTrail: typeof parsed.cursorTrail === 'string' ? parsed.cursorTrail : undefined,
      customCss: typeof parsed.customCss === 'string' ? parsed.customCss.slice(0, 1800) : '',
    };
  } catch {
    return null;
  }
}

export function sanitizeChatText(raw: string | null | undefined): string {
  return String(raw || '').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, 500);
}

export function getInitialVuxChatMessages(nowMs: number = Date.now()): VuxChatMessage[] {
  return [
    {
      id: 'seed-gen-1',
      channelId: 'general',
      author: 'VuxBot',
      avatarColor: '#ff5c7c',
      text: 'Welcome to #general! Messages sync live across your open Vux tabs. Press Ctrl+K anytime for instant search.',
      timestamp: nowMs - 420000,
      reactions: { '👋': 4, '🔥': 3 },
    },
    {
      id: 'seed-gen-2',
      channelId: 'general',
      author: 'Nova',
      avatarColor: '#38bdf8',
      text: 'Try picking a Cursive & Calligraphy font or turning on Cursor Trails in Studio Settings — looks awesome over the Nebula canvas.',
      timestamp: nowMs - 180000,
      reactions: { '❤️': 2 },
    },
    {
      id: 'seed-games-1',
      channelId: 'games',
      author: 'Kai',
      avatarColor: '#34d399',
      text: 'Seraph + gn-math catalogs are both loaded. You can pop any game into the PiP mini-window while chatting here!',
      timestamp: nowMs - 300000,
      reactions: { '🎮': 5 },
    },
    {
      id: 'seed-movies-1',
      channelId: 'movies',
      author: 'Elena',
      avatarColor: '#a855f7',
      text: 'Internet Archive full public-domain classics play right inside the Cinema Theater player.',
      timestamp: nowMs - 240000,
      reactions: { '👍': 3 },
    },
    {
      id: 'seed-themes-1',
      channelId: 'links-and-themes',
      author: 'Milo',
      avatarColor: '#f59e0b',
      text: 'Drop your exported VUX1:... theme codes or favorite Speed-Dial links here to back them up.',
      timestamp: nowMs - 120000,
      reactions: { '🔥': 2 },
    },
  ];
}

export function updateDailyStreak(stats: VuxUserStats, todayIso: string): VuxUserStats {
  const prev = stats.lastVisitDate;
  if (prev === todayIso) return stats;
  let nextStreak = 1;
  if (prev) {
    const prevMs = Date.parse(`${prev}T00:00:00Z`);
    const curMs = Date.parse(`${todayIso}T00:00:00Z`);
    if (Number.isFinite(prevMs) && Number.isFinite(curMs)) {
      const diffDays = Math.round((curMs - prevMs) / 86400000);
      if (diffDays === 1) nextStreak = Math.max(1, stats.streakDays + 1);
    }
  }
  return {
    ...stats,
    streakDays: nextStreak,
    lastVisitDate: todayIso,
  };
}

export function evaluateVuxBadges(stats: VuxUserStats): string[] {
  return VUX_BADGE_DEFS.filter((b) => b.check(stats)).map((b) => b.id);
}

// ============================================================================
// Discord-Style Social System: #0001 Sequential Tags, Avatars, Borders & Mod
// ============================================================================

export type VuxUserStatus = 'online' | 'idle' | 'dnd' | 'gaming';

export interface VuxUserStatusMeta {
  id: VuxUserStatus;
  label: string;
  color: string;
}

export const USER_STATUS_OPTIONS: readonly VuxUserStatusMeta[] = [
  { id: 'online', label: 'Online', color: '#22c55e' },
  { id: 'idle', label: 'Idle', color: '#f59e0b' },
  { id: 'dnd', label: 'Do Not Disturb', color: '#ef4444' },
  { id: 'gaming', label: 'Gaming', color: '#a855f7' },
];

export type VuxAvatarBorderStyle =
  | 'none'
  | 'neon-pulse'
  | 'prismatic'
  | 'owner-gold'
  | 'cyber-scan';

export const AVATAR_BORDER_STYLES: readonly { id: VuxAvatarBorderStyle; label: string }[] = [
  { id: 'none', label: 'Clean Ring' },
  { id: 'neon-pulse', label: 'Neon Pulse' },
  { id: 'prismatic', label: 'Prismatic Gradient' },
  { id: 'owner-gold', label: 'Crown Gold' },
  { id: 'cyber-scan', label: 'Cyber Holo' },
];

export interface VuxAvatarPreset {
  id: string;
  label: string;
  gradient: string;
  glyphPath: string;
}

const AVATAR_GLYPHS = [
  'M18 8l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8L18 8z',
  'M18 9a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 4a3 3 0 1 1 0 6 3 3 0 0 1 0-6z',
  'M10 14h16l-2 10H12l-2-10zm4-4l4 4 4-4',
  'M18 8c5.5 0 10 4.5 10 10s-4.5 10-10 10S8 23.5 8 18 12.5 8 18 8zm-3 8h2v4h-2v-4zm4 0h2v4h-2v-4z',
  'M11 23V13l7-4 7 4v10l-7 4-7-4z',
  'M19 8l-7 10h5l-2 10 9-12h-5l0-8z',
  'M10 18a8 8 0 0 1 16 0c0 4-3 7-8 7s-8-3-8-7zm5-2h2m2 0h2',
  'M12 10h12v10a6 6 0 0 1-12 0V10zm4 4h4',
];

const AVATAR_GRADIENTS = [
  ['Coral Spark', 'linear-gradient(135deg,#ff5c7c,#a855f7)'],
  ['Cobalt Pulse', 'linear-gradient(135deg,#38bdf8,#4f46e5)'],
  ['Emerald Mint', 'linear-gradient(135deg,#10b981,#06b6d4)'],
  ['Solar Flare', 'linear-gradient(135deg,#f59e0b,#ef4444)'],
  ['Royal Crown', 'linear-gradient(135deg,#fbbf24,#f97316)'],
  ['Cyber Magenta', 'linear-gradient(135deg,#ec4899,#6366f1)'],
  ['Frost Cyan', 'linear-gradient(135deg,#22d3ee,#0284c7)'],
  ['Obsidian Pearl', 'linear-gradient(135deg,#3f3f46,#18181b)'],
  ['Violet Haze', 'linear-gradient(135deg,#8b5cf6,#d946ef)'],
  ['Matcha Jade', 'linear-gradient(135deg,#22c55e,#15803d)'],
  ['Sunset Peach', 'linear-gradient(135deg,#fb7185,#fb923c)'],
  ['Deep Ocean', 'linear-gradient(135deg,#0ea5e9,#1e3a8a)'],
  ['Crimson Edge', 'linear-gradient(135deg,#dc2626,#7f1d1d)'],
  ['Aurora Borealis', 'linear-gradient(135deg,#34d399,#6366f1)'],
  ['Electric Lime', 'linear-gradient(135deg,#84cc16,#0d9488)'],
  ['Velvet Plum', 'linear-gradient(135deg,#9333ea,#4c1d95)'],
] as const;

export const AVATAR_PRESETS: readonly VuxAvatarPreset[] = Array.from({ length: 32 }, (_, idx) => {
  const [name, gradient] = AVATAR_GRADIENTS[idx % AVATAR_GRADIENTS.length];
  const glyphPath = AVATAR_GLYPHS[idx % AVATAR_GLYPHS.length];
  return {
    id: `preset-${idx + 1}`,
    label: `${name} ${Math.floor(idx / AVATAR_GRADIENTS.length) + 1}`,
    gradient,
    glyphPath,
  };
});

export interface VuxCallSoundboardDef {
  id: 'airhorn' | 'vine-boom' | 'applause' | 'bruh';
  label: string;
}

export const CALL_SOUNDBOARD_SOUNDS: readonly VuxCallSoundboardDef[] = [
  { id: 'airhorn', label: 'Airhorn' },
  { id: 'vine-boom', label: 'Vine Boom' },
  { id: 'applause', label: 'Applause' },
  { id: 'bruh', label: 'Bruh' },
];

export function formatSequentialTag(num: number): string {
  const clamped = Math.max(1, Math.min(99999, Math.floor(Number(num) || 1)));
  return `#${String(clamped).padStart(4, '0')}`;
}

export function parseSequentialTag(raw: unknown): number | null {
  const match = String(raw || '').trim().match(/^#?(\d{1,5})$/);
  if (!match) return null;
  const val = Number(match[1]);
  return Number.isFinite(val) && val >= 1 ? val : null;
}

export function hashOwnerPinSync(pin: string, salt: string = 'vux-owner-0001'): string {
  const input = `${salt}::${String(pin || '').trim()}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i += 1) {
    const c = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ (c + i * 17), 0x85ebca6b) >>> 0;
  }
  return `${h1.toString(16).padStart(8, '0')}${h2.toString(16).padStart(8, '0')}`;
}

export function createOwnerModSignature(
  targetTag: string,
  action: 'ban' | 'unban' | 'mute' | 'unmute' | 'claim',
  ts: number,
  pinHash: string
): string {
  return hashOwnerPinSync(`${targetTag}|${action}|${ts}|${pinHash}`, 'vux-mod-sig-v1');
}

export function verifyOwnerModSignature(
  targetTag: string,
  action: 'ban' | 'unban' | 'mute' | 'unmute' | 'claim',
  ts: number,
  sig: string,
  expectedPinHash: string
): boolean {
  if (!expectedPinHash || !sig) return false;
  return createOwnerModSignature(targetTag, action, ts, expectedPinHash) === sig;
}

