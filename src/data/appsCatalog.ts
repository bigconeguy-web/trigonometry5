export type AppCategory =
  | 'All'
  | 'Creative & 3D'
  | 'Emulators & Engines'
  | 'Dev & Tools'
  | 'Social & Media';

export const APP_CATEGORIES: readonly AppCategory[] = [
  'All',
  'Creative & 3D',
  'Emulators & Engines',
  'Dev & Tools',
  'Social & Media',
];

export interface WebAppEntry {
  id: string;
  name: string;
  category: Exclude<AppCategory, 'All'>;
  url: string;
  proxyMode: 'scramjet' | 'direct';
  description: string;
  gradient: string;
  iconSvg: string;
}

export const APPS_CATALOG: readonly WebAppEntry[] = [
  // ============================================================================
  // 21 Core Truffled-Style Web Apps
  // ============================================================================
  {
    id: 'aerogel',
    name: 'Aerogel',
    category: 'Dev & Tools',
    url: 'https://webvm.io/',
    proxyMode: 'scramjet',
    description: 'WebAssembly Linux sandbox & airy cloud workspace',
    gradient: 'linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M18 6C11.4 6 6 11.4 6 18s5.4 12 12 12 12-5.4 12-12" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="18" cy="18" r="5" fill="#fff" fill-opacity="0.9"/><circle cx="27" cy="9" r="3" fill="#e0f2fe"/></svg>',
  },
  {
    id: 'auk',
    name: 'Auk',
    category: 'Creative & 3D',
    url: 'https://www.piskelapp.com/p/create/sprite',
    proxyMode: 'scramjet',
    description: 'Sprite, pixel art & animated frame studio',
    gradient: 'linear-gradient(135deg, #1e293b 0%, #475569 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M11 26c0-8 4-15 9-17 2 0 4 2 5 5l4 2-4 2c-1 4-4 8-8 8h-6z" fill="#fff"/><circle cx="20.5" cy="13.5" r="1.4" fill="#0f172a"/><path d="M25 14l4 1.5-4 1.5z" fill="#f59e0b"/></svg>',
  },
  {
    id: 'blossom-petal',
    name: 'Blossom / Petal',
    category: 'Creative & 3D',
    url: 'https://weavesilk.com/',
    proxyMode: 'direct',
    description: 'Generative ambient silk & luminous petal canvas',
    gradient: 'linear-gradient(135deg, #ec4899 0%, #f43f5e 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M18 7c3 4 3 8 0 11-3-3-3-7 0-11zM18 29c-3-4-3-8 0-11 3 3 3 7 0 11zM7 18c4-3 8-3 11 0-3 3-7 3-11 0zM29 18c-4 3-8 3-11 0 3-3 7-3 11 0z" fill="#fff" fill-opacity="0.92"/><circle cx="18" cy="18" r="2.6" fill="#fde047"/></svg>',
  },
  {
    id: 'blender',
    name: 'Blender',
    category: 'Creative & 3D',
    url: 'https://threejs.org/editor/',
    proxyMode: 'direct',
    description: '3D viewport, mesh modeling & scene graph editor',
    gradient: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><circle cx="19" cy="20" r="8.5" stroke="#fff" stroke-width="2.6"/><circle cx="19" cy="20" r="3.4" fill="#38bdf8" stroke="#fff" stroke-width="1.6"/><path d="M15 9l10 7M8 20h4M13 13l3 2" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>',
  },
  {
    id: 'geektyper-matrix',
    name: 'GeekTyper / Matrix Eye',
    category: 'Dev & Tools',
    url: 'https://geektyper.com/',
    proxyMode: 'scramjet',
    description: 'Cyber terminal simulator & real-time telemetry HUD',
    gradient: 'linear-gradient(135deg, #065f46 0%, #10b981 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M5 18s5-8 13-8 13 8 13 8-5 8-13 8-13-8-13-8z" stroke="#ecfdf5" stroke-width="2.2"/><circle cx="18" cy="18" r="4.2" fill="#34d399" stroke="#ecfdf5" stroke-width="1.6"/><circle cx="18" cy="18" r="1.6" fill="#022c22"/></svg>',
  },
  {
    id: 'dolphin',
    name: 'Dolphin',
    category: 'Emulators & Engines',
    url: 'https://dolphin-emu.org/',
    proxyMode: 'scramjet',
    description: 'GameCube & Wii emulator portal & compatibility hub',
    gradient: 'linear-gradient(135deg, #0284c7 0%, #2563eb 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M8 22c2-7 8-12 15-11 2 .3 4 1.5 5 3-3 .5-5 1.8-6.5 3.5C19 20.5 16 22 12 22c-1.5 0-2.8 0-4 0z" fill="#fff"/><path d="M16 11l2-4 2.5 4.2" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  },
  {
    id: 'eden',
    name: 'Eden',
    category: 'Emulators & Engines',
    url: 'https://www.retrogames.cc/',
    proxyMode: 'scramjet',
    description: 'Console ROM arcade & multi-system web launcher',
    gradient: 'linear-gradient(135deg, #16a34a 0%, #0d9488 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M18 7c6 3 10 8 10 14a10 10 0 1 1-20 0c0-6 4-11 10-14z" stroke="#fff" stroke-width="2.2" fill="#fff" fill-opacity="0.16"/><path d="M18 11v15M18 19l5-4M18 22l-5-4" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>',
  },
  {
    id: 'blob-fluffle',
    name: 'Blob / Fluffle',
    category: 'Creative & 3D',
    url: 'https://artsandculture.google.com/experiment/blob-opera/AAHWrq360NcGbw',
    proxyMode: 'scramjet',
    description: 'Interactive harmonic voice & squishy synth blobs',
    gradient: 'linear-gradient(135deg, #f43f5e 0%, #a855f7 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M10 25c-1-7 2-15 8-15s9 8 8 15c-.8 3-4 4-8 4s-7.2-1-8-4z" fill="#fff"/><circle cx="15" cy="18" r="1.5" fill="#18181b"/><circle cx="21" cy="18" r="1.5" fill="#18181b"/><ellipse cx="18" cy="22.5" rx="2.2" ry="1.8" fill="#18181b"/></svg>',
  },
  {
    id: 'retroarch-web',
    name: 'RetroArch Web',
    category: 'Emulators & Engines',
    url: 'https://web.libretro.com/',
    proxyMode: 'scramjet',
    description: 'Official Libretro multi-core WebAssembly emulator',
    gradient: 'linear-gradient(135deg, #334155 0%, #0f172a 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M9 14h4v-3h2v3h6v-3h2v3h4l2 8h-3l-1-3h-2v3h-2v-3h-6v3h-2v-3H11l-1 3H7l2-8z" fill="#fff"/><rect x="13" y="16" width="2" height="2" fill="#0f172a"/><rect x="21" y="16" width="2" height="2" fill="#0f172a"/></svg>',
  },
  {
    id: 'firefox-mini-browser',
    name: 'Firefox / Mini Browser',
    category: 'Social & Media',
    url: 'https://start.duckduckgo.com/',
    proxyMode: 'scramjet',
    description: 'Private sandboxed mini browser window inside Vux',
    gradient: 'linear-gradient(135deg, #f97316 0%, #7c3aed 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="10" fill="#38bdf8" fill-opacity="0.35" stroke="#fff" stroke-width="2.2"/><path d="M25 11c2.5 2.5 3.5 6.5 2 10.5-1.6 4.2-6 6.8-10.5 6.3-5.2-.5-9-5-8.5-10.2.3-3.2 2-6 4.5-7.6-1 2.2-.8 4.8.7 6.5 1.8 2 5 2 6.8 0 1.3-1.5 1.4-3.8.3-5.4 1.6-.6 3.3-.5 4.7.1z" fill="#fff" fill-opacity="0.92"/></svg>',
  },
  {
    id: 'godot-engine',
    name: 'Godot Engine',
    category: 'Emulators & Engines',
    url: 'https://editor.godotengine.org/releases/latest/',
    proxyMode: 'scramjet',
    description: 'Full 2D & 3D open-source game engine running in Wasm',
    gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M9 13l3-4 3 2 3-2 3 2 3-2 3 4v10c0 4-4 7-9 7s-9-3-9-7V13z" fill="#fff"/><circle cx="14" cy="19" r="2.1" fill="#1d4ed8"/><circle cx="22" cy="19" r="2.1" fill="#1d4ed8"/><path d="M13 24h10" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round"/></svg>',
  },
  {
    id: 'kleki-ibispaint',
    name: 'Kleki / ibisPaint Web',
    category: 'Creative & 3D',
    url: 'https://kleki.com/',
    proxyMode: 'direct',
    description: 'Layered digital painting, brushes & blend modes',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #6366f1 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M24.5 8.5l3 3-12 12-4 1 1-4 12-12z" fill="#fff"/><path d="M9 26c2 0 3.5 1 3.5 2.5S11 30 8.5 30c-1.5 0-2.5-.8-2.5-1.5 1.5 0 2-1.2 3-2.5z" fill="#e0f2fe"/></svg>',
  },
  {
    id: 'n64-web',
    name: 'N64 Web',
    category: 'Emulators & Engines',
    url: 'https://www.neilb.net/n64wasm/',
    proxyMode: 'scramjet',
    description: 'Nintendo 64 WebAssembly emulator with save states',
    gradient: 'linear-gradient(135deg, #2563eb 0%, #dc2626 55%, #eab308 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M9 26V10l5 7v9H9zm13 0v-9l5-7v16h-5zm-8-9l4-5 4 5v9l-4-4-4 4v-9z" fill="#fff"/></svg>',
  },
  {
    id: 'soundboard',
    name: 'Soundboard (!)',
    category: 'Social & Media',
    url: 'https://www.myinstants.com/en/index/us/',
    proxyMode: 'scramjet',
    description: 'Instant SFX, reaction buttons & viral soundboard clips',
    gradient: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><rect x="15.5" y="7" width="5" height="14" rx="2.5" fill="#fff"/><circle cx="18" cy="26.5" r="2.7" fill="#fff"/></svg>',
  },
  {
    id: 'protozoa',
    name: 'Protozoa',
    category: 'Creative & 3D',
    url: 'https://sandspiel.club/',
    proxyMode: 'direct',
    description: 'Cellular falling-sand, elements & physics playground',
    gradient: 'linear-gradient(135deg, #14b8a6 0%, #84cc16 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M12 10c5-3 12-1 15 4s1 12-5 14-13-1-14-7 0-8 4-11z" stroke="#fff" stroke-width="2.2" fill="#fff" fill-opacity="0.2"/><circle cx="16" cy="17" r="3" fill="#fff"/><circle cx="22" cy="21" r="1.8" fill="#fef08a"/></svg>',
  },
  {
    id: 'ruffle',
    name: 'Ruffle',
    category: 'Emulators & Engines',
    url: 'https://ruffle.rs/demo/',
    proxyMode: 'scramjet',
    description: 'Rust/Wasm Flash Player emulator for SWF classics',
    gradient: 'linear-gradient(135deg, #ea580c 0%, #facc15 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="10.5" fill="#18181b" fill-opacity="0.35" stroke="#fff" stroke-width="2.2"/><path d="M20 10l-7 9h5l-2 7 7-9h-5l2-7z" fill="#fff"/></svg>',
  },
  {
    id: 'nautilus-compass',
    name: 'Nautilus / Compass',
    category: 'Dev & Tools',
    url: 'https://earth.nullschool.net/',
    proxyMode: 'direct',
    description: 'Interactive global wind, ocean & weather visualizer',
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #1e3a8a 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="10.5" stroke="#fff" stroke-width="2.2"/><path d="M22.5 13.5l-3 7-7 3 3-7 7-3z" fill="#fff"/></svg>',
  },
  {
    id: 'tiermaker',
    name: 'TierMaker',
    category: 'Social & Media',
    url: 'https://tiermaker.com/',
    proxyMode: 'scramjet',
    description: 'Custom S-to-F tier list builder & image ranker',
    gradient: 'linear-gradient(135deg, #dc2626 0%, #f97316 55%, #facc15 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><rect x="7" y="9" width="22" height="5" rx="1.5" fill="#fff"/><rect x="7" y="15.5" width="17" height="5" rx="1.5" fill="#fff" fill-opacity="0.82"/><rect x="7" y="22" width="12" height="5" rx="1.5" fill="#fff" fill-opacity="0.65"/></svg>',
  },
  {
    id: 'vim-wasm',
    name: 'Vim.wasm',
    category: 'Dev & Tools',
    url: 'https://rhysd.github.io/vim.wasm/',
    proxyMode: 'scramjet',
    description: 'Authentic Neovim/Vim modal editor compiled to Wasm',
    gradient: 'linear-gradient(135deg, #15803d 0%, #22c55e 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M18 6l12 12-12 12L6 18 18 6z" stroke="#fff" stroke-width="2" fill="#fff" fill-opacity="0.16"/><path d="M12 13l5 12 7-12h-3.5L17 20l-2-7h-3z" fill="#fff"/></svg>',
  },
  {
    id: 'vita3k-web',
    name: 'Vita3K Web',
    category: 'Emulators & Engines',
    url: 'https://vita3k.org/',
    proxyMode: 'scramjet',
    description: 'PlayStation Vita emulator hub, builds & compatibility',
    gradient: 'linear-gradient(135deg, #1d4ed8 0%, #312e81 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><rect x="6" y="12" width="24" height="12" rx="6" stroke="#fff" stroke-width="2.2"/><rect x="12" y="14.5" width="12" height="7" rx="1.5" fill="#fff" fill-opacity="0.3"/><circle cx="9.5" cy="18" r="1.4" fill="#fff"/><circle cx="26.5" cy="18" r="1.4" fill="#fff"/></svg>',
  },
  {
    id: 'vox',
    name: 'VOX',
    category: 'Creative & 3D',
    url: 'https://threejs.org/examples/webgl_interactive_voxelpainter.html',
    proxyMode: 'direct',
    description: '3D voxel builder, cube sculpting & block canvas',
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M18 7l10 5.5v11L18 29 8 23.5v-11L18 7z" stroke="#fff" stroke-width="2.2" fill="#fff" fill-opacity="0.18"/><path d="M8 12.5L18 18l10-5.5M18 18v11" stroke="#fff" stroke-width="2"/></svg>',
  },

  // ============================================================================
  // 10 Additional Power Web Apps (Creative, Dev, Social, Music & Math)
  // ============================================================================
  {
    id: 'photopea',
    name: 'Photopea',
    category: 'Creative & 3D',
    url: 'https://www.photopea.com/',
    proxyMode: 'direct',
    description: 'Pro PSD, XCF, Sketch & raster photo editor in browser',
    gradient: 'linear-gradient(135deg, #0d9488 0%, #065f46 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M12 26V10h7.5a5.5 5.5 0 0 1 0 11H12" stroke="#fff" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="25" cy="24" r="3" fill="#5eead4"/></svg>',
  },
  {
    id: 'vscode-web',
    name: 'VS Code Web',
    category: 'Dev & Tools',
    url: 'https://vscode.dev/',
    proxyMode: 'scramjet',
    description: 'Microsoft Visual Studio Code IDE & GitHub workspace',
    gradient: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M25 7l4 2v18l-4 2-12-10-4.5 3.5-2.5-1.5 5.5-4L6 13l2.5-1.5L13 15 25 7z" fill="#fff"/></svg>',
  },
  {
    id: 'figma-web',
    name: 'Figma Web',
    category: 'Creative & 3D',
    url: 'https://www.figma.com/',
    proxyMode: 'scramjet',
    description: 'Collaborative vector UI design & prototyping studio',
    gradient: 'linear-gradient(135deg, #18181b 0%, #3f3f46 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><rect x="11" y="7" width="7" height="7" rx="3.5" fill="#f43f5e"/><rect x="18" y="7" width="7" height="7" rx="3.5" fill="#fb923c"/><rect x="11" y="14" width="7" height="7" rx="3.5" fill="#a855f7"/><circle cx="21.5" cy="17.5" r="3.5" fill="#38bdf8"/><path d="M11 24.5a3.5 3.5 0 0 1 7 0v0a3.5 3.5 0 0 1-7 0z" fill="#22c55e"/></svg>',
  },
  {
    id: 'excalidraw',
    name: 'Excalidraw',
    category: 'Creative & 3D',
    url: 'https://excalidraw.com/',
    proxyMode: 'direct',
    description: 'Hand-drawn virtual whiteboard & architecture diagrams',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><rect x="8" y="9" width="12" height="10" rx="2" stroke="#fff" stroke-width="2.2"/><circle cx="23" cy="22" r="5.5" stroke="#fde047" stroke-width="2.2"/><path d="M11 26l6-6" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
  },
  {
    id: 'codepen',
    name: 'CodePen',
    category: 'Dev & Tools',
    url: 'https://codepen.io/pen/',
    proxyMode: 'scramjet',
    description: 'Live HTML, CSS & JS front-end coding playground',
    gradient: 'linear-gradient(135deg, #27272a 0%, #09090b 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M18 7l10 6.5v9L18 29 8 22.5v-9L18 7z" stroke="#fff" stroke-width="2.2"/><path d="M8 13.5L18 20l10-6.5M8 22.5L18 16l10 6.5M18 7v9M18 20v9" stroke="#fff" stroke-width="1.8"/></svg>',
  },
  {
    id: 'bandlab-soundtrap',
    name: 'Soundtrap / BandLab',
    category: 'Social & Media',
    url: 'https://www.bandlab.com/',
    proxyMode: 'scramjet',
    description: 'Cloud DAW beatmaker, multitrack & vocal mixer',
    gradient: 'linear-gradient(135deg, #ef4444 0%, #f97316 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M10 21v-6M14 25V11M18 27V9M22 24V12M26 20v-4" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
  },
  {
    id: 'discord-web',
    name: 'Discord Web',
    category: 'Social & Media',
    url: 'https://discord.com/app',
    proxyMode: 'scramjet',
    description: 'Voice, text servers & DMs routed via Vux Scramjet',
    gradient: 'linear-gradient(135deg, #5865f2 0%, #4338ca 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M11 12c2.5-1.2 4.5-1.4 7-1.4s4.5.2 7 1.4c1.5 3.5 2 7.5 1.5 12-2 1.5-4 2.2-6 2.5l-1-2c1-.4 1.8-.9 2.5-1.5m-10 0c.7.6 1.5 1.1 2.5 1.5l-1 2c-2-.3-4-1-6-2.5-.5-4.5 0-8.5 1.5-12z" stroke="#fff" stroke-width="2" fill="#fff" fill-opacity="0.16"/><circle cx="14.5" cy="18.5" r="1.8" fill="#fff"/><circle cx="21.5" cy="18.5" r="1.8" fill="#fff"/></svg>',
  },
  {
    id: 'spotify-web',
    name: 'Spotify Web',
    category: 'Social & Media',
    url: 'https://open.spotify.com/',
    proxyMode: 'scramjet',
    description: 'Music streaming, podcasts & curated playlists',
    gradient: 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="11" fill="#fff" fill-opacity="0.18" stroke="#fff" stroke-width="2"/><path d="M12 14.5c4-1 8.5-.7 12 1M13 18.2c3.2-.8 6.8-.6 9.8.8M14 21.8c2.4-.5 5.2-.3 7.5.7" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
  },
  {
    id: 'twitch',
    name: 'Twitch',
    category: 'Social & Media',
    url: 'https://www.twitch.tv/',
    proxyMode: 'scramjet',
    description: 'Live gaming streams, esports & creator broadcasts',
    gradient: 'linear-gradient(135deg, #9146ff 0%, #6d28d9 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M9 8h19v13l-5 5h-4l-3 3v-3h-7V8z" stroke="#fff" stroke-width="2.2" fill="#fff" fill-opacity="0.16"/><path d="M16 13v5M21 13v5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>',
  },
  {
    id: 'desmos',
    name: 'Desmos Graphing Calculator',
    category: 'Dev & Tools',
    url: 'https://www.desmos.com/calculator',
    proxyMode: 'direct',
    description: 'Interactive graphing calculator, sliders & 2D curves',
    gradient: 'linear-gradient(135deg, #15803d 0%, #0ea5e9 100%)',
    iconSvg:
      '<svg viewBox="0 0 36 36" fill="none"><path d="M7 24c4-9 7-13 11-6s7 3 11-8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/><line x1="7" y1="18" x2="29" y2="18" stroke="#fff" stroke-opacity="0.4" stroke-width="1.5"/><line x1="18" y1="7" x2="18" y2="29" stroke="#fff" stroke-opacity="0.4" stroke-width="1.5"/></svg>',
  },
];
