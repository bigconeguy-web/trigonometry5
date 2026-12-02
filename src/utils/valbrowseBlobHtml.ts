import type { StudyModuleItem } from '../data/studyCatalog.js';
import {
  AD_BLOCK_PRELUDE_HTML,
  AD_SCRIPT_SRC_BLOCKLIST,
  INLINE_AD_SCRIPT_PATTERNS,
} from './adBlockerProxy.js';
import {
  THEMES_CATALOG,
  STUDIO_THEME_CATEGORIES,
  resolveStudioThemeCategory,
} from './themeCatalog.js';
import {
  CLASSROOM_FAVICON_URL,
  DEFAULT_WISP_URL,
  PANIC_REDIRECT_URL,
  RENDER_WISP_URL,
  STANDALONE_WINDOW_FEATURES,
  STANDALONE_WINDOW_NAME,
  VUX_AI_TARGET_URL,
  buildScramjetThemeParams,
} from './valbrowseConfig.js';
import {
  GN_COVER_URL,
  GN_HTML_URL,
  GN_SCRIPT_PORTAL_URLS,
} from './gnMathService.js';
import {
  ARCHIVE_FEATURE_FILMS_URL,
  CINEMA_TRENDING_CATALOG,
  QUICK_WATCH_IN_PAGE_CATALOG,
  STREAMING_CHANNEL_GUIDE,
  STREAMING_HUB_CATEGORIES,
  STREAMING_HUB_PLATFORMS,
  TVMAZE_SEARCH_URL,
  TVMAZE_SHOWS_URL,
  buildArchiveMovieFallbackList,
  buildTvFallbackCatalog,
} from './cinemaCatalog.js';
import {
  VUX_AUDIO_STATIONS,
  VUX_AMBIENT_LAYERS,
} from '../data/vuxAudioCatalog.js';
import {
  AVATAR_BORDER_STYLES,
  AVATAR_PRESETS,
  CALL_SOUNDBOARD_SOUNDS,
  USER_STATUS_OPTIONS,
  VUX_CHAT_CHANNELS,
  VUX_BADGE_DEFS,
  getInitialVuxChatMessages,
} from './vuxFeatures.js';
import { getFallbackUgsCatalog, UGS_CDN_BASE } from './ugsCatalog.js';
import {
  getFallbackCkvCatalog,
  CKV_CDN_BASE,
  CKV_TREE_API_URL,
  CKV_GMSHELF_MIRRORS,
} from './ckvCatalog.js';
import {
  SERAPH_CDN_BASE,
  SERAPH_INDEX_MIRRORS,
  getFallbackSeraphCatalog,
} from './seraphCatalog.js';
import {
  GMSHELF_SOURCES,
  getFallbackGmshelfCatalog,
} from './gmshelfCatalog.js';
import { FUN_FACTS } from '../data/funFacts.js';
import {
  ANIMATED_BG_CATEGORIES,
  ANIMATED_BG_PRESETS,
  DYNAMIC_COLOR_BG_CATEGORIES,
  DYNAMIC_COLOR_BG_PRESETS,
  FONT_CATEGORIES,
  FONT_LIBRARY_CATALOG,
  LAYOUT_PRESETS,
} from '../data/studioCatalogs.js';
import {
  PROXY_UI_SHELLS,
  PROXY_UI_SHELL_CATEGORIES,
} from '../data/proxyUiShells.js';
import {
  APPS_CATALOG,
  APP_CATEGORIES,
} from '../data/appsCatalog.js';

const VUX_CREST_SVG = `<svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" style="width:76%;height:76%;display:block;" aria-hidden="true"><defs><linearGradient id="vuxPrismG" x1="4" y1="3" x2="32" y2="33" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#ff6b8b"/><stop offset="55%" stop-color="#ff3b6b"/><stop offset="100%" stop-color="#a855f7"/></linearGradient></defs><path d="M18 2.5L31.5 10.2V25.8L18 33.5L4.5 25.8V10.2L18 2.5Z" fill="url(#vuxPrismG)" fill-opacity="0.22" stroke="url(#vuxPrismG)" stroke-width="1.8"/><path d="M9.8 11.8L18 27L26.2 11.8H22L18 19.6L14 11.8H9.8Z" fill="#ffffff"/><path d="M18 19.6L22 11.8H26.2L18 27V19.6Z" fill="url(#vuxPrismG)" fill-opacity="0.9"/><circle cx="18" cy="7.8" r="1.4" fill="#ffffff"/></svg>`;

const VUX_AI_CREST_SVG = `<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs><linearGradient id="vuxAiCoreG" x1="3" y1="3" x2="25" y2="25" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#ff5c7c"/><stop offset="100%" stop-color="#38bdf8"/></linearGradient></defs><polygon points="14,2.2 24.5,8.2 24.5,19.8 14,25.8 3.5,19.8 3.5,8.2" stroke="url(#vuxAiCoreG)" stroke-width="1.8" fill="url(#vuxAiCoreG)" fill-opacity="0.16"/><path d="M8.6 9.5L14 19.5L19.4 9.5" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14" cy="8.2" r="1.5" fill="url(#vuxAiCoreG)"/></svg>`;

function serializeSafe(value: unknown): string {
  return JSON.stringify(value).replace(/<\//g, '<\\/');
}

export function buildValBrowseBlobHtml(
  appOrigin: string,
  staticModules: StudyModuleItem[]
): string {
  const cleanOrigin = String(appOrigin || '').replace(/\/+$/, '');
  const scramjetSrc = `${cleanOrigin}/scramjet-browser.html?${buildScramjetThemeParams()}`;

  const dataPayload = serializeSafe({
    origin: cleanOrigin,
    originUrl: cleanOrigin,
    scramjetSrc,
    defaultWisp: DEFAULT_WISP_URL,
    renderWispUrl: RENDER_WISP_URL,
    vuxAiTargetUrl: VUX_AI_TARGET_URL,
    panicUrl: PANIC_REDIRECT_URL,
    classroomFavicon: CLASSROOM_FAVICON_URL,
    standaloneWindowName: STANDALONE_WINDOW_NAME,
    standaloneWindowFeatures: STANDALONE_WINDOW_FEATURES,
    themePresets: THEMES_CATALOG.map((t) => ({
      ...t,
      studioCategory: resolveStudioThemeCategory(t),
    })),
    studioThemeCategories: STUDIO_THEME_CATEGORIES,
    funFacts: FUN_FACTS,
    animatedBgPresets: ANIMATED_BG_PRESETS,
    animatedBgCategories: ANIMATED_BG_CATEGORIES,
    dynamicColorBgPresets: DYNAMIC_COLOR_BG_PRESETS,
    dynamicColorBgCategories: DYNAMIC_COLOR_BG_CATEGORIES,
    fontLibrary: FONT_LIBRARY_CATALOG,
    fontCategories: FONT_CATEGORIES,
    layoutPresets: LAYOUT_PRESETS,
    proxyUiShells: PROXY_UI_SHELLS,
    proxyUiShellCategories: PROXY_UI_SHELL_CATEGORIES,
    appsCatalog: APPS_CATALOG,
    appCategories: APP_CATEGORIES,
    gnCoverUrl: GN_COVER_URL,
    gnHtmlUrl: GN_HTML_URL,
    gnScriptUrls: GN_SCRIPT_PORTAL_URLS,
    staticModules: staticModules.map((m) => ({
      id: 'builtin:' + m.slug,
      provider: 'builtin',
      name: m.title,
      category: m.category,
      url: m.url.startsWith('/') ? `${cleanOrigin}${m.url}` : m.url,
      featured: true,
    })),
    fallbackUgs: getFallbackUgsCatalog(UGS_CDN_BASE).map((g) => ({ ...g, provider: 'ugs' })),
    ckvCdnBase: CKV_CDN_BASE,
    ckvTreeApiUrl: CKV_TREE_API_URL,
    ckvGmshelfMirrors: CKV_GMSHELF_MIRRORS,
    fallbackCkv: getFallbackCkvCatalog(CKV_CDN_BASE).map((g) => ({ ...g, provider: 'ckv' })),
    seraphCdnBase: SERAPH_CDN_BASE,
    seraphIndexMirrors: SERAPH_INDEX_MIRRORS,
    fallbackSeraph: getFallbackSeraphCatalog(SERAPH_CDN_BASE),
    gmshelfSources: GMSHELF_SOURCES,
    fallbackGmshelf: getFallbackGmshelfCatalog(),
    tvmazeShowsUrl: TVMAZE_SHOWS_URL,
    tvmazeSearchUrl: TVMAZE_SEARCH_URL,
    archiveFeatureFilmsUrl: ARCHIVE_FEATURE_FILMS_URL,
    cinemaFallbackShows: buildTvFallbackCatalog(),
    cinemaFallbackMovies: buildArchiveMovieFallbackList(),
    cinemaTrendingCatalog: CINEMA_TRENDING_CATALOG,
    streamingHubPlatforms: STREAMING_HUB_PLATFORMS,
    streamingHubCategories: STREAMING_HUB_CATEGORIES,
    streamingChannelGuide: STREAMING_CHANNEL_GUIDE,
    quickWatchCatalog: QUICK_WATCH_IN_PAGE_CATALOG,
    userStatuses: USER_STATUS_OPTIONS,
    avatarBorders: AVATAR_BORDER_STYLES,
    avatarPresets: AVATAR_PRESETS,
    callSoundboard: CALL_SOUNDBOARD_SOUNDS,
    audioStations: VUX_AUDIO_STATIONS,
    ambientLayers: VUX_AMBIENT_LAYERS,
    chatChannels: VUX_CHAT_CHANNELS,
    badgeDefs: VUX_BADGE_DEFS,
    initialChatMessages: getInitialVuxChatMessages(),
    adPrelude: AD_BLOCK_PRELUDE_HTML,
    srcBlocklist: AD_SCRIPT_SRC_BLOCKLIST.map((r) => ({ source: r.source, flags: r.flags })),
    inlineBlocklist: INLINE_AD_SCRIPT_PATTERNS.map((r) => ({ source: r.source, flags: r.flags })),
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Vux — Isolated Workspace</title>
  <link id="vux-favicon" rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%2036%2036'%3E%3Crect%20width%3D'36'%20height%3D'36'%20rx%3D'9'%20fill%3D'%23000000'%2F%3E%3Cpath%20d%3D'M9.8%2011.8L18%2027L26.2%2011.8H22L18%2019.6L14%2011.8H9.8Z'%20fill%3D'%23ffffff'%2F%3E%3C%2Fsvg%3E" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Outfit:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #060913;
      --rail: #0d1424;
      --surface: #0d1424;
      --surface-2: #121b30;
      --text: #f8fafc;
      --muted: #94a3b8;
      --accent: #e2e8f0;
      --accent-hover: #f8fafc;
      --accent-text: #09090b;
      --accent-soft: rgba(226, 232, 240, 0.14);
      --border: #2d3b59;
      --border-strong: rgba(255, 255, 255, 0.24);
      --ui-radius: 12px;
      --glow-strength: 1;
      --glass-blur: 24px;
      --font-scale: 1;
      --ease: cubic-bezier(0.22, 1, 0.36, 1);
      --ease-spring: cubic-bezier(0.34, 1.45, 0.64, 1);
      --font-display: 'Outfit', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
      --font-ui: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
      --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    html {
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: var(--bg);
    }

    body {
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: transparent;
      color: var(--text);
      font-family: var(--font-ui);
      -webkit-font-smoothing: antialiased;
    }

    body[data-reduced-motion="1"] *,
    body[data-reduced-motion="1"] *::before,
    body[data-reduced-motion="1"] *::after {
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
    }

    body[data-lite-mode="1"] *,
    body[data-lite-mode="1"] *::before,
    body[data-lite-mode="1"] *::after {
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      transition-duration: 0.01ms !important;
      animation-duration: 0.01ms !important;
    }
    body[data-lite-mode="1"] .rail,
    body[data-lite-mode="1"] .panel-box,
    body[data-lite-mode="1"] .card,
    body[data-lite-mode="1"] .modal-card,
    body[data-lite-mode="1"] .overlay-bar,
    body[data-lite-mode="1"] .vux-workspace-bar,
    body[data-lite-mode="1"] .vux-tools-drawer,
    body[data-lite-mode="1"] .vux-notes-drawer,
    body[data-lite-mode="1"] .vux-pip-widget {
      background: var(--surface, #0a0a0a) !important;
    }
    body[data-lite-mode="1"] .rail {
      background: var(--rail, #050505) !important;
    }
    body[data-lite-mode="1"] .vux-cursor-canvas {
      display: none !important;
    }
    body[data-bg-busy="1"] .vb-bg-canvas,
    body[data-bg-busy="1"] .vb-dynamic-bg {
      opacity: 0 !important;
    }

    /* Extra Low-End / Potato Mode: maximum FPS, zero animations/blur/shadows, flat #000000 backdrop */
    .ultra-low-end,
    .ultra-low-end body,
    body.ultra-low-end {
      background: #000000 !important;
      background-image: none !important;
      --font-ui: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif !important;
      --font-display: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif !important;
    }
    .ultra-low-end *,
    .ultra-low-end *::before,
    .ultra-low-end *::after {
      animation: none !important;
      transition: none !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      box-shadow: none !important;
      text-shadow: none !important;
    }
    .ultra-low-end .rail,
    .ultra-low-end .panel-box,
    .ultra-low-end .card,
    .ultra-low-end .modal-card,
    .ultra-low-end .overlay-bar,
    .ultra-low-end .vux-workspace-bar,
    .ultra-low-end .vux-tools-drawer,
    .ultra-low-end .vux-notes-drawer,
    .ultra-low-end .vux-pip-widget,
    .ultra-low-end .btn:not(.btn-primary):not(.active),
    .ultra-low-end .pill-btn:not(.active),
    .ultra-low-end .rail-btn:not(.active),
    .ultra-low-end .rail-cta:not(.active),
    .ultra-low-end .vux-online-badge,
    .ultra-low-end .vux-shell-dock,
    .ultra-low-end .vux-shell-corner-pills,
    .ultra-low-end .vux-arc-workspace-panel,
    .ultra-low-end .uihub-card {
      background: #0a0a0a !important;
      background-image: none !important;
    }
    .ultra-low-end .pill-btn.active,
    .ultra-low-end .btn.btn-primary:not(#vux-inc-accept),
    .ultra-low-end .btn.active {
      background: var(--accent, #ffffff) !important;
      border-color: var(--accent, #ffffff) !important;
      color: var(--accent-text, #09090b) !important;
    }
    .ultra-low-end .rail-btn.active {
      background: var(--accent-soft, rgba(255, 255, 255, 0.14)) !important;
      border-color: var(--accent, #ffffff) !important;
      color: var(--accent, #ffffff) !important;
    }
    .ultra-low-end .vb-bg-canvas,
    .ultra-low-end .vb-dynamic-bg,
    .ultra-low-end .vb-live-wallpaper,
    .ultra-low-end .vux-cursor-canvas,
    .ultra-low-end #vux-perf-pill {
      display: none !important;
    }
    .ultra-low-end .card .thumb-wrap {
      display: none !important;
    }
    .ultra-low-end .card-text-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 10px 12px 0;
    }
    .ultra-low-end .card-text-provider {
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--muted);
    }
    .ultra-low-end .card-text-fav {
      position: static !important;
      width: 24px;
      height: 24px;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: #050505;
      color: var(--muted);
      cursor: pointer;
    }
    .ultra-low-end .card-text-fav.is-fav {
      color: #facc15;
      border-color: #facc15;
    }
    .ultra-low-end .card .card-body {
      padding: 6px 12px 11px !important;
    }
    .game-scroll-sentinel {
      grid-column: 1 / -1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 16px 12px;
      margin-top: 4px;
      border-radius: 12px;
      border: 1px dashed var(--border);
      background: color-mix(in srgb, var(--surface) 88%, transparent);
      color: var(--muted);
      font-size: 12px;
    }
    .vux-lite-pill {
      position: fixed;
      top: 44px;
      right: 14px;
      left: auto;
      bottom: auto;
      transform: none;
      z-index: 35;
      display: none;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
      padding: 6px 10px;
      border-radius: 12px;
      background: #0a0a0a;
      border: 1px solid var(--border-strong);
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.72);
      color: var(--text);
      font-size: 11px;
      font-weight: 600;
      max-width: min(520px, calc(100vw - 24px));
    }
    .vux-lite-pill.open {
      display: inline-flex;
    }

    .app-shell {
      width: 100%;
      height: 100%;
      display: flex;
      overflow: hidden;
      background: var(--bg);
      position: relative;
    }

    /* Collapsible Left Glassmorphic Sidebar Rail (Expanded -> Compact -> Hidden) */
    .rail {
      width: 232px;
      height: 100%;
      background: color-mix(in srgb, var(--rail) 94%, transparent);
      backdrop-filter: blur(var(--glass-blur));
      border-right: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 10px;
      flex-shrink: 0;
      z-index: 40;
      transition: width 0.24s var(--ease), margin-left 0.24s var(--ease), padding 0.24s var(--ease), opacity 0.2s var(--ease);
      overflow-y: auto;
      overflow-x: hidden;
      scrollbar-width: none;
    }
    .rail::-webkit-scrollbar { display: none; }

    .rail.compact {
      width: 58px;
      padding: 10px 8px;
    }

    .rail.hidden-rail {
      width: 232px;
      margin-left: -232px;
      opacity: 0;
      pointer-events: none;
    }

    .rail-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 2px 2px 8px;
      margin-bottom: 4px;
      border-bottom: 1px solid var(--border);
      min-height: 40px;
    }

    .rail.compact .rail-header {
      justify-content: center;
      padding: 2px 0 8px;
    }

    .rail-brand {
      display: flex;
      align-items: center;
      gap: 9px;
      min-width: 0;
      overflow: hidden;
    }

    .rail.compact .rail-brand {
      display: none;
    }

    .rail-logo-mark {
      width: 30px;
      height: 30px;
      border-radius: 9px;
      background: color-mix(in srgb, var(--accent) 14%, var(--surface));
      border: 1px solid color-mix(in srgb, var(--accent) 44%, transparent);
      box-shadow: 0 4px 14px var(--accent-soft);
      color: var(--text);
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 14px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .rail-logo-name {
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 16px;
      letter-spacing: -0.03em;
      color: var(--text);
      white-space: nowrap;
    }

    .rail-collapse-btn {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: background 0.15s var(--ease), color 0.15s var(--ease), border-color 0.15s var(--ease), transform 0.2s var(--ease);
    }

    .rail-collapse-btn:hover {
      border-color: var(--accent);
      color: var(--text);
      background: var(--surface-2);
    }

    .rail.compact .rail-collapse-btn svg {
      transform: rotate(180deg);
    }

    .rail-reopen-btn {
      position: fixed;
      top: 52px;
      left: 10px;
      z-index: 45;
      height: 32px;
      padding: 0 11px;
      border-radius: 9px;
      border: 1px solid var(--border-strong);
      background: color-mix(in srgb, var(--surface) 92%, transparent);
      backdrop-filter: blur(12px);
      color: var(--text);
      font-family: var(--font-ui);
      font-size: 12px;
      font-weight: 700;
      display: none;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
      transition: border-color 0.15s var(--ease), transform 0.15s var(--ease);
    }

    .rail-reopen-btn.visible {
      display: inline-flex;
    }

    .rail-reopen-btn:hover {
      border-color: var(--accent);
      color: var(--accent);
      transform: translateY(-1px);
    }

    .rail-top, .rail-bottom {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .rail-group-label {
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      color: var(--muted);
      padding: 8px 10px 3px;
      white-space: nowrap;
      opacity: 0.78;
      height: auto;
      overflow: hidden;
      transition: opacity 0.18s var(--ease), height 0.18s var(--ease), padding 0.18s var(--ease);
    }

    .rail.compact .rail-group-label {
      opacity: 0;
      height: 0;
      padding: 0;
    }

    .rail-cat {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .rail-cat-head {
      appearance: none;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 6px 8px 3px;
      border: 0;
      background: transparent;
      color: var(--muted);
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.09em;
      text-transform: uppercase;
      cursor: pointer;
      border-radius: 7px;
      transition: color 0.14s ease, background 0.14s ease;
    }
    .rail-cat-head:hover {
      color: var(--text);
      background: rgba(255, 255, 255, 0.04);
    }
    .rail-cat-chevron {
      font-size: 10px;
      transition: transform 0.18s var(--ease);
      opacity: 0.78;
    }
    .rail-cat.collapsed .rail-cat-chevron {
      transform: rotate(-90deg);
    }
    .rail-cat-items {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .rail-cat.collapsed .rail-cat-items {
      display: none;
    }
    .rail.compact .rail-cat-head,
    body[data-nav-pos="top"] .rail-cat-head,
    body[data-nav-pos="dock"] .rail-cat-head {
      display: none !important;
    }
    .rail.compact .rail-cat.collapsed .rail-cat-items,
    body[data-nav-pos="top"] .rail-cat.collapsed .rail-cat-items,
    body[data-nav-pos="dock"] .rail-cat.collapsed .rail-cat-items {
      display: flex !important;
    }
    body[data-nav-pos="top"] .rail-cat,
    body[data-nav-pos="dock"] .rail-cat {
      flex-direction: row;
      align-items: center;
    }
    body[data-nav-pos="top"] .rail-cat-items,
    body[data-nav-pos="dock"] .rail-cat-items {
      flex-direction: row;
      align-items: center;
      gap: 3px;
    }

    .rail-divider {
      height: 1px;
      background: var(--border);
      margin: 5px 4px;
    }

    .rail-btn {
      width: 100%;
      height: 37px;
      padding: 0 10px;
      border-radius: calc(var(--ui-radius) - 2px);
      border: 1px solid transparent;
      background: transparent;
      color: var(--muted);
      font-family: var(--font-ui);
      font-size: 13px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 11px;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.16s var(--ease), color 0.16s var(--ease), border-color 0.16s var(--ease);
    }

    .rail-btn svg {
      width: 18px;
      height: 18px;
      flex-shrink: 0;
    }

    .rail-btn:hover {
      background: var(--accent-soft);
      color: var(--text);
    }

    .rail-btn.active {
      background: var(--accent-soft);
      border-color: var(--accent);
      color: var(--accent);
    }

    .rail-btn.panic {
      color: #f43f5e;
    }

    .rail-btn.panic:hover {
      background: rgba(244, 63, 94, 0.16);
      border-color: rgba(244, 63, 94, 0.45);
      color: #fb7185;
    }

    .rail-label {
      flex: 1;
      text-align: left;
      overflow: hidden;
      text-overflow: ellipsis;
      opacity: 1;
      transition: opacity 0.16s var(--ease);
    }

    .rail.compact .rail-label {
      opacity: 0;
      width: 0;
    }

    .rail-badge {
      font-family: var(--font-mono);
      font-size: 10px;
      font-variant-numeric: tabular-nums;
      padding: 2px 6px;
      border-radius: 6px;
      background: var(--surface-2);
      color: var(--muted);
      display: inline-block;
    }

    .rail.compact .rail-badge {
      display: none;
    }

    /* Main Stage */
    .stage-wrap {
      flex: 1;
      min-width: 0;
      height: 100%;
      display: flex;
      flex-direction: column;
      position: relative;
      background: var(--bg);
    }

    .mobile-bar {
      display: none;
      height: 42px;
      padding: 0 12px;
      background: var(--rail);
      border-bottom: 1px solid var(--border);
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-shrink: 0;
    }

    .view-panel {
      position: relative;
      flex: 1;
      min-height: 0;
      display: none;
      overflow: hidden;
    }

    .view-panel.active {
      display: flex;
      flex-direction: column;
      animation: vuxPanelIn 0.32s var(--ease);
    }

    @keyframes vuxPanelIn {
      from { opacity: 0; transform: translateY(8px) scale(0.994); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }

    .view-scroll {
      flex: 1;
      overflow-y: auto;
      padding: 20px 24px 36px;
      background-color: var(--bg);
      background-image:
        radial-gradient(ellipse 68% 50% at 14% 8%, color-mix(in srgb, var(--accent) calc(16% * var(--glow-strength)), transparent), transparent 72%),
        radial-gradient(ellipse 52% 46% at 88% 82%, color-mix(in srgb, var(--accent) calc(11% * var(--glow-strength)), transparent), transparent 74%),
        linear-gradient(to right, color-mix(in srgb, var(--text) 3.5%, transparent) 1px, transparent 1px),
        linear-gradient(to bottom, color-mix(in srgb, var(--text) 3.5%, transparent) 1px, transparent 1px);
      background-size: 100% 100%, 100% 100%, 48px 48px, 48px 48px;
    }

    body[data-bg-style="topo"] .view-scroll {
      background-image:
        radial-gradient(circle at 82% 18%, color-mix(in srgb, var(--accent) calc(15% * var(--glow-strength)), transparent), transparent 55%),
        repeating-radial-gradient(circle at 18% 85%, transparent 0 36px, color-mix(in srgb, var(--text) 4%, transparent) 36px 37px);
      background-size: 100% 100%, 100% 100%;
    }

    body[data-bg-style="glass"] .view-scroll {
      background-image:
        radial-gradient(ellipse 75% 42% at 50% 0%, color-mix(in srgb, var(--accent) calc(20% * var(--glow-strength)), transparent), transparent 72%),
        linear-gradient(160deg, var(--bg) 0%, var(--rail) 100%);
      background-size: 100% 100%, 100% 100%;
    }

    body[data-bg-style="grid"] .view-scroll {
      background-image:
        linear-gradient(to right, color-mix(in srgb, var(--accent) 7%, transparent) 1px, transparent 1px),
        linear-gradient(to bottom, color-mix(in srgb, var(--accent) 7%, transparent) 1px, transparent 1px);
      background-size: 32px 32px, 32px 32px;
    }

    body[data-bg-style="matte"] .view-scroll {
      background-image: none;
    }

    .container {
      max-width: 1420px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 18px;
    }

    @keyframes vbFade {
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .section-head {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      padding-bottom: 14px;
      border-bottom: 1px solid var(--border);
    }

    .eyebrow {
      font-family: var(--font-mono);
      font-size: 11px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--accent);
    }

    .h1 {
      font-size: 22px;
      font-weight: 800;
      letter-spacing: -0.025em;
      color: var(--text);
      margin-top: 3px;
    }

    .sub {
      font-size: 12px;
      color: var(--muted);
    }

    /* Controls & Pills */
    .toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }

    .pill-row {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    .pill-btn {
      height: 32px;
      padding: 0 12px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--muted);
      font-family: var(--font-ui);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.15s var(--ease), color 0.15s var(--ease), border-color 0.15s var(--ease);
    }

    .pill-btn:hover {
      background: var(--surface-2);
      color: var(--text);
    }

    .pill-btn.active {
      background: var(--accent);
      border-color: transparent;
      color: var(--accent-text);
      font-weight: 700;
    }

    .btn {
      height: 34px;
      padding: 0 12px;
      border-radius: 9px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      font-family: var(--font-ui);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      white-space: nowrap;
      text-decoration: none;
      transition: background 0.15s var(--ease), border-color 0.15s var(--ease);
    }

    .btn:hover {
      background: var(--surface-2);
      border-color: var(--border-strong);
    }

    .btn-primary {
      background: var(--accent);
      border-color: transparent;
      color: var(--accent-text);
      font-weight: 700;
    }

    .btn-primary:hover {
      background: var(--accent-hover);
      color: var(--accent-text);
    }

    .input, .select {
      height: 34px;
      padding: 0 12px;
      border-radius: 9px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      font-family: var(--font-ui);
      font-size: 13px;
      outline: none;
    }

    .input:focus, .select:focus {
      border-color: var(--accent);
    }

    /* Card Grids */
    .modules-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(185px, 1fr));
      gap: 12px;
    }

    .media-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(176px, 1fr));
      gap: 14px;
    }

    .cinema-poster-wrap {
      position: relative;
      aspect-ratio: 2 / 3;
      background: var(--bg);
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .cinema-poster-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.24s var(--ease);
    }

    .card:hover .cinema-poster-wrap img {
      transform: scale(1.045);
    }

    .rating-chip {
      position: absolute;
      top: 8px;
      right: 8px;
      z-index: 3;
      padding: 2px 7px;
      border-radius: 6px;
      background: rgba(8, 4, 6, 0.86);
      border: 1px solid rgba(251, 191, 36, 0.45);
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 700;
      color: #fcd34d;
    }

    .theater-body {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
      padding: 16px 20px 28px;
      background: var(--bg);
    }

    .theater-inner {
      width: 100%;
      max-width: 1120px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .overlay.theater-wide .theater-inner {
      max-width: 100%;
    }

    .theater-source-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
      padding: 10px 12px;
      border-radius: 12px;
      background: var(--surface);
      border: 1px solid var(--border);
    }

    .theater-player-box {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      max-height: 50vh;
      flex-shrink: 0;
      background: #000;
      border-radius: 14px;
      border: 1px solid var(--border-strong);
      overflow: hidden;
    }

    .overlay.theater-wide .theater-player-box {
      max-height: 66vh;
    }

    .theater-player-box iframe,
    .theater-player-box video {
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
    }

    .theater-fallback {
      position: absolute;
      inset: 0;
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 24px;
      text-align: center;
      background: radial-gradient(circle at center, rgba(255, 255, 255, 0.06), rgba(0, 0, 0, 0.96));
      z-index: 4;
    }

    .theater-fallback.open {
      display: flex;
    }

    .episodes-strip {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
      gap: 8px;
      max-height: 220px;
      overflow-y: auto;
      padding-right: 4px;
    }

    .episode-btn {
      display: flex;
      flex-direction: column;
      gap: 3px;
      padding: 9px 11px;
      border-radius: 9px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--text);
      font-family: var(--font-ui);
      text-align: left;
      cursor: pointer;
      transition: border-color 0.14s var(--ease), background 0.14s var(--ease);
    }

    .episode-btn:hover {
      border-color: var(--accent);
    }

    .episode-btn.active {
      border-color: var(--accent);
      background: var(--accent-soft);
    }

    .artist-dir-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
      gap: 8px;
      max-height: 220px;
      overflow-y: auto;
      padding-right: 4px;
    }

    .artist-chip-btn {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 8px 10px;
      border-radius: 9px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--text);
      font-family: var(--font-ui);
      text-align: left;
      cursor: pointer;
      transition: border-color 0.14s var(--ease), transform 0.12s var(--ease);
    }

    .artist-chip-btn:hover {
      border-color: var(--accent);
      transform: translateY(-1px);
    }

    .artist-chip-btn.active {
      border-color: var(--accent);
      background: var(--accent-soft);
    }

    .books-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 14px;
    }

    .card {
      position: relative;
      border-radius: 12px;
      background: var(--surface);
      border: 1px solid var(--border);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      cursor: pointer;
      content-visibility: auto;
      contain-intrinsic-size: 205px;
      transition: transform 0.16s var(--ease), border-color 0.16s var(--ease), background 0.16s var(--ease);
    }

    .card:hover {
      transform: translateY(-2px);
      border-color: var(--accent);
      background: var(--surface-2);
    }

    .thumb-wrap {
      position: relative;
      aspect-ratio: 16 / 10;
      background: var(--bg);
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .thumb-wrap img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
      transition: transform 0.22s var(--ease);
    }

    .card:hover .thumb-wrap img {
      transform: scale(1.04);
    }

    .thumb-fallback {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 6px;
      font-family: var(--font-display);
      font-size: 12px;
      font-weight: 700;
      letter-spacing: -0.01em;
      color: var(--text);
      background:
        radial-gradient(circle at 22% 18%, color-mix(in srgb, var(--accent) 28%, transparent), transparent 64%),
        linear-gradient(135deg, color-mix(in srgb, var(--accent) 18%, var(--surface-2)) 0%, var(--bg) 100%);
      padding: 12px;
      text-align: center;
      text-shadow: 0 2px 10px rgba(0, 0, 0, 0.55);
    }

    .provider-chip {
      position: absolute;
      top: 8px;
      left: 8px;
      z-index: 3;
      padding: 2px 7px;
      border-radius: 6px;
      background: var(--rail);
      border: 1px solid var(--border);
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 600;
      color: var(--accent);
    }

    .fav-btn {
      position: absolute;
      top: 8px;
      right: 8px;
      z-index: 3;
      width: 28px;
      height: 28px;
      border-radius: 7px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(8, 4, 6, 0.78);
      color: var(--muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 14px;
    }

    .fav-btn.is-fav {
      color: #fbbf24;
      border-color: rgba(251, 191, 36, 0.45);
      background: rgba(251, 191, 36, 0.16);
    }

    .card-body {
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .card-title {
      font-size: 13px;
      font-weight: 700;
      color: var(--text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .card-meta {
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    /* Fullscreen Overlays (Study Module Player, Movie Theater, Book Reader, Settings) */
    .overlay {
      position: fixed;
      inset: 0;
      z-index: 90;
      background: #000000;
      display: none;
      flex-direction: column;
    }

    .overlay.open {
      display: flex;
    }

    .overlay-bar {
      height: 48px;
      padding: 0 14px;
      background: var(--rail);
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-shrink: 0;
    }

    .overlay-stage {
      position: relative;
      flex: 1;
      min-height: 0;
      background: #000;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .overlay-stage iframe, .overlay-stage video {
      width: 100%;
      height: 100%;
      border: none;
      display: block;
    }

    .overlay-status {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.94);
      display: none;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      padding: 20px;
      text-align: center;
      z-index: 5;
    }

    .overlay-status.open {
      display: flex;
    }

    .spinner {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      border: 3px solid var(--accent-soft);
      border-top-color: var(--accent);
      animation: vbSpin 0.75s linear infinite;
    }

    @keyframes vbSpin { to { transform: rotate(360deg); } }

    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 95;
      background: rgba(5, 2, 3, 0.78);
      backdrop-filter: blur(8px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;
    }

    .modal-backdrop.open {
      display: flex;
    }

    .modal-card {
      width: 100%;
      max-width: 760px;
      max-height: 88vh;
      overflow-y: auto;
      background: var(--surface);
      border: 1px solid var(--border-strong);
      border-radius: 16px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 16px;
      box-shadow: 0 24px 56px rgba(0, 0, 0, 0.65);
    }

    .settings-nav {
      display: flex;
      align-items: center;
      gap: 6px;
      border-bottom: 1px solid var(--border);
      padding-bottom: 10px;
      flex-wrap: wrap;
    }

    .settings-pane {
      display: none;
      flex-direction: column;
      gap: 14px;
    }

    .settings-pane.active {
      display: flex;
    }

    .setting-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 12px;
      border-radius: 10px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      flex-wrap: wrap;
    }

    .setting-row-meta {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .setting-row-title {
      font-size: 13px;
      font-weight: 700;
      color: var(--text);
    }

    .setting-row-desc {
      font-size: 11px;
      color: var(--muted);
    }

    .preset-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));
      gap: 8px;
      max-height: 250px;
      overflow-y: auto;
      padding-right: 4px;
    }

    .preset-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 10px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--text);
      font-family: var(--font-ui);
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      text-align: left;
      transition: border-color 0.15s var(--ease), transform 0.12s var(--ease);
    }

    .preset-item:hover {
      border-color: var(--accent);
      transform: translateY(-1px);
    }

    .preset-item.active {
      border-color: var(--accent);
      box-shadow: 0 0 0 2px var(--accent-soft);
    }

    .preset-swatches {
      display: inline-flex;
      align-items: center;
      flex-shrink: 0;
    }

    .preset-dot {
      width: 11px;
      height: 11px;
      border-radius: 50%;
      border: 1px solid rgba(128, 128, 128, 0.45);
    }

    .preset-dot + .preset-dot {
      margin-left: -4px;
    }

    .vb-toast {
      position: fixed;
      right: 18px;
      bottom: 18px;
      z-index: 120;
      max-width: 390px;
      padding: 12px 14px;
      border-radius: 12px;
      background: var(--surface);
      border: 1px solid var(--accent);
      color: var(--text);
      font-size: 12px;
      line-height: 1.45;
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.55);
      display: none;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }

    .vb-toast.open {
      display: flex;
    }

    .music-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 16px;
    }

    .panel-box {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .book-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 14px;
      display: flex;
      gap: 12px;
    }

    .book-cover {
      width: 66px;
      height: 98px;
      border-radius: 8px;
      object-fit: cover;
      background: #050505;
      flex-shrink: 0;
    }

    @media (max-width: 760px) {
      .rail {
        position: fixed;
        top: 0;
        left: 0;
        bottom: 0;
        transform: translateX(-100%);
        width: 232px;
      }
      .rail.mobile-open {
        transform: translateX(0);
      }
      .rail.mobile-open .rail-label { opacity: 1; }
      .rail.mobile-open .rail-group-label { opacity: 0.78; height: auto; }
      .rail.mobile-open .rail-badge { display: inline-block; }
      .mobile-bar { display: flex; }
      .overlay-bar {
        height: auto;
        min-height: 48px;
        padding: 8px 10px;
        flex-wrap: wrap;
        gap: 8px;
      }
      .overlay-bar .pill-row {
        flex-wrap: wrap;
        gap: 6px;
      }
    }
    @media (max-width: 480px) {
      .apps-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }
      .app-tile {
        padding: 14px 10px 12px;
      }
      .app-squircle {
        width: 58px;
        height: 58px;
      }
      .app-squircle svg {
        width: 32px;
        height: 32px;
      }
    }

    /* ---------------- ANIMATED CANVAS & DYNAMIC COLOR BACKGROUND LAYERS ---------------- */
    .vb-live-wallpaper {
      position: fixed;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      opacity: 0;
      overflow: hidden;
      transition: opacity 0.45s ease;
    }
    body[data-wallpaper-on="1"] .vb-live-wallpaper {
      opacity: var(--wallpaper-opacity, 0.55);
    }
    .vb-live-wallpaper video,
    .vb-live-wallpaper img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: none;
    }
    .vb-dynamic-bg {
      position: fixed;
      inset: 0;
      z-index: 1;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.45s ease;
    }

    body[data-dyn-bg-on="1"] .vb-dynamic-bg {
      opacity: var(--dyn-bg-opacity, 0.72);
    }

    .vb-bg-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 2;
      pointer-events: none;
      opacity: 0;
      transition: opacity 0.4s ease;
    }

    body[data-anim-bg-on="1"] .vb-bg-canvas {
      opacity: var(--anim-bg-opacity, 0.72);
    }

    .app-shell {
      z-index: 3;
      background: transparent;
    }

    .stage-wrap {
      background: transparent;
    }

    body[data-anim-bg-on="1"] .view-scroll,
    body[data-dyn-bg-on="1"] .view-scroll,
    body[data-wallpaper-on="1"] .view-scroll {
      background-color: color-mix(in srgb, var(--bg) 42%, transparent);
      background-image: none;
    }

    /* ---------------- 5-POSITION STUDIO LAYOUT MODES ---------------- */
    body[data-nav-pos="right"] .app-shell {
      flex-direction: row-reverse;
    }
    body[data-nav-pos="right"] .rail {
      border-right: none;
      border-left: 1px solid var(--border);
    }
    body[data-nav-pos="right"] .rail.hidden-rail {
      margin-left: 0;
      margin-right: -232px;
    }
    body[data-nav-pos="right"] .rail-reopen-btn {
      left: auto;
      right: 10px;
    }

    body[data-nav-pos="top"] .app-shell {
      flex-direction: column;
    }
    body[data-nav-pos="top"] .rail {
      width: 100% !important;
      height: 48px;
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
      padding: 4px 10px;
      border-right: none;
      border-bottom: 1px solid var(--border);
      gap: 6px;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: thin;
    }
    body[data-nav-pos="top"] .rail::-webkit-scrollbar { height: 3px; }
    body[data-nav-pos="top"] .rail-top,
    body[data-nav-pos="top"] .rail-bottom {
      flex-direction: row;
      align-items: center;
      gap: 3px;
      flex-shrink: 0;
    }
    body[data-nav-pos="top"] .rail-header {
      border-bottom: none;
      margin-bottom: 0;
      padding: 0 6px 0 0;
      min-height: 32px;
    }
    body[data-nav-pos="top"] .rail-group-label,
    body[data-nav-pos="top"] .rail-divider,
    body[data-nav-pos="top"] .rail-ai-quick-wrap,
    body[data-nav-pos="top"] .rail-collapse-btn,
    body[data-nav-pos="top"] #btn-rail-hide {
      display: none !important;
    }
    body[data-nav-pos="top"] .rail-btn {
      width: auto;
      height: 30px;
      padding: 0 8px;
      gap: 5px;
      font-size: 11px;
      flex-shrink: 0;
    }
    body[data-nav-pos="top"] .rail-btn svg {
      width: 14px;
      height: 14px;
    }
    body[data-nav-pos="top"] .rail-label {
      opacity: 1 !important;
      width: auto !important;
    }
    body[data-nav-pos="top"] .rail-badge {
      display: none !important;
    }

    body[data-nav-pos="dock"] .rail {
      position: fixed;
      bottom: 14px;
      left: 50%;
      transform: translateX(-50%);
      width: auto !important;
      max-width: calc(100vw - 24px);
      height: 56px;
      flex-direction: row;
      align-items: center;
      justify-content: center;
      padding: 6px 10px;
      border: 1px solid var(--border-strong);
      border-radius: calc(var(--ui-radius) + 6px);
      box-shadow: 0 22px 52px rgba(0, 0, 0, 0.58);
      z-index: 65;
      gap: 5px;
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
    }
    body[data-nav-pos="dock"] .rail::-webkit-scrollbar { display: none; }
    body[data-nav-pos="dock"] .rail-top,
    body[data-nav-pos="dock"] .rail-bottom {
      flex-direction: row;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;
    }
    body[data-nav-pos="dock"] .rail-header,
    body[data-nav-pos="dock"] .rail-group-label,
    body[data-nav-pos="dock"] .rail-divider,
    body[data-nav-pos="dock"] .rail-label,
    body[data-nav-pos="dock"] .rail-badge {
      display: none !important;
    }
    body[data-nav-pos="dock"] .rail-btn {
      width: 40px;
      height: 40px;
      padding: 0;
      justify-content: center;
      border-radius: calc(var(--ui-radius));
      flex-shrink: 0;
    }

    body[data-nav-pos="zen"] .rail {
      width: 232px;
      margin-left: -232px;
      opacity: 0;
      pointer-events: none;
    }
    body[data-nav-pos="zen"] .rail-reopen-btn {
      display: inline-flex;
    }

    body[data-density="compact"] .view-scroll { padding: 14px 16px 26px; }
    body[data-density="compact"] .container { gap: 12px; }
    body[data-density="spacious"] .view-scroll { padding: 28px 34px 48px; }
    body[data-density="spacious"] .container { gap: 22px; }

    /* ---------------- VUX.AI DEDICATED GLASSMORPHIC WORKSPACE ---------------- */
    .vux-ai-shell {
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      padding: 12px 14px 14px;
      gap: 10px;
      min-height: 0;
    }
    .vux-ai-topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
      padding: 10px 14px;
      border-radius: calc(var(--ui-radius) + 2px);
      background: color-mix(in srgb, var(--surface) 84%, transparent);
      backdrop-filter: blur(var(--glass-blur));
      border: 1px solid var(--border-strong);
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.28);
    }
    .vux-ai-brand {
      display: flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    .vux-ai-crest-box {
      width: 34px;
      height: 34px;
      border-radius: 10px;
      background: color-mix(in srgb, var(--accent) 16%, var(--surface-2));
      border: 1px solid color-mix(in srgb, var(--accent) 42%, transparent);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      box-shadow: 0 4px 14px var(--accent-soft);
    }
    .vux-ai-crest-box svg {
      width: 22px;
      height: 22px;
    }
    .vux-ai-status-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 10px;
      border-radius: 8px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--muted);
    }
    .vux-ai-stage {
      flex: 1;
      min-height: 0;
      position: relative;
      border-radius: calc(var(--ui-radius) + 4px);
      border: 1px solid var(--border-strong);
      background: color-mix(in srgb, var(--surface) 78%, #000000 22%);
      backdrop-filter: blur(var(--glass-blur));
      overflow: hidden;
      box-shadow: 0 18px 46px rgba(0, 0, 0, 0.42);
    }
    .vux-ai-stage iframe {
      width: 100%;
      height: 100%;
      border: 0;
      display: block;
      background: #000000;
    }

    /* ---------------- LIQUID GLASS DEFAULT & TRUFFLED-STYLE APPS HUB ---------------- */
    html[data-theme-preset="liquid-glass"] {
      background:
        radial-gradient(circle at 18% 14%, rgba(56, 189, 248, 0.18), transparent 44%),
        radial-gradient(circle at 84% 82%, rgba(168, 85, 247, 0.16), transparent 48%),
        radial-gradient(circle at 52% 48%, rgba(226, 232, 240, 0.06), transparent 56%),
        #050811;
    }
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .view-scroll {
      background-color: transparent;
      background-image: none;
    }
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .rail,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .vux-workspace-bar,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .panel-box,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .card,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .app-tile,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .modal-card,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .overlay-bar,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .vux-tools-drawer,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .vux-notes-drawer,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .vux-pip-widget,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .vux-shell-dock,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .vux-shell-corner-pills,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .vux-arc-workspace-panel,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .uihub-card,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .preset-item,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .setting-row,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .pill-btn:not(.active),
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .btn:not(.btn-primary):not(.active),
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .input,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .select,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .chat-sidebar,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .chat-topbar {
      background: rgba(255, 255, 255, 0.06);
      backdrop-filter: blur(24px) saturate(180%);
      -webkit-backdrop-filter: blur(24px) saturate(180%);
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 8px 32px rgba(0, 0, 0, 0.45);
    }
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .card:hover,
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .app-tile:hover {
      background: rgba(255, 255, 255, 0.1);
      border-color: rgba(255, 255, 255, 0.3);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 14px 36px rgba(0, 0, 0, 0.5);
    }
    body[data-theme-preset="liquid-glass"]:not([data-lite-mode="1"]):not(.ultra-low-end) .rail-btn.active {
      background: rgba(255, 255, 255, 0.14);
      border-color: rgba(255, 255, 255, 0.42);
      color: #ffffff;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32), 0 4px 16px rgba(0, 0, 0, 0.28);
    }

    .apps-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));
      gap: 14px;
    }
    .app-tile {
      appearance: none;
      font-family: var(--font-ui);
      color: var(--text);
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: calc(var(--ui-radius) + 4px);
      padding: 16px 12px 14px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 10px;
      cursor: pointer;
      position: relative;
      transition: transform 0.18s var(--ease), border-color 0.18s var(--ease), background 0.18s var(--ease), box-shadow 0.18s var(--ease);
    }
    .app-tile:hover {
      transform: translateY(-3px);
      border-color: var(--accent);
      background: var(--surface-2);
    }
    .app-squircle {
      width: 68px;
      height: 68px;
      border-radius: 22%;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 1px solid rgba(255, 255, 255, 0.24);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.36), 0 10px 24px rgba(0, 0, 0, 0.38);
      flex-shrink: 0;
      overflow: hidden;
    }
    .app-squircle svg {
      width: 38px;
      height: 38px;
      display: block;
    }
    .app-tile-name {
      font-family: var(--font-display);
      font-size: 13px;
      font-weight: 700;
      color: var(--text);
      line-height: 1.2;
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .app-tile-meta {
      font-family: var(--font-mono);
      font-size: 10px;
      color: var(--muted);
      line-height: 1.25;
    }
    .app-tile-badge {
      position: absolute;
      top: 8px;
      right: 8px;
      font-family: var(--font-mono);
      font-size: 9px;
      font-weight: 600;
      padding: 2px 6px;
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: var(--muted);
    }

    /* ---------------- ANIMATED LOADING SCREEN & WELCOME OVERLAY ---------------- */
    .vb-loader {
      position: fixed;
      inset: 0;
      z-index: 200;
      background: var(--bg);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      transition: opacity 0.42s var(--ease), visibility 0.42s ease;
    }
    .vb-loader.done {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .vb-loader-canvas {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
    }
    .vb-loader-card {
      position: relative;
      z-index: 2;
      width: min(560px, 100%);
      padding: 26px 24px;
      border-radius: 18px;
      background: color-mix(in srgb, var(--surface) 88%, transparent);
      backdrop-filter: blur(18px);
      border: 1px solid var(--border-strong);
      box-shadow: 0 28px 70px rgba(0, 0, 0, 0.65);
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .vb-loader-bar-track {
      width: 100%;
      height: 6px;
      border-radius: 999px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      overflow: hidden;
    }
    .vb-loader-bar-fill {
      width: 12%;
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, var(--accent), color-mix(in srgb, var(--accent) 60%, #ffffff));
      transition: width 0.25s ease;
    }
    .vb-loader-fact-box {
      padding: 12px 14px;
      border-radius: 12px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .vb-welcome-backdrop {
      position: fixed;
      inset: 0;
      z-index: 180;
      background: rgba(5, 2, 3, 0.76);
      backdrop-filter: blur(10px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 18px;
    }
    .vb-welcome-backdrop.open {
      display: flex;
    }
    .vb-welcome-card {
      width: min(680px, 100%);
      max-height: 90vh;
      overflow-y: auto;
      padding: 24px;
      border-radius: 18px;
      background: var(--surface);
      border: 1px solid var(--border-strong);
      box-shadow: 0 28px 72px rgba(0, 0, 0, 0.72);
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .vb-welcome-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 10px;
    }
    .vb-welcome-tile {
      padding: 12px;
      border-radius: 12px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      gap: 4px;
      text-align: left;
      cursor: pointer;
      color: var(--text);
      font-family: var(--font-ui);
      transition: border-color 0.15s var(--ease), transform 0.14s var(--ease);
    }
    .vb-welcome-tile:hover {
      border-color: var(--accent);
      transform: translateY(-1px);
    }

    /* ---------------- STUDIO GRIDS ---------------- */
    .studio-modal-card {
      max-width: 940px;
    }
    .studio-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(175px, 1fr));
      gap: 8px;
      max-height: 330px;
      overflow-y: auto;
      padding-right: 4px;
    }
    .studio-card-btn {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;
      padding: 9px 11px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--text);
      font-family: var(--font-ui);
      text-align: left;
      cursor: pointer;
      transition: border-color 0.15s var(--ease), transform 0.12s var(--ease);
    }
    .studio-card-btn:hover {
      border-color: var(--accent);
      transform: translateY(-1px);
    }
    .studio-card-btn.active {
      border-color: var(--accent);
      box-shadow: 0 0 0 2px var(--accent-soft);
    }
    .dyn-swatch-bar {
      width: 100%;
      height: 18px;
      border-radius: 6px;
      border: 1px solid rgba(255, 255, 255, 0.14);
    }

    /* ---------------- SMOOTH MICRO-INTERACTIONS & GLASS OVERHAUL ---------------- */
    .card, .panel-box, .studio-card-btn, .preset-item {
      transition: transform 0.24s var(--ease-spring), border-color 0.2s var(--ease), background 0.2s var(--ease), box-shadow 0.24s var(--ease);
    }
    .card:hover {
      transform: translateY(-4px);
      box-shadow: 0 14px 32px rgba(0, 0, 0, 0.34);
    }
    .modal-backdrop.open .modal-card,
    .vb-welcome-backdrop.open .vb-welcome-card {
      animation: vuxModalPop 0.28s var(--ease-spring);
    }
    @keyframes vuxModalPop {
      from { opacity: 0; transform: scale(0.955) translateY(8px); }
      to { opacity: 1; transform: scale(1) translateY(0); }
    }
    body[data-has-fx="1"] .rail {
      background: color-mix(in srgb, var(--rail) 74%, transparent);
    }
    body[data-has-fx="1"] .panel-box,
    body[data-has-fx="1"] .card {
      background: color-mix(in srgb, var(--surface) 68%, transparent);
      backdrop-filter: blur(var(--glass-blur));
    }

    /* ---------------- ONLINE STATUS & LIVE PERF PILL ---------------- */
    .vux-online-badge {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 5px 9px;
      margin: 2px 0 4px;
      border-radius: 9px;
      background: color-mix(in srgb, #10b981 12%, var(--surface));
      border: 1px solid rgba(16, 185, 129, 0.32);
      font-size: 11px;
      font-weight: 700;
      color: var(--text);
      white-space: nowrap;
      overflow: hidden;
    }
    .rail.compact .vux-online-badge,
    body[data-nav-pos="top"] .vux-online-badge,
    body[data-nav-pos="dock"] .vux-online-badge {
      display: none !important;
    }
    .vux-online-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #22c55e;
      box-shadow: 0 0 10px rgba(34, 197, 94, 0.85);
      animation: vuxPulseDot 1.9s ease-in-out infinite;
      flex-shrink: 0;
    }
    @keyframes vuxPulseDot {
      0%, 100% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.28); opacity: 0.72; }
    }
    .vux-perf-pill {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 6px 8px;
      border-radius: 9px;
      background: var(--surface);
      border: 1px solid var(--border);
      font-family: var(--font-mono);
      font-size: 10px;
      color: var(--muted);
      margin-bottom: 2px;
    }
    .rail.compact .vux-perf-pill,
    body[data-nav-pos="top"] .vux-perf-pill,
    body[data-nav-pos="dock"] .vux-perf-pill {
      display: none !important;
    }
    .vux-wake-btn {
      border: 1px solid var(--border-strong);
      background: var(--accent-soft);
      color: var(--accent);
      border-radius: 6px;
      padding: 2px 6px;
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 700;
      cursor: pointer;
      transition: background 0.16s ease, transform 0.14s ease;
    }
    .vux-wake-btn:hover { background: var(--accent); color: var(--accent-text); }

    /* ---------------- VUX CHAT (DISCORD STYLE) ---------------- */
    .vux-chat-shell {
      flex: 1;
      min-height: 0;
      display: grid;
      grid-template-columns: 224px minmax(0, 1fr);
      height: 100%;
    }
    @media (max-width: 820px) {
      .vux-chat-shell { grid-template-columns: 1fr; grid-template-rows: auto minmax(0, 1fr); }
    }
    .chat-sidebar {
      background: color-mix(in srgb, var(--rail) 84%, transparent);
      backdrop-filter: blur(var(--glass-blur));
      border-right: 1px solid var(--border);
      padding: 14px 10px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
      overflow-y: auto;
    }
    .chat-ch-btn {
      width: 100%;
      padding: 8px 10px;
      border-radius: 9px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--muted);
      font-family: var(--font-ui);
      font-size: 13px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      text-align: left;
      transition: background 0.16s var(--ease), color 0.16s var(--ease), border-color 0.16s var(--ease);
    }
    .chat-ch-btn:hover { background: var(--surface-2); color: var(--text); }
    .chat-ch-btn.active { background: var(--accent-soft); border-color: var(--accent); color: var(--text); }
    .chat-main {
      display: flex;
      flex-direction: column;
      min-width: 0;
      min-height: 0;
      background: color-mix(in srgb, var(--bg) 60%, transparent);
      backdrop-filter: blur(6px);
    }
    .chat-topbar {
      padding: 12px 18px;
      border-bottom: 1px solid var(--border);
      background: color-mix(in srgb, var(--surface) 78%, transparent);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }
    .chat-messages {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      padding: 16px 18px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .chat-msg {
      position: relative;
      display: flex;
      gap: 12px;
      padding: 8px 10px;
      border-radius: 11px;
      border: 1px solid transparent;
      transition: background 0.15s ease, border-color 0.15s ease;
      animation: vbFade 0.2s var(--ease);
    }
    .chat-msg:hover {
      background: color-mix(in srgb, var(--surface) 76%, transparent);
      border-color: var(--border);
    }
    .chat-avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 14px;
      color: #fff;
      flex-shrink: 0;
    }
    .chat-msg-body { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
    .chat-msg-head { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; }
    .chat-msg-user { font-size: 13px; font-weight: 700; color: var(--text); }
    .chat-msg-time { font-family: var(--font-mono); font-size: 10px; color: var(--muted); }
    .chat-reply-quote {
      font-size: 11px;
      color: var(--muted);
      padding: 4px 8px;
      border-left: 2px solid var(--accent);
      background: var(--surface-2);
      border-radius: 4px;
    }
    .chat-msg-text { font-size: 13px; line-height: 1.48; color: var(--text); word-break: break-word; }
    .chat-reactions { display: flex; gap: 5px; flex-wrap: wrap; margin-top: 2px; }
    .chat-react-pill {
      padding: 2px 7px;
      border-radius: 999px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      font-size: 11px;
      cursor: pointer;
    }
    .chat-react-pill:hover { border-color: var(--accent); background: var(--accent-soft); }
    .chat-hover-tools {
      position: absolute;
      top: 6px;
      right: 8px;
      display: flex;
      gap: 4px;
      opacity: 0;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 2px 4px;
      transition: opacity 0.14s ease;
    }
    .chat-msg:hover .chat-hover-tools { opacity: 1; }
    .chat-tool-btn {
      border: none;
      background: transparent;
      color: var(--muted);
      font-size: 12px;
      cursor: pointer;
      padding: 2px 5px;
      border-radius: 5px;
    }
    .chat-tool-btn:hover { background: var(--accent-soft); color: var(--text); }
    .chat-composer-wrap {
      padding: 10px 16px 14px;
      border-top: 1px solid var(--border);
      background: color-mix(in srgb, var(--surface) 84%, transparent);
      display: flex;
      flex-direction: column;
      gap: 7px;
    }

    /* ---------------- STUDYHUB ALL-IN-ONE MP3 PLAYER & AMBIENT MIXER ---------------- */
    .mp3-station-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 10px;
    }
    .mp3-station-card {
      padding: 11px 12px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--text);
      text-align: left;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      gap: 4px;
      transition: transform 0.2s var(--ease-spring), border-color 0.18s ease, background 0.18s ease;
    }
    .mp3-station-card:hover { border-color: var(--accent); transform: translateY(-2px); }
    .mp3-station-card.active {
      border-color: var(--accent);
      background: var(--accent-soft);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28);
    }
    .ambient-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 10px;
      background: var(--surface-2);
      border: 1px solid var(--border);
    }
    .music-track-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      max-height: 400px;
      overflow-y: auto;
      padding-right: 4px;
    }
    .music-track-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 9px 11px;
      border-radius: 11px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      transition: border-color 0.16s ease, background 0.16s ease, transform 0.15s ease;
    }
    .music-track-row:hover {
      border-color: var(--border-strong);
      background: color-mix(in srgb, var(--surface-2) 85%, var(--accent) 15%);
    }
    .music-track-row.active {
      border-color: var(--accent);
      background: var(--accent-soft);
    }
    .music-cover-box {
      position: relative;
      width: 44px;
      height: 44px;
      border-radius: 8px;
      overflow: hidden;
      flex-shrink: 0;
      background: radial-gradient(circle at 28% 24%, rgba(255, 255, 255, 0.2), #121212);
      border: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 13px;
      color: var(--muted);
    }
    .music-cover-box img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    /* ---------------- COMMAND PALETTE, PIP, NOTES, BADGES, CURSOR ---------------- */
    .vux-cursor-canvas {
      position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      z-index: 160;
      pointer-events: none;
    }
    .vux-cmd-backdrop {
      position: fixed;
      inset: 0;
      z-index: 190;
      background: rgba(5, 2, 3, 0.72);
      backdrop-filter: blur(8px);
      display: none;
      align-items: flex-start;
      justify-content: center;
      padding: 9vh 16px 20px;
    }
    .vux-cmd-backdrop.open { display: flex; }
    .vux-cmd-card {
      width: min(620px, 100%);
      background: color-mix(in srgb, var(--surface) 96%, transparent);
      border: 1px solid var(--border-strong);
      border-radius: 16px;
      box-shadow: 0 28px 72px rgba(0, 0, 0, 0.72);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      animation: vuxModalPop 0.22s var(--ease-spring);
    }
    .vux-cmd-results { max-height: 360px; overflow-y: auto; padding: 8px; display: flex; flex-direction: column; gap: 4px; }
    .vux-cmd-item {
      width: 100%;
      padding: 9px 12px;
      border-radius: 10px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--text);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      cursor: pointer;
      text-align: left;
      font-family: var(--font-ui);
    }
    .vux-cmd-item:hover, .vux-cmd-item.selected { background: var(--accent-soft); border-color: var(--accent); }

    .vux-notes-drawer {
      position: fixed;
      top: 14px;
      right: 14px;
      bottom: 14px;
      width: min(360px, 92vw);
      z-index: 84;
      background: color-mix(in srgb, var(--surface) 95%, transparent);
      backdrop-filter: blur(18px);
      border: 1px solid var(--border-strong);
      border-radius: 16px;
      box-shadow: 0 22px 54px rgba(0, 0, 0, 0.65);
      display: flex;
      flex-direction: column;
      padding: 14px;
      gap: 10px;
      transform: translateX(115%);
      transition: transform 0.28s var(--ease);
      pointer-events: none;
    }
    .vux-notes-drawer.open { transform: translateX(0); pointer-events: auto; }

    .vux-tools-drawer {
      position: fixed;
      top: 14px;
      right: 14px;
      bottom: 14px;
      width: min(392px, 94vw);
      z-index: 86;
      background: color-mix(in srgb, var(--surface) 96%, transparent);
      backdrop-filter: blur(18px);
      border: 1px solid var(--border-strong);
      border-radius: 16px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.74);
      display: flex;
      flex-direction: column;
      padding: 14px;
      gap: 10px;
      transform: translateX(118%);
      transition: transform 0.28s var(--ease);
      pointer-events: none;
    }
    .vux-tools-drawer.open { transform: translateX(0); pointer-events: auto; }
    .vux-tools-pane { display: none; flex-direction: column; gap: 10px; flex: 1; min-height: 0; overflow-y: auto; }
    .vux-tools-pane.active { display: flex; }
    .vux-calc-screen {
      padding: 10px 12px;
      border-radius: 12px;
      background: var(--bg);
      border: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      gap: 4px;
      text-align: right;
      font-family: var(--font-mono);
    }
    .vux-calc-grid {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 6px;
    }
    .vux-calc-btn {
      height: 36px;
      border-radius: 9px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--text);
      font-family: var(--font-mono);
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      transition: background 0.14s ease, border-color 0.14s ease, transform 0.1s ease;
    }
    .vux-calc-btn:hover { background: var(--accent-soft); border-color: var(--accent); }
    .vux-calc-btn:active { transform: scale(0.96); }
    .vux-calc-btn.op { color: var(--accent); }
    .vux-calc-btn.eq { background: var(--accent); color: var(--accent-text); border-color: var(--accent); }
    .vux-wb-canvas {
      width: 100%;
      height: 280px;
      border-radius: 12px;
      background: #09090b;
      border: 1px solid var(--border-strong);
      cursor: crosshair;
      touch-action: none;
      display: block;
    }
    .vux-wb-swatch {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      border: 2px solid rgba(255, 255, 255, 0.25);
      cursor: pointer;
    }
    .vux-wb-swatch.active { border-color: #ffffff; transform: scale(1.12); }
    .vux-pomo-card {
      padding: 16px;
      border-radius: 14px;
      background: var(--bg);
      border: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      text-align: center;
    }
    .vux-pomo-clock {
      font-family: var(--font-mono);
      font-size: 44px;
      font-weight: 800;
      font-variant-numeric: tabular-nums;
      letter-spacing: -0.02em;
      color: var(--text);
    }

    .chat-peer-activity {
      font-size: 10px;
      color: #93c5fd;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      margin-top: 1px;
    }
    .chat-activity-card {
      margin-top: 4px;
      padding: 9px 11px;
      border-radius: 11px;
      background: color-mix(in srgb, var(--surface-2) 92%, var(--accent) 8%);
      border: 1px solid var(--border-strong);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }

    /* ---------------- BOSS SCREEN (FAKE GOOGLE DOC OVERLAY) ---------------- */
    .vux-boss-screen {
      position: fixed;
      inset: 0;
      z-index: 99999;
      display: none;
      flex-direction: column;
      background: #f9fbfd;
      color: #202124;
      font-family: 'Roboto', Arial, Helvetica, sans-serif;
    }
    .vux-boss-screen.open { display: flex; }
    .vux-boss-topbar {
      background: #f9fbfd;
      padding: 8px 16px 6px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      border-bottom: 1px solid #e0e3e7;
    }
    .vux-boss-toolbar {
      margin: 6px 16px;
      padding: 5px 12px;
      border-radius: 20px;
      background: #edf2fa;
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 12px;
      color: #444746;
      overflow-x: auto;
      flex-shrink: 0;
    }
    .vux-boss-workspace {
      flex: 1;
      min-height: 0;
      overflow-y: auto;
      display: grid;
      grid-template-columns: 220px minmax(0, 1fr);
      padding: 14px 20px 40px;
      gap: 18px;
      background: #f0f4f9;
    }
    @media (max-width: 820px) {
      .vux-boss-workspace { grid-template-columns: 1fr; }
      .vux-boss-outline { display: none; }
    }
    .vux-boss-outline {
      font-size: 12px;
      color: #444746;
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 10px 8px;
    }
    .vux-boss-page {
      width: min(816px, 100%);
      min-height: 920px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #dadce0;
      box-shadow: 0 1px 4px rgba(60, 64, 67, 0.14);
      padding: 58px 68px;
      color: #202124;
      font-family: Arial, Helvetica, sans-serif;
      font-size: 14.5px;
      line-height: 1.65;
      outline: none;
    }

    .vux-pip-widget {
      position: fixed;
      right: 20px;
      bottom: 20px;
      width: 440px;
      height: 300px;
      min-width: 280px;
      min-height: 180px;
      max-width: 92vw;
      max-height: 84vh;
      resize: both;
      overflow: hidden;
      z-index: 150;
      border-radius: 14px;
      background: var(--surface);
      border: 1px solid var(--accent);
      box-shadow: 0 26px 64px rgba(0, 0, 0, 0.7);
      display: none;
      flex-direction: column;
    }
    .vux-pip-widget.open { display: flex; animation: vuxModalPop 0.24s var(--ease-spring); }
    .vux-pip-widget.minimized { height: 40px !important; min-height: 40px !important; resize: none; }
    .vux-pip-head {
      height: 40px;
      padding: 0 10px;
      background: var(--rail);
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      cursor: move;
      user-select: none;
      flex-shrink: 0;
    }
    .vux-pip-body { flex: 1; min-height: 0; background: #000; position: relative; }
    .vux-pip-body iframe { width: 100%; height: 100%; border: 0; display: block; background: #fff; }

    /* ---------------- SPLIT-SCREEN WORKSPACE ---------------- */
    .vux-workspace-bar {
      height: 36px;
      padding: 0 12px;
      background: color-mix(in srgb, var(--rail) 90%, transparent);
      backdrop-filter: blur(var(--glass-blur));
      border-bottom: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-shrink: 0;
      z-index: 15;
    }
    .vux-ws-left {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
      overflow: hidden;
    }
    .vux-ws-status {
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .vux-ws-controls {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }
    .vux-split-controls {
      display: none;
      align-items: center;
      gap: 6px;
    }
    .vux-split-controls.open { display: flex; }
    .vux-split-controls .select {
      height: 26px;
      font-size: 11px;
      padding: 0 8px;
      border-radius: 7px;
      max-width: 145px;
    }
    .stage-panes {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: row;
      position: relative;
      overflow: hidden;
      --split-left-pct: 50%;
    }
    .stage-panes.is-resizing-split iframe {
      pointer-events: none !important;
    }
    .vux-split-divider {
      display: none;
      width: 6px;
      background: var(--border);
      cursor: col-resize;
      flex-shrink: 0;
      order: 2;
      position: relative;
      z-index: 6;
      transition: background 0.14s ease;
    }
    .vux-split-divider::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 2px;
      height: 28px;
      border-radius: 2px;
      background: var(--muted);
      opacity: 0.6;
    }
    .vux-split-divider:hover,
    .vux-split-divider.dragging {
      background: var(--accent);
    }
    .stage-panes.is-split .vux-split-divider { display: block; }
    .stage-panes.is-split .view-panel { display: none; min-width: 220px; }
    .stage-panes.is-split .view-panel.split-left {
      display: flex;
      flex-direction: column;
      order: 1;
      flex: 0 0 var(--split-left-pct, 50%);
    }
    .stage-panes.is-split .view-panel.split-right {
      display: flex;
      flex-direction: column;
      order: 3;
      flex: 1 1 0%;
    }
    .stage-panes.is-split .view-panel.split-focused {
      box-shadow: inset 0 2px 0 var(--accent);
    }
    @media (max-width: 760px) {
      .vux-workspace-bar {
        height: auto;
        min-height: 36px;
        padding: 6px 8px;
        flex-wrap: wrap;
        gap: 6px;
      }
      .vux-ws-left {
        width: 100%;
        justify-content: space-between;
      }
      .vux-ws-controls {
        width: 100%;
        flex-wrap: wrap;
        justify-content: flex-start;
        gap: 4px;
        flex-shrink: 1;
      }
      .vux-ws-controls .pill-btn {
        height: 24px !important;
        padding: 0 8px !important;
        font-size: 10px !important;
      }
      .vux-lite-pill {
        top: 118px;
        left: 10px;
        right: 10px;
        max-width: none;
        padding: 6px 10px;
        font-size: 11px;
        gap: 6px;
      }
      .vux-split-controls .select { max-width: 105px; }
      .stage-panes.is-split { flex-direction: column; }
      .stage-panes.is-split .view-panel.split-left {
        flex: 0 0 var(--split-left-pct, 50%);
        min-height: 180px;
        min-width: 0;
      }
      .stage-panes.is-split .view-panel.split-right {
        min-height: 180px;
        min-width: 0;
      }
      .stage-panes.is-split .vux-split-divider {
        width: 100%;
        height: 6px;
        cursor: row-resize;
      }
      .stage-panes.is-split .vux-split-divider::after {
        width: 28px;
        height: 2px;
      }
    }

    /* ---------------- RETRO CONSOLES (EMULATORJS) ---------------- */
    .retro-dropzone {
      border: 1px dashed var(--border-strong);
      border-radius: 14px;
      background: color-mix(in srgb, var(--surface) 84%, transparent);
      padding: 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      transition: border-color 0.16s ease, background 0.16s ease;
    }
    .retro-dropzone.drag-over {
      border-color: var(--accent);
      background: var(--accent-soft);
    }
    .retro-stage {
      width: 100%;
      min-height: 460px;
      border-radius: 14px;
      border: 1px solid var(--border);
      background: #040404;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      position: relative;
    }
    .retro-empty-state {
      padding: 36px 24px;
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      max-width: 540px;
    }

    /* ---------------- CHAT ONLINE USERS, CONTEXT MENU & WEBRTC VOICE CALLING ---------------- */
    .chat-online-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
      max-height: 180px;
      overflow-y: auto;
    }
    .chat-peer-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 5px 7px;
      border-radius: 8px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--text);
      font-size: 12px;
      cursor: pointer;
      transition: background 0.14s ease, border-color 0.14s ease;
    }
    .chat-peer-row:hover,
    .chat-peer-row.active {
      background: var(--surface-2);
      border-color: var(--border);
    }
    .chat-peer-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #22c55e;
      flex-shrink: 0;
    }
    .chat-peer-more-btn {
      width: 22px;
      height: 22px;
      border-radius: 6px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--muted);
      font-size: 13px;
      line-height: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
    }
    .chat-peer-more-btn:hover {
      background: var(--accent-soft);
      color: var(--text);
      border-color: var(--border);
    }
    .vux-ctx-menu {
      position: fixed;
      z-index: 230;
      min-width: 196px;
      padding: 6px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--surface) 95%, #000 5%);
      backdrop-filter: blur(18px);
      border: 1px solid var(--border-strong);
      box-shadow: 0 20px 52px rgba(0, 0, 0, 0.78);
      display: none;
      flex-direction: column;
      gap: 3px;
    }
    .vux-ctx-menu.open {
      display: flex;
      animation: vuxModalPop 0.16s var(--ease-spring);
    }
    .vux-ctx-head {
      padding: 5px 9px 6px;
      border-bottom: 1px solid var(--border);
      margin-bottom: 2px;
      font-family: var(--font-mono);
      font-size: 10px;
      color: var(--muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .vux-ctx-item {
      width: 100%;
      padding: 8px 10px;
      border-radius: 8px;
      border: 0;
      background: transparent;
      color: var(--text);
      font-family: var(--font-ui);
      font-size: 12px;
      font-weight: 600;
      text-align: left;
      display: flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      transition: background 0.12s ease;
    }
    .vux-ctx-item:hover:not(:disabled) {
      background: var(--accent-soft);
      color: var(--accent);
    }
    .vux-ctx-item:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
    .vux-incoming-call {
      position: fixed;
      top: 18px;
      right: 18px;
      z-index: 220;
      width: min(330px, calc(100vw - 24px));
      padding: 16px;
      border-radius: 16px;
      background: color-mix(in srgb, var(--surface) 96%, #000 4%);
      backdrop-filter: blur(18px);
      border: 1px solid rgba(34, 197, 94, 0.55);
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.8);
      display: none;
      flex-direction: column;
      gap: 12px;
    }
    .vux-incoming-call.open {
      display: flex;
      animation: vuxModalPop 0.24s var(--ease-spring);
    }
    .vux-inc-avatar {
      width: 46px;
      height: 46px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 18px;
      flex-shrink: 0;
      box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.65);
      animation: vuxCallRingPulse 1.4s ease-out infinite;
    }
    @keyframes vuxCallRingPulse {
      0% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.7); }
      70% { box-shadow: 0 0 0 14px rgba(34, 197, 94, 0); }
      100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0); }
    }
    .vux-call-dock {
      display: none;
      flex-direction: column;
      gap: 7px;
      padding: 9px;
      border-radius: 11px;
      background: color-mix(in srgb, #10b981 12%, var(--surface));
      border: 1px solid rgba(34, 197, 94, 0.45);
      margin-bottom: 4px;
    }
    .vux-call-dock.active { display: flex; }
    .rail.compact .vux-call-dock-meta,
    body[data-nav-pos="top"] .vux-call-dock,
    body[data-nav-pos="dock"] .vux-call-dock {
      display: none !important;
    }
    .vux-call-rings {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .vux-call-avatar-ring {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-display);
      font-size: 11px;
      font-weight: 800;
      border: 2px solid transparent;
      transition: box-shadow 0.12s ease, border-color 0.12s ease;
      flex-shrink: 0;
    }
    .vux-call-avatar-ring.speaking {
      border-color: #22c55e;
      box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.35), 0 0 12px rgba(34, 197, 94, 0.7);
    }
    .vux-call-sfx-row {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 4px;
      padding-top: 2px;
    }
    .vux-call-sfx-btn {
      height: 22px;
      padding: 0 5px;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--text);
      font-family: var(--font-mono);
      font-size: 9px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      transition: border-color 0.14s ease, background 0.14s ease;
    }
    .vux-call-sfx-btn:hover {
      border-color: var(--accent);
      background: var(--accent-soft);
    }

    /* ---------------- DISCORD SOCIAL: #0001 BADGES, AVATAR BORDERS, FRIENDS & MOD ---------------- */
    .vux-owner-pill {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      padding: 1px 6px;
      border-radius: 6px;
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 800;
      color: #fef08a;
      background: linear-gradient(135deg, rgba(234, 179, 8, 0.24), rgba(249, 115, 22, 0.24));
      border: 1px solid rgba(250, 204, 21, 0.55);
      box-shadow: 0 0 12px rgba(250, 204, 21, 0.28);
      white-space: nowrap;
    }
    .vux-id-tag {
      display: inline-flex;
      align-items: center;
      padding: 1px 5px;
      border-radius: 5px;
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 700;
      color: var(--muted);
      background: var(--surface-2);
      border: 1px solid var(--border);
      white-space: nowrap;
    }
    .vux-status-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      flex-shrink: 0;
      border: 1.5px solid var(--bg);
    }
    .st-online { background: #22c55e; }
    .st-idle { background: #f59e0b; }
    .st-dnd { background: #ef4444; }
    .st-gaming { background: #a855f7; }

    .chat-avatar {
      position: relative;
      overflow: hidden;
    }
    .chat-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 50%;
      display: block;
    }
    .chat-avatar svg {
      width: 68%;
      height: 68%;
      display: block;
    }
    .av-border-none { border: 2px solid rgba(255, 255, 255, 0.16); }
    .av-border-neon-pulse {
      border: 2px solid var(--accent);
      box-shadow: 0 0 0 2px color-mix(in srgb, var(--accent) 32%, transparent);
    }
    .av-border-prismatic {
      border: 2px solid #38bdf8;
      box-shadow: 0 0 10px rgba(168, 85, 247, 0.55);
    }
    .av-border-owner-gold {
      border: 2px solid #facc15;
      box-shadow: 0 0 12px rgba(250, 204, 21, 0.6);
    }
    .av-border-cyber-scan {
      border: 2px solid #10b981;
      box-shadow: 0 0 10px rgba(16, 185, 129, 0.52);
    }
    .chat-mode-tabs {
      display: flex;
      gap: 4px;
      flex-wrap: wrap;
    }
    .chat-mode-tab {
      flex: 1;
      min-width: 64px;
      height: 27px;
      padding: 0 7px;
      border-radius: 7px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--muted);
      font-family: var(--font-ui);
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
    }
    .chat-mode-tab.active {
      background: var(--accent);
      color: var(--accent-text);
      border-color: transparent;
    }
    .chat-activity-feed {
      display: none;
      gap: 8px;
      padding: 10px 16px;
      border-bottom: 1px solid var(--border);
      background: color-mix(in srgb, var(--surface) 70%, transparent);
      overflow-x: auto;
      flex-shrink: 0;
    }
    .chat-activity-feed.open {
      display: flex;
    }
    .chat-feed-card {
      min-width: 225px;
      max-width: 260px;
      padding: 9px 11px;
      border-radius: 10px;
      background: var(--surface-2);
      border: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-shrink: 0;
    }
    .avatar-preset-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(46px, 1fr));
      gap: 7px;
      max-height: 185px;
      overflow-y: auto;
      padding: 2px;
    }
    .avatar-preset-btn {
      width: 46px;
      height: 46px;
      border-radius: 50%;
      border: 2px solid rgba(255, 255, 255, 0.16);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      color: #ffffff;
      transition: transform 0.14s ease, border-color 0.14s ease;
    }
    .avatar-preset-btn:hover { transform: scale(1.06); }
    .avatar-preset-btn.active {
      border-color: #ffffff;
      box-shadow: 0 0 0 3px var(--accent-soft);
    }
    .avatar-preset-btn svg { width: 24px; height: 24px; }

    .vux-ban-screen {
      position: fixed;
      inset: 0;
      z-index: 255;
      background: rgba(8, 3, 6, 0.96);
      backdrop-filter: blur(18px);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 24px;
    }
    .vux-ban-screen.open { display: flex; }

    /* ---------------- VUX CINEMA HERO & CONTINUE WATCHING ---------------- */
    .cinema-hero-banner {
      position: relative;
      min-height: 220px;
      border-radius: 16px;
      overflow: hidden;
      border: 1px solid var(--border-strong);
      background: var(--surface);
      display: flex;
      align-items: flex-end;
      padding: 22px;
      background-size: cover;
      background-position: center;
      box-shadow: 0 20px 52px rgba(0, 0, 0, 0.45);
    }
    .cinema-hero-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg, rgba(4, 6, 12, 0.94) 0%, rgba(4, 6, 12, 0.72) 55%, rgba(4, 6, 12, 0.25) 100%);
      z-index: 1;
    }
    .cinema-hero-content {
      position: relative;
      z-index: 2;
      max-width: 600px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .cinema-continue-wrap {
      display: none;
      flex-direction: column;
      gap: 8px;
    }
    .cinema-continue-wrap.open { display: flex; }
    .cinema-continue-row {
      display: flex;
      gap: 12px;
      overflow-x: auto;
      padding-bottom: 4px;
    }
    .cinema-continue-card {
      width: 210px;
      flex-shrink: 0;
      padding: 10px;
      border-radius: 12px;
      background: var(--surface);
      border: 1px solid var(--border);
      display: flex;
      align-items: center;
      gap: 10px;
      cursor: pointer;
      text-align: left;
      color: var(--text);
      transition: border-color 0.14s ease, transform 0.14s ease;
    }
    .cinema-continue-card:hover {
      border-color: var(--accent);
      transform: translateY(-2px);
    }
    .cinema-hub-platforms {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
    }
    @media (max-width: 820px) {
      .cinema-hub-platforms {
        grid-template-columns: 1fr;
      }
    }
    .cinema-platform-card {
      position: relative;
      padding: 18px;
      border-radius: 16px;
      background: linear-gradient(145deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.03));
      border: 1px solid rgba(255, 255, 255, 0.16);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 12px 32px rgba(0, 0, 0, 0.35);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 14px;
      overflow: hidden;
    }
    .cinema-platform-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    .cinema-platform-brand {
      display: flex;
      align-items: center;
      gap: 11px;
      min-width: 0;
    }
    .cinema-platform-logo {
      width: 42px;
      height: 42px;
      border-radius: 11px;
      display: grid;
      place-items: center;
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 16px;
      flex-shrink: 0;
      border: 1px solid rgba(255, 255, 255, 0.18);
    }
    .cinema-drm-tip {
      padding: 12px 16px;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.14);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    .cinema-channels-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 12px;
    }
    .cinema-channel-card {
      padding: 14px;
      border-radius: 14px;
      background: rgba(255, 255, 255, 0.055);
      border: 1px solid rgba(255, 255, 255, 0.14);
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 12px;
      transition: border-color 0.16s var(--ease), transform 0.16s var(--ease), background 0.16s var(--ease);
    }
    .cinema-channel-card:hover {
      border-color: var(--accent);
      background: rgba(255, 255, 255, 0.08);
      transform: translateY(-2px);
    }
    .cinema-quick-watch-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(215px, 1fr));
      gap: 12px;
    }
    .cinema-quick-card {
      border-radius: 14px;
      overflow: hidden;
      background: var(--surface);
      border: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      cursor: pointer;
      text-align: left;
      color: var(--text);
      padding: 0;
      transition: border-color 0.16s var(--ease), transform 0.16s var(--ease);
    }
    .cinema-quick-card:hover {
      border-color: var(--accent);
      transform: translateY(-2px);
    }
    .cinema-quick-thumb {
      position: relative;
      width: 100%;
      aspect-ratio: 16 / 9;
      background: var(--surface-2);
      overflow: hidden;
    }
    .cinema-quick-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    /* ---------------- PROXY UI HUB (${PROXY_UI_SHELLS.length} SHELLS) & SCALED LIVE PREVIEWS ---------------- */
    .uihub-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(236px, 1fr));
      gap: 12px;
      max-height: 410px;
      overflow-y: auto;
      padding-right: 4px;
    }
    .uihub-card {
      appearance: none;
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 10px;
      border-radius: calc(var(--ui-radius) + 2px);
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--text);
      font-family: var(--font-ui);
      text-align: left;
      cursor: pointer;
      transition: border-color 0.16s var(--ease), transform 0.14s var(--ease), box-shadow 0.16s var(--ease);
    }
    .uihub-card:hover {
      border-color: var(--accent);
      transform: translateY(-2px);
      box-shadow: 0 12px 26px rgba(0, 0, 0, 0.42);
    }
    .uihub-card.active {
      border-color: var(--accent);
      box-shadow: 0 0 0 2px var(--accent-soft);
    }
    .uihub-preview {
      width: 100%;
      height: 122px;
      border-radius: 9px;
      overflow: hidden;
      position: relative;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: #06070b;
    }
    .uihub-live-viewport {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
    }
    .uihub-live-canvas {
      width: 454.55%;
      height: 454.55%;
      transform: scale(0.22);
      transform-origin: top left;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      user-select: none;
    }
    .ulc-bar {
      height: 46px;
      padding: 0 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.12);
      flex-shrink: 0;
    }
    .ulc-tabs {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .ulc-tab {
      height: 30px;
      padding: 0 16px;
      border-radius: 9px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-weight: 700;
      border: 1px solid rgba(255, 255, 255, 0.12);
    }
    .ulc-omni {
      flex: 1;
      max-width: 420px;
      height: 30px;
      border-radius: 999px;
      padding: 0 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 12px;
      border: 1px solid rgba(255, 255, 255, 0.16);
    }
    .ulc-body {
      flex: 1;
      min-height: 0;
      display: flex;
      position: relative;
    }
    .ulc-rail {
      width: 158px;
      padding: 16px 12px;
      display: flex;
      flex-direction: column;
      gap: 9px;
      border-right: 1px solid rgba(255, 255, 255, 0.1);
      flex-shrink: 0;
    }
    .ulc-rail.compact { width: 58px; align-items: center; padding: 14px 8px; }
    .ulc-rail.right { order: 2; border-right: 0; border-left: 1px solid rgba(255, 255, 255, 0.1); }
    .ulc-nav-item {
      height: 32px;
      padding: 0 12px;
      border-radius: 9px;
      display: flex;
      align-items: center;
      gap: 9px;
      font-size: 13px;
      font-weight: 700;
    }
    .ulc-stage {
      flex: 1;
      padding: 26px 34px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 18px;
      position: relative;
    }
    .ulc-hero-title {
      font-size: 46px;
      font-weight: 900;
      letter-spacing: -0.04em;
      line-height: 1;
    }
    .ulc-search-big {
      width: min(640px, 84%);
      height: 52px;
      border-radius: 999px;
      padding: 0 22px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 17px;
      font-weight: 600;
      border: 2px solid rgba(255, 255, 255, 0.18);
    }
    .ulc-card-row {
      display: flex;
      gap: 14px;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
    }
    .ulc-app-card {
      width: 138px;
      height: 82px;
      border-radius: 14px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      font-size: 13px;
      font-weight: 700;
      border: 1px solid rgba(255, 255, 255, 0.14);
    }
    .ulc-circle-app {
      width: 72px;
      height: 72px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      font-weight: 800;
      border: 1px solid rgba(255, 255, 255, 0.2);
    }
    .ulc-dock {
      position: absolute;
      bottom: 16px;
      left: 50%;
      transform: translateX(-50%);
      height: 52px;
      padding: 0 18px;
      border-radius: 22px;
      display: flex;
      align-items: center;
      gap: 12px;
      border: 1px solid rgba(255, 255, 255, 0.22);
    }
    .ulc-solara-desktop {
      flex: 1;
      position: relative;
      padding: 22px 26px 76px;
      display: flex;
      gap: 24px;
    }
    .ulc-solara-icons {
      display: grid;
      grid-template-columns: repeat(2, 66px);
      gap: 14px;
      align-content: start;
    }
    .ulc-solara-icon {
      width: 66px;
      height: 66px;
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 800;
      border: 1px solid rgba(255, 255, 255, 0.22);
    }
    .ulc-solara-win {
      flex: 1;
      border-radius: 18px;
      border: 1px solid rgba(255, 255, 255, 0.24);
      padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 14px;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
    }
    .ulc-taskbar {
      position: absolute;
      bottom: 12px;
      left: 18px;
      right: 18px;
      height: 50px;
      border-radius: 16px;
      padding: 0 18px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border: 1px solid rgba(255, 255, 255, 0.22);
    }
    .uihub-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      font-size: 10px;
      color: var(--muted);
    }

    /* Arc Vertical Sidebar Workspace Stack */
    .vux-arc-workspace-panel {
      display: none;
      flex-direction: column;
      gap: 7px;
      padding: 6px 2px 4px;
      border-bottom: 1px solid var(--border);
      margin-bottom: 4px;
    }
    body[data-ui-shell="arc-vertical"] .vux-arc-workspace-panel {
      display: flex;
    }
    body[data-ui-shell="arc-vertical"] .rail.compact .vux-arc-workspace-panel {
      display: none;
    }
    .vux-arc-pinned-row {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 5px;
    }
    .vux-arc-pin-btn {
      height: 28px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--text);
      font-family: var(--font-ui);
      font-size: 10px;
      font-weight: 700;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: border-color 0.14s var(--ease), background 0.14s var(--ease);
    }
    .vux-arc-pin-btn:hover {
      border-color: var(--accent);
      background: var(--accent-soft);
    }
    .vux-arc-tabs-list {
      display: flex;
      flex-direction: column;
      gap: 3px;
      max-height: 148px;
      overflow-y: auto;
    }
    .vux-arc-tab-row {
      display: flex;
      align-items: center;
      gap: 5px;
      padding: 5px 7px;
      border-radius: 8px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--muted);
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      text-align: left;
    }
    .vux-arc-tab-row:hover {
      background: var(--surface-2);
      color: var(--text);
    }
    .vux-arc-tab-row.active {
      background: var(--accent-soft);
      border-color: var(--accent);
      color: var(--text);
    }

    /* macOS Bottom Glass Dock (Nebula Glass Dock & Utopia Pill Switcher) */
    .vux-shell-dock {
      position: fixed;
      bottom: 12px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 68;
      display: none;
      align-items: flex-end;
      gap: 6px;
      padding: 7px 12px;
      border-radius: 20px;
      background: color-mix(in srgb, var(--surface) 84%, transparent);
      backdrop-filter: blur(var(--glass-blur));
      border: 1px solid var(--border-strong);
      box-shadow: 0 20px 50px rgba(0, 0, 0, 0.58);
      max-width: calc(100vw - 24px);
      overflow-x: auto;
      scrollbar-width: none;
    }
    .vux-shell-dock::-webkit-scrollbar { display: none; }
    body[data-ui-shell="nebula-glass-dock"] .vux-shell-dock,
    body[data-ui-shell="utopia-futuristic"] .vux-shell-dock {
      display: flex;
    }
    body[data-ui-shell="nebula-glass-dock"] .rail,
    body[data-ui-shell="utopia-futuristic"] .rail {
      display: none !important;
    }
    body[data-ui-shell="nebula-glass-dock"] .rail-reopen-btn,
    body[data-ui-shell="utopia-futuristic"] .rail-reopen-btn {
      display: none !important;
    }
    .vux-dock-btn {
      appearance: none;
      height: 36px;
      padding: 0 11px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--text);
      font-family: var(--font-ui);
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      transition: transform 0.16s var(--ease-spring), border-color 0.14s ease, background 0.14s ease;
    }
    body[data-ui-shell="nebula-glass-dock"] .vux-dock-btn:hover {
      transform: scale(1.18) translateY(-5px);
      border-color: var(--accent);
      background: var(--accent-soft);
    }
    body[data-ui-shell="utopia-futuristic"] .vux-shell-dock {
      border-radius: 999px;
      padding: 5px 10px;
    }
    body[data-ui-shell="utopia-futuristic"] .vux-dock-btn {
      border-radius: 999px;
      height: 30px;
      padding: 0 12px;
    }
    .vux-dock-btn.active {
      background: var(--accent);
      color: var(--accent-text);
      border-color: transparent;
    }

    /* Corner Mini-Icon Pills & Stealth 9-Dot App Launcher (Emerald, Shuttle, Google Stealth) */
    .vux-shell-corner-pills {
      position: fixed;
      top: 44px;
      right: 12px;
      z-index: 66;
      display: none;
      align-items: center;
      gap: 5px;
      padding: 4px 6px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--surface) 84%, transparent);
      backdrop-filter: blur(var(--glass-blur));
      border: 1px solid var(--border);
      box-shadow: 0 10px 26px rgba(0, 0, 0, 0.42);
    }
    body[data-ui-shell="emerald-minimalist"] .vux-shell-corner-pills,
    body[data-ui-shell="shuttle-space"] .vux-shell-corner-pills,
    body[data-ui-shell="google-stealth"] .vux-shell-corner-pills {
      display: flex;
    }
    body[data-ui-shell="google-stealth"] .vux-shell-corner-pills {
      top: 10px;
      right: 14px;
    }
    .vux-corner-btn {
      appearance: none;
      height: 26px;
      padding: 0 9px;
      border-radius: 999px;
      border: 1px solid transparent;
      background: transparent;
      color: var(--muted);
      font-family: var(--font-ui);
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      transition: background 0.14s ease, color 0.14s ease, border-color 0.14s ease;
    }
    .vux-corner-btn:hover,
    .vux-corner-btn.active {
      background: var(--accent-soft);
      color: var(--text);
      border-color: var(--border);
    }
    .vux-stealth-launcher {
      position: fixed;
      top: 44px;
      right: 14px;
      z-index: 95;
      width: 264px;
      padding: 12px;
      border-radius: 16px;
      background: color-mix(in srgb, var(--surface) 95%, transparent);
      backdrop-filter: blur(18px);
      border: 1px solid var(--border-strong);
      box-shadow: 0 22px 52px rgba(0, 0, 0, 0.65);
      display: none;
      flex-direction: column;
      gap: 8px;
    }
    .vux-stealth-launcher.open { display: flex; }
    .vux-stealth-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 6px;
    }
    .vux-stealth-app {
      appearance: none;
      padding: 9px 6px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--text);
      font-family: var(--font-ui);
      font-size: 11px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      transition: border-color 0.14s ease, background 0.14s ease;
    }
    .vux-stealth-app:hover {
      border-color: var(--accent);
      background: var(--accent-soft);
    }

    /* Shell-Specific Outer Chrome Transformations */
    .vux-cloak-front-btn { display: none; }
    body[data-ui-shell="shadow-stealth"] .vux-cloak-front-btn {
      display: inline-flex;
      border-color: var(--border-strong);
      color: var(--text);
    }
    body[data-ui-shell="rammerhead-classic"] .rail,
    body[data-ui-shell="rammerhead-classic"] .vux-workspace-bar,
    body[data-ui-shell="rammerhead-classic"] .card,
    body[data-ui-shell="rammerhead-classic"] .panel-box {
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      border-radius: 4px !important;
    }
    body[data-ui-shell="pyrus-neon-cyber"] .vux-workspace-bar,
    body[data-ui-shell="pyrus-neon-cyber"] .rail {
      border-color: rgba(244, 63, 94, 0.35);
      box-shadow: 0 0 22px rgba(244, 63, 94, 0.12);
    }
    body[data-ui-shell="google-stealth"] .vux-workspace-bar {
      height: 30px;
      opacity: 0.85;
      background: var(--bgSec, #171717);
    }
    body[data-ui-shell="google-stealth"] .rail,
    body[data-ui-shell="google-stealth"] .rail-reopen-btn {
      display: none !important;
    }
    body[data-ui-shell="google-stealth"] .vux-ws-left .eyebrow {
      display: none;
    }
    body[data-ui-shell="studyhub-academic"] .vux-workspace-bar {
      background: #151b23;
      border-bottom-color: #30363d;
    }
    body[data-ui-shell="monoxide"] .rail,
    body[data-ui-shell="monoxide"] .vux-workspace-bar,
    body[data-ui-shell="monoxide"] .card,
    body[data-ui-shell="monoxide"] .panel-box {
      border-radius: 6px !important;
      border-color: #26262b;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }
    body[data-ui-shell="solara-os"] .vux-shell-dock {
      display: flex;
      left: 12px;
      right: 12px;
      transform: none;
      max-width: none;
      justify-content: center;
      border-radius: 14px;
    }
    body[data-ui-shell="solara-os"] .rail,
    body[data-ui-shell="solara-os"] .rail-reopen-btn {
      display: none !important;
    }
    body[data-ui-shell="boba-rail"] .rail {
      border-right-color: rgba(216, 180, 254, 0.34);
    }
    body[data-ui-shell="frogies-arcade"] .vux-workspace-bar,
    body[data-ui-shell="frogies-arcade"] .rail {
      border-color: rgba(74, 222, 128, 0.34);
      box-shadow: 0 0 20px rgba(74, 222, 128, 0.12);
    }
    body[data-ui-shell="voya"] .vux-workspace-bar,
    body[data-ui-shell="voya"] .rail {
      border-color: rgba(168, 85, 247, 0.34);
    }
  </style>
  <style id="vux-user-custom-css"></style>
</head>
<body>
  <div class="vb-live-wallpaper" id="vb-live-wallpaper" aria-hidden="true">
    <video id="vb-wallpaper-video" autoplay loop muted playsinline></video>
    <img id="vb-wallpaper-img" alt="" />
  </div>
  <div class="vb-dynamic-bg" id="vb-dynamic-bg" aria-hidden="true"></div>
  <canvas class="vb-bg-canvas" id="vb-bg-canvas" aria-hidden="true"></canvas>
  <canvas class="vux-cursor-canvas" id="vux-cursor-canvas" aria-hidden="true"></canvas>

  <div class="app-shell">
    <button type="button" class="rail-reopen-btn" id="btn-rail-reopen" aria-label="Show Sidebar Menu">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
      <span>Vux Menu</span>
    </button>

    <!-- Collapsible Glassmorphic Sidebar Rail -->
    <aside class="rail" id="rail" aria-label="Vux Navigation">
      <div class="rail-top">
        <div class="rail-header">
          <div class="rail-brand">
            <span class="rail-logo-mark">${VUX_CREST_SVG}</span>
            <span class="rail-logo-name">Vux</span>
          </div>
          <button type="button" class="rail-collapse-btn" id="btn-rail-toggle" aria-expanded="true" aria-label="Collapse or Expand Sidebar" title="Collapse / Expand Sidebar">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
        </div>

        <div class="vux-online-badge" id="vux-online-badge" title="Active Vux browser sessions">
          <span style="display:inline-flex;align-items:center;gap:6px;">
            <span class="vux-online-dot" aria-hidden="true"></span>
            <span>Online Now</span>
          </span>
          <span id="vux-online-count" style="font-family:var(--font-mono);color:#4ade80;">1 active</span>
        </div>

        <button type="button" class="rail-btn" id="btn-rail-cmdk" aria-label="Quick Command Search (Ctrl+K)" title="Quick Search (Ctrl+K)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <span class="rail-label">Command Search</span>
          <span class="rail-badge">Ctrl+K</span>
        </button>

        <div class="rail-cat" data-rcat="browse">
          <button type="button" class="rail-cat-head" aria-expanded="true"><span>Browse</span><span class="rail-cat-chevron">▾</span></button>
          <div class="rail-cat-items">
            <button type="button" class="rail-btn active" data-view="browser" aria-label="Vux Proxy Browser" title="Vux Proxy Browser">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
              <span class="rail-label">Vux Browser</span>
            </button>
            <button type="button" class="rail-btn" id="btn-rail-ai" data-view="ai" aria-label="Vux.ai Private Assistant" title="Vux.ai">
              ${VUX_AI_CREST_SVG}
              <span class="rail-label">Vux.ai</span>
              <span class="rail-badge">AI</span>
            </button>
          </div>
        </div>

        <div class="vux-arc-workspace-panel" id="vux-arc-workspace-panel" aria-label="Arc Vertical Workspace">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
            <span class="rail-group-label" style="margin:0;">Pinned Spaces</span>
            <button type="button" class="btn" id="btn-arc-new-tab" style="height:22px;padding:0 7px;font-size:10px;">+ Tab</button>
          </div>
          <div class="vux-arc-pinned-row" id="vux-arc-pinned-row">
            <button type="button" class="vux-arc-pin-btn" data-arc-go="https://discord.com/app" title="Discord">DC</button>
            <button type="button" class="vux-arc-pin-btn" data-arc-go="https://www.youtube.com" title="YouTube">YT</button>
            <button type="button" class="vux-arc-pin-btn" data-arc-go="https://github.com" title="GitHub">GH</button>
            <button type="button" class="vux-arc-pin-btn" data-arc-go="https://www.desmos.com/calculator" title="Desmos">DS</button>
          </div>
          <span class="rail-group-label" style="margin:2px 0 0;">Open Browser Tabs</span>
          <div class="vux-arc-tabs-list" id="vux-arc-tabs-list"></div>
        </div>

        <div class="rail-cat" data-rcat="play">
          <button type="button" class="rail-cat-head" aria-expanded="true"><span>Play</span><span class="rail-cat-chevron">▾</span></button>
          <div class="rail-cat-items">
            <button type="button" class="rail-btn" data-view="modules" aria-label="All Games Hub" title="All Games">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><line x1="15" y1="13" x2="15.01" y2="13"/><line x1="18" y1="11" x2="18.01" y2="11"/><rect x="2" y="6" width="20" height="12" rx="6"/></svg>
              <span class="rail-label">All Games</span>
              <span class="rail-badge" id="badge-modules">0</span>
            </button>
            <button type="button" class="rail-btn" data-view="seraph" aria-label="Seraph Games Library" title="Seraph Games">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              <span class="rail-label">Seraph Games</span>
              <span class="rail-badge" id="badge-seraph">0</span>
            </button>
            <button type="button" class="rail-btn" data-view="gmshelf" aria-label="GMShelf Games Library" title="GMShelf Games">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><line x1="7" y1="7" x2="11" y2="7"/><line x1="7" y1="17" x2="13" y2="17"/></svg>
              <span class="rail-label">GMShelf</span>
              <span class="rail-badge" id="badge-gmshelf">0</span>
            </button>
            <button type="button" class="rail-btn" data-view="ckv" aria-label="CKV Games Library" title="CKV Games">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 19 6.5 19 17.5 12 22 5 17.5 5 6.5 12 2"/><path d="M9.5 12l2 2 3.5-4"/></svg>
              <span class="rail-label">CKV Games</span>
              <span class="rail-badge" id="badge-ckv">0</span>
            </button>
            <button type="button" class="rail-btn" data-view="gnmath" aria-label="gn-math Script and Zones" title="gn-math Script">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
              <span class="rail-label">gn-math Script</span>
              <span class="rail-badge" id="badge-gn">0</span>
            </button>
            <button type="button" class="rail-btn" data-view="retro" aria-label="Retro Consoles Emulator" title="Retro Consoles (GBA, NDS, N64, SNES, NES, PS1)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="3"/><path d="M6 12h4"/><path d="M8 10v4"/><circle cx="15.5" cy="11" r="1"/><circle cx="17.5" cy="13" r="1"/></svg>
              <span class="rail-label">Retro Consoles</span>
              <span class="rail-badge">ROM</span>
            </button>
          </div>
        </div>

        <div class="rail-cat" data-rcat="watch">
          <button type="button" class="rail-cat-head" aria-expanded="true"><span>Watch</span><span class="rail-cat-chevron">▾</span></button>
          <div class="rail-cat-items">
            <button type="button" class="rail-btn" data-view="movies" aria-label="Vux Cinema Movies and TV" title="Vux Cinema (Movies & TV)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/></svg>
              <span class="rail-label">Vux Cinema</span>
            </button>
            <button type="button" class="rail-btn" data-view="books" aria-label="Books and Manga" title="Books & Manga">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              <span class="rail-label">Books &amp; Manga</span>
            </button>
          </div>
        </div>

        <div class="rail-cat" data-rcat="listen">
          <button type="button" class="rail-cat-head" aria-expanded="true"><span>Listen</span><span class="rail-cat-chevron">▾</span></button>
          <div class="rail-cat-items">
            <button type="button" class="rail-btn" data-view="music" aria-label="Vux StudyHub MP3 Player" title="MP3 &amp; Ambient Player">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
              <span class="rail-label">MP3 &amp; Ambient</span>
            </button>
          </div>
        </div>

        <div class="rail-cat" data-rcat="social">
          <button type="button" class="rail-cat-head" aria-expanded="true"><span>Social</span><span class="rail-cat-chevron">▾</span></button>
          <div class="rail-cat-items">
            <button type="button" class="rail-btn" data-view="chat" aria-label="Vux Discord Community Chat" title="Vux Chat">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <span class="rail-label">Vux Chat</span>
              <span class="rail-badge" id="badge-chat">#ID</span>
            </button>
          </div>
        </div>

        <div class="rail-cat" data-rcat="apps">
          <button type="button" class="rail-cat-head" aria-expanded="true"><span>Apps</span><span class="rail-cat-chevron">▾</span></button>
          <div class="rail-cat-items">
            <button type="button" class="rail-btn" data-view="apps" aria-label="Web Apps Hub (${APPS_CATALOG.length} Apps)" title="Apps Hub (${APPS_CATALOG.length} Web Apps)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>
              <span class="rail-label">Apps</span>
              <span class="rail-badge" id="badge-apps">${APPS_CATALOG.length}</span>
            </button>
          </div>
        </div>

        <div class="rail-cat" data-rcat="studio">
          <button type="button" class="rail-cat-head" aria-expanded="true"><span>Studio</span><span class="rail-cat-chevron">▾</span></button>
          <div class="rail-cat-items">
            <button type="button" class="rail-btn" id="btn-rail-notes" aria-label="Open Scratchpad Notes" title="Scratchpad Notes">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
              <span class="rail-label">Scratchpad</span>
            </button>
            <button type="button" class="rail-btn" id="btn-rail-tools" aria-label="Open Utility Tools Drawer (Calculator, Whiteboard, Timer)" title="Utility Tools (Calculator, Whiteboard, Timer)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="10" y2="11"/><line x1="14" y1="11" x2="16" y2="11"/><line x1="8" y1="16" x2="10" y2="16"/><line x1="14" y1="16" x2="16" y2="16"/></svg>
              <span class="rail-label">Tools Drawer</span>
            </button>
            <button type="button" class="rail-btn" id="btn-rail-badges" aria-label="Daily Streak and Badges" title="Streak &amp; Badges">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>
              <span class="rail-label">Streak &amp; Badges</span>
              <span class="rail-badge" id="badge-streak-days">1d</span>
            </button>
            <button type="button" class="rail-btn" id="btn-open-settings" aria-label="Vux Customization Studio &amp; ${THEMES_CATALOG.length} Themes" title="Vux Customization Studio (${THEMES_CATALOG.length} Themes, ${FONT_LIBRARY_CATALOG.length}+ Fonts)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
              <span class="rail-label">Studio Settings</span>
              <span class="rail-badge">${THEMES_CATALOG.length}</span>
            </button>
          </div>
        </div>
      </div>

      <div class="rail-bottom">
        <div class="rail-divider"></div>
        <audio id="vux-rtc-remote-audio" autoplay playsinline style="display:none;"></audio>
        <div class="vux-call-dock" id="vux-call-dock" aria-live="polite">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
            <div class="vux-call-rings">
              <span class="vux-call-avatar-ring" id="vux-call-local-ring" title="You">Y</span>
              <span class="vux-call-avatar-ring" id="vux-call-remote-ring" title="Peer">P</span>
            </div>
            <div class="vux-call-dock-meta" style="flex:1;min-width:0;">
              <div id="vux-call-peer-name" style="font-size:11px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Voice Call</div>
              <div id="vux-call-timer" style="font-family:var(--font-mono);font-size:10px;font-variant-numeric:tabular-nums;color:#4ade80;">00:00</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:4px;">
            <button type="button" class="btn" id="vux-call-mute" style="flex:1;height:24px;padding:0 6px;font-size:10px;">Mute</button>
            <button type="button" class="btn" id="vux-call-deafen" style="flex:1;height:24px;padding:0 6px;font-size:10px;">Deafen</button>
            <button type="button" class="btn" id="vux-call-hangup" style="height:24px;padding:0 8px;font-size:10px;border-color:rgba(244,63,94,0.5);color:#fda4af;">End</button>
          </div>
          <div class="vux-call-sfx-row" id="vux-call-sfx-row" aria-label="Call Soundboard">
            ${CALL_SOUNDBOARD_SOUNDS.map((s) => `<button type="button" class="vux-call-sfx-btn" data-callsfx="${s.id}" title="Play ${s.label} soundboard SFX">${s.label}</button>`).join('')}
          </div>
        </div>
        <div class="vux-perf-pill" id="vux-perf-pill">
          <span id="vux-fps-text">60 FPS</span>
          <span id="vux-ping-text">Wisp: --</span>
          <button type="button" class="vux-wake-btn" id="btn-wake-wisp" title="Ping Mercury &amp; Render Wisp servers">Wake</button>
        </div>

        <button type="button" class="rail-btn" id="btn-rail-standalone-blob" aria-label="Open Standalone :blob Window" title="Open Standalone :blob Window">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          <span class="rail-label">Standalone :blob</span>
        </button>

        <button type="button" class="rail-btn" id="btn-rail-hide" aria-label="Auto-Hide Sidebar" title="Hide Sidebar for Fullscreen Width">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg>
          <span class="rail-label">Hide Sidebar</span>
        </button>

        <button type="button" class="rail-btn panic" id="btn-rail-panic" aria-label="Panic Redirect to Google Classroom (Esc)" title="Panic (Esc) — Google Classroom">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <span class="rail-label">Panic (Esc)</span>
        </button>
      </div>
    </aside>

    <!-- Main Content Stage -->
    <div class="stage-wrap">
      <div class="mobile-bar">
        <button type="button" class="btn" id="btn-mobile-menu" aria-label="Open Navigation Menu">Menu</button>
        <span style="font-weight:800;color:var(--accent);font-size:15px;font-family:var(--font-display);">Vux</span>
        <button type="button" class="btn" id="btn-mobile-panic" style="border-color:rgba(244,63,94,0.4);color:#fda4af;">Panic (Esc)</button>
      </div>

      <div class="vux-workspace-bar" id="vux-workspace-bar">
        <div class="vux-ws-left">
          <span class="eyebrow" style="font-size:10px;">Vux Workspace</span>
          <span class="vux-ws-status" id="vux-ws-status">Single View · Vux Browser</span>
        </div>
        <div class="vux-ws-controls">
          <div class="vux-split-controls" id="split-view-controls">
            <select class="select" id="split-left-select" aria-label="Left Split Pane View"></select>
            <button type="button" class="btn" id="btn-split-swap" style="height:26px;padding:0 8px;font-size:11px;" title="Swap Split Panes">Swap</button>
            <select class="select" id="split-right-select" aria-label="Right Split Pane View"></select>
          </div>
          <button type="button" class="pill-btn" id="btn-ws-ui-hub" style="height:26px;padding:0 10px;font-size:11px;" title="Open Proxy UI Hub (${PROXY_UI_SHELLS.length} Complete Interface Shells)">UI Hub (${PROXY_UI_SHELLS.length} Shells)</button>
          <button type="button" class="pill-btn vux-cloak-front-btn" id="btn-ws-cloak-instant" style="height:26px;padding:0 10px;font-size:11px;" title="Instantly cloak tab title &amp; favicon">Instant Cloak</button>
          <button type="button" class="pill-btn" id="btn-ws-tools" style="height:26px;padding:0 10px;font-size:11px;">Tools</button>
          <button type="button" class="pill-btn" id="btn-ws-boss" style="height:26px;padding:0 10px;font-size:11px;" title="Double-tap Shift anywhere to toggle Boss Screen">Boss Doc (Shift×2)</button>
          <button type="button" class="pill-btn" id="btn-split-view-toggle" style="height:26px;padding:0 10px;font-size:11px;">Split View: Off</button>
        </div>
      </div>

      <div class="stage-panes" id="stage-panes">
        <div class="vux-split-divider" id="vux-split-divider" role="separator" aria-orientation="vertical" title="Drag to resize split panes"></div>

      <!-- 1. Vux Scramjet v2 Frontpage -->
      <section class="view-panel active" id="view-browser" aria-label="Vux Proxy Browser">
        <iframe
          id="valbrowse-proxy-frame"
          title="Vux Scramjet v2 Browser"
          src="${scramjetSrc.replace(/"/g, '&quot;')}"
          allow="autoplay; gamepad; fullscreen"
          allowtransparency="true"
          referrerpolicy="no-referrer"
          style="width:100%;height:100%;border:0;display:block;background:transparent;"
        ></iframe>
      </section>

      <!-- 1B. Built-In Discord-Styled Community Chat + #0001 IDs + Friends + Groups + Mod (Vux Chat) -->
      <section class="view-panel" id="view-chat" aria-label="Vux Community Chat Room">
        <div class="vux-chat-shell">
          <div class="chat-sidebar">
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div style="display:flex;align-items:center;justify-content:space-between;padding:0 2px;">
                <span class="eyebrow">Vux Social</span>
                <span class="sub" id="chat-sync-status">Live Sync</span>
              </div>

              <div class="chat-mode-tabs" id="chat-sidebar-tabs" role="tablist" aria-label="Social Sections">
                <button type="button" class="chat-mode-tab active" data-socialtab="channels">Channels</button>
                <button type="button" class="chat-mode-tab" data-socialtab="friends">Friends</button>
                <button type="button" class="chat-mode-tab" data-socialtab="groups">Groups</button>
                <button type="button" class="chat-mode-tab" data-socialtab="dms">DMs</button>
              </div>

              <div id="social-pane-channels" style="display:flex;flex-direction:column;gap:10px;">
                <div style="display:flex;flex-direction:column;gap:4px;" id="chat-channel-list"></div>
              </div>

              <div id="social-pane-friends" style="display:none;flex-direction:column;gap:8px;">
                <form id="chat-add-friend-form" style="display:flex;gap:4px;">
                  <input type="text" class="input" id="chat-add-friend-input" placeholder="Add #0002..." aria-label="Friend Tag ID" maxlength="10" style="flex:1;height:28px;font-size:11px;padding:0 8px;" />
                  <button type="submit" class="btn btn-primary" style="height:28px;padding:0 8px;font-size:11px;">Add</button>
                </form>
                <div id="chat-friend-requests" style="display:flex;flex-direction:column;gap:4px;"></div>
                <span class="eyebrow" style="font-size:10px;padding:0 2px;">Friends List</span>
                <div id="chat-friends-list" class="chat-online-list" style="max-height:130px;"></div>
              </div>

              <div id="social-pane-groups" style="display:none;flex-direction:column;gap:6px;">
                <div style="display:flex;align-items:center;justify-content:space-between;">
                  <span class="eyebrow" style="font-size:10px;">Group Chats</span>
                  <button type="button" class="btn btn-primary" id="btn-open-create-group" style="height:24px;padding:0 8px;font-size:11px;" title="Create Group Chat">+ New</button>
                </div>
                <div id="chat-groups-list" style="display:flex;flex-direction:column;gap:4px;"></div>
              </div>

              <div id="social-pane-dms" style="display:none;flex-direction:column;gap:6px;">
                <span class="eyebrow" style="font-size:10px;">Direct Messages</span>
                <div class="chat-online-list" id="chat-dm-list"></div>
              </div>

              <div style="display:flex;flex-direction:column;gap:6px;">
                <span class="eyebrow" id="chat-online-heading" style="padding:0 2px;">Online Users (1)</span>
                <div class="chat-online-list" id="chat-online-users"></div>
              </div>
            </div>

            <div class="panel-box" style="padding:10px;gap:8px;">
              <div style="display:flex;align-items:center;gap:8px;">
                <div class="chat-avatar av-border-none" id="chat-my-avatar-preview" style="width:34px;height:34px;font-size:13px;">G</div>
                <div style="min-width:0;flex:1;">
                  <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
                    <strong id="chat-my-name-label" style="font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Guest</strong>
                    <span class="vux-id-tag" id="chat-my-id-pill">#0002</span>
                  </div>
                  <div style="display:flex;align-items:center;gap:4px;margin-top:2px;">
                    <span class="vux-status-dot st-online" id="chat-my-status-dot"></span>
                    <span class="sub" id="chat-my-status-label" style="font-size:10px;">Online</span>
                    <span class="vux-owner-pill" id="chat-my-owner-badge" style="display:none;">👑 Owner #0001</span>
                  </div>
                </div>
              </div>
              <div style="display:flex;gap:4px;flex-wrap:wrap;">
                <button type="button" class="btn" id="btn-open-profile-modal" style="flex:1;height:26px;font-size:10px;padding:0 7px;">Customize PFP</button>
                <button type="button" class="btn" id="btn-open-owner-auth" style="height:26px;font-size:10px;padding:0 7px;" title="Claim or verify Owner #0001">👑 #0001</button>
                <button type="button" class="btn" id="btn-open-owner-mod" style="display:none;height:26px;font-size:10px;padding:0 7px;border-color:rgba(250,204,21,0.5);color:#fef08a;">Mod</button>
              </div>
            </div>
          </div>

          <div class="chat-main">
            <div class="chat-topbar">
              <div>
                <div style="font-family:var(--font-display);font-size:16px;font-weight:800;" id="chat-active-channel-title">#general</div>
                <div class="sub" id="chat-active-channel-topic">Hang out, share links, right-click usernames to call, add friend, or DM</div>
              </div>
              <div class="pill-row">
                <button type="button" class="pill-btn" id="btn-toggle-activity-feed" style="height:28px;font-size:11px;">Friends Activity</button>
                <button type="button" class="btn" id="chat-call-dm-peer-btn" style="display:none;height:28px;font-size:11px;">Call User</button>
                <button type="button" class="btn" id="chat-clear-channel-btn" style="height:28px;font-size:11px;">Reset Room</button>
              </div>
            </div>

            <div class="chat-activity-feed" id="chat-activity-feed" aria-label="Live Friends Activity Feed"></div>

            <div class="chat-messages" id="chat-messages" aria-live="polite"></div>

            <form class="chat-composer-wrap" id="chat-composer-form">
              <div id="chat-reply-banner" style="display:none;align-items:center;justify-content:space-between;padding:4px 8px;border-radius:7px;background:var(--surface-2);font-size:11px;color:var(--muted);">
                <span id="chat-reply-preview">Replying...</span>
                <button type="button" class="btn" id="chat-reply-cancel" style="height:20px;padding:0 6px;font-size:10px;">Cancel</button>
              </div>
              <div class="pill-row" style="width:100%;">
                <input type="text" class="input" id="chat-message-input" placeholder="Message #general..." maxlength="420" style="flex:1;height:36px;" autocomplete="off" />
                <button type="button" class="btn" id="chat-share-activity-btn" style="height:36px;padding:0 11px;white-space:nowrap;" title="Share your active game, movie, or MP3 track to chat">Share Activity</button>
                <button type="submit" class="btn btn-primary" style="height:36px;padding:0 16px;">Send</button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <!-- 1C. Native Vux.ai Full-Height Proxied Workspace (Custom-Skinned Over Render Wisp) -->
      <section class="view-panel" id="view-ai" aria-label="Vux.ai">
        <div class="vux-ai-shell">
          <div class="vux-ai-topbar">
            <div class="vux-ai-brand">
              <span class="vux-ai-crest-box">${VUX_AI_CREST_SVG}</span>
              <div>
                <div style="font-family:var(--font-display);font-size:17px;font-weight:800;letter-spacing:-0.025em;display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span>Vux.ai</span>
                  <span class="vux-ai-status-pill" id="ai-model-indicator">Model: Private Cloud AI</span>
                  <span class="vux-ai-status-pill" id="ai-panel-status">Render Wisp</span>
                </div>
                <div class="sub">Native theme-matched AI workspace over Scramjet v2 &amp; ${RENDER_WISP_URL}</div>
              </div>
            </div>
            <div class="pill-row">
              <button type="button" class="btn btn-primary" id="ai-panel-newchat" style="height:31px;padding:0 12px;">New Chat</button>
              <button type="button" class="btn" id="ai-panel-reload" style="height:31px;padding:0 11px;">Reload</button>
              <button type="button" class="btn" id="ai-panel-open-tab" style="height:31px;padding:0 11px;">Open in Browser</button>
              <button type="button" class="btn" id="ai-panel-fs" style="height:31px;padding:0 11px;">Fullscreen</button>
            </div>
          </div>

          <div class="vux-ai-stage" id="ai-panel-stage">
            <iframe
              id="ai-panel-frame"
              title="Vux.ai Assistant"
              allow="autoplay; fullscreen; clipboard-read; clipboard-write"
            ></iframe>
            <div class="overlay-status" id="ai-panel-loading">
              <div class="vux-ai-crest-box" style="width:44px;height:44px;margin-bottom:4px;">${VUX_AI_CREST_SVG}</div>
              <div class="spinner"></div>
              <div id="ai-panel-loading-msg" style="font-size:13px;font-weight:600;">Initializing Vux.ai via Render Wisp...</div>
              <button type="button" class="btn" id="ai-panel-dismiss-load" style="height:28px;font-size:11px;">Dismiss Loader</button>
            </div>
          </div>
        </div>
      </section>

      <!-- 2. Combined Study Modules Hub -->
      <section class="view-panel" id="view-modules" aria-label="Games Hub">
        <div class="view-scroll">
          <div class="container">
            <div class="section-head">
              <div>
                <div class="eyebrow">Combined Library · Built-In + gn-math + Seraph + GMShelf + UGS + CKV</div>
                <h1 class="h1">All Games (<span id="modules-total-count">0</span>)</h1>
              </div>
              <button type="button" class="btn" id="btn-refresh-modules">Refresh Live Catalogs</button>
            </div>

            <div class="toolbar">
              <div class="pill-row" id="modules-filter-pills">
                <button type="button" class="pill-btn active" data-mfilter="all">All</button>
                <button type="button" class="pill-btn" data-mfilter="gn">gn-math</button>
                <button type="button" class="pill-btn" data-mfilter="seraph">Seraph</button>
                <button type="button" class="pill-btn" data-mfilter="gmshelf">GMShelf</button>
                <button type="button" class="pill-btn" data-mfilter="ugs">UGS</button>
                <button type="button" class="pill-btn" data-mfilter="ckv">CKV</button>
                <button type="button" class="pill-btn" data-mfilter="builtin">Built-In</button>
                <button type="button" class="pill-btn" data-mfilter="favorites">Favorites</button>
              </div>

              <div class="pill-row">
                <input type="text" class="input" id="modules-search" placeholder="Search all games..." style="width:220px;" />
                <select class="select" id="modules-sort" aria-label="Sort games">
                  <option value="featured">Featured First</option>
                  <option value="popular">Most Popular</option>
                  <option value="az">Name (A-Z)</option>
                  <option value="za">Name (Z-A)</option>
                </select>
              </div>
            </div>

            <div class="modules-grid" id="modules-grid"></div>
          </div>
        </div>
      </section>

      <!-- 2A-Apps. Dedicated Web Apps Hub (${APPS_CATALOG.length} Truffled-Style + Creative/Dev Apps) -->
      <section class="view-panel" id="view-apps" aria-label="Web Apps Hub">
        <div class="view-scroll">
          <div class="container">
            <div class="section-head">
              <div>
                <div class="eyebrow">Vux App Launcher · Creative, Emulators, Dev &amp; Social</div>
                <h1 class="h1">Apps (<span id="apps-total-count">${APPS_CATALOG.length}</span>)</h1>
              </div>
              <span class="sub" id="apps-status">Click any app to launch in Vux Overlay or Scramjet Browser</span>
            </div>

            <div class="toolbar">
              <div class="pill-row" id="apps-cat-pills">
                ${APP_CATEGORIES.map((cat, idx) => `<button type="button" class="pill-btn${idx === 0 ? ' active' : ''}" data-appcat="${cat.replace(/&/g, '&amp;')}">${cat.replace(/&/g, '&amp;')}</button>`).join('\n                ')}
              </div>
              <input type="text" class="input" id="apps-search" placeholder="Search ${APPS_CATALOG.length} web apps..." style="width:240px;" />
            </div>

            <div class="apps-grid" id="apps-grid"></div>
          </div>
        </div>
      </section>

      <!-- 2B. Seraph Games Provider -->
      <section class="view-panel" id="view-seraph" aria-label="Seraph Games Provider">
        <div class="view-scroll">
          <div class="container">
            <div class="section-head">
              <div>
                <div class="eyebrow">Dedicated Games Provider · a456pur/seraph</div>
                <h1 class="h1">Seraph Games (<span id="seraph-total-count">0</span>)</h1>
              </div>
              <div class="pill-row">
                <span class="sub" id="seraph-status">Syncing live Seraph catalog...</span>
                <button type="button" class="btn" id="btn-refresh-seraph">Sync Seraph</button>
              </div>
            </div>

            <div class="toolbar">
              <div class="pill-row" id="seraph-genre-pills">
                <button type="button" class="pill-btn active" data-sgenre="All">All</button>
                <button type="button" class="pill-btn" data-sgenre="Arcade">Arcade</button>
                <button type="button" class="pill-btn" data-sgenre="Platformer">Platformer</button>
                <button type="button" class="pill-btn" data-sgenre="Adventure">Adventure</button>
                <button type="button" class="pill-btn" data-sgenre="Puzzle">Puzzle</button>
                <button type="button" class="pill-btn" data-sgenre="Simulation">Simulation</button>
                <button type="button" class="pill-btn" data-sgenre="Mobile">Mobile</button>
              </div>
              <input type="text" class="input" id="seraph-search" placeholder="Search Seraph catalog..." style="width:240px;" />
            </div>

            <div class="modules-grid" id="seraph-grid"></div>
          </div>
        </div>
      </section>

      <!-- 2C. GMShelf Games Provider -->
      <section class="view-panel" id="view-gmshelf" aria-label="GMShelf Games Provider">
        <div class="view-scroll">
          <div class="container">
            <div class="section-head">
              <div>
                <div class="eyebrow">Dedicated Games Provider · github.com/gmshelf</div>
                <h1 class="h1">GMShelf Games (<span id="gmshelf-total-count">0</span>)</h1>
              </div>
              <div class="pill-row">
                <span class="sub" id="gmshelf-status">Syncing live GMShelf catalog...</span>
                <button type="button" class="btn" id="btn-refresh-gmshelf">Sync GMShelf</button>
              </div>
            </div>

            <div class="toolbar">
              <div class="pill-row" id="gmshelf-genre-pills">
                <button type="button" class="pill-btn active" data-ggenre="All">All</button>
                <button type="button" class="pill-btn" data-ggenre="Action">Action</button>
                <button type="button" class="pill-btn" data-ggenre="Platformer">Platformer</button>
                <button type="button" class="pill-btn" data-ggenre="Arcade">Arcade</button>
                <button type="button" class="pill-btn" data-ggenre="Puzzle">Puzzle</button>
                <button type="button" class="pill-btn" data-ggenre="Sports &amp; Racing">Sports &amp; Racing</button>
                <button type="button" class="pill-btn" data-ggenre="Simulation">Simulation</button>
              </div>
              <input type="text" class="input" id="gmshelf-search" placeholder="Search GMShelf catalog..." style="width:240px;" />
            </div>

            <div class="modules-grid" id="gmshelf-grid"></div>
          </div>
        </div>
      </section>

      <!-- 2D. CKV Games Provider (Full WanoCapy/ChickenKingsVault & gmshelf/ckv) -->
      <section class="view-panel" id="view-ckv" aria-label="CKV Games Provider">
        <div class="view-scroll">
          <div class="container">
            <div class="section-head">
              <div>
                <div class="eyebrow">Dedicated Games Provider · ChickenKingsVault (Full Catalog)</div>
                <h1 class="h1">CKV Games (<span id="ckv-total-count">0</span>)</h1>
              </div>
              <div class="pill-row">
                <span class="sub" id="ckv-status">Syncing full CKV game vault...</span>
                <button type="button" class="btn" id="btn-refresh-ckv">Sync CKV</button>
              </div>
            </div>

            <div class="toolbar">
              <div class="pill-row" id="ckv-sort-pills">
                <button type="button" class="pill-btn active" data-ckvsort="featured">Featured First</button>
                <button type="button" class="pill-btn" data-ckvsort="az">A-Z</button>
                <button type="button" class="pill-btn" data-ckvsort="za">Z-A</button>
              </div>
              <input type="text" class="input" id="ckv-search" placeholder="Search all CKV games..." style="width:240px;" />
            </div>

            <div class="modules-grid" id="ckv-grid"></div>
          </div>
        </div>
      </section>

      <!-- 3. Authentic gn-math Script & Ranked Zones -->
      <section class="view-panel" id="view-gnmath" aria-label="gn-math Script and Zones">
        <div class="view-scroll">
          <div class="container">
            <div class="section-head">
              <div>
                <div class="eyebrow">Main Provider · freebuisness/assets &amp; gn-math.github.io</div>
                <h1 class="h1">gn-math Script &amp; Live Zones</h1>
              </div>
              <div class="pill-row">
                <button type="button" class="pill-btn active" id="gn-tab-zones">Ranked Zones</button>
                <button type="button" class="pill-btn" id="gn-tab-script">Authentic gn-math Script</button>
                <button type="button" class="btn" id="gn-open-proxy">Open in Vux</button>
              </div>
            </div>

            <div id="gn-zones-pane" style="display:flex;flex-direction:column;gap:14px;">
              <div class="toolbar">
                <div class="pill-row" id="gn-period-pills">
                  <button type="button" class="pill-btn active" data-period="featured">Featured</button>
                  <button type="button" class="pill-btn" data-period="newest">Newest</button>
                  <button type="button" class="pill-btn" data-period="classic">Classic ID</button>
                  <button type="button" class="pill-btn" data-period="az">A-Z</button>
                </div>
                <input type="text" class="input" id="gn-search" placeholder="Filter gn-math zones.json..." style="width:240px;" />
              </div>
              <div class="modules-grid" id="gn-grid"></div>
            </div>

            <div id="gn-script-pane" style="display:none;flex-direction:column;gap:10px;">
              <div class="toolbar">
                <span class="sub" id="gn-script-status">Loading upstream cdn.jsdelivr.net/gh/gn-math/gn-math.github.io@main/index.html ...</span>
                <button type="button" class="btn" id="gn-reload-script">Reload Script</button>
              </div>
              <iframe
                id="gn-script-frame"
                title="Authentic gn-math Script"
                allow="autoplay; gamepad; fullscreen"
                style="width:100%;height:72vh;border:1px solid var(--border);border-radius:12px;background:#000;"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <!-- 3B. Retro Consoles Emulator (EmulatorJS) -->
      <section class="view-panel" id="view-retro" aria-label="Retro Consoles Emulator">
        <div class="view-scroll">
          <div class="container">
            <div class="section-head">
              <div>
                <div class="eyebrow">EmulatorJS · Client-Side ROM Runner · Local IndexedDB Saves</div>
                <h1 class="h1">Retro Consoles</h1>
              </div>
              <div class="pill-row">
                <span class="sub" id="retro-status">Ready — drop or upload any ROM file</span>
                <button type="button" class="btn" id="btn-retro-fullscreen">Fullscreen</button>
                <button type="button" class="btn" id="btn-retro-eject">Eject ROM</button>
              </div>
            </div>

            <div class="toolbar">
              <div class="pill-row" id="retro-system-pills">
                <button type="button" class="pill-btn active" data-rcore="auto">Auto-Detect</button>
                <button type="button" class="pill-btn" data-rcore="gba">GBA</button>
                <button type="button" class="pill-btn" data-rcore="nds">NDS</button>
                <button type="button" class="pill-btn" data-rcore="n64">N64</button>
                <button type="button" class="pill-btn" data-rcore="snes">SNES</button>
                <button type="button" class="pill-btn" data-rcore="nes">NES</button>
                <button type="button" class="pill-btn" data-rcore="psx">PS1</button>
              </div>
              <span class="sub" id="retro-rom-meta">Supports .gba, .nds, .n64, .z64, .smc, .sfc, .nes, .gb, .gbc, .bin, .iso, .zip</span>
            </div>

            <div class="retro-dropzone" id="retro-rom-dropzone">
              <div style="display:flex;flex-direction:column;gap:4px;">
                <strong style="font-size:14px;">Load Your ROM File Locally</strong>
                <span class="sub">Runs 100% in your browser via EmulatorJS with gamepad support and browser-saved states.</span>
              </div>
              <div class="pill-row">
                <input type="file" id="retro-rom-input" accept=".gba,.gbc,.gb,.nds,.n64,.z64,.v64,.smc,.sfc,.nes,.bin,.iso,.chd,.cue,.zip,.7z" style="display:none;" />
                <button type="button" class="btn btn-primary" id="btn-retro-pick-rom">Choose ROM File</button>
              </div>
            </div>

            <div class="retro-stage" id="retro-stage">
              <div class="retro-empty-state" id="retro-empty-state">
                <span class="eyebrow">GBA · NDS · N64 · SNES · NES · PS1</span>
                <strong style="font-size:17px;">Drop a ROM here or click Choose ROM File</strong>
                <p class="sub" style="line-height:1.5;">
                  Arrow keys / WASD, Z / X / Enter / Shift or any USB/Bluetooth controller work automatically inside the EmulatorJS canvas.
                </p>
              </div>
              <iframe
                id="retro-player-frame"
                title="Retro Console Emulator"
                allow="autoplay; gamepad; fullscreen; clipboard-read; clipboard-write"
                style="display:none;width:100%;height:70vh;min-height:460px;border:0;background:#000;"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <!-- 4. Vux Cinema (Pluto TV & Tubi Streaming Hub + Ad-Free Quick Watch) -->
      <section class="view-panel" id="view-movies" aria-label="Vux Cinema Pluto TV and Tubi Streaming Hub">
        <div class="view-scroll">
          <div class="container">
            <div class="section-head">
              <div>
                <div class="eyebrow">Vux Cinema · Pluto TV &amp; Tubi Streaming Hub · Ad-Free Quick Watch</div>
                <h1 class="h1">Vux Cinema</h1>
              </div>
              <div class="pill-row">
                <span class="sub" id="movies-status">Pluto TV, Tubi &amp; Ad-Free Quick Watch ready</span>
                <button type="button" class="btn" id="btn-movies-tmdb-shortcut" style="height:28px;font-size:11px;">TMDB Key</button>
              </div>
            </div>

            <!-- Pluto TV & Tubi Platform Launcher -->
            <div class="cinema-hub-platforms" id="cinema-streaming-hub">
              <div class="cinema-platform-card" data-platform-card="pluto">
                <div class="cinema-platform-head">
                  <div class="cinema-platform-brand">
                    <div class="cinema-platform-logo" style="background:linear-gradient(135deg,#fff200,#f59e0b);color:#09090b;" aria-hidden="true">P</div>
                    <div>
                      <strong style="font-size:16px;font-family:var(--font-display);display:block;">Pluto TV</strong>
                      <span class="sub">pluto.tv · 250+ Free Live Channels &amp; Movies</span>
                    </div>
                  </div>
                  <span class="eyebrow" style="color:#fde047;">Free Live TV</span>
                </div>
                <p class="sub" style="line-height:1.5;">
                  Drop in for 24/7 live broadcast channels, anime marathons, action cinema, sci-fi, and retro cartoons with zero sign-up.
                </p>
                <div class="pill-row">
                  <button type="button" class="btn btn-primary" id="btn-pluto-proxy" data-hub-proxy="https://pluto.tv">Open in Proxy Tab</button>
                  <button type="button" class="btn" id="btn-pluto-blob" data-hub-blob="https://pluto.tv">Open in :blob Window</button>
                </div>
              </div>

              <div class="cinema-platform-card" data-platform-card="tubi">
                <div class="cinema-platform-head">
                  <div class="cinema-platform-brand">
                    <div class="cinema-platform-logo" style="background:linear-gradient(135deg,#ff4d4d,#a855f7);color:#ffffff;" aria-hidden="true">T</div>
                    <div>
                      <strong style="font-size:16px;font-family:var(--font-display);display:block;">Tubi</strong>
                      <span class="sub">tubitv.com · Free HD Movies, Anime &amp; Live TV</span>
                    </div>
                  </div>
                  <span class="eyebrow" style="color:#fb7185;">Free On-Demand</span>
                </div>
                <p class="sub" style="line-height:1.5;">
                  Stream thousands of licensed HD action hits, anime series, comedies, sci-fi features, and retro cartoons legally with zero pop-up ads.
                </p>
                <div class="pill-row">
                  <button type="button" class="btn btn-primary" id="btn-tubi-proxy" data-hub-proxy="https://tubitv.com">Open in Proxy Tab</button>
                  <button type="button" class="btn" id="btn-tubi-blob" data-hub-blob="https://tubitv.com">Open in :blob Window</button>
                </div>
              </div>
            </div>

            <!-- Helpful DRM / X-Frame-Options Tip Banner -->
            <div class="cinema-drm-tip" id="cinema-drm-tip" role="note" aria-label="Streaming Compatibility Tip">
              <div style="min-width:0;flex:1;">
                <strong style="font-size:12px;display:block;color:var(--text);">Why Pluto TV &amp; Tubi open in a Proxy Tab or :blob Window</strong>
                <span class="sub" style="line-height:1.45;display:block;margin-top:2px;">
                  Pluto TV and Tubi protect streams with Widevine DRM and <code style="color:var(--text);">X-Frame-Options</code> headers that block standard iframes. Use Proxy Tab (Scramjet + Wisp) or :blob Window below, or watch ad-free Quick Watch films directly in-page.
                </span>
              </div>
              <button type="button" class="btn" id="btn-cinema-drm-help" style="height:30px;font-size:11px;white-space:nowrap;">Iframe Blocked Help</button>
            </div>

            <!-- Channel Guide & Category Shortcuts -->
            <div style="display:flex;flex-direction:column;gap:12px;" id="cinema-channel-guide">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
                <div>
                  <div class="eyebrow">Pluto TV &amp; Tubi Channel Guide</div>
                  <strong style="font-size:16px;font-family:var(--font-display);">Quick Category Shortcuts</strong>
                </div>
                <div class="pill-row" id="cinema-hub-platform-filter" role="tablist" aria-label="Filter streaming platforms">
                  <button type="button" class="pill-btn active" data-hub-platform="all">All Platforms</button>
                  <button type="button" class="pill-btn" data-hub-platform="pluto">Pluto TV</button>
                  <button type="button" class="pill-btn" data-hub-platform="tubi">Tubi</button>
                </div>
              </div>

              <div class="pill-row" id="cinema-hub-categories" role="tablist" aria-label="Streaming categories">
                <button type="button" class="pill-btn active" data-hub-cat="all">All Categories</button>
                <button type="button" class="pill-btn" data-hub-cat="live-tv">Live TV</button>
                <button type="button" class="pill-btn" data-hub-cat="action">Action Movies</button>
                <button type="button" class="pill-btn" data-hub-cat="anime">Anime</button>
                <button type="button" class="pill-btn" data-hub-cat="comedy">Comedy</button>
                <button type="button" class="pill-btn" data-hub-cat="sci-fi">Sci-Fi</button>
                <button type="button" class="pill-btn" data-hub-cat="retro-cartoons">Retro Cartoons</button>
              </div>

              <div class="cinema-channels-grid" id="cinema-channels-grid"></div>
            </div>

            <!-- Quick Watch (In-Page) Row -->
            <div style="display:flex;flex-direction:column;gap:10px;" id="cinema-quick-watch-wrap">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                <div>
                  <div class="eyebrow">Instant In-Page Playback · Zero Pop-Up Ads</div>
                  <strong style="font-size:16px;font-family:var(--font-display);">Quick Watch (In-Page)</strong>
                </div>
                <div class="pill-row">
                  <span class="sub">Internet Archive &amp; YouTube Free Movies</span>
                  <button type="button" class="btn" id="btn-yt-free-movies-proxy" style="height:28px;font-size:11px;">Browse YouTube Free Movies</button>
                </div>
              </div>
              <div class="cinema-quick-watch-grid" id="cinema-quick-watch-grid"></div>
            </div>

            <div class="cinema-hero-banner" id="cinema-hero-banner">
              <div class="cinema-hero-overlay"></div>
              <div class="cinema-hero-content">
                <span class="eyebrow" id="cinema-hero-eyebrow">FEATURED DISCOVERY</span>
                <h2 id="cinema-hero-title" style="font-family:var(--font-display);font-size:26px;font-weight:900;color:#ffffff;margin:0;">Interstellar</h2>
                <p id="cinema-hero-summary" class="sub" style="color:#e2e8f0;line-height:1.5;max-width:520px;">A team of explorers travels through a newly discovered wormhole in space to secure humanity&apos;s survival.</p>
                <div class="pill-row" style="margin-top:4px;">
                  <button type="button" class="btn btn-primary" id="cinema-hero-play">Watch Trailer / Find Stream</button>
                  <button type="button" class="btn" id="cinema-hero-next">Next Featured</button>
                </div>
              </div>
            </div>

            <div class="cinema-continue-wrap" id="cinema-continue-wrap">
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <span class="eyebrow">Continue Watching</span>
                <button type="button" class="btn" id="btn-clear-continue-watching" style="height:24px;padding:0 8px;font-size:10px;">Clear</button>
              </div>
              <div class="cinema-continue-row" id="cinema-continue-row"></div>
            </div>

            <div class="toolbar">
              <div class="pill-row" id="movie-genres">
                <button type="button" class="pill-btn active" data-genre="all">All</button>
                <button type="button" class="pill-btn" data-genre="trending">Trending</button>
                <button type="button" class="pill-btn" data-genre="movies">Movies</button>
                <button type="button" class="pill-btn" data-genre="series">Series</button>
                <button type="button" class="pill-btn" data-genre="action">Action</button>
                <button type="button" class="pill-btn" data-genre="sci-fi">Sci-Fi</button>
                <button type="button" class="pill-btn" data-genre="comedy">Comedy</button>
                <button type="button" class="pill-btn" data-genre="anime">Anime</button>
              </div>

              <form id="movies-search-form" class="pill-row">
                <input type="text" class="input" id="movies-query" placeholder="Search movies, series, anime..." style="width:265px;" />
                <button type="submit" class="btn btn-primary">Search</button>
                <button type="button" class="btn" id="btn-movies-reset">Reset</button>
              </form>
            </div>

            <div class="media-grid" id="movies-grid"></div>
          </div>
        </div>
      </section>

      <!-- 5. Books & Manga -->
      <section class="view-panel" id="view-books" aria-label="Books and Manga">
        <div class="view-scroll">
          <div class="container">
            <div class="section-head">
              <div>
                <div class="eyebrow">Vux Library · Gutendex Reader</div>
                <h1 class="h1">Books &amp; Manga</h1>
              </div>
              <span class="sub" id="books-status">Searching Gutendex...</span>
            </div>

            <div class="toolbar">
              <div class="pill-row" id="books-topics">
                <button type="button" class="pill-btn" data-topic="Sherlock Holmes">Sherlock Holmes</button>
                <button type="button" class="pill-btn" data-topic="Dracula">Dracula</button>
                <button type="button" class="pill-btn" data-topic="Frankenstein">Frankenstein</button>
                <button type="button" class="pill-btn" data-topic="Alice">Alice</button>
                <button type="button" class="pill-btn" data-topic="Jules Verne">Jules Verne</button>
              </div>
              <form id="books-search-form" class="pill-row">
                <input type="text" class="input" id="books-query" placeholder="Search books or authors..." style="width:230px;" />
                <button type="submit" class="btn btn-primary">Search</button>
              </form>
            </div>

            <div class="books-grid" id="books-grid"></div>
          </div>
        </div>
      </section>

      <!-- 6. StudyHub-Style All-in-One MP3 Player & Ambient Sound Mixer -->
      <section class="view-panel" id="view-music" aria-label="Vux Audio and Ambient Studio">
        <div class="view-scroll">
          <div class="container">
            <div class="section-head">
              <div>
                <div class="eyebrow">Searchable Audius, Piped &amp; Archive Music Library · StudyHub Stations · Ambient Mixer</div>
                <h1 class="h1">Vux Music &amp; MP3 Studio</h1>
              </div>
              <div class="pill-row">
                <span class="sub" id="vux-audio-mode-badge">Ready</span>
              </div>
            </div>

            <audio id="vux-global-audio" preload="metadata" style="display:none;"></audio>

            <div class="panel-box" id="vux-music-library-panel" style="margin-bottom:16px;">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                <div>
                  <span class="eyebrow">Real Searchable Music Library</span>
                  <div class="sub" id="music-library-status">Browse trending tracks or search any song, artist, or genre</div>
                </div>
                <form id="music-library-search-form" class="pill-row">
                  <select id="music-source-select" class="select" aria-label="Music Source" style="height:34px;font-size:12px;">
                    <option value="all" selected>All Sources (Audius + Piped + Archive)</option>
                    <option value="audius">Audius</option>
                    <option value="piped">Piped Music</option>
                    <option value="archive">Internet Archive</option>
                  </select>
                  <input type="text" class="input" id="music-library-search-input" placeholder="Search tracks, artists, phonic..." style="width:220px;" />
                  <button type="submit" class="btn btn-primary">Search Music</button>
                </form>
              </div>

              <div class="pill-row" id="music-genre-pills">
                <button type="button" class="pill-btn active" data-mgenre="Trending">Trending</button>
                <button type="button" class="pill-btn" data-mgenre="Hip-Hop/Rap">Hip-Hop</button>
                <button type="button" class="pill-btn" data-mgenre="Pop">Pop</button>
                <button type="button" class="pill-btn" data-mgenre="Electronic">Electronic</button>
                <button type="button" class="pill-btn" data-mgenre="Lo-Fi">Lofi</button>
                <button type="button" class="pill-btn" data-mgenre="Rock">Rock</button>
                <button type="button" class="pill-btn" data-mgenre="Phonk">Phonk</button>
                <button type="button" class="pill-btn" data-mgenre="Ambient">Chill</button>
                <button type="button" class="pill-btn" data-mgenre="__liked__">Liked Songs</button>
              </div>

              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:8px 10px;border-radius:10px;background:var(--surface-2);border:1px solid var(--border);">
                <div class="pill-row" id="music-playlists-bar"></div>
                <form id="music-new-playlist-form" class="pill-row">
                  <input type="text" class="input" id="music-new-playlist-name" placeholder="New playlist name..." maxlength="32" style="height:28px;width:155px;font-size:11px;" />
                  <button type="submit" class="btn" style="height:28px;font-size:11px;">+ Create Playlist</button>
                </form>
              </div>

              <div class="music-track-list" id="music-library-results"></div>
            </div>

            <div class="music-grid">
              <div class="panel-box" style="grid-column:span 1;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                  <div>
                    <div class="eyebrow" id="vux-audio-station-cat">STUDYHUB STATION</div>
                    <strong style="font-size:17px;font-family:var(--font-display);" id="vux-audio-track-title">Lofi Study Beats</strong>
                    <div class="sub" id="vux-audio-track-desc">Warm rhodes chords for study sessions</div>
                  </div>
                  <div class="pill-row">
                    <button type="button" class="pill-btn" id="vux-audio-shuffle" title="Shuffle Stations">Shuffle: Off</button>
                    <button type="button" class="pill-btn" id="vux-audio-repeat" title="Repeat Current Track">Repeat: Off</button>
                  </div>
                </div>

                <canvas id="vux-audio-viz" width="560" height="96" style="width:100%;height:96px;border-radius:10px;background:var(--bg);border:1px solid var(--border);"></canvas>

                <div style="display:flex;flex-direction:column;gap:6px;">
                  <input type="range" id="vux-audio-seek" min="0" max="100" value="0" style="width:100%;accent-color:var(--accent);" aria-label="Seek Audio Position" />
                  <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:11px;color:var(--muted);">
                    <span id="vux-audio-cur">0:00</span>
                    <span id="vux-audio-dur">3:00</span>
                  </div>
                </div>

                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                  <div class="pill-row">
                    <button type="button" class="btn" id="vux-audio-prev">Prev</button>
                    <button type="button" class="btn btn-primary" id="vux-audio-play" style="min-width:86px;">Play</button>
                    <button type="button" class="btn" id="vux-audio-next">Next</button>
                  </div>
                  <div class="pill-row">
                    <span class="sub">Vol</span>
                    <input type="range" id="vux-audio-vol" min="0" max="100" value="80" style="width:110px;accent-color:var(--accent);" aria-label="Master Audio Volume" />
                  </div>
                </div>

                <div class="mp3-station-grid" id="vux-audio-stations"></div>

                <form id="vux-custom-mp3-form" class="pill-row" style="width:100%;padding-top:6px;border-top:1px solid var(--border);">
                  <input type="text" class="input" id="vux-custom-mp3-url" placeholder="Paste direct MP3 / OGG / WAV stream URL..." style="flex:1;min-width:180px;" />
                  <button type="submit" class="btn btn-primary">Load MP3</button>
                </form>

                <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                  <span style="font-size:12px;font-weight:600;">Upload Local MP3 / Audio File</span>
                  <input type="file" id="local-audio-input" accept="audio/*" style="font-size:12px;color:var(--muted);" />
                </div>
              </div>

              <div class="panel-box" id="vux-ambient-mixer">
                <div>
                  <div class="eyebrow">Ambient Sound Mixer</div>
                  <strong style="font-size:15px;">Layer Atmospheric Noise Over Music</strong>
                  <p class="sub" style="margin-top:3px;">Mix gentle rain, warm fireplace crackle, cafe chatter &amp; mechanical clicks locally via Web Audio.</p>
                </div>
                <div id="vux-ambient-list" style="display:flex;flex-direction:column;gap:8px;"></div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>
    </div>
  </div>

  <!-- Study Module Player Overlay -->
  <div class="overlay" id="module-overlay">
    <div class="overlay-bar">
      <div style="display:flex;align-items:center;gap:10px;min-width:0;">
        <span class="eyebrow" id="module-ov-provider">GAME</span>
        <strong id="module-ov-title" style="font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Loading...</strong>
      </div>
      <div class="pill-row">
        <button type="button" class="btn" id="module-ov-mode" title="Toggle between Direct and Scramjet proxy mode">Mode: Direct</button>
        <button type="button" class="btn" id="module-ov-pip">PiP Window</button>
        <button type="button" class="btn" id="module-ov-proxy">Open in Vux</button>
        <button type="button" class="btn" id="module-ov-reload">Reload</button>
        <button type="button" class="btn" id="module-ov-fs">Fullscreen</button>
        <button type="button" class="btn btn-primary" id="module-ov-close">Close</button>
      </div>
    </div>
    <div class="overlay-stage" id="module-ov-stage">
      <iframe id="module-ov-frame" allow="autoplay; fullscreen; gamepad; clipboard-read; clipboard-write; accelerometer; gyroscope; microphone; camera"></iframe>
      <div class="overlay-status open" id="module-ov-status">
        <div class="spinner" id="module-ov-spinner"></div>
        <div id="module-ov-msg" style="font-size:13px;">Loading ad-blocked game package...</div>
      </div>
    </div>
  </div>

  <!-- Embedded Theater View Overlay (Ad-Free In-Page + Pluto/Tubi Proxy Launcher) -->
  <div class="overlay" id="movie-overlay" aria-label="Embedded Theater View">
    <div class="overlay-bar">
      <div style="display:flex;align-items:center;gap:10px;min-width:0;">
        <span class="eyebrow" id="movie-ov-source">CINEMA</span>
        <strong id="movie-ov-title" style="font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Cinema Theater</strong>
      </div>
      <div class="pill-row">
        <button type="button" class="btn" id="movie-ov-pip">PiP Window</button>
        <button type="button" class="btn" id="movie-ov-theater">Theater Mode</button>
        <button type="button" class="btn" id="movie-ov-fs">Fullscreen</button>
        <button type="button" class="btn" id="movie-ov-proxy">Open in Proxy Tab</button>
        <button type="button" class="btn btn-primary" id="movie-ov-close">Close</button>
      </div>
    </div>
    <div class="theater-body">
      <div class="theater-inner">
        <div class="theater-source-bar" id="cinema-source-bar">
          <div class="pill-row" id="cinema-source-switcher" role="tablist" aria-label="Cinema Playback Sources">
            <span class="eyebrow" style="margin-right:4px;">Playback</span>
            <button type="button" class="pill-btn active" data-player-source="inpage" id="src-btn-inpage">Quick Watch (In-Page)</button>
            <button type="button" class="pill-btn" data-player-source="trailer" id="src-btn-trailer">Official Trailer</button>
            <button type="button" class="pill-btn" id="btn-ov-pluto-proxy">Find on Pluto TV</button>
            <button type="button" class="pill-btn" id="btn-ov-tubi-proxy">Find on Tubi</button>
            <button type="button" class="pill-btn" id="btn-ov-blob-window">Open in :blob</button>
          </div>
          <div class="pill-row">
            <a
              id="cinema-open-new-tab"
              class="btn"
              href="https://tubitv.com"
              target="_blank"
              rel="noopener noreferrer"
              title="Open current stream directly in a new browser tab"
            >Open in New Tab</a>
          </div>
        </div>

        <div class="theater-player-box" id="movie-ov-stage">
          <iframe
            id="cinema-player-frame"
            title="Vux Cinema Video Player"
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowfullscreen
            referrerpolicy="origin"
          ></iframe>
          <div class="theater-fallback" id="cinema-player-fallback">
            <span class="eyebrow">Iframe Blocked / DRM Guidance</span>
            <strong id="cinema-fallback-title" style="font-size:16px;color:var(--text);">Pluto TV &amp; Tubi require a Proxy Tab or :blob Window</strong>
            <p class="sub" id="cinema-fallback-msg" style="max-width:540px;line-height:1.55;">
              Services like Pluto TV and Tubi use DRM and X-Frame-Options headers that block standard iframes. Launch in a Vux Proxy Browser tab (Scramjet + Wisp) or a standalone :blob window to watch cleanly without blocks.
            </p>
            <div class="pill-row" style="justify-content:center;flex-wrap:wrap;">
              <button type="button" class="btn btn-primary" id="cinema-fallback-proxy">Open in Proxy Tab</button>
              <button type="button" class="btn" id="cinema-fallback-blob">Open in :blob Window</button>
              <button type="button" class="btn" id="cinema-fallback-retry">Reload In-Page</button>
              <a
                id="cinema-fallback-new-tab"
                class="btn"
                href="https://tubitv.com"
                target="_blank"
                rel="noopener noreferrer"
              >Open in New Tab</a>
            </div>
          </div>
        </div>

        <div class="panel-box" id="cinema-episodes-panel" style="display:none;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <div>
              <span class="eyebrow">TVMaze Episode Guide</span>
              <div style="font-size:14px;font-weight:700;margin-top:2px;" id="cinema-episodes-heading">Seasons &amp; Episodes</div>
            </div>
            <select id="cinema-season-select" class="select" aria-label="Select Season"></select>
          </div>
          <div class="episodes-strip" id="cinema-episodes-list"></div>
          <div class="sub" id="cinema-episode-detail" style="line-height:1.5;">Select an episode above to inspect its synopsis and runtime.</div>
        </div>

        <div class="panel-box" id="cinema-meta-panel">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="eyebrow" id="cinema-ov-network">Network</span>
              <span class="sub" id="cinema-ov-rating"></span>
            </div>
            <span class="sub" id="cinema-ov-genres"></span>
          </div>
          <p id="cinema-ov-synopsis" style="font-size:13px;line-height:1.62;color:var(--text);"></p>
          <div class="sub" id="cinema-ov-cast"></div>
        </div>
      </div>
    </div>
  </div>

  <!-- Book Reader Overlay -->
  <div class="overlay" id="book-overlay">
    <div class="overlay-bar">
      <strong id="book-ov-title" style="font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Reader</strong>
      <div class="pill-row">
        <button type="button" class="btn" id="book-font-down">A-</button>
        <button type="button" class="btn" id="book-font-up">A+</button>
        <button type="button" class="btn btn-primary" id="book-ov-close">Close</button>
      </div>
    </div>
    <div style="flex:1;overflow-y:auto;padding:28px 20px;background:var(--bg);">
      <pre id="book-ov-body" style="max-width:740px;margin:0 auto;white-space:pre-wrap;font-family:var(--font-ui);font-size:17px;line-height:1.82;color:var(--text);"></pre>
    </div>
  </div>

  <!-- Floating Quick Scratchpad / Notes Drawer -->
  <aside class="vux-notes-drawer" id="vux-notes-drawer" aria-label="Vux Quick Scratchpad Notes">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
      <div>
        <span class="eyebrow">Auto-Saved Notes</span>
        <div style="font-family:var(--font-display);font-size:15px;font-weight:800;">Scratchpad</div>
      </div>
      <div class="pill-row">
        <button type="button" class="btn" id="vux-notes-copy" style="height:28px;">Copy</button>
        <button type="button" class="btn" id="vux-notes-clear" style="height:28px;">Clear</button>
        <button type="button" class="btn btn-primary" id="vux-notes-close" style="height:28px;">Close</button>
      </div>
    </div>
    <textarea id="vux-notes-textarea" class="input" placeholder="Jot down notes, links, study reminders, or chat drafts..." style="flex:1;resize:none;padding:12px;line-height:1.55;height:auto;"></textarea>
    <div class="sub" id="vux-notes-stats" style="font-family:var(--font-mono);">0 words · 0 chars</div>
  </aside>

  <!-- Built-In Utility Tools Drawer (Scientific Calculator, Whiteboard, Pomodoro Timer) -->
  <aside class="vux-tools-drawer" id="vux-tools-drawer" aria-label="Vux Utility Tools Drawer">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
      <div>
        <span class="eyebrow">Built-In Utilities</span>
        <div style="font-family:var(--font-display);font-size:15px;font-weight:800;">Vux Tools Drawer</div>
      </div>
      <button type="button" class="btn btn-primary" id="vux-tools-close" style="height:28px;">Close</button>
    </div>

    <div class="pill-row" id="vux-tools-tabs">
      <button type="button" class="pill-btn active" data-tooltab="calc">Calculator</button>
      <button type="button" class="pill-btn" data-tooltab="whiteboard">Whiteboard</button>
      <button type="button" class="pill-btn" data-tooltab="timer">Study Timer</button>
    </div>

    <!-- Tool 1: Scientific Calculator -->
    <div class="vux-tools-pane active" id="toolpane-calc">
      <div class="vux-calc-screen">
        <div id="vux-calc-expr" style="font-size:12px;color:var(--muted);min-height:18px;word-break:break-all;">0</div>
        <div id="vux-calc-result" style="font-size:24px;font-weight:800;color:var(--text);">0</div>
      </div>
      <div class="vux-calc-grid" id="vux-calc-grid">
        <button type="button" class="vux-calc-btn op" data-calc="sin(">sin</button>
        <button type="button" class="vux-calc-btn op" data-calc="cos(">cos</button>
        <button type="button" class="vux-calc-btn op" data-calc="tan(">tan</button>
        <button type="button" class="vux-calc-btn op" data-calc="log(">log</button>
        <button type="button" class="vux-calc-btn op" data-calc="ln(">ln</button>

        <button type="button" class="vux-calc-btn op" data-calc="sqrt(">sqrt</button>
        <button type="button" class="vux-calc-btn op" data-calc="^">x^y</button>
        <button type="button" class="vux-calc-btn op" data-calc="(">(</button>
        <button type="button" class="vux-calc-btn op" data-calc=")">)</button>
        <button type="button" class="vux-calc-btn op" data-calc="C">AC</button>

        <button type="button" class="vux-calc-btn" data-calc="7">7</button>
        <button type="button" class="vux-calc-btn" data-calc="8">8</button>
        <button type="button" class="vux-calc-btn" data-calc="9">9</button>
        <button type="button" class="vux-calc-btn op" data-calc="/">÷</button>
        <button type="button" class="vux-calc-btn op" data-calc="DEL">DEL</button>

        <button type="button" class="vux-calc-btn" data-calc="4">4</button>
        <button type="button" class="vux-calc-btn" data-calc="5">5</button>
        <button type="button" class="vux-calc-btn" data-calc="6">6</button>
        <button type="button" class="vux-calc-btn op" data-calc="*">×</button>
        <button type="button" class="vux-calc-btn op" data-calc="pi">π</button>

        <button type="button" class="vux-calc-btn" data-calc="1">1</button>
        <button type="button" class="vux-calc-btn" data-calc="2">2</button>
        <button type="button" class="vux-calc-btn" data-calc="3">3</button>
        <button type="button" class="vux-calc-btn op" data-calc="-">−</button>
        <button type="button" class="vux-calc-btn op" data-calc="e">e</button>

        <button type="button" class="vux-calc-btn" data-calc="0">0</button>
        <button type="button" class="vux-calc-btn" data-calc=".">.</button>
        <button type="button" class="vux-calc-btn op" data-calc="ANS">ANS</button>
        <button type="button" class="vux-calc-btn op" data-calc="+">+</button>
        <button type="button" class="vux-calc-btn eq" data-calc="=">=</button>
      </div>
      <div class="sub">Click keys above or use <code style="color:var(--text);">AC</code>, <code style="color:var(--text);">ANS</code>, and scientific functions.</div>
    </div>

    <!-- Tool 2: Freehand Drawing Whiteboard -->
    <div class="vux-tools-pane" id="toolpane-whiteboard">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div class="pill-row" id="vux-wb-colors">
          <button type="button" class="vux-wb-swatch active" data-wbcolor="#ffffff" style="background:#ffffff;" title="White"></button>
          <button type="button" class="vux-wb-swatch" data-wbcolor="#38bdf8" style="background:#38bdf8;" title="Cyan"></button>
          <button type="button" class="vux-wb-swatch" data-wbcolor="#34d399" style="background:#34d399;" title="Emerald"></button>
          <button type="button" class="vux-wb-swatch" data-wbcolor="#f43f5e" style="background:#f43f5e;" title="Coral"></button>
          <button type="button" class="vux-wb-swatch" data-wbcolor="#f59e0b" style="background:#f59e0b;" title="Amber"></button>
          <button type="button" class="vux-wb-swatch" data-wbcolor="#a855f7" style="background:#a855f7;" title="Violet"></button>
        </div>
        <div class="pill-row">
          <label class="sub">Size <span id="vux-wb-size-val">4px</span></label>
          <input type="range" id="vux-wb-size" min="1" max="24" value="4" style="width:72px;accent-color:var(--accent);" />
        </div>
      </div>
      <canvas class="vux-wb-canvas" id="vux-wb-canvas" width="360" height="290"></canvas>
      <div class="pill-row" style="justify-content:space-between;">
        <div class="pill-row">
          <button type="button" class="pill-btn" id="vux-wb-eraser" style="height:28px;font-size:11px;">Eraser: Off</button>
          <button type="button" class="btn" id="vux-wb-undo" style="height:28px;font-size:11px;">Undo</button>
          <button type="button" class="btn" id="vux-wb-clear" style="height:28px;font-size:11px;">Clear</button>
        </div>
        <button type="button" class="btn btn-primary" id="vux-wb-save" style="height:28px;font-size:11px;">Save PNG</button>
      </div>
    </div>

    <!-- Tool 3: Pomodoro Study Timer -->
    <div class="vux-tools-pane" id="toolpane-timer">
      <div class="pill-row" id="vux-pomo-presets">
        <button type="button" class="pill-btn active" data-pomomins="25" data-pomolabel="Focus Session">Focus (25m)</button>
        <button type="button" class="pill-btn" data-pomomins="5" data-pomolabel="Short Break">Short (5m)</button>
        <button type="button" class="pill-btn" data-pomomins="15" data-pomolabel="Long Break">Long (15m)</button>
      </div>
      <div class="vux-pomo-card">
        <span class="eyebrow" id="vux-pomo-mode-label">Focus Session</span>
        <div class="vux-pomo-clock" id="vux-pomo-display">25:00</div>
        <div class="pill-row" style="justify-content:center;">
          <button type="button" class="btn btn-primary" id="btn-pomo-start" style="min-width:94px;">Start</button>
          <button type="button" class="btn" id="btn-pomo-reset">Reset</button>
        </div>
        <div class="sub" id="vux-pomo-sessions">0 focus sessions completed</div>
      </div>
      <div class="pill-row">
        <input type="number" class="input" id="vux-pomo-custom-mins" min="1" max="180" value="25" style="width:90px;height:32px;" aria-label="Custom timer minutes" />
        <button type="button" class="btn" id="btn-pomo-set-custom" style="height:32px;">Set Minutes</button>
      </div>
    </div>
  </aside>

  <!-- Floating Picture-in-Picture Draggable Mini Browser Widget -->
  <div class="vux-pip-widget" id="vux-pip-widget" role="dialog" aria-label="Vux Floating Mini Window">
    <div class="vux-pip-head" id="vux-pip-drag-handle">
      <div style="display:flex;align-items:center;gap:6px;min-width:0;flex:1;">
        <span class="rail-logo-mark" style="width:20px;height:20px;font-size:10px;">${VUX_CREST_SVG}</span>
        <strong id="vux-pip-title" style="font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Vux Mini Player</strong>
      </div>
      <div class="pill-row">
        <button type="button" class="btn" id="vux-pip-min" style="height:24px;padding:0 7px;font-size:11px;">Min</button>
        <button type="button" class="btn btn-primary" id="vux-pip-close" style="height:24px;padding:0 8px;font-size:11px;">&times;</button>
      </div>
    </div>
    <div class="vux-pip-body">
      <iframe id="vux-pip-frame" allow="autoplay; fullscreen; gamepad; encrypted-media; picture-in-picture" referrerpolicy="no-referrer"></iframe>
    </div>
  </div>

  <!-- Floating Command Palette (Ctrl+K) -->
  <div class="vux-cmd-backdrop" id="vux-cmd-palette" role="dialog" aria-modal="true" aria-label="Vux Command Palette">
    <div class="vux-cmd-card">
      <div style="display:flex;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid var(--border);">
        <span class="eyebrow">Vux</span>
        <input type="text" id="vux-cmd-input" class="input" placeholder="Search games, movies, chat channels, MP3 stations, themes, fonts, or enter URL..." style="flex:1;border:none;background:transparent;" autocomplete="off" />
        <button type="button" class="btn" id="vux-cmd-close" style="height:26px;font-size:11px;">Esc</button>
      </div>
      <div class="vux-cmd-results" id="vux-cmd-results"></div>
    </div>
  </div>

  <!-- Daily Streak & Achievement Badges Modal -->
  <div class="modal-backdrop" id="vux-badges-modal" role="dialog" aria-label="Vux Streak and Badges">
    <div class="modal-card" style="max-width:640px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <span class="eyebrow" id="vux-streak-eyebrow">1-Day Streak</span>
          <h3 style="font-family:var(--font-display);font-size:19px;font-weight:800;">Daily Streak &amp; Achievement Badges</h3>
        </div>
        <button type="button" class="btn" id="vux-badges-close">Close</button>
      </div>
      <div class="studio-grid" id="vux-badges-grid" style="max-height:360px;"></div>
    </div>
  </div>

  <!-- Customization Studio Modal (${THEMES_CATALOG.length} Themes, ${ANIMATED_BG_PRESETS.length} Animated BGs, ${DYNAMIC_COLOR_BG_PRESETS.length} Color Shifts, ${FONT_LIBRARY_CATALOG.length}+ Fonts, ${LAYOUT_PRESETS.length} Layouts) -->
  <div class="modal-backdrop" id="settings-modal">
    <div class="modal-card studio-modal-card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <div>
          <strong style="font-size:17px;font-family:var(--font-display);">Vux Customization Studio</strong>
          <div class="sub">${THEMES_CATALOG.length} Themes · ${ANIMATED_BG_PRESETS.length} Animated BGs · ${DYNAMIC_COLOR_BG_PRESETS.length} Dynamic Gradients · ${FONT_LIBRARY_CATALOG.length}+ Fonts (incl. Cursive) · ${LAYOUT_PRESETS.length} Layouts</div>
        </div>
        <button type="button" class="btn" id="btn-close-settings">Close</button>
      </div>

      <div class="settings-nav" id="settings-tabs">
        <button type="button" class="pill-btn active" data-stab="appearance">${THEMES_CATALOG.length} Themes</button>
        <button type="button" class="pill-btn" data-stab="uihub">UI Hub (${PROXY_UI_SHELLS.length} Shells)</button>
        <button type="button" class="pill-btn" data-stab="animbg">${ANIMATED_BG_PRESETS.length} Animated BGs</button>
        <button type="button" class="pill-btn" data-stab="dynbg">${DYNAMIC_COLOR_BG_PRESETS.length} Color Shifts</button>
        <button type="button" class="pill-btn" data-stab="fonts">${FONT_LIBRARY_CATALOG.length}+ Fonts</button>
        <button type="button" class="pill-btn" data-stab="layout">${LAYOUT_PRESETS.length}+ Layouts</button>
        <button type="button" class="pill-btn" data-stab="scripts">Adblock &amp; Scripts</button>
        <button type="button" class="pill-btn" data-stab="cloak">Cloak &amp; Share</button>
      </div>

      <!-- Pane 0: Proxy UI Hub (${PROXY_UI_SHELLS.length} Complete Interface Shells) -->
      <div class="settings-pane" id="spane-uihub">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span class="eyebrow">Proxy UI Shells (<span id="studio-uihub-count">${PROXY_UI_SHELLS.length}</span> / ${PROXY_UI_SHELLS.length})</span>
          <div class="pill-row">
            <input type="text" class="input" id="studio-uihub-search" placeholder="Search ${PROXY_UI_SHELLS.length} UI shells..." style="height:28px;width:185px;font-size:11px;padding:0 9px;" />
            <button type="button" class="pill-btn" id="btn-studio-random-shell">Randomize on Launch: Off</button>
          </div>
        </div>
        <div class="pill-row" id="studio-uihub-cats">
          <button type="button" class="pill-btn active" data-shcat="All">All (${PROXY_UI_SHELLS.length})</button>
          ${PROXY_UI_SHELL_CATEGORIES.map((cat) => `<button type="button" class="pill-btn" data-shcat="${cat}">${cat.replace(/&/g, '&amp;')}</button>`).join('\n          ')}
        </div>
        <div class="uihub-grid" id="studio-uihub-grid"></div>
      </div>

      <!-- Pane 1: ${THEMES_CATALOG.length} UI Color Themes -->
      <div class="settings-pane active" id="spane-appearance">
        <div style="display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span class="eyebrow">UI Color Themes (<span id="themes-count-shown">${THEMES_CATALOG.length}</span> / ${THEMES_CATALOG.length})</span>
            <div class="pill-row">
              <input type="text" class="input" id="preset-search" placeholder="Search ${THEMES_CATALOG.length} themes..." aria-label="Search color presets" style="height:28px;width:165px;font-size:11px;padding:0 9px;" />
              <button type="button" class="btn" id="btn-preset-random" style="height:28px;font-size:11px;padding:0 10px;">Random Theme</button>
              <button type="button" class="btn" id="btn-preset-amoled" style="height:28px;font-size:11px;padding:0 10px;">AMOLED Black</button>
              <button type="button" class="btn" id="btn-preset-reset-coral" style="height:28px;font-size:11px;padding:0 10px;">Default Liquid Glass</button>
            </div>
          </div>
          <div class="pill-row" id="preset-cat-pills">
            <button type="button" class="pill-btn active" data-pcat="All">All (${THEMES_CATALOG.length})</button>
            ${STUDIO_THEME_CATEGORIES.map((cat) => `<button type="button" class="pill-btn" data-pcat="${cat}">${cat.replace(/&/g, '&amp;')}</button>`).join('\n            ')}
          </div>
          <div class="preset-grid" id="color-presets-grid" style="max-height:290px;"></div>
        </div>

        <div class="setting-row">
          <div class="setting-row-meta">
            <span class="setting-row-title">Cursor Trail &amp; Click Ripples</span>
            <span class="setting-row-desc">Smooth interactive cursor FX tinted with your active Vux theme</span>
          </div>
          <div class="pill-row" id="cursor-trail-pills">
            <button type="button" class="pill-btn" data-cursortrail="off">Off</button>
            <button type="button" class="pill-btn active" data-cursortrail="glow">Glow Trail</button>
            <button type="button" class="pill-btn" data-cursortrail="sparks">Spark Dots</button>
            <button type="button" class="pill-btn" data-cursortrail="stars">Starlight</button>
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-row-meta">
            <span class="setting-row-title">Static Fallback Texture</span>
            <span class="setting-row-desc">Used when Animated &amp; Dynamic Canvas backgrounds are off</span>
          </div>
          <div class="pill-row" id="bg-style-pills">
            <button type="button" class="pill-btn active" data-bgstyle="aurora">Aurora Mesh</button>
            <button type="button" class="pill-btn" data-bgstyle="topo">Topographic</button>
            <button type="button" class="pill-btn" data-bgstyle="glass">Midnight Glass</button>
            <button type="button" class="pill-btn" data-bgstyle="grid">Fine Grid</button>
            <button type="button" class="pill-btn" data-bgstyle="matte">Pure Matte</button>
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-row-meta">
            <span class="setting-row-title">Corner Shape &amp; Glow (<span id="glow-pct-val">100%</span>)</span>
            <span class="setting-row-desc">Fine-tune UI roundness, ambient glow, and frosted glass blur</span>
          </div>
          <div class="pill-row">
            <div class="pill-row" id="radius-pills">
              <button type="button" class="pill-btn" data-radius="6">Sharp</button>
              <button type="button" class="pill-btn active" data-radius="12">Balanced</button>
              <button type="button" class="pill-btn" data-radius="18">Soft</button>
            </div>
            <input type="range" id="custom-glow-range" min="0" max="150" value="100" style="accent-color:var(--accent);width:95px;" />
            <button type="button" class="pill-btn active" id="btn-toggle-blur">Glass Blur: On</button>
          </div>
        </div>
      </div>

      <!-- Pane 2: ${ANIMATED_BG_PRESETS.length} Animated Canvas Backgrounds -->
      <div class="settings-pane" id="spane-animbg">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span class="eyebrow">Canvas FX (<span id="animbg-count-shown">${ANIMATED_BG_PRESETS.length}</span> / ${ANIMATED_BG_PRESETS.length})</span>
          <div class="pill-row">
            <input type="text" class="input" id="animbg-search" placeholder="Search ${ANIMATED_BG_PRESETS.length} canvas effects..." style="height:28px;width:185px;font-size:11px;padding:0 9px;" />
            <button type="button" class="btn" id="btn-animbg-off" style="height:28px;font-size:11px;padding:0 10px;">Turn Off</button>
          </div>
        </div>
        <div class="pill-row" id="animbg-cat-pills">
          <button type="button" class="pill-btn active" data-animcat="All">All (${ANIMATED_BG_PRESETS.length})</button>
          ${ANIMATED_BG_CATEGORIES.map((cat) => `<button type="button" class="pill-btn" data-animcat="${cat}">${cat.replace(/&/g, '&amp;')}</button>`).join('\n          ')}
        </div>
        <div class="studio-grid" id="animbg-grid"></div>
        <div class="setting-row">
          <div class="setting-row-meta">
            <span class="setting-row-title">Animation Speed &amp; Opacity</span>
            <span class="setting-row-desc">GPU-throttled requestAnimationFrame visible globally behind homepage &amp; tabs</span>
          </div>
          <div class="pill-row">
            <label class="sub">Speed <span id="animbg-speed-val">1.0x</span></label>
            <input type="range" id="animbg-speed-range" min="20" max="250" value="100" style="accent-color:var(--accent);width:95px;" />
            <label class="sub">Opacity <span id="animbg-opacity-val">72%</span></label>
            <input type="range" id="animbg-opacity-range" min="15" max="100" value="72" style="accent-color:var(--accent);width:95px;" />
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-row-meta">
            <span class="setting-row-title">Custom Live Wallpaper (.mp4 / .webm / .gif)</span>
            <span class="setting-row-desc" id="vux-wallpaper-status">Persists in IndexedDB across reloads behind Vux's translucent glass UI</span>
          </div>
          <div class="pill-row">
            <input type="file" id="vux-wallpaper-input" accept=".mp4,.webm,.gif,video/mp4,video/webm,image/gif" style="display:none;" />
            <button type="button" class="btn btn-primary" id="btn-wallpaper-upload" style="height:28px;font-size:11px;">Upload Video/GIF</button>
            <button type="button" class="btn" id="btn-wallpaper-clear" style="height:28px;font-size:11px;">Remove</button>
            <label class="sub">Opacity <span id="wallpaper-opacity-val">55%</span></label>
            <input type="range" id="wallpaper-opacity-range" min="15" max="100" value="55" style="accent-color:var(--accent);width:95px;" />
          </div>
        </div>
      </div>

      <!-- Pane 3: ${DYNAMIC_COLOR_BG_PRESETS.length} Dynamic Color-Changing Backgrounds -->
      <div class="settings-pane" id="spane-dynbg">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span class="eyebrow">Color-Shifting Ambients (<span id="dynbg-count-shown">${DYNAMIC_COLOR_BG_PRESETS.length}</span> / ${DYNAMIC_COLOR_BG_PRESETS.length})</span>
          <div class="pill-row">
            <input type="text" class="input" id="dynbg-search" placeholder="Search ${DYNAMIC_COLOR_BG_PRESETS.length} mood shifts..." style="height:28px;width:185px;font-size:11px;padding:0 9px;" />
            <button type="button" class="btn" id="btn-dynbg-off" style="height:28px;font-size:11px;padding:0 10px;">Turn Off</button>
          </div>
        </div>
        <div class="pill-row" id="dynbg-cat-pills">
          <button type="button" class="pill-btn active" data-dyncat="All">All (${DYNAMIC_COLOR_BG_PRESETS.length})</button>
          ${DYNAMIC_COLOR_BG_CATEGORIES.map((cat) => `<button type="button" class="pill-btn" data-dyncat="${cat}">${cat.replace(/&/g, '&amp;')}</button>`).join('\n          ')}
        </div>
        <div class="studio-grid" id="dynbg-grid"></div>
        <div class="setting-row">
          <div class="setting-row-meta">
            <span class="setting-row-title">Color Shift Speed &amp; Intensity</span>
            <span class="setting-row-desc">Smooth ambient hue modulation behind homepage, cards, and sidebars</span>
          </div>
          <div class="pill-row">
            <label class="sub">Speed <span id="dynbg-speed-val">1.0x</span></label>
            <input type="range" id="dynbg-speed-range" min="20" max="250" value="100" style="accent-color:var(--accent);width:95px;" />
            <label class="sub">Intensity <span id="dynbg-opacity-val">72%</span></label>
            <input type="range" id="dynbg-opacity-range" min="15" max="100" value="72" style="accent-color:var(--accent);width:95px;" />
          </div>
        </div>
      </div>

      <!-- Pane 4: ${FONT_LIBRARY_CATALOG.length}+ Curated Google Fonts -->
      <div class="settings-pane" id="spane-fonts">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span class="eyebrow">Font Library (<span id="fonts-count-shown">${FONT_LIBRARY_CATALOG.length}</span> fonts · lazy loaded)</span>
          <div class="pill-row">
            <input type="text" class="input" id="font-preview-sample" value="The quick brown fox jumps — 12345" placeholder="Preview text..." style="height:28px;width:205px;font-size:11px;padding:0 9px;" />
            <input type="text" class="input" id="fonts-search" placeholder="Search ${FONT_LIBRARY_CATALOG.length}+ fonts..." style="height:28px;width:145px;font-size:11px;padding:0 9px;" />
            <button type="button" class="btn" id="btn-font-reset" style="height:28px;font-size:11px;padding:0 10px;">Default Font</button>
          </div>
        </div>
        <div class="pill-row" id="fonts-cat-pills">
          <button type="button" class="pill-btn active" data-fcat="All">All (${FONT_LIBRARY_CATALOG.length})</button>
          ${FONT_CATEGORIES.map((cat) => `<button type="button" class="pill-btn" data-fcat="${cat}">${cat.replace(/&/g, '&amp;')}</button>`).join('\n          ')}
        </div>
        <div class="studio-grid" id="fonts-grid"></div>
      </div>

      <!-- Pane 5: ${LAYOUT_PRESETS.length}+ Switchable Layout Presets -->
      <div class="settings-pane" id="spane-layout">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span class="eyebrow">Workspace Layout Presets (${LAYOUT_PRESETS.length})</span>
          <input type="text" class="input" id="layouts-search" placeholder="Search ${LAYOUT_PRESETS.length} layouts..." style="height:28px;width:185px;font-size:11px;padding:0 9px;" />
        </div>
        <div class="studio-grid" id="layouts-grid" style="max-height:230px;"></div>

        <div class="setting-row">
          <div class="setting-row-meta">
            <span class="setting-row-title">Start Page &amp; Sidebar Controls</span>
            <span class="setting-row-desc">Fine-tune arrangement, sidebar rail mode, clock, launchpad &amp; scale</span>
          </div>
          <div class="pill-row" id="home-layout-pills">
            <button type="button" class="pill-btn active" data-homelayout="split">Split Hero</button>
            <button type="button" class="pill-btn" data-homelayout="normal">Normal Search</button>
            <button type="button" class="pill-btn" data-homelayout="side">Side Search</button>
            <button type="button" class="pill-btn" data-homelayout="minimal">Minimal</button>
          </div>
          <div class="pill-row" id="sidebar-mode-pills">
            <button type="button" class="pill-btn active" data-railmode="expanded">Expanded</button>
            <button type="button" class="pill-btn" data-railmode="compact">Compact Rail</button>
            <button type="button" class="pill-btn" data-railmode="hidden">Auto-Hide</button>
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-row-meta">
            <span class="setting-row-title">Performance Mode (Normal / Lite / Extra Low-End)</span>
            <span class="setting-row-desc">Potato Mode unmounts the background canvas, disables custom fonts, animations &amp; shadows, pauses idle chat polling, and renders text-only game cards</span>
          </div>
          <div class="pill-row" id="perf-tier-pills">
            <button type="button" class="pill-btn active" id="btn-perf-normal" data-perftier="normal">Normal</button>
            <button type="button" class="pill-btn" id="btn-toggle-lite-mode" data-perftier="lite" title="Disable glass blur, cursor trails &amp; heavy effects for low-end Chromebooks">Lite Mode</button>
            <button type="button" class="pill-btn" id="btn-ultra-low-end" data-perftier="ultra-low-end" title="Potato Mode: strips all effects, unmounts canvas, disables Google Fonts &amp; image thumbnails">Extra Low-End (Potato)</button>
          </div>
          <div class="pill-row">
            <button type="button" class="pill-btn active" id="btn-toggle-clock">Live Clock: On</button>
            <button type="button" class="pill-btn active" id="btn-toggle-shortcuts">Launchpad: On</button>
            <button type="button" class="pill-btn" id="btn-toggle-autosleep" title="Unload inactive background proxy tabs after 5 minutes to save RAM">Auto-Sleep Tabs: Off</button>
          </div>
          <div class="pill-row" id="font-scale-pills">
            <button type="button" class="pill-btn" data-fscale="0.92">Compact</button>
            <button type="button" class="pill-btn active" data-fscale="1">Default</button>
            <button type="button" class="pill-btn" data-fscale="1.08">Large</button>
            <button type="button" class="pill-btn" id="btn-toggle-motion">Motion: Smooth</button>
          </div>
        </div>
      </div>

      <!-- Pane 5B: Built-In Adblocker & Custom Userscript Manager -->
      <div class="settings-pane" id="spane-scripts">
        <div class="setting-row">
          <div class="setting-row-meta">
            <span class="setting-row-title">Scramjet Proxy Ad &amp; Tracker Blocker</span>
            <span class="setting-row-desc" id="vux-adblock-desc">Blocks common ad networks, telemetry &amp; trackers across proxied tabs</span>
          </div>
          <div class="pill-row">
            <button type="button" class="pill-btn active" id="btn-toggle-adblock">Adblocker: On</button>
            <button type="button" class="btn" id="btn-refresh-adblock-stats" style="height:28px;font-size:11px;">Refresh Stats</button>
          </div>
        </div>

        <div class="panel-box" style="padding:12px;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span class="eyebrow">Custom Userscript Manager (Proxied Pages)</span>
            <span class="sub">Injected automatically when matching proxied tabs finish loading</span>
          </div>
          <div class="pill-row">
            <input type="text" class="input" id="vux-us-name" placeholder="Script name (e.g. Dark Tweaks)" style="flex:1;min-width:150px;" />
            <input type="text" class="input" id="vux-us-match" placeholder="URL match (e.g. * or *youtube.com*)" value="*" style="flex:1;min-width:160px;font-family:var(--font-mono);font-size:11px;" />
          </div>
          <textarea id="vux-us-code" class="input" placeholder="// JavaScript run on matching proxied pages&#10;console.log('Vux userscript loaded on', location.href);" style="height:86px;padding:8px 10px;font-family:var(--font-mono);font-size:11px;resize:vertical;"></textarea>
          <div class="pill-row" style="justify-content:flex-end;">
            <button type="button" class="btn" id="btn-vux-us-reset" style="height:28px;font-size:11px;">New / Clear</button>
            <button type="button" class="btn btn-primary" id="btn-vux-us-save" style="height:28px;font-size:11px;">Save Userscript</button>
          </div>
        </div>

        <div id="vux-us-list" style="display:flex;flex-direction:column;gap:7px;max-height:210px;overflow-y:auto;"></div>
      </div>

      <!-- Pane 6: Cloak, Panic & VUX1 Theme Share / Custom CSS -->
      <div class="settings-pane" id="spane-cloak">
        <div style="display:flex;flex-direction:column;gap:8px;">
          <span class="eyebrow">Custom Tab Title Cloak</span>
          <div class="pill-row">
            <input type="text" class="input" id="custom-cloak-title" placeholder="Enter custom tab title..." style="flex:1;min-width:190px;" />
            <button type="button" class="btn btn-primary" id="btn-apply-custom-cloak">Apply Title</button>
          </div>
          <div class="pill-row">
            <button type="button" class="btn" data-cloak="Home - Classroom">Google Classroom</button>
            <button type="button" class="btn" data-cloak="Dashboard | Canvas">Canvas LMS</button>
            <button type="button" class="btn" data-cloak="Study Notes - Google Docs">Google Docs</button>
            <button type="button" class="btn" data-cloak="Khan Academy | Free Online Courses">Khan Academy</button>
          </div>
        </div>

        <div class="setting-row">
          <div class="setting-row-meta">
            <span class="setting-row-title">Auto-Cloak When Switching Tabs</span>
            <span class="setting-row-desc">Automatically swaps tab title &amp; favicon to a study site whenever you switch away</span>
          </div>
          <div class="pill-row">
            <button type="button" class="pill-btn" id="btn-toggle-auto-cloak">Auto-Cloak: Off</button>
            <select id="auto-cloak-preset" class="select" aria-label="Auto-Cloak Disguise Preset" style="height:32px;font-size:12px;">
              <option value="classroom">Google Classroom</option>
              <option value="docs">Google Docs</option>
              <option value="canvas">Canvas LMS</option>
              <option value="khan">Khan Academy</option>
            </select>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;">
          <span class="eyebrow">Panic Redirect Target (Esc Key)</span>
          <div class="pill-row">
            <select id="panic-url-select" class="select" style="flex:1;min-width:190px;">
              <option value="https://classroom.google.com">Google Classroom (Default)</option>
              <option value="https://drive.google.com">Google Drive</option>
              <option value="https://www.khanacademy.org">Khan Academy</option>
              <option value="https://clever.com">Clever Portal</option>
            </select>
            <button type="button" class="btn btn-primary" id="btn-modal-standalone-blob">Open Standalone :blob</button>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;">
          <span class="eyebrow">Theme Exporter / Importer (VUX1 Share Code)</span>
          <div class="pill-row">
            <input type="text" class="input" id="vux-share-code-input" placeholder="Click Generate or paste VUX1:... share code" style="flex:1;min-width:210px;font-family:var(--font-mono);font-size:11px;" />
            <button type="button" class="btn" id="btn-vux-export-code">Generate &amp; Copy</button>
            <button type="button" class="btn btn-primary" id="btn-vux-import-code">Import Code</button>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:6px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
            <span class="eyebrow">Live Custom CSS Snippet</span>
            <div class="pill-row">
              <button type="button" class="btn" id="btn-vux-clear-css" style="height:26px;font-size:11px;">Clear CSS</button>
              <button type="button" class="btn btn-primary" id="btn-vux-apply-css" style="height:26px;font-size:11px;">Apply CSS</button>
            </div>
          </div>
          <textarea id="vux-custom-css-input" class="input" placeholder="/* Example: .rail { border-right-color: var(--accent); } */" style="height:76px;padding:8px 10px;font-family:var(--font-mono);font-size:11px;resize:vertical;"></textarea>
        </div>

        <div style="display:flex;flex-direction:column;gap:8px;">
          <span class="eyebrow">Optional TMDB API Key (Movies &amp; YouTube Trailers)</span>
          <div class="pill-row">
            <input type="password" class="input" id="tmdb-api-key-input" placeholder="Paste optional TMDB v3 API key (saved in localStorage)..." style="flex:1;min-width:190px;" />
            <button type="button" class="btn btn-primary" id="btn-save-tmdb-key">Save Key</button>
            <button type="button" class="btn" id="btn-clear-tmdb-key">Clear</button>
          </div>
          <div class="sub" id="tmdb-key-status">Optional — leave blank to use free TVMaze + Internet Archive catalog with no key required.</div>
        </div>

        <div style="padding:10px 12px;border-radius:10px;background:var(--surface-2);border:1px solid var(--border);font-family:var(--font-mono);font-size:11px;color:var(--muted);display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <div>
            Active Default Wisp Endpoint:<br />
            <span style="color:var(--accent);">${DEFAULT_WISP_URL}</span>
          </div>
          <button type="button" class="btn" id="btn-replay-welcome" style="height:28px;font-size:11px;">Show Welcome Screen</button>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
          <div class="sub">Press <code style="color:var(--text);">Esc</code> anywhere to immediately close or redirect to your Panic destination.</div>
          <button type="button" class="btn" id="btn-reset-all-custom">Reset All Settings</button>
        </div>
      </div>
    </div>
  </div>

  <!-- Dismissible Welcome Overlay -->
  <div class="vb-welcome-backdrop" id="vb-welcome" role="dialog" aria-label="Welcome to Vux">
    <div class="vb-welcome-card">
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <div>
          <span class="eyebrow" id="vb-welcome-streak-pill">Isolated Workspace Ready</span>
          <h2 style="font-family:var(--font-display);font-size:24px;font-weight:800;letter-spacing:-0.03em;margin-top:3px;">Welcome to Vux</h2>
          <p class="sub" style="margin-top:4px;line-height:1.5;">Scramjet v2 + Libcurl proxy, Vux.ai via Render Wisp, Discord-styled Vux Chat, GMShelf &amp; Seraph &amp; gn-math arcade, Movies &amp; TV, StudyHub MP3 + Ambient Mixer, and ${THEMES_CATALOG.length}+ Studio Themes.</p>
        </div>
        <button type="button" class="btn" id="vb-welcome-close-x" aria-label="Close welcome screen">Close</button>
      </div>

      <div class="vb-welcome-grid">
        <button type="button" class="vb-welcome-tile" data-welcome-go="browser">
          <strong style="font-size:13px;color:var(--accent);">Vux Proxy Browser</strong>
          <span class="sub">Multi-tab Libcurl + Wisp proxy with authentic shortcut logos &amp; PiP window.</span>
        </button>
        <button type="button" class="vb-welcome-tile" data-welcome-go="chat">
          <strong style="font-size:13px;color:var(--accent);">Vux Community Chat</strong>
          <span class="sub">Discord-styled #general, #games, #movies &amp; #links-and-themes rooms.</span>
        </button>
        <button type="button" class="vb-welcome-tile" data-welcome-go="ai">
          <strong style="font-size:13px;color:var(--accent);">Vux.ai (Render Wisp)</strong>
          <span class="sub">Native dark-glass AI assistant powered privately through Scramjet v2 + Render Wisp.</span>
        </button>
        <button type="button" class="vb-welcome-tile" data-welcome-go="ckv">
          <strong style="font-size:13px;color:var(--accent);">CKV, GMShelf &amp; Seraph Arcade</strong>
          <span class="sub">Play 100% of CKV, GMShelf, Seraph, gn-math &amp; classic games inside Vux.</span>
        </button>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-top:6px;border-top:1px solid var(--border);">
        <label style="display:inline-flex;align-items:center;gap:8px;font-size:12px;color:var(--muted);cursor:pointer;">
          <input type="checkbox" id="vb-welcome-dont-show" style="accent-color:var(--accent);" />
          <span>Don&apos;t show welcome screen again</span>
        </label>
        <button type="button" class="btn btn-primary" id="vb-welcome-start">Get Started</button>
      </div>
    </div>
  </div>

  <!-- Soothing Animated Launch Loading Screen + Random Fun Fact -->
  <div class="vb-loader" id="vb-loader" role="status" aria-live="polite">
    <canvas class="vb-loader-canvas" id="vb-loader-canvas" aria-hidden="true"></canvas>
    <div class="vb-loader-card">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="rail-logo-mark" style="width:38px;height:38px;font-size:16px;">${VUX_CREST_SVG}</span>
          <div>
            <div style="font-family:var(--font-display);font-size:18px;font-weight:800;letter-spacing:-0.03em;">Vux</div>
            <div class="sub" id="vb-loader-status">Preparing isolated workspace &amp; themes...</div>
          </div>
        </div>
        <button type="button" class="btn" id="vb-loader-skip" style="height:30px;">Skip</button>
      </div>

      <div class="vb-loader-bar-track">
        <div class="vb-loader-bar-fill" id="vb-loader-bar-fill"></div>
      </div>

      <div class="vb-loader-fact-box">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
          <span class="eyebrow">Did You Know? · Random Fun Fact</span>
          <button type="button" class="btn" id="vb-loader-next-fact" style="height:24px;padding:0 8px;font-size:10px;">New Fact</button>
        </div>
        <p id="vb-loader-fact" style="font-size:13px;line-height:1.55;color:var(--text);"></p>
      </div>
    </div>
  </div>

  <!-- Right-Click / Three-Dot User Context Menu (Vux Chat) -->
  <div class="vux-ctx-menu" id="vux-user-ctx-menu" role="menu" aria-label="User Actions">
    <div class="vux-ctx-head" id="vux-ctx-target-label">User Actions</div>
    <button type="button" class="vux-ctx-item" id="ctx-call-user">📞 Call User</button>
    <button type="button" class="vux-ctx-item" id="ctx-dm-user">💬 Direct Message</button>
    <button type="button" class="vux-ctx-item" id="ctx-friend-user">🤝 Add Friend</button>
    <button type="button" class="vux-ctx-item" id="ctx-copy-user">📋 Copy Name &amp; #ID</button>
    <button type="button" class="vux-ctx-item" id="ctx-mute-user" style="display:none;color:#fcd34d;">🔇 Mute #ID</button>
    <button type="button" class="vux-ctx-item" id="ctx-ban-user" style="display:none;color:#fda4af;">🔨 Ban #ID</button>
  </div>

  <!-- Incoming 1-on-1 Voice Call Modal -->
  <div class="vux-incoming-call" id="vux-incoming-call-modal" role="dialog" aria-label="Incoming Voice Call">
    <div style="display:flex;align-items:center;gap:12px;">
      <div class="vux-inc-avatar" id="vux-inc-avatar" style="background:#38bdf8;color:#09090b;">V</div>
      <div style="min-width:0;flex:1;">
        <div class="eyebrow" style="color:#4ade80;">Incoming 1-on-1 Voice Call</div>
        <div id="vux-inc-name" style="font-family:var(--font-display);font-size:16px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Vux User</div>
        <div class="sub">Peer-to-peer WebRTC audio</div>
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:8px;">
      <button type="button" class="btn" id="vux-inc-decline" style="flex:1;border-color:rgba(244,63,94,0.45);color:#fda4af;">Decline</button>
      <button type="button" class="btn btn-primary" id="vux-inc-accept" style="flex:1;background:#22c55e;color:#052e16;">Accept</button>
    </div>
  </div>

  <div class="vux-lite-pill" id="vux-lite-pill" role="status" aria-live="polite">
    <span id="vux-lite-pill-text">Lite Mode Auto-Enabled for Smooth Performance (Change in Settings)</span>
    <button type="button" class="btn" id="btn-lite-pill-settings" style="height:24px;padding:0 8px;font-size:11px;">Settings</button>
    <button type="button" class="btn" id="btn-lite-pill-dismiss" style="height:24px;padding:0 8px;font-size:11px;" aria-label="Dismiss Lite Mode notice">&times;</button>
  </div>

  <!-- Floating Proxy UI Hub Modal (${PROXY_UI_SHELLS.length} Shells Gallery) -->
  <div class="modal-backdrop" id="vux-ui-hub-modal" role="dialog" aria-modal="true" aria-label="Proxy UI Hub (${PROXY_UI_SHELLS.length} Shells)">
    <div class="modal-card" style="max-width:980px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
        <div>
          <strong style="font-size:18px;font-family:var(--font-display);">Proxy UI Hub (${PROXY_UI_SHELLS.length} Interface Shells)</strong>
          <div class="sub">Scaled 1:1 live previews — switch layout, navigation chrome, and homepage style instantaneously with zero reload.</div>
        </div>
        <button type="button" class="btn" id="btn-close-ui-hub">Close</button>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div class="pill-row" id="modal-uihub-cats">
          <button type="button" class="pill-btn active" data-shcat="All">All (${PROXY_UI_SHELLS.length})</button>
          ${PROXY_UI_SHELL_CATEGORIES.map((cat) => `<button type="button" class="pill-btn" data-shcat="${cat}">${cat.replace(/&/g, '&amp;')}</button>`).join('\n          ')}
        </div>
        <div class="pill-row">
          <input type="text" class="input" id="modal-uihub-search" placeholder="Search ${PROXY_UI_SHELLS.length} proxy UIs..." aria-label="Search Proxy UI Shells" style="height:30px;width:190px;font-size:12px;" />
          <button type="button" class="pill-btn" id="btn-toggle-random-shell">Randomize on Launch: Off</button>
        </div>
      </div>
      <div class="uihub-grid" id="modal-uihub-grid" style="max-height:460px;"></div>
    </div>
  </div>

  <!-- Profile & PFP Customizer Modal -->
  <div class="modal-backdrop" id="vux-profile-modal" role="dialog" aria-modal="true" aria-label="Customize Profile and Avatar">
    <div class="modal-card" style="max-width:620px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <span class="eyebrow">Vux Identity</span>
          <h3 style="font-family:var(--font-display);font-size:19px;font-weight:800;">Profile &amp; Avatar Customizer</h3>
        </div>
        <button type="button" class="btn" id="vux-profile-close">Close</button>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label class="eyebrow" for="vux-prof-name-in">Display Name</label>
          <input type="text" class="input" id="vux-prof-name-in" maxlength="20" placeholder="Your name..." />
        </div>
        <div style="display:flex;flex-direction:column;gap:6px;">
          <label class="eyebrow" for="vux-prof-status-sel">Status</label>
          <select class="select" id="vux-prof-status-sel">
            ${USER_STATUS_OPTIONS.map((st) => `<option value="${st.id}">${st.label}</option>`).join('')}
          </select>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        <label class="eyebrow" for="vux-prof-bio-in">Bio</label>
        <input type="text" class="input" id="vux-prof-bio-in" maxlength="100" placeholder="Short bio or favorite game..." />
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        <span class="eyebrow">Animated Avatar Border</span>
        <div class="pill-row" id="vux-prof-borders">
          ${AVATAR_BORDER_STYLES.map((b) => `<button type="button" class="pill-btn" data-avborder="${b.id}">${b.label}</button>`).join('')}
        </div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
        <div>
          <span class="eyebrow">Custom Photo Upload (128x128)</span>
          <div class="sub">Upload any image or pick from 32 SVG/gradient presets below</div>
        </div>
        <div class="pill-row">
          <input type="file" id="vux-pfp-upload" accept="image/*" style="font-size:11px;max-width:190px;" aria-label="Upload custom profile picture" />
          <button type="button" class="btn" id="vux-pfp-clear-upload" style="height:28px;font-size:11px;">Use Preset</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        <span class="eyebrow">32 Avatar Presets</span>
        <div class="avatar-preset-grid" id="vux-avatar-preset-grid"></div>
      </div>
      <div style="display:flex;justify-content:flex-end;gap:8px;">
        <button type="button" class="btn btn-primary" id="vux-profile-save">Save Profile</button>
      </div>
    </div>
  </div>

  <!-- Owner #0001 PIN Claim & Verification Modal -->
  <div class="modal-backdrop" id="vux-owner-auth-modal" role="dialog" aria-modal="true" aria-label="Owner #0001 Verification">
    <div class="modal-card" style="max-width:440px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <span class="eyebrow" style="color:#facc15;">👑 Reserved ID #0001</span>
          <h3 style="font-family:var(--font-display);font-size:19px;font-weight:800;">Owner Account Verification</h3>
        </div>
        <button type="button" class="btn" id="vux-owner-auth-close">Close</button>
      </div>
      <p class="sub" id="vux-owner-auth-desc" style="line-height:1.5;">
        ID #0001 (Val) is locked by an Owner PIN so nobody else can spoof it. Set your Owner PIN on first setup or enter your PIN to unlock Owner #0001 moderation controls.
      </p>
      <form id="vux-owner-auth-form" style="display:flex;flex-direction:column;gap:10px;">
        <input type="password" class="input" id="vux-owner-pin-input" placeholder="Enter Owner #0001 PIN (min 4 chars)..." minlength="4" maxlength="32" required />
        <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn" id="vux-owner-release-btn" style="display:none;">Sign Out #0001</button>
          <button type="submit" class="btn btn-primary" id="vux-owner-submit-btn">Verify / Claim #0001</button>
        </div>
      </form>
    </div>
  </div>

  <!-- Create Group Chat Modal -->
  <div class="modal-backdrop" id="vux-create-group-modal" role="dialog" aria-modal="true" aria-label="Create Group Chat">
    <div class="modal-card" style="max-width:480px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <span class="eyebrow">Group Room</span>
          <h3 style="font-family:var(--font-display);font-size:19px;font-weight:800;">Create Group Chat</h3>
        </div>
        <button type="button" class="btn" id="vux-group-create-close">Close</button>
      </div>
      <form id="vux-create-group-form" style="display:flex;flex-direction:column;gap:10px;">
        <input type="text" class="input" id="vux-group-name-in" placeholder="Group name (e.g. Squad Lobby)..." maxlength="32" required />
        <input type="text" class="input" id="vux-group-invites-in" placeholder="Invite #IDs comma-separated (e.g. #0002, #0004)..." />
        <div id="vux-group-friend-checks" style="display:flex;flex-wrap:wrap;gap:6px;"></div>
        <button type="submit" class="btn btn-primary">Create Group Room</button>
      </form>
    </div>
  </div>

  <!-- Owner #0001 Moderation Panel Modal -->
  <div class="modal-backdrop" id="vux-owner-mod-modal" role="dialog" aria-modal="true" aria-label="Owner #0001 Moderation Panel">
    <div class="modal-card" style="max-width:620px;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
        <div>
          <span class="eyebrow" style="color:#facc15;">👑 Owner #0001 Controls</span>
          <h3 style="font-family:var(--font-display);font-size:19px;font-weight:800;">User Moderation &amp; Ban Panel</h3>
        </div>
        <button type="button" class="btn" id="vux-owner-mod-close">Close</button>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <input type="text" class="input" id="vux-mod-target-tag" placeholder="Target #ID (e.g. #0003)" style="width:155px;" />
        <input type="text" class="input" id="vux-mod-reason" placeholder="Reason (optional)" style="flex:1;min-width:160px;" />
        <button type="button" class="btn" id="vux-mod-mute-btn">Mute</button>
        <button type="button" class="btn btn-primary" id="vux-mod-ban-btn" style="background:#e11d48;color:#fff;">Ban ID</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        <span class="eyebrow">Active Online Tags</span>
        <div id="vux-mod-online-list" class="chat-online-list" style="max-height:140px;"></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        <span class="eyebrow">Banned &amp; Muted Registry</span>
        <div id="vux-mod-registry-list" class="chat-online-list" style="max-height:150px;"></div>
      </div>
    </div>
  </div>

  <!-- Banned Account Lock Screen (Enforced for Banned #IDs) -->
  <div class="vux-ban-screen" id="vux-ban-screen" role="alertdialog" aria-modal="true" aria-label="Account Restricted">
    <div class="modal-card" style="max-width:440px;text-align:center;border-color:rgba(244,63,94,0.6);">
      <span class="eyebrow" style="color:#fb7185;">🔨 Moderation Enforcement</span>
      <h2 style="font-family:var(--font-display);font-size:22px;font-weight:900;">Your ID <span id="vux-ban-tag-label">#0000</span> Has Been Banned</h2>
      <p class="sub" id="vux-ban-reason-text" style="line-height:1.5;">Access to Vux Chat and WebRTC voice calling was suspended by 👑 Owner #0001.</p>
      <div class="pill-row" style="justify-content:center;">
        <button type="button" class="btn" id="vux-ban-leave-chat">Return to Vux Browser</button>
      </div>
    </div>
  </div>

  <!-- Shell Floating Dock (Nebula Glass Dock & Utopia Futuristic Switcher) -->
  <nav class="vux-shell-dock" id="vux-shell-dock" aria-label="Quick Dock Navigation">
    <button type="button" class="vux-dock-btn active" data-dock-view="browser">Browser</button>
    <button type="button" class="vux-dock-btn" data-dock-view="chat">Vux Chat</button>
    <button type="button" class="vux-dock-btn" data-dock-view="ai">Vux.ai</button>
    <button type="button" class="vux-dock-btn" data-dock-view="modules">Games</button>
    <button type="button" class="vux-dock-btn" data-dock-view="movies">Movies</button>
    <button type="button" class="vux-dock-btn" data-dock-view="music">Music</button>
    <button type="button" class="vux-dock-btn" data-dock-action="uihub">UI Hub</button>
    <button type="button" class="vux-dock-btn" data-dock-action="settings">Settings</button>
  </nav>

  <!-- Corner Mini-Icon Pills & Stealth 9-Dot App Launcher -->
  <div class="vux-shell-corner-pills" id="vux-shell-corner-pills" aria-label="Quick Shell Navigation">
    <button type="button" class="vux-corner-btn" data-corner-view="browser">Browser</button>
    <button type="button" class="vux-corner-btn" data-corner-view="modules">Games</button>
    <button type="button" class="vux-corner-btn" data-corner-view="movies">Movies</button>
    <button type="button" class="vux-corner-btn" data-corner-view="music">Music</button>
    <button type="button" class="vux-corner-btn" data-corner-view="ai">Vux.ai</button>
    <button type="button" class="vux-corner-btn" data-corner-view="chat">Chat</button>
    <button type="button" class="vux-corner-btn" id="btn-corner-apps" title="All Vux Apps, UI Hub &amp; Settings">Apps ⋮⋮⋮</button>
  </div>

  <div class="vux-stealth-launcher" id="vux-stealth-launcher" role="dialog" aria-label="Vux Quick Apps">
    <div style="display:flex;align-items:center;justify-content:space-between;">
      <span class="eyebrow">Vux Portal Apps</span>
      <button type="button" class="btn" id="btn-stealth-close" style="height:22px;padding:0 7px;font-size:10px;">Close</button>
    </div>
    <div class="vux-stealth-grid">
      <button type="button" class="vux-stealth-app" data-stealth-view="browser">Browser</button>
      <button type="button" class="vux-stealth-app" data-stealth-view="modules">Games</button>
      <button type="button" class="vux-stealth-app" data-stealth-view="movies">Movies</button>
      <button type="button" class="vux-stealth-app" data-stealth-view="music">Music</button>
      <button type="button" class="vux-stealth-app" data-stealth-view="ai">Vux.ai</button>
      <button type="button" class="vux-stealth-app" data-stealth-view="chat">Vux Chat</button>
      <button type="button" class="vux-stealth-app" data-stealth-view="retro">Retro</button>
      <button type="button" class="vux-stealth-app" data-stealth-action="uihub">UI Hub</button>
      <button type="button" class="vux-stealth-app" data-stealth-action="settings">Settings</button>
    </div>
  </div>

  <!-- Floating Popup-Blocked Toast -->
  <div class="vb-toast" id="vb-toast" role="status" aria-live="polite">
    <span id="vb-toast-msg">Popup blocked — allow popups for this site in Chrome&apos;s address bar, then click Open Standalone :blob again.</span>
    <button type="button" class="btn" id="vb-toast-close" style="height:26px;padding:0 8px;">OK</button>
  </div>

  <script>
    (function () {
      var CFG = ${dataPayload};

      function safeLSGet(key) {
        try { return window.localStorage ? window.localStorage.getItem(key) : null; } catch (_e) { return null; }
      }
      function safeLSSet(key, val) {
        try { if (window.localStorage) window.localStorage.setItem(key, val); } catch (_e) {}
      }
      function safeSSGet(key) {
        try { return window.sessionStorage ? window.sessionStorage.getItem(key) : null; } catch (_e) { return null; }
      }
      function safeSSSet(key, val) {
        try { if (window.sessionStorage) window.sessionStorage.setItem(key, val); } catch (_e) {}
      }

      function showToast(msg) {
        var el = document.getElementById('vb-toast');
        var msgEl = document.getElementById('vb-toast-msg');
        if (!el || !msgEl) return;
        msgEl.textContent = msg;
        el.classList.add('open');
        setTimeout(function () { el.classList.remove('open'); }, 6500);
      }

      document.getElementById('vb-toast-close').addEventListener('click', function () {
        document.getElementById('vb-toast').classList.remove('open');
      });

      /* ---------------- SYNCHRONOUS CHROME POPUP :BLOB LAUNCHER ---------------- */
      function openStandaloneBlobWindow() {
        var frameUrl = CFG.origin + '/?vb=1';
        var wrapperHtml = '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8" />' +
          '<meta name="viewport" content="width=device-width,initial-scale=1.0" />' +
          '<title>Home - Classroom</title>' +
          '<link rel="icon" type="image/png" href="' + CFG.classroomFavicon + '" />' +
          '<style>html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:#000000;}' +
          'iframe{width:100vw;height:100vh;border:none;display:block;}</style></head>' +
          '<body><iframe name="VALemStandaloneFrame" src="' + frameUrl.replace(/"/g, '&quot;') + '" title="Home - Classroom" ' +
          'allow="autoplay; gamepad; fullscreen; clipboard-read; clipboard-write"></iframe>' +
          '<script>(function(){var p=' + JSON.stringify(CFG.panicUrl) + ';' +
          'function go(){try{if(document.documentElement)document.documentElement.style.display="none";}catch(_e){}' +
          'try{if(window.top&&window.top.opener&&typeof window.top.close==="function")window.top.close();}catch(_e){}' +
          'try{(window.top||window).location.replace(p);}catch(_e){}}' +
          'window.addEventListener("keydown",function(e){if(e&&e.key==="Escape"){e.preventDefault();go();}},true);' +
          'window.addEventListener("message",function(ev){if(ev&&ev.data&&ev.data.type==="valbrowse-panic")go();});' +
          '})();<\\/script></body></html>';

        var blob = new Blob([wrapperHtml], { type: 'text/html' });
        var url = URL.createObjectURL(blob);
        var win = window.open(url, CFG.standaloneWindowName, CFG.standaloneWindowFeatures);
        if (!win) {
          showToast('Popup blocked — click the popup icon in Chrome\\u2019s address bar to allow popups, then try again.');
        }
        setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
      }

      function openUrlInStandaloneBlob(targetUrl, label) {
        var cleanTarget = String(targetUrl || '').trim();
        if (!cleanTarget || !/^https?:/i.test(cleanTarget)) return;
        var proxiedBrowserUrl = CFG.origin + '/scramjet-browser.html?q=' + encodeURIComponent(cleanTarget);
        var safeTitle = String(label || 'Home - Classroom').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        var wrapperHtml = '<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8" />' +
          '<meta name="viewport" content="width=device-width,initial-scale=1.0" />' +
          '<title>Home - Classroom</title>' +
          '<link rel="icon" type="image/png" href="' + CFG.classroomFavicon + '" />' +
          '<style>html,body{margin:0;padding:0;width:100%;height:100%;overflow:hidden;background:#000000;}' +
          'iframe{width:100vw;height:100vh;border:none;display:block;}</style></head>' +
          '<body><iframe name="VALemStandaloneFrame" src="' + proxiedBrowserUrl.replace(/"/g, '&quot;') + '" title="' + safeTitle + '" ' +
          'allow="autoplay; gamepad; fullscreen; encrypted-media; picture-in-picture; clipboard-read; clipboard-write"></iframe>' +
          '<script>(function(){var p=' + JSON.stringify(CFG.panicUrl) + ';' +
          'function go(){try{if(document.documentElement)document.documentElement.style.display="none";}catch(_e){}' +
          'try{if(window.top&&window.top.opener&&typeof window.top.close==="function")window.top.close();}catch(_e){}' +
          'try{(window.top||window).location.replace(p);}catch(_e){}}' +
          'window.addEventListener("keydown",function(e){if(e&&e.key==="Escape"){e.preventDefault();go();}},true);' +
          'window.addEventListener("message",function(ev){if(ev&&ev.data&&ev.data.type==="valbrowse-panic")go();});' +
          '})();<\\/script></body></html>';

        var blob = new Blob([wrapperHtml], { type: 'text/html' });
        var blobUrl = URL.createObjectURL(blob);
        var win = window.open(blobUrl, 'VuxStreamStandalone', CFG.standaloneWindowFeatures);
        setTimeout(function () { try { URL.revokeObjectURL(blobUrl); } catch (_e) {} }, 10000);
        if (!win) {
          showToast('Popup blocked for :blob window — opening inside Vux Proxy Browser tab instead.');
          openInValBrowse(cleanTarget);
        } else {
          showToast('Opened ' + (label || 'stream') + ' in standalone :blob window (Esc to panic).');
        }
      }

      /* ---------------- PANIC REDIRECT (ESC -> CLOSE / GOOGLE CLASSROOM) ---------------- */
      function triggerPanic() {
        try {
          if (document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(function () {});
          }
        } catch (_e) {}
        try {
          document.title = 'Google Classroom';
          if (document.documentElement) document.documentElement.style.display = 'none';
        } catch (_e) {}
        try {
          if (window.parent && window.parent !== window) {
            window.parent.postMessage({ type: 'valbrowse-panic' }, '*');
          }
        } catch (_e) {}
        try {
          if (window.top && window.top.opener && typeof window.top.close === 'function') {
            window.top.close();
          }
        } catch (_e) {}
        try {
          if (window.top && window.top !== window) {
            window.top.location.replace(CFG.panicUrl);
            return;
          }
        } catch (_e) {}
        try {
          window.location.replace(CFG.panicUrl);
        } catch (_e) {}
      }

      window.addEventListener('keydown', function (e) {
        if (e && e.key === 'Escape') {
          e.preventDefault();
          triggerPanic();
        }
      }, true);

      document.getElementById('btn-rail-panic').addEventListener('click', triggerPanic);
      document.getElementById('btn-mobile-panic').addEventListener('click', triggerPanic);
      document.getElementById('btn-rail-standalone-blob').addEventListener('click', openStandaloneBlobWindow);
      document.getElementById('btn-modal-standalone-blob').addEventListener('click', openStandaloneBlobWindow);

      /* ---------------- NAVIGATION & COLLAPSIBLE RAIL ---------------- */
      var railEl = document.getElementById('rail');
      var railToggleBtn = document.getElementById('btn-rail-toggle');
      var railHideBtn = document.getElementById('btn-rail-hide');
      var railReopenBtn = document.getElementById('btn-rail-reopen');
      var mobileMenuBtn = document.getElementById('btn-mobile-menu');
      var currentView = 'browser';
      var railMode = safeLSGet('valem_rail_mode') || 'expanded';

      function applyRailMode(mode) {
        if (mode !== 'expanded' && mode !== 'compact' && mode !== 'hidden') {
          mode = 'expanded';
        }
        railMode = mode;
        safeLSSet('valem_rail_mode', mode);
        railEl.classList.toggle('compact', mode === 'compact');
        railEl.classList.toggle('hidden-rail', mode === 'hidden');
        if (railReopenBtn) railReopenBtn.classList.toggle('visible', mode === 'hidden');
        if (railToggleBtn) {
          railToggleBtn.setAttribute('aria-expanded', mode === 'expanded' ? 'true' : 'false');
          railToggleBtn.title = mode === 'expanded' ? 'Collapse Sidebar' : 'Expand Sidebar';
        }
        document.querySelectorAll('#sidebar-mode-pills .pill-btn').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-railmode') === mode);
        });
      }

      var SPLIT_VIEW_OPTIONS = [
        { id: 'browser', label: 'Vux Browser' },
        { id: 'chat', label: 'Vux Chat' },
        { id: 'ai', label: 'Vux.ai' },
        { id: 'modules', label: 'All Games' },
        { id: 'seraph', label: 'Seraph Games' },
        { id: 'gmshelf', label: 'GMShelf' },
        { id: 'ckv', label: 'CKV Games' },
        { id: 'apps', label: 'Apps Hub' },
        { id: 'gnmath', label: 'gn-math Script' },
        { id: 'retro', label: 'Retro Consoles' },
        { id: 'movies', label: 'Movies & TV' },
        { id: 'books', label: 'Books & Manga' },
        { id: 'music', label: 'MP3 & Ambient' }
      ];
      var splitMode = false;
      var splitLeftView = 'browser';
      var splitRightView = 'chat';
      var activeSplitPane = 'left';
      var splitLeftPct = Number(safeLSGet('vux_split_pct')) || 50;
      if (splitLeftPct < 25 || splitLeftPct > 75) splitLeftPct = 50;

      var stagePanesEl = document.getElementById('stage-panes');
      var splitDividerEl = document.getElementById('vux-split-divider');
      var splitToggleBtn = document.getElementById('btn-split-view-toggle');
      var splitControlsEl = document.getElementById('split-view-controls');
      var splitLeftSel = document.getElementById('split-left-select');
      var splitRightSel = document.getElementById('split-right-select');
      var splitSwapBtn = document.getElementById('btn-split-swap');
      var wsStatusEl = document.getElementById('vux-ws-status');

      function populateSplitSelect(selEl) {
        if (!selEl) return;
        selEl.innerHTML = '';
        SPLIT_VIEW_OPTIONS.forEach(function (opt) {
          var o = document.createElement('option');
          o.value = opt.id;
          o.textContent = opt.label;
          selEl.appendChild(o);
        });
      }
      populateSplitSelect(splitLeftSel);
      populateSplitSelect(splitRightSel);

      function getViewDisplayName(viewId) {
        for (var i = 0; i < SPLIT_VIEW_OPTIONS.length; i++) {
          if (SPLIT_VIEW_OPTIONS[i].id === viewId) return SPLIT_VIEW_OPTIONS[i].label;
        }
        return viewId;
      }

      function isViewVisible(viewId) {
        return splitMode ? (splitLeftView === viewId || splitRightView === viewId) : (currentView === viewId);
      }

      var moviesViewRenderedOnce = false;
      var musicViewInitialized = false;
      var chatViewRenderedOnce = false;
      var activeProxyTabInBrowser = false;
      var retroGameRunning = false;

      function ensureProviderCatalogReady(provider) {
        if (provider === 'gn' || provider === 'gnmath') {
          if (!gnZonesHydrated) hydrateCachedCatalogsFromStorage('gn');
          if (!gnZonesLoadedOnce) fetchGnZones();
        } else if (provider === 'seraph') {
          if (!seraphHydrated) hydrateCachedCatalogsFromStorage('seraph');
          if (!seraphFetchedOnce) fetchSeraphCatalog();
        } else if (provider === 'gmshelf') {
          if (!gmshelfHydrated) hydrateCachedCatalogsFromStorage('gmshelf');
          if (!gmshelfFetchedOnce) fetchGmshelfCatalog();
        } else if (provider === 'ckv') {
          if (!ckvHydrated) hydrateCachedCatalogsFromStorage('ckv');
          if (!ckvFetchedOnce) fetchCkvCatalog();
        }
      }

      function ensureAllCachedCatalogsHydrated() {
        var changed = false;
        if (!gnZonesHydrated) { hydrateCachedCatalogsFromStorage('gn'); changed = true; }
        if (!seraphHydrated) { hydrateCachedCatalogsFromStorage('seraph'); changed = true; }
        if (!gmshelfHydrated) { hydrateCachedCatalogsFromStorage('gmshelf'); changed = true; }
        if (!ckvHydrated) { hydrateCachedCatalogsFromStorage('ckv'); changed = true; }
        if (changed && typeof rebuildMergedModules === 'function') rebuildMergedModules();
      }

      function ensureViewLoaded(viewId) {
        if (viewId === 'ai' && typeof loadVuxAi === 'function') {
          var aiF = document.getElementById('ai-panel-frame');
          if (!aiF || !aiF.getAttribute('src')) loadVuxAi(false);
          else if (typeof injectAiFrameSkin === 'function') injectAiFrameSkin();
        }
        if (viewId === 'modules') {
          ensureAllCachedCatalogsHydrated();
          if (dirtyViews.modules) { dirtyViews.modules = false; renderModulesGrid(); }
          if (!gnZonesLoadedOnce) fetchGnZones();
        }
        if (viewId === 'gnmath') {
          ensureProviderCatalogReady('gn');
          if (dirtyViews.gnmath) { dirtyViews.gnmath = false; renderGnGrid(); }
        }
        if (viewId === 'seraph') {
          ensureProviderCatalogReady('seraph');
          if (dirtyViews.seraph) { dirtyViews.seraph = false; renderSeraphGrid(); }
        }
        if (viewId === 'gmshelf') {
          ensureProviderCatalogReady('gmshelf');
          if (dirtyViews.gmshelf) { dirtyViews.gmshelf = false; renderGmshelfGrid(); }
        }
        if (viewId === 'ckv') {
          ensureProviderCatalogReady('ckv');
          if (dirtyViews.ckv) { dirtyViews.ckv = false; renderCkvGrid(); }
        }
        if (viewId === 'apps' && typeof renderAppsGrid === 'function') {
          renderAppsGrid();
        }
        if (viewId === 'movies') {
          if (!moviesViewRenderedOnce && typeof renderMoviesFiltered === 'function') {
            moviesViewRenderedOnce = true;
            renderMoviesFiltered();
          }
          if (!cinemaLiveFetched && typeof loadCinemaLiveCatalog === 'function') {
            loadCinemaLiveCatalog();
          }
        }
        if (viewId === 'books' && !booksLoadedOnce) {
          booksLoadedOnce = true;
          searchBooks('classic');
        }
        if (viewId === 'chat' && typeof renderChatView === 'function') {
          if (typeof ensureLiveMqttStarted === 'function') ensureLiveMqttStarted();
          if (!chatViewRenderedOnce) chatViewRenderedOnce = true;
          renderChatView();
        }
        if (viewId === 'music') {
          if (!musicViewInitialized) {
            musicViewInitialized = true;
            if (typeof renderMusicPlaylistsBar === 'function') renderMusicPlaylistsBar();
            if (typeof renderMusicLibraryTracks === 'function') renderMusicLibraryTracks();
            if (typeof selectStation === 'function') selectStation(0, false);
            if (typeof renderAmbientMixer === 'function') renderAmbientMixer();
          }
          if (typeof loadMusicTrendingIfNeeded === 'function') loadMusicTrendingIfNeeded();
          if (typeof drawAudioViz === 'function') syncAudioVizLoop();
        }
      }

      function syncWorkspaceStageLayout() {
        if (stagePanesEl) {
          stagePanesEl.classList.toggle('is-split', splitMode);
          stagePanesEl.style.setProperty('--split-left-pct', splitLeftPct + '%');
        }
        if (splitToggleBtn) {
          splitToggleBtn.classList.toggle('active', splitMode);
          splitToggleBtn.textContent = 'Split View: ' + (splitMode ? 'On' : 'Off');
        }
        if (splitControlsEl) {
          splitControlsEl.classList.toggle('open', splitMode);
        }
        if (splitLeftSel) splitLeftSel.value = splitLeftView;
        if (splitRightSel) splitRightSel.value = splitRightView;

        document.querySelectorAll('.view-panel').forEach(function (panel) {
          var pid = panel.id.replace(/^view-/, '');
          panel.classList.toggle('active', !splitMode && pid === currentView);
          panel.classList.toggle('split-left', splitMode && pid === splitLeftView);
          panel.classList.toggle('split-right', splitMode && pid === splitRightView);
          panel.classList.toggle(
            'split-focused',
            splitMode && ((activeSplitPane === 'left' && pid === splitLeftView) || (activeSplitPane === 'right' && pid === splitRightView))
          );
        });

        document.querySelectorAll('.rail-btn[data-view]').forEach(function (btn) {
          var v = btn.getAttribute('data-view');
          btn.classList.toggle('active', isViewVisible(v));
        });

        if (wsStatusEl) {
          wsStatusEl.textContent = splitMode
            ? ('Split · ' + getViewDisplayName(splitLeftView) + ' | ' + getViewDisplayName(splitRightView))
            : ('Single View · ' + getViewDisplayName(currentView));
        }

        if (splitMode) {
          ensureViewLoaded(splitLeftView);
          ensureViewLoaded(splitRightView);
        } else {
          ensureViewLoaded(currentView);
        }
        if (typeof syncBackgroundActivityState === 'function') syncBackgroundActivityState();
        if (typeof syncShellNavStates === 'function') syncShellNavStates();
      }

      function switchView(viewId) {
        if (splitMode) {
          if (activeSplitPane === 'right') {
            if (viewId === splitLeftView) activeSplitPane = 'left';
            else splitRightView = viewId;
          } else {
            if (viewId === splitRightView) activeSplitPane = 'right';
            else splitLeftView = viewId;
          }
          currentView = viewId;
        } else {
          currentView = viewId;
        }
        railEl.classList.remove('mobile-open');
        syncWorkspaceStageLayout();
      }

      document.querySelectorAll('.view-panel').forEach(function (panel) {
        panel.addEventListener('pointerdown', function () {
          if (!splitMode) return;
          if (panel.classList.contains('split-left')) {
            activeSplitPane = 'left';
            syncWorkspaceStageLayout();
          } else if (panel.classList.contains('split-right')) {
            activeSplitPane = 'right';
            syncWorkspaceStageLayout();
          }
        });
      });

      if (splitToggleBtn) {
        splitToggleBtn.addEventListener('click', function () {
          splitMode = !splitMode;
          if (splitMode) {
            splitLeftView = currentView;
            if (splitRightView === splitLeftView) {
              splitRightView = splitLeftView === 'chat' ? 'browser' : 'chat';
            }
            activeSplitPane = 'left';
          }
          syncWorkspaceStageLayout();
        });
      }
      if (splitLeftSel) {
        splitLeftSel.addEventListener('change', function () {
          var next = splitLeftSel.value;
          if (next === splitRightView) {
            splitRightView = splitLeftView;
          }
          splitLeftView = next;
          activeSplitPane = 'left';
          syncWorkspaceStageLayout();
        });
      }
      if (splitRightSel) {
        splitRightSel.addEventListener('change', function () {
          var next = splitRightSel.value;
          if (next === splitLeftView) {
            splitLeftView = splitRightView;
          }
          splitRightView = next;
          activeSplitPane = 'right';
          syncWorkspaceStageLayout();
        });
      }
      if (splitSwapBtn) {
        splitSwapBtn.addEventListener('click', function () {
          var tmp = splitLeftView;
          splitLeftView = splitRightView;
          splitRightView = tmp;
          syncWorkspaceStageLayout();
        });
      }
      if (splitDividerEl && stagePanesEl) {
        var draggingSplit = false;
        splitDividerEl.addEventListener('pointerdown', function (ev) {
          if (!splitMode) return;
          ev.preventDefault();
          draggingSplit = true;
          splitDividerEl.classList.add('dragging');
          stagePanesEl.classList.add('is-resizing-split');
        });
        window.addEventListener('pointermove', function (ev) {
          if (!draggingSplit || !splitMode) return;
          var rect = stagePanesEl.getBoundingClientRect();
          var pct = window.innerWidth <= 760
            ? ((ev.clientY - rect.top) / Math.max(1, rect.height)) * 100
            : ((ev.clientX - rect.left) / Math.max(1, rect.width)) * 100;
          splitLeftPct = Math.max(25, Math.min(75, Math.round(pct * 10) / 10));
          stagePanesEl.style.setProperty('--split-left-pct', splitLeftPct + '%');
        });
        window.addEventListener('pointerup', function () {
          if (!draggingSplit) return;
          draggingSplit = false;
          splitDividerEl.classList.remove('dragging');
          stagePanesEl.classList.remove('is-resizing-split');
          safeLSSet('vux_split_pct', String(splitLeftPct));
        });
      }

      document.querySelectorAll('.rail-btn[data-view]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          switchView(btn.getAttribute('data-view'));
        });
      });

      railToggleBtn.addEventListener('click', function () {
        applyRailMode(railMode === 'compact' ? 'expanded' : 'compact');
      });

      if (railHideBtn) {
        railHideBtn.addEventListener('click', function () {
          applyRailMode('hidden');
        });
      }

      if (railReopenBtn) {
        railReopenBtn.addEventListener('click', function () {
          if (customSettings && customSettings.navPosition === 'zen') {
            customSettings.navPosition = 'left';
            applyCustomSettings(customSettings);
          }
          applyRailMode('expanded');
        });
      }

      mobileMenuBtn.addEventListener('click', function () {
        railEl.classList.toggle('mobile-open');
      });

      /* Collapsible Categorized Sidebar Groups */
      var railCatStates = Object.create(null);
      try {
        var savedCats = safeLSGet('vux_nav_groups_v1');
        if (savedCats) railCatStates = JSON.parse(savedCats) || Object.create(null);
      } catch (_e) {}
      document.querySelectorAll('.rail-cat[data-rcat]').forEach(function (grp) {
        var catKey = grp.getAttribute('data-rcat');
        var head = grp.querySelector('.rail-cat-head');
        if (!catKey || !head) return;
        var isCollapsed = Boolean(railCatStates[catKey]);
        grp.classList.toggle('collapsed', isCollapsed);
        head.setAttribute('aria-expanded', isCollapsed ? 'false' : 'true');
        head.addEventListener('click', function () {
          var nextCol = !grp.classList.contains('collapsed');
          grp.classList.toggle('collapsed', nextCol);
          head.setAttribute('aria-expanded', nextCol ? 'false' : 'true');
          railCatStates[catKey] = nextCol;
          safeLSSet('vux_nav_groups_v1', JSON.stringify(railCatStates));
        });
      });

      window.addEventListener('message', function (ev) {
        if (!ev || !ev.data) return;
        if (ev.data.type === 'valbrowse-panic') {
          triggerPanic();
        } else if (ev.data.type === 'valem-open-settings') {
          openStudioModal('appearance');
        } else if (ev.data.type === 'valem-layout-sync' && typeof ev.data.homeLayout === 'string') {
          var nextL = ev.data.homeLayout;
          if (nextL === 'split' || nextL === 'normal' || nextL === 'side' || nextL === 'minimal') {
            customSettings.homeLayout = nextL;
            safeLSSet('valem_custom_settings', JSON.stringify(customSettings));
            document.querySelectorAll('#home-layout-pills .pill-btn').forEach(function (b) {
              b.classList.toggle('active', b.getAttribute('data-homelayout') === nextL);
            });
          }
        } else if (ev.data.type === 'gn-switch-tab' && typeof ev.data.tab === 'string') {
          var targetTab = ev.data.tab === 'games' ? 'modules' : ev.data.tab;
          var allowed = { browser: 1, chat: 1, ai: 1, modules: 1, seraph: 1, gmshelf: 1, ckv: 1, apps: 1, gnmath: 1, retro: 1, movies: 1, books: 1, music: 1 };
          if (allowed[targetTab]) {
            switchView(targetTab);
          }
        } else if (ev.data.type === 'vux-open-pip') {
          if (typeof openVuxPip === 'function') {
            openVuxPip(ev.data.url || '', ev.data.title || 'Vux Mini Player', ev.data.proxy !== false);
          }
        } else if (ev.data.type === 'vux-audio-control') {
          if (typeof handleExternalAudioControl === 'function') {
            handleExternalAudioControl(ev.data.action);
          }
        } else if (ev.data.type === 'vux-tab-opened') {
          if (typeof recordVuxStat === 'function') {
            recordVuxStat('tabsOpened', 1);
          }
        } else if (ev.data.type === 'vux-boss-toggle') {
          if (typeof toggleBossScreen === 'function') {
            toggleBossScreen();
          }
        } else if (ev.data.type === 'vux-adblock-sync' && typeof ev.data.enabled === 'boolean') {
          if (typeof syncAdblockStateFromBrowser === 'function') {
            syncAdblockStateFromBrowser(ev.data.enabled);
          }
        } else if (ev.data.type === 'vux-proxy-tab-state' && typeof ev.data.hasActiveProxyTab === 'boolean') {
          activeProxyTabInBrowser = Boolean(ev.data.hasActiveProxyTab);
          if (typeof syncBackgroundActivityState === 'function') syncBackgroundActivityState();
        } else if (ev.data.type === 'vux-autosleep-sync' && typeof ev.data.enabled === 'boolean') {
          if (customSettings) {
            customSettings.autoSleepTabs = Boolean(ev.data.enabled);
            safeLSSet('valem_custom_settings', JSON.stringify(customSettings));
            if (typeof syncAutoSleepToggleUi === 'function') syncAutoSleepToggleUi();
          }
        } else if (ev.data.type === 'vux-open-ui-hub') {
          if (typeof openUiHubModal === 'function') openUiHubModal();
        } else if (ev.data.type === 'vux-cloak-instant') {
          if (typeof triggerInstantStealthCloak === 'function') triggerInstantStealthCloak();
        } else if (ev.data.type === 'vux-tabs-snapshot' && Array.isArray(ev.data.tabs)) {
          if (typeof renderArcTabsStack === 'function') renderArcTabsStack(ev.data.tabs, ev.data.activeTabId || '');
        }
      });

      function openInValBrowse(url) {
        switchView('browser');
        var frame = document.getElementById('valbrowse-proxy-frame');
        if (frame && frame.contentWindow) {
          try {
            frame.contentWindow.postMessage({ type: 'omni-navigate', query: url, newTab: true }, '*');
          } catch (_e) {}
        }
      }

      /* ---------------- UNIFIED EULERPATH MODULES + GN-MATH CATALOGS ---------------- */
      var favorites = [];
      try {
        var rawFavs = safeLSGet('euler_favs') || safeLSGet('gn_favs');
        if (rawFavs) favorites = JSON.parse(rawFavs) || [];
      } catch (_e) {}

      var dirtyViews = {
        modules: true,
        gnmath: true,
        seraph: true,
        gmshelf: true,
        ckv: true
      };

      function flushVisibleCatalogView() {
        if (isViewVisible('modules') && dirtyViews.modules) { dirtyViews.modules = false; renderModulesGrid(); }
        if (isViewVisible('gnmath') && dirtyViews.gnmath) { dirtyViews.gnmath = false; renderGnGrid(); }
        if (isViewVisible('seraph') && dirtyViews.seraph) { dirtyViews.seraph = false; renderSeraphGrid(); }
        if (isViewVisible('gmshelf') && dirtyViews.gmshelf) { dirtyViews.gmshelf = false; renderGmshelfGrid(); }
        if (isViewVisible('ckv') && dirtyViews.ckv) { dirtyViews.ckv = false; renderCkvGrid(); }
      }

      function toggleFavorite(moduleId) {
        var idx = favorites.indexOf(moduleId);
        if (idx === -1) favorites.unshift(moduleId);
        else favorites.splice(idx, 1);
        safeLSSet('euler_favs', JSON.stringify(favorites));
        dirtyViews.modules = true;
        dirtyViews.gnmath = true;
        dirtyViews.seraph = true;
        dirtyViews.gmshelf = true;
        dirtyViews.ckv = true;
        flushVisibleCatalogView();
      }

      var gnZones = [];
      var seraphModules = Array.isArray(CFG.fallbackSeraph) ? CFG.fallbackSeraph.slice() : [];
      var gmshelfModules = Array.isArray(CFG.fallbackGmshelf) ? CFG.fallbackGmshelf.slice() : [];
      var ugsModules = CFG.fallbackUgs.slice();
      var ckvModules = CFG.fallbackCkv.slice();
      var mergedModules = [];
      var activeModuleFilter = 'all';
      var activeSeraphGenre = 'All';
      var activeGmshelfGenre = 'All';
      var activeCkvSort = 'featured';
      var activePopularityPeriod = 'featured';
      var popularityMap = {};
      var gnZonesLoadedOnce = false;
      var seraphFetchedOnce = false;
      var gmshelfFetchedOnce = false;
      var ckvFetchedOnce = false;
      var gnZonesHydrated = false;
      var seraphHydrated = false;
      var gmshelfHydrated = false;
      var ckvHydrated = false;

      function applyCatalogBadgeCounts(countsObj) {
        var c = countsObj || {};
        var total = Number(c.merged || 0) || mergedModules.length;
        var gnC = Number(c.gn || 0) || gnZones.length;
        var seC = Number(c.seraph || 0) || seraphModules.length;
        var gmC = Number(c.gmshelf || 0) || gmshelfModules.length;
        var ckC = Number(c.ckv || 0) || ckvModules.length;
        var mTotal = document.getElementById('modules-total-count');
        var bMod = document.getElementById('badge-modules');
        var bGn = document.getElementById('badge-gn');
        if (mTotal) mTotal.textContent = String(total);
        if (bMod) bMod.textContent = String(total);
        if (bGn) bGn.textContent = String(gnC);
        var seraphBadge = document.getElementById('badge-seraph');
        var seraphTotal = document.getElementById('seraph-total-count');
        if (seraphBadge) seraphBadge.textContent = String(seC);
        if (seraphTotal) seraphTotal.textContent = String(seC);
        var gmshelfBadge = document.getElementById('badge-gmshelf');
        var gmshelfTotal = document.getElementById('gmshelf-total-count');
        if (gmshelfBadge) gmshelfBadge.textContent = String(gmC);
        if (gmshelfTotal) gmshelfTotal.textContent = String(gmC);
        var ckvBadge = document.getElementById('badge-ckv');
        var ckvTotal = document.getElementById('ckv-total-count');
        if (ckvBadge) ckvBadge.textContent = String(ckC);
        if (ckvTotal) ckvTotal.textContent = String(ckC);
      }

      function hydrateCachedCatalogsFromStorage(providerOnly) {
        function readArr(key) {
          try {
            var raw = safeSSGet(key) || safeLSGet(key);
            if (!raw) return null;
            var arr = JSON.parse(raw);
            if (Array.isArray(arr) && arr.length > 0) {
              if (!safeSSGet(key)) safeSSSet(key, raw);
              return arr;
            }
            return null;
          } catch (_e) { return null; }
        }
        if (!providerOnly) {
          try {
            var countsRaw = safeSSGet('vux_catalog_counts_v1') || safeLSGet('vux_catalog_counts_v1');
            if (countsRaw) {
              applyCatalogBadgeCounts(JSON.parse(countsRaw));
              return;
            }
          } catch (_e) {}
          applyCatalogBadgeCounts({
            merged: ugsModules.length + ckvModules.length + seraphModules.length + gmshelfModules.length + CFG.staticModules.length,
            gn: gnZones.length,
            seraph: seraphModules.length,
            gmshelf: gmshelfModules.length,
            ckv: ckvModules.length
          });
          return;
        }
        if ((providerOnly === 'gn' || providerOnly === 'all') && !gnZonesHydrated) {
          gnZonesHydrated = true;
          var cGn = readArr('vux_gn_cache_v1');
          if (cGn) { gnZones = cGn; gnZonesLoadedOnce = true; dirtyViews.gnmath = true; dirtyViews.modules = true; }
        }
        if ((providerOnly === 'seraph' || providerOnly === 'all') && !seraphHydrated) {
          seraphHydrated = true;
          var cSeraph = readArr('vux_seraph_cache_v1');
          if (cSeraph) { seraphModules = cSeraph; seraphFetchedOnce = true; dirtyViews.seraph = true; dirtyViews.modules = true; }
        }
        if ((providerOnly === 'gmshelf' || providerOnly === 'all') && !gmshelfHydrated) {
          gmshelfHydrated = true;
          var cGm = readArr('vux_gmshelf_cache_v1');
          if (cGm) { gmshelfModules = cGm; gmshelfFetchedOnce = true; dirtyViews.gmshelf = true; dirtyViews.modules = true; }
        }
        if ((providerOnly === 'ckv' || providerOnly === 'all') && !ckvHydrated) {
          ckvHydrated = true;
          var cCkv = readArr('vux_ckv_cache_v1');
          if (cCkv) { ckvModules = cCkv; ckvFetchedOnce = true; dirtyViews.ckv = true; dirtyViews.modules = true; }
        }
        if (typeof rebuildMergedModules === 'function') rebuildMergedModules();
      }

      function saveCatalogCacheSafe(key, arr) {
        try {
          if (!Array.isArray(arr) || !arr.length) return;
          var json = JSON.stringify(arr);
          safeSSSet(key, json);
          if (json.length <= 750000) safeLSSet(key, json);
        } catch (_e) {}
      }

      function normalizeKey(s) {
        return String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '');
      }

      function rebuildMergedModules() {
        var seen = Object.create(null);
        var out = [];
        function addList(arr) {
          for (var i = 0; i < arr.length; i++) {
            var item = arr[i];
            if (!item || !item.name || !item.url) continue;
            var k = normalizeKey(item.name);
            if (k && seen[k]) continue;
            if (k) seen[k] = true;
            out.push(item);
          }
        }
        addList(gnZones);
        addList(seraphModules);
        addList(gmshelfModules);
        addList(ugsModules);
        addList(ckvModules);
        addList(CFG.staticModules);
        mergedModules = out;
        var countsSnapshot = {
          merged: mergedModules.length,
          gn: gnZones.length,
          seraph: seraphModules.length,
          gmshelf: gmshelfModules.length,
          ckv: ckvModules.length
        };
        applyCatalogBadgeCounts(countsSnapshot);
        try {
          var countsJson = JSON.stringify(countsSnapshot);
          safeSSSet('vux_catalog_counts_v1', countsJson);
          safeLSSet('vux_catalog_counts_v1', countsJson);
        } catch (_e) {}
        dirtyViews.modules = true;
        dirtyViews.gnmath = true;
        dirtyViews.seraph = true;
        dirtyViews.gmshelf = true;
        dirtyViews.ckv = true;
        flushVisibleCatalogView();
      }

      function inferGmshelfCategoryClient(name, rawUrl) {
        var text = (String(name || '') + ' ' + String(rawUrl || '')).toLowerCase();
        if (/(mario|sonic|celeste|ovo|vex|parkour|platform|jump|geometry|run\\s*3|slope)/i.test(text)) return 'Platformer';
        if (/(soccer|basketball|fifa|drift|moto|car|rac|golf|football|baseball|boxing)/i.test(text)) return 'Sports & Racing';
        if (/(2048|chess|sudoku|tetris|puzzle|wordle|portal|cut the rope|mine|mahjong)/i.test(text)) return 'Puzzle';
        if (/(papa|tycoon|craft|sim|bitlife|cookie|idle|clicker|garden|farm)/i.test(text)) return 'Simulation';
        if (/(1v1|shoot|gun|zombie|war|battle|strike|sniper|fnaf|doom|quake|superhot|ultrakill|halo)/i.test(text)) return 'Action';
        return 'Arcade';
      }

      function resolveGmshelfUrlClient(rawPath, cdnBase) {
        var v = String(rawPath || '').trim();
        if (!v || /^(javascript|data|mailto|vbscript):/i.test(v)) return '';
        if (/^https?:\\/\\//i.test(v)) return v;
        var cleanBase = String(cdnBase || 'https://cdn.jsdelivr.net/gh/gmshelf/truffled@main').replace(/\\/+$/, '');
        if (v.charAt(0) === '/') return cleanBase + v;
        return cleanBase + '/' + v.replace(/^\\.\\/+/, '');
      }

      function deriveGmshelfBaseClient(gameUrl) {
        try {
          var u = new URL(gameUrl);
          var parts = u.pathname.split('/');
          parts.pop();
          return u.origin + parts.join('/') + '/';
        } catch (_e) {
          return String(gameUrl || '').slice(0, String(gameUrl || '').lastIndexOf('/') + 1);
        }
      }

      function parseGmshelfManifestClient(rawJson, srcMeta) {
        var rows = Array.isArray(rawJson) ? rawJson : (rawJson && Array.isArray(rawJson.games) ? rawJson.games : []);
        if (!rows.length) return [];
        var col = (srcMeta && srcMeta.collection) || 'truffled';
        var cdnBase = (srcMeta && srcMeta.cdnBase) || 'https://cdn.jsdelivr.net/gh/gmshelf/truffled@main';
        var out = [];
        var seen = Object.create(null);
        rows.forEach(function (row) {
          if (!row || !row.name || !row.url) return;
          var name = String(row.name).replace(/<[^>]+>/g, '').replace(/\\s+/g, ' ').trim();
          if (!name || name === 'Untitled Game') return;
          if (/^-[a-z0-9]$/i.test(name)) name = name.slice(1).toUpperCase();
          var cleanUrl = String(row.url).split('?')[0].split('#')[0];
          var parts = cleanUrl.split('/').filter(Boolean);
          var slug = (parts.length >= 2 ? parts[1].replace(/\\.html?$/i, '').toLowerCase() : '') || normalizeKey(name);
          if (!slug || seen[slug]) return;
          var gameUrl = resolveGmshelfUrlClient(row.url, cdnBase);
          if (!gameUrl) return;
          seen[slug] = true;
          var imgRaw = String(row.img || '').trim();
          var cover = null;
          if (imgRaw && !/placeholder\\./i.test(imgRaw)) {
            cover = resolveGmshelfUrlClient(imgRaw, cdnBase);
          } else if (col === 'truffled' || col === 'seraph') {
            cover = cdnBase.replace(/\\/+$/, '') + '/covers/' + encodeURIComponent(slug) + '.webp';
          }
          out.push({
            id: 'gmshelf:' + col + ':' + slug,
            provider: 'gmshelf',
            collection: col,
            name: name,
            slug: slug,
            category: inferGmshelfCategoryClient(name, row.url),
            url: gameUrl,
            baseUrl: deriveGmshelfBaseClient(gameUrl),
            cover: cover,
            featured: out.length < 40
          });
        });
        return out;
      }

      async function fetchGmshelfCatalog() {
        gmshelfFetchedOnce = true;
        var stEl = document.getElementById('gmshelf-status');
        if (stEl) stEl.textContent = 'Syncing full GMShelf manifests (truffled + ckv + ugs)...';
        var sources = Array.isArray(CFG.gmshelfSources) ? CFG.gmshelfSources : [];
        var combined = [];
        var seen = Object.create(null);
        for (var i = 0; i < sources.length; i++) {
          var src = sources[i];
          var urls = Array.isArray(src.manifestUrls) ? src.manifestUrls : [];
          for (var j = 0; j < urls.length; j++) {
            try {
              var res = await fetch(urls[j] + '?t=' + Date.now());
              if (!res.ok) continue;
              var json = await res.json();
              var parsed = parseGmshelfManifestClient(json, src);
              if (parsed.length > 0) {
                parsed.forEach(function (item) {
                  var k = normalizeKey(item.name);
                  if (k && !seen[k]) {
                    seen[k] = true;
                    item.featured = item.featured || combined.length < 48;
                    combined.push(item);
                  }
                });
                break;
              }
            } catch (_e) {}
          }
        }
        if (combined.length > 0) {
          gmshelfModules = combined;
          saveCatalogCacheSafe('vux_gmshelf_cache_v1', combined);
          rebuildMergedModules();
          if (stEl) stEl.textContent = 'Synced 100% — ' + combined.length + ' GMShelf games';
          return;
        }
        if (stEl) stEl.textContent = 'Showing ' + gmshelfModules.length + ' curated GMShelf games';
      }

      function encodeCkvPathClient(repoPath) {
        return String(repoPath || '').replace(/^\\/+/, '').split('/').map(function (s) {
          return encodeURIComponent(s);
        }).join('/');
      }

      function parseCkvTreeClient(treeItems, cdnBase) {
        if (!Array.isArray(treeItems)) return [];
        var cleanBase = String(cdnBase || CFG.ckvCdnBase || 'https://cdn.jsdelivr.net/gh/WanoCapy/ChickenKingsVault@main').replace(/\\/+$/, '');
        var exactImg = Object.create(null);
        var normImg = Object.create(null);
        function scoreExt(p) {
          var l = p.toLowerCase();
          if (/\\.png$/.test(l)) return 5;
          if (/\\.webp$/.test(l)) return 4;
          if (/\\.jpe?g$/.test(l)) return 3;
          if (/\\.avif$/.test(l)) return 2;
          return 1;
        }
        for (var i = 0; i < treeItems.length; i++) {
          var it = treeItems[i];
          if (!it || it.type !== 'blob' || typeof it.path !== 'string') continue;
          var p = it.path.replace(/^\\/+/, '');
          if (!/^gameimages\\/.+\\.(?:png|jpe?g|webp|avif|jfif|gif|svg|ico)$/i.test(p)) continue;
          var stem = p.slice('gameimages/'.length).replace(/\\.[^.]+$/, '');
          var ex = stem.toLowerCase();
          if (!exactImg[ex] || scoreExt(p) > scoreExt(exactImg[ex])) exactImg[ex] = p;
          var nk = normalizeKey(stem);
          if (nk && (!normImg[nk] || scoreExt(p) > scoreExt(normImg[nk]))) normImg[nk] = p;
        }
        var baseUrl = cleanBase + '/gamefiles/';
        var out = [];
        for (var j = 0; j < treeItems.length; j++) {
          var row = treeItems[j];
          if (!row || row.type !== 'blob' || typeof row.path !== 'string') continue;
          var fp = row.path.replace(/^\\/+/, '');
          if (!/^gamefiles\\/.+\\.html?$/i.test(fp)) continue;
          var fStem = fp.slice('gamefiles/'.length).replace(/\\.html?$/i, '');
          var title = fStem.replace(/[-_]+/g, ' ').replace(/\\s+/g, ' ').trim();
          title = title ? title.split(' ').map(function (w) { return w ? w.charAt(0).toUpperCase() + w.slice(1) : ''; }).join(' ') : 'Untitled Game';
          var matched = exactImg[fStem.toLowerCase()] || normImg[normalizeKey(fStem)];
          out.push({
            id: 'ckv:' + fp,
            provider: 'ckv',
            name: title,
            category: inferGmshelfCategoryClient(title, fp),
            url: cleanBase + '/' + encodeCkvPathClient(fp),
            baseUrl: baseUrl,
            cover: matched ? (cleanBase + '/' + encodeCkvPathClient(matched)) : null,
            featured: out.length < 36
          });
        }
        out.sort(function (a, b) { return a.name.localeCompare(b.name); });
        return out;
      }

      function parseCkvJsonFallbackClient(rawJson) {
        var rows = rawJson && Array.isArray(rawJson.games) ? rawJson.games : (Array.isArray(rawJson) ? rawJson : []);
        var base = 'https://cdn.jsdelivr.net/gh/gmshelf/ckv@main';
        var out = [];
        var seen = Object.create(null);
        rows.forEach(function (r) {
          if (!r || !r.name || !r.url) return;
          var name = String(r.name).trim();
          var k = normalizeKey(name);
          if (!k || seen[k]) return;
          seen[k] = true;
          var u = resolveGmshelfUrlClient(r.url, base);
          if (!u) return;
          var img = r.img && !/placeholder\\./i.test(String(r.img)) ? resolveGmshelfUrlClient(r.img, base) : null;
          out.push({
            id: 'ckv:gmshelf:' + k,
            provider: 'ckv',
            name: name,
            category: inferGmshelfCategoryClient(name, r.url),
            url: u,
            baseUrl: deriveGmshelfBaseClient(u),
            cover: img,
            featured: out.length < 36
          });
        });
        out.sort(function (a, b) { return a.name.localeCompare(b.name); });
        return out;
      }

      async function fetchCkvCatalog() {
        ckvFetchedOnce = true;
        var stEl = document.getElementById('ckv-status');
        if (stEl) stEl.textContent = 'Syncing full CKV game vault...';
        if (CFG.ckvTreeApiUrl) {
          try {
            var res = await fetch(CFG.ckvTreeApiUrl);
            if (res.ok) {
              var treeJson = await res.json();
              if (treeJson && Array.isArray(treeJson.tree)) {
                var fullList = parseCkvTreeClient(treeJson.tree, CFG.ckvCdnBase);
                if (fullList.length > 0) {
                  ckvModules = fullList;
                  saveCatalogCacheSafe('vux_ckv_cache_v1', fullList);
                  rebuildMergedModules();
                  if (stEl) stEl.textContent = 'Synced 100% — ' + fullList.length + ' CKV games';
                  return;
                }
              }
            }
          } catch (_e) {}
        }
        var mirrors = Array.isArray(CFG.ckvGmshelfMirrors) ? CFG.ckvGmshelfMirrors : [];
        for (var i = 0; i < mirrors.length; i++) {
          try {
            var mr = await fetch(mirrors[i] + '?t=' + Date.now());
            if (!mr.ok) continue;
            var mj = await mr.json();
            var altList = parseCkvJsonFallbackClient(mj);
            if (altList.length > 0) {
              ckvModules = altList;
              saveCatalogCacheSafe('vux_ckv_cache_v1', altList);
              rebuildMergedModules();
              if (stEl) stEl.textContent = 'Synced 100% — ' + altList.length + ' CKV games';
              return;
            }
          } catch (_e) {}
        }
        if (stEl) stEl.textContent = 'Showing ' + ckvModules.length + ' CKV games';
      }

      function parseSeraphHtmlClient(rawHtml, cdnBase) {
        if (!rawHtml) return [];
        var cleanBase = String(cdnBase || CFG.seraphCdnBase).replace(/\\/+$/, '');
        var out = [];
        var seen = Object.create(null);
        try {
          var doc = new DOMParser().parseFromString(rawHtml, 'text/html');
          var anchors = doc.querySelectorAll('.button-container a[href], a[href]');
          anchors.forEach(function (a) {
            var href = String(a.getAttribute('href') || '').trim();
            if (!href || href.charAt(0) === '#' || /^https?:/i.test(href) || href.indexOf('..') === 0) return;
            if (!/\\.html?$/i.test(href)) return;
            var h2 = a.querySelector('h2');
            if (!h2 || !h2.textContent) return;
            var slug = href.split('/')[0].toLowerCase();
            if (!slug || seen[slug]) return;
            seen[slug] = true;
            var btnDiv = a.querySelector('[data-genre]') || a.querySelector('.button');
            var rawGenre = btnDiv ? (btnDiv.getAttribute('data-genre') || 'arcade') : 'arcade';
            var genre = rawGenre.charAt(0).toUpperCase() + rawGenre.slice(1).toLowerCase();
            var styleAttr = btnDiv ? String(btnDiv.getAttribute('style') || '') : '';
            var bgMatch = styleAttr.match(/url\\(\\s*['"]?([^'")]+)['"]?\\s*\\)/i);
            var cover = null;
            if (bgMatch && bgMatch[1]) {
              var relCover = bgMatch[1].trim();
              if (/^https?:/i.test(relCover)) cover = relCover;
              else cover = cleanBase + '/' + relCover.replace(/^(\\.\\.\\/)+/, '').replace(/^\\.\\//, '');
            }
            var gameUrl = cleanBase + '/games/' + href.replace(/^\\.\\//, '');
            var baseUrl = gameUrl.slice(0, gameUrl.lastIndexOf('/') + 1);
            out.push({
              id: 'seraph:' + slug,
              provider: 'seraph',
              name: h2.textContent.replace(/\\s+/g, ' ').trim(),
              slug: slug,
              category: genre,
              url: gameUrl,
              baseUrl: baseUrl,
              cover: cover,
              featured: out.length < 30
            });
          });
        } catch (_e) {}
        return out;
      }

      async function fetchSeraphCatalog() {
        seraphFetchedOnce = true;
        var stEl = document.getElementById('seraph-status');
        if (stEl) stEl.textContent = 'Syncing Seraph catalog...';
        var mirrors = Array.isArray(CFG.seraphIndexMirrors) ? CFG.seraphIndexMirrors : [];
        for (var i = 0; i < mirrors.length; i++) {
          try {
            var res = await fetch(mirrors[i] + '?t=' + Date.now());
            if (!res.ok) continue;
            var html = await res.text();
            var parsed = parseSeraphHtmlClient(html, CFG.seraphCdnBase);
            if (parsed.length > 0) {
              seraphModules = parsed;
              saveCatalogCacheSafe('vux_seraph_cache_v1', parsed);
              rebuildMergedModules();
              if (stEl) stEl.textContent = 'Synced ' + parsed.length + ' Seraph games';
              return;
            }
          } catch (_e) {}
        }
        if (stEl) stEl.textContent = 'Showing ' + seraphModules.length + ' curated Seraph games';
      }

      async function fetchGnZones() {
        gnZonesLoadedOnce = true;
        var mirrors = [
          'https://cdn.jsdelivr.net/gh/freebuisness/assets@main/zones.json',
          'https://fastly.jsdelivr.net/gh/freebuisness/assets@main/zones.json',
          'https://gcore.jsdelivr.net/gh/freebuisness/assets@master/zones.json'
        ];
        for (var i = 0; i < mirrors.length; i++) {
          try {
            var res = await fetch(mirrors[i] + '?t=' + Date.now());
            if (!res.ok) continue;
            var json = await res.json();
            if (!Array.isArray(json)) continue;
            gnZones = json.filter(function (z) {
              return z && typeof z.id === 'number' && z.id >= 0 && typeof z.url === 'string' && z.url.indexOf('{HTML_URL}') !== -1 && !/discord\\.gg|suggest games/i.test(z.name || '');
            }).map(function (z, idx) {
              return {
                id: 'gn:' + z.id,
                numericId: z.id,
                provider: 'gn',
                name: String(z.name || 'Untitled').trim(),
                url: String(z.url).replace('{COVER_URL}', CFG.gnCoverUrl).replace('{HTML_URL}', CFG.gnHtmlUrl),
                baseUrl: CFG.gnHtmlUrl + '/',
                cover: z.cover ? String(z.cover).replace('{COVER_URL}', CFG.gnCoverUrl).replace('{HTML_URL}', CFG.gnHtmlUrl) : null,
                featured: Boolean(z.featured) || idx < 12
              };
            });
            saveCatalogCacheSafe('vux_gn_cache_v1', gnZones);
            rebuildMergedModules();
            return;
          } catch (_e) {}
        }
      }

      function createStudyCard(mod, hits) {
        var isFav = favorites.indexOf(mod.id) !== -1 || favorites.indexOf(mod.name) !== -1;
        var card = document.createElement('div');
        card.className = 'card';
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.onclick = function () { launchStudyModule(mod); };
        card.onkeydown = function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); launchStudyModule(mod); }
        };

        var prov = String(mod.provider || 'module');
        var provLabel = prov === 'gn' ? 'gn-math' : prov.toUpperCase();

        if (customSettings && customSettings.ultraLowEnd) {
          var textHead = document.createElement('div');
          textHead.className = 'card-text-head';
          var provSpan = document.createElement('span');
          provSpan.className = 'card-text-provider';
          provSpan.textContent = provLabel;
          var textFavBtn = document.createElement('button');
          textFavBtn.type = 'button';
          textFavBtn.className = 'card-text-fav' + (isFav ? ' is-fav' : '');
          textFavBtn.setAttribute('aria-label', 'Favorite ' + mod.name);
          textFavBtn.innerHTML = isFav ? '&#9733;' : '&#9734;';
          textFavBtn.onclick = function (e) {
            e.stopPropagation();
            toggleFavorite(mod.id);
          };
          textHead.appendChild(provSpan);
          textHead.appendChild(textFavBtn);

          var textBody = document.createElement('div');
          textBody.className = 'card-body';
          var textTitle = document.createElement('div');
          textTitle.className = 'card-title';
          textTitle.textContent = mod.name;
          var textMeta = document.createElement('div');
          textMeta.className = 'card-meta';
          textMeta.textContent = (mod.category || (mod.numericId ? '#' + mod.numericId : provLabel)) + (hits ? ' · ' + hits.toLocaleString() + ' plays' : '');
          textBody.appendChild(textTitle);
          textBody.appendChild(textMeta);

          card.appendChild(textHead);
          card.appendChild(textBody);
          return card;
        }

        var thumb = document.createElement('div');
        thumb.className = 'thumb-wrap';

        var fb = document.createElement('div');
        fb.className = 'thumb-fallback';
        var hueSeed = 0;
        for (var hi = 0; hi < mod.name.length; hi++) hueSeed = (hueSeed * 31 + mod.name.charCodeAt(hi)) % 360;
        fb.style.background = 'radial-gradient(circle at 22% 18%, hsla(' + hueSeed + ',78%,54%,0.34), transparent 64%), linear-gradient(135deg, hsla(' + ((hueSeed + 40) % 360) + ',52%,20%,0.95) 0%, var(--bg) 100%)';
        fb.textContent = mod.name;
        thumb.appendChild(fb);

        if (mod.cover) {
          var img = document.createElement('img');
          img.src = mod.cover;
          img.alt = mod.name;
          img.loading = 'lazy';
          img.decoding = 'async';
          img.referrerPolicy = 'no-referrer';
          img.style.position = 'relative';
          img.style.zIndex = '2';
          img.onerror = function () { img.style.display = 'none'; };
          thumb.appendChild(img);
        }

        var chip = document.createElement('span');
        chip.className = 'provider-chip';
        chip.textContent = provLabel;
        thumb.appendChild(chip);

        var favBtn = document.createElement('button');
        favBtn.type = 'button';
        favBtn.className = 'fav-btn' + (isFav ? ' is-fav' : '');
        favBtn.setAttribute('aria-label', 'Favorite ' + mod.name);
        favBtn.innerHTML = isFav ? '&#9733;' : '&#9734;';
        favBtn.onclick = function (e) {
          e.stopPropagation();
          toggleFavorite(mod.id);
        };
        thumb.appendChild(favBtn);

        var body = document.createElement('div');
        body.className = 'card-body';
        var title = document.createElement('div');
        title.className = 'card-title';
        title.textContent = mod.name;
        var meta = document.createElement('div');
        meta.className = 'card-meta';
        meta.textContent = (mod.category || (mod.numericId ? '#' + mod.numericId : prov.toUpperCase())) + (hits ? ' · ' + hits.toLocaleString() + ' plays' : '');
        body.appendChild(title);
        body.appendChild(meta);

        card.appendChild(thumb);
        card.appendChild(body);
        return card;
      }

      function renderCardsChunked(grid, list, emptyMsg) {
        if (!grid) return;
        var token = (grid._renderToken || 0) + 1;
        grid._renderToken = token;
        if (grid._scrollObserver) {
          try { grid._scrollObserver.disconnect(); } catch (_e) {}
          grid._scrollObserver = null;
        }
        if (grid._renderRaf) {
          cancelAnimationFrame(grid._renderRaf);
          grid._renderRaf = 0;
        }
        grid.innerHTML = '';
        if (!list.length) {
          var empty = document.createElement('div');
          empty.className = 'sub';
          empty.textContent = emptyMsg || 'No games found.';
          grid.appendChild(empty);
          return;
        }
        var cursor = 0;
        var batchSize = 48;
        var sentinel = null;

        function updateSentinelText() {
          if (!sentinel) return;
          var label = sentinel.querySelector('.game-sentinel-label');
          if (label) {
            label.textContent = 'Showing ' + cursor + ' of ' + list.length + ' games';
          }
        }

        function appendNextBatch() {
          if (grid._renderToken !== token || cursor >= list.length) return;
          var end = Math.min(list.length, cursor + batchSize);
          var frag = document.createDocumentFragment();
          for (var i = cursor; i < end; i++) {
            var item = list[i];
            var hits = typeof item.numericId === 'number' ? (popularityMap[item.numericId] || 0) : 0;
            frag.appendChild(createStudyCard(item, hits));
          }
          if (sentinel && sentinel.parentNode === grid) {
            grid.insertBefore(frag, sentinel);
          } else {
            grid.appendChild(frag);
          }
          cursor = end;
          if (cursor >= list.length) {
            if (grid._scrollObserver) {
              try { grid._scrollObserver.disconnect(); } catch (_e) {}
              grid._scrollObserver = null;
            }
            if (sentinel && sentinel.parentNode === grid) {
              sentinel.remove();
            }
            sentinel = null;
          } else {
            updateSentinelText();
          }
        }

        appendNextBatch();

        if (cursor < list.length) {
          sentinel = document.createElement('div');
          sentinel.className = 'game-scroll-sentinel';
          var lbl = document.createElement('span');
          lbl.className = 'game-sentinel-label';
          var moreBtn = document.createElement('button');
          moreBtn.type = 'button';
          moreBtn.className = 'btn';
          moreBtn.style.cssText = 'height:28px;font-size:11px;padding:0 10px;';
          moreBtn.textContent = 'Load 48 More';
          moreBtn.onclick = appendNextBatch;
          sentinel.appendChild(lbl);
          sentinel.appendChild(moreBtn);
          grid.appendChild(sentinel);
          updateSentinelText();

          if (typeof IntersectionObserver === 'function') {
            grid._scrollObserver = new IntersectionObserver(function (entries) {
              for (var k = 0; k < entries.length; k++) {
                if (entries[k].isIntersecting) {
                  appendNextBatch();
                  break;
                }
              }
            }, { rootMargin: '260px' });
            grid._scrollObserver.observe(sentinel);
          }
        }
      }

      function renderModulesGrid() {
        var grid = document.getElementById('modules-grid');
        if (!grid) return;
        var q = (document.getElementById('modules-search').value || '').trim().toLowerCase();
        var sort = document.getElementById('modules-sort').value;
        var pool = mergedModules;
        if (activeModuleFilter === 'gn') pool = gnZones;
        else if (activeModuleFilter === 'seraph') pool = seraphModules;
        else if (activeModuleFilter === 'gmshelf') pool = gmshelfModules;
        else if (activeModuleFilter === 'ugs') pool = ugsModules;
        else if (activeModuleFilter === 'ckv') pool = ckvModules;
        else if (activeModuleFilter === 'builtin') pool = CFG.staticModules;

        var list = pool.filter(function (m) {
          if (activeModuleFilter === 'favorites') {
            if (favorites.indexOf(m.id) === -1 && favorites.indexOf(m.name) === -1) return false;
          }
          if (q && m.name.toLowerCase().indexOf(q) === -1 && String(m.category || '').toLowerCase().indexOf(q) === -1) return false;
          return true;
        });

        list.sort(function (a, b) {
          if (sort === 'az') return a.name.localeCompare(b.name);
          if (sort === 'za') return b.name.localeCompare(a.name);
          if (sort === 'popular') {
            var ah = typeof a.numericId === 'number' ? (popularityMap[a.numericId] || -1) : -1;
            var bh = typeof b.numericId === 'number' ? (popularityMap[b.numericId] || -1) : -1;
            if (ah !== bh) return bh - ah;
          }
          return Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name);
        });

        renderCardsChunked(grid, list, 'No games matched your filter.');
      }

      function renderGnGrid() {
        var grid = document.getElementById('gn-grid');
        if (!grid) return;
        var q = (document.getElementById('gn-search').value || '').trim().toLowerCase();
        var list = gnZones.filter(function (m) {
          return !q || m.name.toLowerCase().indexOf(q) !== -1;
        });
        list.sort(function (a, b) {
          if (activePopularityPeriod === 'az') return a.name.localeCompare(b.name);
          if (activePopularityPeriod === 'newest') return Number(b.numericId || 0) - Number(a.numericId || 0);
          if (activePopularityPeriod === 'classic') return Number(a.numericId || 0) - Number(b.numericId || 0);
          return Number(b.featured) - Number(a.featured) || Number(a.numericId || 0) - Number(b.numericId || 0);
        });
        renderCardsChunked(grid, list, 'Syncing gn-math zones.json...');
      }

      function renderSeraphGrid() {
        var grid = document.getElementById('seraph-grid');
        if (!grid) return;
        var searchEl = document.getElementById('seraph-search');
        var q = (searchEl ? searchEl.value : '').trim().toLowerCase();
        var list = seraphModules.filter(function (m) {
          var matchGenre = activeSeraphGenre === 'All' || String(m.category || '').toLowerCase() === activeSeraphGenre.toLowerCase();
          var matchQ = !q || m.name.toLowerCase().indexOf(q) !== -1 || String(m.category || '').toLowerCase().indexOf(q) !== -1;
          return matchGenre && matchQ;
        });
        renderCardsChunked(grid, list, 'No Seraph games matched "' + q + '" in ' + activeSeraphGenre + '.');
      }

      function renderGmshelfGrid() {
        var grid = document.getElementById('gmshelf-grid');
        if (!grid) return;
        var searchEl = document.getElementById('gmshelf-search');
        var q = (searchEl ? searchEl.value : '').trim().toLowerCase();
        var list = gmshelfModules.filter(function (m) {
          var matchGenre = activeGmshelfGenre === 'All' || String(m.category || '').toLowerCase() === activeGmshelfGenre.toLowerCase();
          var matchQ = !q || m.name.toLowerCase().indexOf(q) !== -1 || String(m.category || '').toLowerCase().indexOf(q) !== -1;
          return matchGenre && matchQ;
        });
        renderCardsChunked(grid, list, 'No GMShelf games matched "' + q + '" in ' + activeGmshelfGenre + '.');
      }

      function renderCkvGrid() {
        var grid = document.getElementById('ckv-grid');
        if (!grid) return;
        var searchEl = document.getElementById('ckv-search');
        var q = (searchEl ? searchEl.value : '').trim().toLowerCase();
        var list = ckvModules.filter(function (m) {
          return !q || m.name.toLowerCase().indexOf(q) !== -1 || String(m.category || '').toLowerCase().indexOf(q) !== -1;
        });
        list.sort(function (a, b) {
          if (activeCkvSort === 'az') return a.name.localeCompare(b.name);
          if (activeCkvSort === 'za') return b.name.localeCompare(a.name);
          return Number(b.featured) - Number(a.featured) || a.name.localeCompare(b.name);
        });
        renderCardsChunked(grid, list, 'No CKV games matched "' + q + '".');
      }

      document.querySelectorAll('#seraph-genre-pills .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeSeraphGenre = btn.getAttribute('data-sgenre') || 'All';
          document.querySelectorAll('#seraph-genre-pills .pill-btn').forEach(function (b) {
            b.classList.toggle('active', b === btn);
          });
          renderSeraphGrid();
        });
      });

      document.querySelectorAll('#gmshelf-genre-pills .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeGmshelfGenre = btn.getAttribute('data-ggenre') || 'All';
          document.querySelectorAll('#gmshelf-genre-pills .pill-btn').forEach(function (b) {
            b.classList.toggle('active', b === btn);
          });
          renderGmshelfGrid();
        });
      });

      document.querySelectorAll('#ckv-sort-pills .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeCkvSort = btn.getAttribute('data-ckvsort') || 'featured';
          document.querySelectorAll('#ckv-sort-pills .pill-btn').forEach(function (b) {
            b.classList.toggle('active', b === btn);
          });
          renderCkvGrid();
        });
      });

      var seraphSearchEl = document.getElementById('seraph-search');
      if (seraphSearchEl) seraphSearchEl.addEventListener('input', renderSeraphGrid);
      var seraphRefreshBtn = document.getElementById('btn-refresh-seraph');
      if (seraphRefreshBtn) seraphRefreshBtn.addEventListener('click', fetchSeraphCatalog);

      var gmshelfSearchEl = document.getElementById('gmshelf-search');
      if (gmshelfSearchEl) gmshelfSearchEl.addEventListener('input', renderGmshelfGrid);
      var gmshelfRefreshBtn = document.getElementById('btn-refresh-gmshelf');
      if (gmshelfRefreshBtn) gmshelfRefreshBtn.addEventListener('click', fetchGmshelfCatalog);

      var ckvSearchEl = document.getElementById('ckv-search');
      if (ckvSearchEl) ckvSearchEl.addEventListener('input', renderCkvGrid);
      var ckvRefreshBtn = document.getElementById('btn-refresh-ckv');
      if (ckvRefreshBtn) ckvRefreshBtn.addEventListener('click', fetchCkvCatalog);

      document.querySelectorAll('#modules-filter-pills .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeModuleFilter = btn.getAttribute('data-mfilter');
          document.querySelectorAll('#modules-filter-pills .pill-btn').forEach(function (b) {
            b.classList.toggle('active', b === btn);
          });
          if (activeModuleFilter === 'gn' || activeModuleFilter === 'seraph' || activeModuleFilter === 'gmshelf' || activeModuleFilter === 'ckv') {
            ensureProviderCatalogReady(activeModuleFilter);
          } else if (activeModuleFilter === 'all') {
            ensureAllCachedCatalogsHydrated();
          }
          renderModulesGrid();
        });
      });

      document.getElementById('modules-search').addEventListener('input', renderModulesGrid);
      document.getElementById('modules-sort').addEventListener('change', renderModulesGrid);
      document.getElementById('btn-refresh-modules').addEventListener('click', function () {
        fetchGnZones();
        fetchSeraphCatalog();
        fetchGmshelfCatalog();
        fetchCkvCatalog();
      });
      document.getElementById('gn-search').addEventListener('input', renderGnGrid);

      document.querySelectorAll('#gn-period-pills .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activePopularityPeriod = btn.getAttribute('data-period') || 'featured';
          document.querySelectorAll('#gn-period-pills .pill-btn').forEach(function (b) {
            b.classList.toggle('active', b === btn);
          });
          renderGnGrid();
        });
      });

      /* ---------------- DEDICATED WEB APPS HUB (31 APPS) ---------------- */
      var activeAppCategory = 'All';

      function launchWebApp(app) {
        if (!app || !app.url) return;
        if (typeof setCurrentUserActivity === 'function') {
          setCurrentUserActivity('app', 'Using ' + app.name, app.category || 'Apps', {
            id: 'app:' + app.id,
            name: app.name,
            provider: 'app',
            url: app.url
          });
        }
        launchStudyModule({
          id: 'app:' + app.id,
          provider: 'app',
          name: app.name,
          category: app.category,
          url: app.url,
          baseUrl: normalizeBaseHref(app.url),
          proxyMode: app.proxyMode || 'scramjet',
          isWebApp: true
        }, app.proxyMode === 'direct' ? 'direct' : 'scramjet');
      }

      function renderAppsGrid() {
        var grid = document.getElementById('apps-grid');
        if (!grid) return;
        var list = Array.isArray(CFG.appsCatalog) ? CFG.appsCatalog : [];
        var searchEl = document.getElementById('apps-search');
        var q = (searchEl ? searchEl.value : '').trim().toLowerCase();
        var filtered = list.filter(function (a) {
          var matchCat = activeAppCategory === 'All' || a.category === activeAppCategory;
          var matchQ = !q || a.name.toLowerCase().indexOf(q) !== -1 || String(a.description || '').toLowerCase().indexOf(q) !== -1 || String(a.category || '').toLowerCase().indexOf(q) !== -1;
          return matchCat && matchQ;
        });
        var countEl = document.getElementById('apps-total-count');
        if (countEl) countEl.textContent = String(filtered.length);
        grid.innerHTML = '';
        if (!filtered.length) {
          var emptyDiv = document.createElement('div');
          emptyDiv.className = 'sub';
          emptyDiv.style.gridColumn = '1 / -1';
          emptyDiv.textContent = 'No web apps matched "' + q + '".';
          grid.appendChild(emptyDiv);
          return;
        }
        var frag = document.createDocumentFragment();
        filtered.forEach(function (app) {
          var tile = document.createElement('button');
          tile.type = 'button';
          tile.className = 'app-tile';
          tile.setAttribute('data-app-id', app.id);
          tile.title = app.name + ' — ' + app.description;

          var badge = document.createElement('span');
          badge.className = 'app-tile-badge';
          badge.textContent = app.proxyMode === 'direct' ? 'Direct' : 'Proxy';
          tile.appendChild(badge);

          var sq = document.createElement('span');
          sq.className = 'app-squircle';
          sq.style.background = app.gradient || 'linear-gradient(135deg, #334155, #0f172a)';
          sq.innerHTML = app.iconSvg || '';
          tile.appendChild(sq);

          var nm = document.createElement('span');
          nm.className = 'app-tile-name';
          nm.textContent = app.name;
          tile.appendChild(nm);

          var meta = document.createElement('span');
          meta.className = 'app-tile-meta';
          meta.textContent = app.category;
          tile.appendChild(meta);

          tile.addEventListener('click', function () {
            launchWebApp(app);
          });
          frag.appendChild(tile);
        });
        grid.appendChild(frag);
      }

      document.querySelectorAll('#apps-cat-pills .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeAppCategory = btn.getAttribute('data-appcat') || 'All';
          document.querySelectorAll('#apps-cat-pills .pill-btn').forEach(function (b) {
            b.classList.toggle('active', b === btn);
          });
          renderAppsGrid();
        });
      });
      var appsSearchEl = document.getElementById('apps-search');
      if (appsSearchEl) appsSearchEl.addEventListener('input', renderAppsGrid);

      /* ---------------- STUDY MODULE OVERLAY PLAYER (AD-BLOCKED + ESC PANIC + FALLBACKS) ---------------- */
      var SRC_RES = CFG.srcBlocklist.map(function (p) { return new RegExp(p.source, p.flags); });
      var INLINE_RES = CFG.inlineBlocklist.map(function (p) { return new RegExp(p.source, p.flags); });
      var ESCAPE_INJECT = '<script data-vb-panic="1">(function(){if(window.__vbEsc)return;window.__vbEsc=true;var sDown=false,sLast=0;window.addEventListener("keydown",function(e){if(e&&e.key==="Escape"){try{window.parent.postMessage({type:"valbrowse-panic"},"*");}catch(_e){}try{if(window.top)window.top.location.replace(' + JSON.stringify(CFG.panicUrl) + ');}catch(_e){}}else if(e&&e.key==="Shift"&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey){sDown=true;}else{sDown=false;}},true);window.addEventListener("keyup",function(e){if(e&&e.key==="Shift"&&sDown){sDown=false;var n=Date.now();if(n-sLast<=420){sLast=0;try{window.parent.postMessage({type:"vux-boss-toggle"},"*");}catch(_e){}}else{sLast=n;}}},true);})();<\\/script>';

      var activeModuleObj = null;
      var activeModuleMode = 'direct';
      var moduleOverlay = document.getElementById('module-overlay');
      var moduleFrame = document.getElementById('module-ov-frame');
      var moduleStatus = document.getElementById('module-ov-status');
      var moduleMsg = document.getElementById('module-ov-msg');
      var moduleSpinner = document.getElementById('module-ov-spinner');
      var moduleModeBtn = document.getElementById('module-ov-mode');

      function updateModuleModeButton(mode) {
        activeModuleMode = mode === 'scramjet' ? 'scramjet' : 'direct';
        if (moduleModeBtn) {
          moduleModeBtn.textContent = 'Mode: ' + (activeModuleMode === 'scramjet' ? 'Scramjet' : 'Direct');
        }
      }

      function getBaseDir(url) {
        var c = String(url || '').split('#')[0].split('?')[0];
        var idx = c.lastIndexOf('/');
        return idx === -1 ? c + '/' : c.slice(0, idx + 1);
      }

      function normalizeBaseHref(urlOrBase) {
        var c = String(urlOrBase || '').split('#')[0].split('?')[0];
        if (!c) return '';
        if (/\\/$/.test(c)) return c;
        if (/\\.[a-z0-9]{1,8}$/i.test(c)) return getBaseDir(c);
        return c + '/';
      }

      function decodeHtmlEntitiesIfNeeded(raw) {
        var s = String(raw || '').trim();
        if (/^&lt;(?:!doctype|html|head|body|script|div)/i.test(s) || (/&lt;html\\b/i.test(s) && !/<html\\b/i.test(s))) {
          return s
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'")
            .replace(/&amp;/g, '&');
        }
        return String(raw || '');
      }

      function isValidGameHtml(raw) {
        var txt = String(raw || '').trim();
        if (!txt || txt.length < 40) return false;
        // Reject Vux / EulerPath SPA fallback HTML
        if (
          txt.indexOf('EulerPath - Interactive Mathematics') !== -1 ||
          txt.indexOf('/src/main.tsx') !== -1 ||
          txt.indexOf('id="vux-loader"') !== -1 ||
          txt.indexOf('vux-boss-screen') !== -1 ||
          txt.indexOf('/@vite/client') !== -1
        ) {
          return false;
        }
        // Reject CDN / GitHub error payloads
        if (
          /^(?:Couldn't find the requested file|Package size exceeded the configured limit|404: Not Found|Failed to fetch)/i.test(txt) ||
          /<Error>\\s*<Code>(?:NoSuchKey|AccessDenied)<\\/Code>/i.test(txt)
        ) {
          return false;
        }
        // Reject raw JSON / non-HTML blobs
        if (/^[\\{\\[]/.test(txt) && txt.indexOf('<') === -1) return false;
        return /<(?:!doctype|html|head|body|canvas|script|div|iframe|svg)[\\s>]/i.test(txt);
      }

      function sanitizeAndInjectHtml(rawHtml, sourceUrl) {
        var html = decodeHtmlEntitiesIfNeeded(rawHtml || '');
        html = html.replace(/<template\\b[^>]*data-ad-rail-template[^>]*>[\\s\\S]*?<\\/template>/gi, '');
        html = html.replace(/<ins\\b[^>]*class=["'][^"']*adsbygoogle[^"']*["'][^>]*>[\\s\\S]*?<\\/ins>/gi, '');
        html = html.replace(/<iframe\\b[^>]*src=["']([^"']+)["'][^>]*>[\\s\\S]*?<\\/iframe>/gi, function (m, s) {
          return SRC_RES.some(function (re) { return re.test(s); }) ? '' : m;
        });
        html = html.replace(/<script\\b([^>]*)>([\\s\\S]*?)<\\/script>/gi, function (full, attrs, body) {
          var sm = attrs.match(/\\bsrc\\s*=\\s*["']([^"']+)["']/i);
          if (sm && sm[1]) return SRC_RES.some(function (re) { return re.test(sm[1]); }) ? '' : full;
          if (body && INLINE_RES.some(function (re) { return re.test(body); })) return '';
          return full;
        });
        var baseHref = normalizeBaseHref(sourceUrl);
        var baseTag = /<base\\b[^>]*href=/i.test(html) ? '' : ('<base href="' + baseHref + '">');
        var inj = baseTag + '\\n' + CFG.adPrelude + '\\n' + ESCAPE_INJECT + '\\n';
        if (/<head\\b[^>]*>/i.test(html)) {
          return html.replace(/(<head\\b[^>]*>)/i, '$1\\n' + inj);
        }
        if (/<html\\b[^>]*>/i.test(html)) {
          return html.replace(/(<html\\b[^>]*>)/i, '$1\\n<head>' + inj + '</head>');
        }
        return '<!DOCTYPE html><html><head>' + inj + '</head><body>' + html + '</body></html>';
      }

      function buildMirrorUrls(url) {
        var out = [url];
        var m = String(url || '').match(/^https?:\\/\\/(?:cdn|fastly|gcore)\\.jsdelivr\\.net\\/gh\\/([^/]+)\\/([^/@]+)(?:@([^/]+))?\\/(.+)$/i);
        if (m) {
          out.push('https://fastly.jsdelivr.net/gh/' + m[1] + '/' + m[2] + '@' + (m[3] || 'main') + '/' + m[4]);
          out.push('https://rawcdn.githack.com/' + m[1] + '/' + m[2] + '/' + (m[3] || 'main') + '/' + m[4]);
          out.push('https://raw.githubusercontent.com/' + m[1] + '/' + m[2] + '/' + (m[3] || 'main') + '/' + m[4]);
        }
        return out;
      }

      async function launchViaScramjetFrame(moduleItem, statusText) {
        updateModuleModeButton('scramjet');
        moduleStatus.classList.add('open');
        moduleSpinner.style.display = 'block';
        moduleMsg.textContent = statusText || ('Routing ' + moduleItem.name + ' through Vux Scramjet proxy...');
        try {
          var scramRes = await resolveScramUrlViaBridge(moduleItem.url);
          if (activeModuleObj !== moduleItem) return true;
          if (scramRes && scramRes.encodedUrl) {
            moduleFrame.onload = function () { moduleStatus.classList.remove('open'); };
            moduleFrame.onerror = function () {
              moduleSpinner.style.display = 'none';
              moduleMsg.textContent = 'Frame load interrupted — click Open in Vux to launch in a full browser tab.';
            };
            moduleFrame.src = scramRes.encodedUrl;
            setTimeout(function () {
              if (activeModuleObj === moduleItem) moduleStatus.classList.remove('open');
            }, 3500);
            return true;
          }
        } catch (_pe) {}
        return false;
      }

      async function launchStudyModule(moduleItem, forceMode) {
        activeModuleObj = moduleItem;
        var mode = forceMode || (moduleItem.proxyMode === 'scramjet' ? 'scramjet' : 'direct');
        updateModuleModeButton(mode);
        if (typeof recordVuxStat === 'function' && !moduleItem.isWebApp) recordVuxStat('gamesLaunched', 1);
        if (typeof setCurrentUserActivity === 'function' && !moduleItem.isWebApp) {
          setCurrentUserActivity('game', 'Playing ' + moduleItem.name, String(moduleItem.provider || 'arcade').toUpperCase(), {
            id: moduleItem.id,
            name: moduleItem.name,
            provider: moduleItem.provider,
            url: moduleItem.url,
            baseUrl: moduleItem.baseUrl || ''
          });
        }
        moduleOverlay.classList.add('open');
        if (typeof syncBackgroundActivityState === 'function') syncBackgroundActivityState();
        document.getElementById('module-ov-provider').textContent = String(moduleItem.provider || 'module').toUpperCase();
        document.getElementById('module-ov-title').textContent = moduleItem.name;
        moduleStatus.classList.add('open');
        moduleSpinner.style.display = 'block';
        moduleMsg.textContent = (mode === 'scramjet' ? 'Proxying ' : 'Loading ') + moduleItem.name + '...';
        moduleFrame.onload = null;
        moduleFrame.onerror = null;
        moduleFrame.removeAttribute('src');
        moduleFrame.removeAttribute('srcdoc');

        if (mode === 'scramjet') {
          var proxiedOk = await launchViaScramjetFrame(moduleItem, 'Routing ' + moduleItem.name + ' through Vux Scramjet proxy...');
          if (proxiedOk || activeModuleObj !== moduleItem) return;
          moduleSpinner.style.display = 'none';
          moduleMsg.textContent = 'Scramjet proxy could not initialize — click Open in Vux to launch in a browser tab.';
          return;
        }

        if (moduleItem.isWebApp) {
          moduleFrame.onload = function () { moduleStatus.classList.remove('open'); };
          moduleFrame.onerror = function () {
            if (activeModuleObj === moduleItem) {
              launchViaScramjetFrame(moduleItem, 'Direct embed blocked — switching ' + moduleItem.name + ' to Scramjet proxy...');
            }
          };
          moduleFrame.src = moduleItem.url;
          setTimeout(function () {
            if (activeModuleObj === moduleItem) moduleStatus.classList.remove('open');
          }, 3000);
          return;
        }

        var mirrors = buildMirrorUrls(moduleItem.url);
        for (var i = 0; i < mirrors.length; i++) {
          try {
            var res = await fetch(mirrors[i]);
            if (!res.ok) continue;
            var ct = String(res.headers.get('content-type') || '').toLowerCase();
            if (ct.indexOf('application/json') !== -1 || ct.indexOf('image/') !== -1) continue;
            var txt = await res.text();
            var unescaped = decodeHtmlEntitiesIfNeeded(txt);
            if (!isValidGameHtml(unescaped)) continue;
            if (activeModuleObj !== moduleItem) return;
            var preferredBase = moduleItem.baseUrl && moduleItem.baseUrl.length > getBaseDir(mirrors[i]).length
              ? moduleItem.baseUrl
              : (moduleItem.baseUrl || mirrors[i]);
            moduleFrame.onload = function () { moduleStatus.classList.remove('open'); };
            moduleFrame.srcdoc = sanitizeAndInjectHtml(unescaped, preferredBase);
            setTimeout(function () {
              if (activeModuleObj === moduleItem) moduleStatus.classList.remove('open');
            }, 2500);
            return;
          } catch (_e) {}
        }

        var fallbackOk = await launchViaScramjetFrame(moduleItem, 'Direct mirror unavailable — routing ' + moduleItem.name + ' via Scramjet proxy...');
        if (fallbackOk || activeModuleObj !== moduleItem) return;
        moduleSpinner.style.display = 'none';
        moduleMsg.textContent = 'Unable to load module directly — click Open in Vux to launch in a proxied tab.';
      }

      document.getElementById('module-ov-close').addEventListener('click', function () {
        activeModuleObj = null;
        moduleFrame.onload = null;
        moduleFrame.onerror = null;
        moduleFrame.removeAttribute('srcdoc');
        moduleFrame.removeAttribute('src');
        moduleOverlay.classList.remove('open');
        if (typeof syncBackgroundActivityState === 'function') syncBackgroundActivityState();
        if (typeof refreshFallbackActivity === 'function') refreshFallbackActivity();
      });
      if (moduleModeBtn) {
        moduleModeBtn.addEventListener('click', function () {
          if (!activeModuleObj) return;
          var nextMode = activeModuleMode === 'scramjet' ? 'direct' : 'scramjet';
          launchStudyModule(activeModuleObj, nextMode);
        });
      }
      var modPipBtn = document.getElementById('module-ov-pip');
      if (modPipBtn) {
        modPipBtn.addEventListener('click', function () {
          if (!activeModuleObj) return;
          var modSnap = activeModuleObj;
          var docHtml = moduleFrame.getAttribute('srcdoc') || '';
          document.getElementById('module-ov-close').click();
          if (docHtml && typeof openVuxPipSrcdoc === 'function') {
            openVuxPipSrcdoc(docHtml, modSnap.name);
          } else if (typeof openVuxPip === 'function') {
            openVuxPip(modSnap.url, modSnap.name, true);
          }
        });
      }
      document.getElementById('module-ov-reload').addEventListener('click', function () {
        if (activeModuleObj) launchStudyModule(activeModuleObj, activeModuleMode);
      });
      document.getElementById('module-ov-proxy').addEventListener('click', function () {
        if (activeModuleObj) {
          var u = activeModuleObj.url;
          document.getElementById('module-ov-close').click();
          openInValBrowse(u);
        }
      });
      document.getElementById('module-ov-fs').addEventListener('click', function () {
        var st = document.getElementById('module-ov-stage');
        if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
        else if (st.requestFullscreen) st.requestFullscreen().catch(function () {});
      });

      /* ---------------- AUTHENTIC GN-MATH SCRIPT TAB ---------------- */
      var gnScriptLoaded = false;
      async function loadGnScript(force) {
        if (gnScriptLoaded && !force) return;
        var st = document.getElementById('gn-script-status');
        st.textContent = 'Loading authentic gn-math portal script...';
        for (var i = 0; i < CFG.gnScriptUrls.length; i++) {
          try {
            var res = await fetch(CFG.gnScriptUrls[i] + '?t=' + Date.now());
            if (!res.ok) continue;
            var html = await res.text();
            if (!html || html.length < 200) continue;
            var frame = document.getElementById('gn-script-frame');
            frame.srcdoc = sanitizeAndInjectHtml(html, 'https://cdn.jsdelivr.net/gh/gn-math/gn-math.github.io@main/');
            st.textContent = 'Source: cdn.jsdelivr.net/gh/gn-math/gn-math.github.io@main/index.html';
            gnScriptLoaded = true;
            return;
          } catch (_e) {}
        }
        st.textContent = 'Unable to reach jsDelivr right now — click Open in Vux to proxy gn-math.';
      }

      document.getElementById('gn-tab-zones').addEventListener('click', function () {
        this.classList.add('active');
        document.getElementById('gn-tab-script').classList.remove('active');
        document.getElementById('gn-zones-pane').style.display = 'flex';
        document.getElementById('gn-script-pane').style.display = 'none';
      });

      document.getElementById('gn-tab-script').addEventListener('click', function () {
        this.classList.add('active');
        document.getElementById('gn-tab-zones').classList.remove('active');
        document.getElementById('gn-zones-pane').style.display = 'none';
        document.getElementById('gn-script-pane').style.display = 'flex';
        loadGnScript(false);
      });

      document.getElementById('gn-reload-script').addEventListener('click', function () { loadGnScript(true); });
      document.getElementById('gn-open-proxy').addEventListener('click', function () {
        openInValBrowse('https://cdn.jsdelivr.net/gh/gn-math/gn-math.github.io@main/index.html');
      });

      /* ---------------- VUX CINEMA (PLUTO TV & TUBI HUB + AD-FREE QUICK WATCH) ---------------- */
      var movieGenre = 'all';
      var hubCategoryFilter = 'all';
      var hubPlatformFilter = 'all';
      var activeMovieObj = null;
      var activeMovieEpisodes = [];
      var activeSelectedEpisode = null;
      var trendingCatalogCache = Array.isArray(CFG.cinemaTrendingCatalog) ? CFG.cinemaTrendingCatalog.slice() : [];
      var quickWatchCatalogCache = Array.isArray(CFG.quickWatchCatalog) ? CFG.quickWatchCatalog.slice() : [];
      var streamingChannelGuideCache = Array.isArray(CFG.streamingChannelGuide) ? CFG.streamingChannelGuide.slice() : [];
      var tvMazeShowsCache = (Array.isArray(CFG.cinemaFallbackShows) ? CFG.cinemaFallbackShows.slice() : []).map(function (s) {
        if (s && Array.isArray(s.categoryTags) && s.categoryTags.indexOf('series') === -1) s.categoryTags.push('series');
        return s;
      });
      var tmdbMoviesCache = [];
      var cinemaSearchResults = null;
      var cinemaLiveFetched = false;
      var cinemaHeroIdx = 0;

      function stripHtmlClient(raw) {
        return String(raw || '')
          .replace(/<\\/?(?:b|i|em|strong|span|u)\\b[^>]*>/gi, '')
          .replace(/<[^>]+>/g, ' ')
          .replace(/&nbsp;/gi, ' ')
          .replace(/&amp;/gi, '&')
          .replace(/&quot;/gi, '"')
          .replace(/&#39;/gi, "'")
          .replace(/\\s+/g, ' ')
          .replace(/\\s+([.,!?;:])/g, '$1')
          .trim();
      }

      function mapGenresClient(genres, source, showType, lang, rating, mediaType) {
        var tags = ['all'];
        if (source === 'tmdb' || (typeof rating === 'number' && rating >= 7.8)) tags.push('trending');
        if (mediaType === 'movie') tags.push('movies');
        else if (mediaType === 'tv' || source === 'tvmaze') tags.push('series');
        var gs = (genres || []).map(function (g) { return String(g || '').toLowerCase(); });
        var st = String(showType || '').toLowerCase();
        var ln = String(lang || '').toLowerCase();
        if (gs.some(function (g) { return g.indexOf('action') !== -1 || g.indexOf('adventure') !== -1 || g.indexOf('thriller') !== -1; })) tags.push('action');
        if (gs.some(function (g) { return g.indexOf('science-fiction') !== -1 || g.indexOf('sci-fi') !== -1 || g.indexOf('fantasy') !== -1; })) tags.push('sci-fi');
        if (gs.some(function (g) { return g.indexOf('comedy') !== -1; })) tags.push('comedy');
        if (gs.some(function (g) { return g.indexOf('anime') !== -1; }) || (st.indexOf('animation') !== -1 && ln === 'japanese')) tags.push('anime');
        return tags;
      }

      function normalizeTvMazeClient(show) {
        if (!show || !show.id || !show.name) return null;
        var genres = Array.isArray(show.genres) ? show.genres : [];
        var rating = show.rating && typeof show.rating.average === 'number' ? show.rating.average : null;
        var ym = String(show.premiered || '').match(/^(\\d{4})/);
        var net = (show.network && show.network.name) || (show.webChannel && show.webChannel.name) || 'TV Network';
        return {
          id: 'tvmaze:' + show.id,
          externalId: String(show.id),
          source: 'tvmaze',
          mediaType: 'tv',
          title: String(show.name).trim(),
          year: ym ? ym[1] : '',
          rating: rating,
          genres: genres,
          categoryTags: mapGenresClient(genres, 'tvmaze', show.type, show.language, rating, 'tv'),
          summary: stripHtmlClient(show.summary) || 'No synopsis available.',
          poster: (show.image && (show.image.medium || show.image.original)) || null,
          backdrop: (show.image && (show.image.original || show.image.medium)) || null,
          networkOrStudio: net,
          cast: [],
          embedUrl: '',
          watchPageUrl: 'https://tubitv.com/search/' + encodeURIComponent(String(show.name).trim()),
          isFullMovie: false,
          imdbId: show.externals && show.externals.imdb ? String(show.externals.imdb).trim() : null
        };
      }

      function normalizeTmdbClient(m, mediaTypeHint) {
        if (!m || !m.id || !(m.title || m.name)) return null;
        var rel = String(m.release_date || m.first_air_date || '');
        var rating = typeof m.vote_average === 'number' && m.vote_average > 0 ? Number(m.vote_average.toFixed(1)) : null;
        var mType = mediaTypeHint || (m.media_type === 'tv' || m.first_air_date ? 'tv' : 'movie');
        var baseTags = ['all', 'trending', mType === 'tv' ? 'series' : 'movies'];
        var titleStr = String(m.title || m.name).trim();
        return {
          id: 'tmdb:' + m.id,
          externalId: String(m.id),
          source: 'tmdb',
          mediaType: mType,
          title: titleStr,
          year: rel ? rel.slice(0, 4) : '',
          rating: rating,
          genres: [mType === 'tv' ? 'Series' : 'Movie'],
          categoryTags: baseTags,
          summary: String(m.overview || '').trim() || 'Discovery title ready to preview.',
          poster: m.poster_path ? ('https://image.tmdb.org/t/p/w500' + m.poster_path) : null,
          backdrop: m.backdrop_path ? ('https://image.tmdb.org/t/p/w1280' + m.backdrop_path) : (m.poster_path ? ('https://image.tmdb.org/t/p/w780' + m.poster_path) : null),
          networkOrStudio: 'Vux Cinema · Discovery',
          cast: [],
          embedUrl: '',
          watchPageUrl: 'https://tubitv.com/search/' + encodeURIComponent(titleStr),
          isFullMovie: mType === 'movie'
        };
      }

      function renderStreamingChannels() {
        var grid = document.getElementById('cinema-channels-grid');
        if (!grid) return;
        var items = streamingChannelGuideCache.filter(function (ch) {
          if (hubCategoryFilter !== 'all' && ch.category !== hubCategoryFilter) return false;
          if (hubPlatformFilter !== 'all' && ch.platform !== hubPlatformFilter) return false;
          return true;
        });
        grid.innerHTML = '';
        items.forEach(function (ch) {
          var card = document.createElement('div');
          card.className = 'cinema-channel-card';
          card.setAttribute('data-channel-id', ch.id);

          var top = document.createElement('div');
          top.style.cssText = 'display:flex;flex-direction:column;gap:6px;';

          var metaRow = document.createElement('div');
          metaRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;';
          var platSpan = document.createElement('span');
          platSpan.className = 'eyebrow';
          platSpan.style.color = ch.platform === 'pluto' ? '#fde047' : '#fb7185';
          platSpan.textContent = ch.platformName + ' · ' + ch.categoryLabel;
          metaRow.appendChild(platSpan);
          top.appendChild(metaRow);

          var titleEl = document.createElement('strong');
          titleEl.style.cssText = 'font-size:14px;font-family:var(--font-display);color:var(--text);';
          titleEl.textContent = ch.title;
          top.appendChild(titleEl);

          var subEl = document.createElement('p');
          subEl.className = 'sub';
          subEl.style.cssText = 'line-height:1.45;margin:0;';
          subEl.textContent = ch.subtitle;
          top.appendChild(subEl);

          var actions = document.createElement('div');
          actions.className = 'pill-row';

          var proxyBtn = document.createElement('button');
          proxyBtn.type = 'button';
          proxyBtn.className = 'btn btn-primary';
          proxyBtn.style.cssText = 'height:30px;font-size:11px;';
          proxyBtn.textContent = 'Proxy Tab';
          proxyBtn.onclick = function () {
            openInValBrowse(ch.url);
            showToast('Opening ' + ch.title + ' inside Vux Proxy Browser.');
          };

          var blobBtn = document.createElement('button');
          blobBtn.type = 'button';
          blobBtn.className = 'btn';
          blobBtn.style.cssText = 'height:30px;font-size:11px;';
          blobBtn.textContent = ':blob Window';
          blobBtn.onclick = function () {
            openUrlInStandaloneBlob(ch.url, ch.title);
          };

          actions.appendChild(proxyBtn);
          actions.appendChild(blobBtn);
          card.appendChild(top);
          card.appendChild(actions);
          grid.appendChild(card);
        });
      }

      function renderQuickWatchGrid() {
        var grid = document.getElementById('cinema-quick-watch-grid');
        if (!grid) return;
        grid.innerHTML = '';
        quickWatchCatalogCache.forEach(function (item) {
          var card = document.createElement('button');
          card.type = 'button';
          card.className = 'cinema-quick-card';
          card.setAttribute('data-quick-watch-id', item.id);
          card.onclick = function () { openMovie(item); };

          var thumb = document.createElement('div');
          thumb.className = 'cinema-quick-thumb';
          var fb = document.createElement('div');
          fb.className = 'thumb-fallback';
          fb.textContent = item.title;
          thumb.appendChild(fb);

          if (item.poster) {
            var img = document.createElement('img');
            img.src = item.poster;
            img.alt = item.title;
            img.loading = 'lazy';
            img.referrerPolicy = 'no-referrer';
            img.style.cssText = 'position:relative;z-index:2;';
            img.onerror = function () { img.style.display = 'none'; };
            thumb.appendChild(img);
          }

          var body = document.createElement('div');
          body.className = 'card-body';
          var prov = document.createElement('div');
          prov.className = 'eyebrow';
          prov.textContent = item.providerLabel || 'Quick Watch';
          var t = document.createElement('div');
          t.className = 'card-title';
          t.textContent = item.title + (item.year ? ' (' + item.year + ')' : '');
          var d = document.createElement('div');
          d.className = 'card-meta';
          d.textContent = (item.genres || []).slice(0, 2).join(' · ') + ' · Plays In-Page';
          body.appendChild(prov);
          body.appendChild(t);
          body.appendChild(d);

          card.appendChild(thumb);
          card.appendChild(body);
          grid.appendChild(card);
        });
      }

      function loadCinemaContinueWatching() {
        try {
          var raw = safeLSGet('vux_cinema_continue_v1');
          var arr = raw ? JSON.parse(raw) : [];
          return Array.isArray(arr) ? arr : [];
        } catch (_e) {
          return [];
        }
      }

      function saveCinemaContinueWatching(m, season, episode) {
        if (!m || !m.id) return;
        var list = loadCinemaContinueWatching().filter(function (x) { return x && x.id !== m.id; });
        list.unshift({
          id: m.id,
          externalId: m.externalId || '',
          source: m.source || 'archive',
          mediaType: m.mediaType || (m.isFullMovie ? 'movie' : 'tv'),
          title: m.title,
          year: m.year || '',
          poster: m.poster || null,
          backdrop: m.backdrop || null,
          embedUrl: m.embedUrl || '',
          watchPageUrl: m.watchPageUrl || '',
          summary: m.summary || '',
          rating: m.rating || null,
          genres: m.genres || [],
          networkOrStudio: m.networkOrStudio || 'Vux Cinema',
          youtubeKey: m.youtubeKey || null,
          imdbId: m.imdbId || null,
          isFullMovie: Boolean(m.isFullMovie),
          season: Number(season || 1),
          episode: Number(episode || 1),
          updatedAt: Date.now()
        });
        safeLSSet('vux_cinema_continue_v1', JSON.stringify(list.slice(0, 10)));
        renderCinemaContinueWatching();
      }

      function renderCinemaContinueWatching() {
        var wrap = document.getElementById('cinema-continue-wrap');
        var row = document.getElementById('cinema-continue-row');
        if (!wrap || !row) return;
        var list = loadCinemaContinueWatching();
        if (!list.length) {
          wrap.classList.remove('open');
          row.innerHTML = '';
          return;
        }
        wrap.classList.add('open');
        row.innerHTML = '';
        list.forEach(function (item) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'cinema-continue-card';
          b.onclick = function () { openMovie(item, { season: item.season || 1, episode: item.episode || 1 }); };
          var img = document.createElement('img');
          img.src = item.poster || '';
          img.alt = item.title;
          img.referrerPolicy = 'no-referrer';
          img.style.cssText = 'width:42px;height:58px;border-radius:6px;object-fit:cover;background:var(--surface-2);flex-shrink:0;';
          img.onerror = function () { img.style.display = 'none'; };
          var meta = document.createElement('div');
          meta.style.cssText = 'min-width:0;flex:1;display:flex;flex-direction:column;gap:2px;';
          var nm = document.createElement('strong');
          nm.style.cssText = 'font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
          nm.textContent = item.title;
          var sub = document.createElement('span');
          sub.className = 'sub';
          sub.textContent = item.mediaType === 'tv' ? ('Resume S' + (item.season || 1) + 'E' + (item.episode || 1)) : ('Resume ' + (item.year || 'Movie'));
          meta.appendChild(nm);
          meta.appendChild(sub);
          b.appendChild(img);
          b.appendChild(meta);
          row.appendChild(b);
        });
      }

      function renderCinemaHero() {
        var banner = document.getElementById('cinema-hero-banner');
        var eye = document.getElementById('cinema-hero-eyebrow');
        var titleEl = document.getElementById('cinema-hero-title');
        var sumEl = document.getElementById('cinema-hero-summary');
        var playBtn = document.getElementById('cinema-hero-play');
        if (!banner || !trendingCatalogCache.length) return;
        var item = trendingCatalogCache[cinemaHeroIdx % trendingCatalogCache.length];
        if (!item) return;
        if (item.backdrop || item.poster) {
          banner.style.backgroundImage = 'url("' + (item.backdrop || item.poster) + '")';
        }
        if (eye) eye.textContent = 'FEATURED · ' + (item.mediaType === 'tv' ? 'SERIES' : 'MOVIE') + (item.rating ? ' · ★ ' + item.rating.toFixed(1) : '');
        if (titleEl) titleEl.textContent = item.title + (item.year ? ' (' + item.year + ')' : '');
        if (sumEl) sumEl.textContent = item.summary;
        if (playBtn) playBtn.onclick = function () { openMovie(item); };
      }

      var heroNextBtn = document.getElementById('cinema-hero-next');
      if (heroNextBtn) {
        heroNextBtn.addEventListener('click', function () {
          cinemaHeroIdx = (cinemaHeroIdx + 1) % Math.max(1, trendingCatalogCache.length);
          renderCinemaHero();
        });
      }
      var clearContBtn = document.getElementById('btn-clear-continue-watching');
      if (clearContBtn) {
        clearContBtn.addEventListener('click', function () {
          safeLSSet('vux_cinema_continue_v1', '[]');
          renderCinemaContinueWatching();
          showToast('Cleared Continue Watching row.');
        });
      }

      document.querySelectorAll('[data-hub-proxy]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = btn.getAttribute('data-hub-proxy');
          if (target) openInValBrowse(target);
        });
      });

      document.querySelectorAll('[data-hub-blob]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var target = btn.getAttribute('data-hub-blob');
          var label = target && target.indexOf('pluto.tv') !== -1 ? 'Pluto TV' : 'Tubi';
          if (target) openUrlInStandaloneBlob(target, label);
        });
      });

      var ytFreeBtn = document.getElementById('btn-yt-free-movies-proxy');
      if (ytFreeBtn) {
        ytFreeBtn.addEventListener('click', function () {
          openInValBrowse('https://www.youtube.com/feed/storefront?bp=ogUCKAU%3D');
        });
      }

      var drmHelpBtn = document.getElementById('btn-cinema-drm-help');
      if (drmHelpBtn) {
        drmHelpBtn.addEventListener('click', function () {
          activeMovieObj = {
            id: 'hub:pluto-tubi-help',
            externalId: 'pluto-tubi',
            source: 'archive',
            mediaType: 'movie',
            title: 'Pluto TV & Tubi Streaming Guide',
            year: '2026',
            genres: ['Live TV', 'Free Streaming'],
            networkOrStudio: 'Pluto TV & Tubi Hub',
            summary: 'Pluto TV and Tubi require Widevine DRM and send X-Frame-Options headers, so standard iframes cannot render them directly. Click Open in Proxy Tab or Open in :blob Window above to watch cleanly.',
            watchPageUrl: 'https://tubitv.com'
          };
          document.getElementById('movie-ov-title').textContent = 'Pluto TV & Tubi — Iframe Compatibility Guide';
          document.getElementById('movie-ov-source').textContent = 'STREAMING HUB';
          document.getElementById('cinema-ov-network').textContent = 'Pluto TV & Tubi';
          document.getElementById('cinema-ov-rating').textContent = '';
          document.getElementById('cinema-ov-genres').textContent = 'Live TV · Movies · Anime · Retro Cartoons';
          document.getElementById('cinema-ov-synopsis').textContent = activeMovieObj.summary;
          document.getElementById('cinema-ov-cast').textContent = '';
          document.getElementById('cinema-episodes-panel').style.display = 'none';
          document.getElementById('movie-overlay').classList.add('open');
          setTheaterIframeUrl('', 'Blocked by DRM & X-Frame-Options Headers', 'Pluto TV and Tubi block standard iframe embeds for copyright/DRM protection. Choose Open in Proxy Tab (Scramjet + Wisp) or Open in :blob Window to launch cleanly.');
        });
      }

      document.querySelectorAll('#cinema-hub-categories [data-hub-cat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          hubCategoryFilter = btn.getAttribute('data-hub-cat') || 'all';
          document.querySelectorAll('#cinema-hub-categories [data-hub-cat]').forEach(function (b) {
            b.classList.toggle('active', b === btn);
          });
          renderStreamingChannels();
        });
      });

      document.querySelectorAll('#cinema-hub-platform-filter [data-hub-platform]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          hubPlatformFilter = btn.getAttribute('data-hub-platform') || 'all';
          document.querySelectorAll('#cinema-hub-platform-filter [data-hub-platform]').forEach(function (b) {
            b.classList.toggle('active', b === btn);
          });
          renderStreamingChannels();
        });
      });

      function getActiveCinemaPool() {
        if (Array.isArray(cinemaSearchResults)) return cinemaSearchResults;
        var combined = [];
        var seen = {};
        function pushUnique(arr) {
          (arr || []).forEach(function (item) {
            if (!item || seen[item.id]) return;
            seen[item.id] = true;
            combined.push(item);
          });
        }
        pushUnique(quickWatchCatalogCache);
        pushUnique(trendingCatalogCache);
        pushUnique(tmdbMoviesCache);
        pushUnique(tvMazeShowsCache);
        return combined;
      }

      function renderMoviesFiltered() {
        renderStreamingChannels();
        renderQuickWatchGrid();
        var grid = document.getElementById('movies-grid');
        if (!grid) return;
        renderCinemaHero();
        renderCinemaContinueWatching();
        var q = (document.getElementById('movies-query').value || '').trim().toLowerCase();

        var pool = getActiveCinemaPool();
        var list = pool.filter(function (m) {
          if (movieGenre !== 'all' && (!m.categoryTags || m.categoryTags.indexOf(movieGenre) === -1)) return false;
          if (q && !Array.isArray(cinemaSearchResults)) {
            var hay = (m.title + ' ' + m.summary + ' ' + (m.genres || []).join(' ') + ' ' + m.networkOrStudio).toLowerCase();
            if (hay.indexOf(q) === -1) return false;
          }
          return true;
        });

        grid.innerHTML = '';
        if (list.length === 0) {
          var empty = document.createElement('div');
          empty.className = 'sub';
          empty.textContent = 'No titles matched this filter. Try searching or switching to All.';
          grid.appendChild(empty);
          return;
        }

        list.slice(0, 64).forEach(function (m) {
          var card = document.createElement('div');
          card.className = 'card';
          card.setAttribute('data-cinema-id', m.id);
          card.onclick = function () { openMovie(m); };

          var thumb = document.createElement('div');
          thumb.className = 'cinema-poster-wrap';

          var srcChip = document.createElement('span');
          srcChip.className = 'provider-chip';
          srcChip.textContent = m.providerLabel || (m.mediaType === 'tv' ? 'SERIES' : 'MOVIE');
          thumb.appendChild(srcChip);

          if (typeof m.rating === 'number') {
            var rChip = document.createElement('span');
            rChip.className = 'rating-chip';
            rChip.textContent = '★ ' + m.rating.toFixed(1);
            thumb.appendChild(rChip);
          }

          var fb = document.createElement('div');
          fb.className = 'thumb-fallback';
          fb.textContent = m.title;
          thumb.appendChild(fb);

          if (m.poster) {
            var img = document.createElement('img');
            img.src = m.poster;
            img.alt = m.title;
            img.loading = 'lazy';
            img.referrerPolicy = 'no-referrer';
            img.style.position = 'relative';
            img.style.zIndex = '2';
            img.onerror = function () { img.style.display = 'none'; };
            thumb.appendChild(img);
          }

          var body = document.createElement('div');
          body.className = 'card-body';
          var t = document.createElement('div');
          t.className = 'card-title';
          t.textContent = m.title;
          var d = document.createElement('div');
          d.className = 'card-meta';
          d.textContent = (m.year ? m.year + ' · ' : '') + ((m.genres && m.genres.slice(0, 2).join(', ')) || m.networkOrStudio);
          body.appendChild(t);
          body.appendChild(d);

          card.appendChild(thumb);
          card.appendChild(body);
          grid.appendChild(card);
        });

        var statusEl = document.getElementById('movies-status');
        if (statusEl) {
          statusEl.textContent = 'Showing ' + Math.min(list.length, 64) + ' of ' + list.length + ' titles · Pluto TV & Tubi Ready';
        }
      }

      async function loadCinemaLiveCatalog() {
        var statusEl = document.getElementById('movies-status');
        if (statusEl) statusEl.textContent = 'Syncing Vux Cinema catalog...';
        var tmdbKey = (safeLSGet('valem_tmdb_api_key') || '').trim();

        var tasks = [
          fetch(CFG.tvmazeShowsUrl).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }),
          tmdbKey
            ? fetch('https://api.themoviedb.org/3/trending/all/week?api_key=' + encodeURIComponent(tmdbKey)).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
            : Promise.resolve(null)
        ];

        var results = await Promise.all(tasks);
        if (Array.isArray(results[0]) && results[0].length > 0) {
          tvMazeShowsCache = results[0].slice(0, 72).map(normalizeTvMazeClient).filter(Boolean);
        }
        if (results[1] && Array.isArray(results[1].results)) {
          tmdbMoviesCache = results[1].results.slice(0, 24).map(function (it) { return normalizeTmdbClient(it); }).filter(Boolean);
        } else {
          tmdbMoviesCache = [];
        }
        cinemaLiveFetched = true;
        renderMoviesFiltered();
      }

      var activePlayerSource = 'inpage';
      var activePlayerSources = { inpage: '', trailer: '' };

      function normalizeSafeInPageUrlClient(rawUrl) {
        var trimmed = String(rawUrl || '').trim();
        if (!trimmed || /^(javascript|data|vbscript|file):/i.test(trimmed)) return '';
        var withProto = /^https?:\\/\\//i.test(trimmed) ? trimmed : ('https://' + trimmed);
        try {
          var parsed = new URL(withProto);
          if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
          var host = parsed.hostname.toLowerCase().replace(/^www\\./, '');
          var ytId = '';
          if (host === 'youtu.be') {
            ytId = parsed.pathname.replace(/^\\/+/, '').split('/')[0] || '';
          } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
            if (parsed.pathname === '/watch') {
              ytId = parsed.searchParams.get('v') || '';
            } else {
              var ym = parsed.pathname.match(/^\\/(?:embed|shorts|live)\\/([^\\/?#]+)/);
              if (ym && ym[1]) ytId = ym[1];
            }
          }
          if (ytId) {
            return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(ytId) + '?autoplay=1&rel=0';
          }
          if (host === 'archive.org') {
            var det = parsed.pathname.match(/^\\/details\\/([^\\/?#]+)/);
            if (det && det[1]) return 'https://archive.org/embed/' + encodeURIComponent(decodeURIComponent(det[1]));
            var emb = parsed.pathname.match(/^\\/embed\\/([^\\/?#]+)/);
            if (emb && emb[1]) return 'https://archive.org/embed/' + encodeURIComponent(decodeURIComponent(emb[1]));
          }
          return '';
        } catch (_e) {
          return '';
        }
      }

      function syncSourceSwitcherUi(mode) {
        activePlayerSource = mode;
        document.querySelectorAll('#cinema-source-switcher [data-player-source]').forEach(function (btn) {
          btn.classList.toggle('active', btn.getAttribute('data-player-source') === mode);
        });
      }

      function syncNewTabPlayerLinks(candidateUrl) {
        var fallbackSearch = activeMovieObj
          ? (activeMovieObj.watchPageUrl || ('https://tubitv.com/search/' + encodeURIComponent(activeMovieObj.title || '')))
          : 'https://tubitv.com';
        var href = String(candidateUrl || '').trim() || fallbackSearch;
        var topLink = document.getElementById('cinema-open-new-tab');
        var fbLink = document.getElementById('cinema-fallback-new-tab');
        if (topLink) topLink.href = href;
        if (fbLink) fbLink.href = href;
      }

      function setTheaterIframeUrl(url, fallbackTitle, fallbackMsg) {
        var ifr = document.getElementById('cinema-player-frame');
        var fb = document.getElementById('cinema-player-fallback');
        var cleanUrl = normalizeSafeInPageUrlClient(url);
        syncNewTabPlayerLinks(cleanUrl);
        if (!cleanUrl) {
          ifr.removeAttribute('src');
          document.getElementById('cinema-fallback-title').textContent = fallbackTitle || 'Blocked by DRM or No In-Page Stream';
          document.getElementById('cinema-fallback-msg').textContent = fallbackMsg || 'Pluto TV and Tubi require Widevine DRM and block standard iframes with X-Frame-Options. Open in a Vux Proxy Browser tab or standalone :blob window to watch cleanly.';
          fb.classList.add('open');
          return;
        }
        fb.classList.remove('open');
        ifr.removeAttribute('sandbox');
        ifr.setAttribute('allow', 'autoplay; fullscreen; encrypted-media; picture-in-picture');
        ifr.setAttribute('allowfullscreen', '');
        ifr.allowFullscreen = true;
        ifr.setAttribute('referrerpolicy', 'origin');
        ifr.referrerPolicy = 'origin';
        ifr.onerror = function () {
          document.getElementById('cinema-fallback-title').textContent = 'Iframe blocked by security headers';
          document.getElementById('cinema-fallback-msg').textContent = 'This stream refused standard iframe embedding (X-Frame-Options / DRM). Click Open in Proxy Tab or Open in :blob Window below.';
          fb.classList.add('open');
        };
        ifr.src = cleanUrl;
      }

      async function selectPlayerSource(mode) {
        syncSourceSwitcherUi(mode);
        if (!activeMovieObj) return;
        var m = activeMovieObj;

        if (mode === 'inpage' && activePlayerSources.inpage) {
          setTheaterIframeUrl(activePlayerSources.inpage);
          return;
        }

        if (activePlayerSources.trailer) {
          setTheaterIframeUrl(activePlayerSources.trailer);
          return;
        }

        setTheaterIframeUrl('', 'Loading Official Trailer for "' + m.title + '"...', 'Searching YouTube Free / Official Trailer...');
        var tmdbKey = (safeLSGet('valem_tmdb_api_key') || '').trim();
        if (tmdbKey) {
          try {
            var epUrl = m.source === 'tmdb'
              ? ('https://api.themoviedb.org/3/' + (m.mediaType === 'tv' ? 'tv' : 'movie') + '/' + encodeURIComponent(m.externalId) + '/videos?api_key=' + encodeURIComponent(tmdbKey))
              : '';
            if (!epUrl) {
              var sr = await fetch('https://api.themoviedb.org/3/search/tv?query=' + encodeURIComponent(m.title) + '&api_key=' + encodeURIComponent(tmdbKey));
              if (sr.ok) {
                var srJson = await sr.json();
                var fm = srJson && Array.isArray(srJson.results) ? srJson.results[0] : null;
                if (fm && fm.id) epUrl = 'https://api.themoviedb.org/3/tv/' + encodeURIComponent(fm.id) + '/videos?api_key=' + encodeURIComponent(tmdbKey);
              }
            }
            if (epUrl) {
              var vr = await fetch(epUrl);
              if (vr.ok && activeMovieObj === m) {
                var vj = await vr.json();
                var vids = Array.isArray(vj && vj.results) ? vj.results : [];
                var tr = vids.find(function (v) { return v.site === 'YouTube' && v.type === 'Trailer' && v.key; }) ||
                         vids.find(function (v) { return v.site === 'YouTube' && v.key; });
                if (tr) {
                  activePlayerSources.trailer = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(tr.key) + '?autoplay=1&rel=0';
                  if (!activePlayerSources.inpage) activePlayerSources.inpage = activePlayerSources.trailer;
                  setTheaterIframeUrl(activePlayerSources.trailer);
                  return;
                }
              }
            }
          } catch (_e) {}
        }
        try {
          if (CFG.originUrl && /^https?:/i.test(CFG.originUrl)) {
            var srvRes = await fetch(CFG.originUrl + '/api/cinema/trailer?q=' + encodeURIComponent(m.title + (m.year ? ' ' + m.year : '') + ' official trailer'));
            if (srvRes.ok && activeMovieObj === m) {
              var srvJson = await srvRes.json();
              if (srvJson && srvJson.embedUrl) {
                var safeTrailer = normalizeSafeInPageUrlClient(srvJson.embedUrl);
                if (safeTrailer) {
                  activePlayerSources.trailer = safeTrailer;
                  if (!activePlayerSources.inpage) activePlayerSources.inpage = safeTrailer;
                  setTheaterIframeUrl(safeTrailer);
                  if (srvJson.watchUrl) syncNewTabPlayerLinks(srvJson.watchUrl);
                  return;
                }
              }
            }
          }
        } catch (_e) {}

        if (activeMovieObj === m) {
          var tubiUrl = 'https://tubitv.com/search/' + encodeURIComponent(m.title);
          syncNewTabPlayerLinks(tubiUrl);
          setTheaterIframeUrl('', m.title + ' — Stream via Tubi or Pluto TV', 'No direct in-page stream found for "' + m.title + '". Open it cleanly on Tubi or Pluto TV inside a Vux Proxy Tab or standalone :blob window.');
        }
      }

      function renderEpisodesForSeason(seasonNum) {
        var listWrap = document.getElementById('cinema-episodes-list');
        var detailEl = document.getElementById('cinema-episode-detail');
        listWrap.innerHTML = '';
        var eps = activeMovieEpisodes.filter(function (ep) { return Number(ep.season) === Number(seasonNum); });
        if (!eps.length) {
          detailEl.textContent = 'No episodes listed for this season.';
          return;
        }
        eps.forEach(function (ep, idx) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'episode-btn' + (activeSelectedEpisode ? (activeSelectedEpisode.id === ep.id ? ' active' : '') : (idx === 0 ? ' active' : ''));
          var l1 = document.createElement('div');
          l1.style.cssText = 'font-size:12px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
          l1.textContent = 'S' + ep.season + 'E' + ep.number + ' · ' + ep.name;
          var l2 = document.createElement('div');
          l2.className = 'sub';
          l2.textContent = (ep.airdate || 'Episode') + (ep.runtime ? ' · ' + ep.runtime + 'm' : '');
          b.appendChild(l1);
          b.appendChild(l2);
          b.onclick = function () {
            activeSelectedEpisode = ep;
            listWrap.querySelectorAll('.episode-btn').forEach(function (x) { x.classList.remove('active'); });
            b.classList.add('active');
            detailEl.textContent = 'S' + ep.season + 'E' + ep.number + ' — ' + ep.name + ': ' + ep.summary;
            if (activeMovieObj) {
              saveCinemaContinueWatching(activeMovieObj, ep.season, ep.number);
            }
          };
          listWrap.appendChild(b);
        });
        var firstEp = activeSelectedEpisode && eps.some(function (e) { return e.id === activeSelectedEpisode.id; }) ? activeSelectedEpisode : eps[0];
        activeSelectedEpisode = firstEp;
        detailEl.textContent = 'S' + firstEp.season + 'E' + firstEp.number + ' — ' + firstEp.name + ': ' + firstEp.summary;
      }

      async function openMovie(m, opts) {
        if (!m) return;
        var openOpts = opts || {};
        var initSeason = Number(openOpts.season || 1);
        var initEp = Number(openOpts.episode || 1);
        activeMovieObj = m;
        activeMovieEpisodes = [];
        activeSelectedEpisode = { id: 0, season: initSeason, number: initEp, name: 'Episode ' + initEp, summary: '' };
        saveCinemaContinueWatching(m, initSeason, initEp);

        if (typeof setCurrentUserActivity === 'function') {
          setCurrentUserActivity('movie', 'Watching ' + m.title, m.networkOrStudio || m.source || 'Vux Cinema', {
            id: m.id,
            externalId: m.externalId,
            source: m.source,
            mediaType: m.mediaType || (m.isFullMovie ? 'movie' : 'tv'),
            title: m.title,
            year: m.year || '',
            watchPageUrl: m.watchPageUrl || ''
          });
        }

        var archiveDirect = m.source === 'archive' && m.externalId && !String(m.id || '').startsWith('ytfree:')
          ? ('https://archive.org/embed/' + encodeURIComponent(m.externalId))
          : normalizeSafeInPageUrlClient(m.embedUrl);
        var trailerDirect = m.youtubeKey
          ? ('https://www.youtube-nocookie.com/embed/' + encodeURIComponent(m.youtubeKey) + '?autoplay=1&rel=0')
          : '';
        activePlayerSources = {
          inpage: archiveDirect || trailerDirect || '',
          trailer: trailerDirect || ''
        };

        document.getElementById('movie-ov-title').textContent = m.title + (m.year ? ' (' + m.year + ')' : '');
        document.getElementById('movie-ov-source').textContent = m.providerLabel ? m.providerLabel.toUpperCase() : (m.mediaType === 'tv' ? 'SERIES GUIDE' : 'CINEMA');
        document.getElementById('cinema-ov-network').textContent = m.networkOrStudio || 'Vux Cinema';
        document.getElementById('cinema-ov-rating').textContent = typeof m.rating === 'number' ? ('Rating: ★ ' + m.rating.toFixed(1) + ' / 10') : '';
        document.getElementById('cinema-ov-genres').textContent = (m.genres || []).join(' · ');
        document.getElementById('cinema-ov-synopsis').textContent = m.summary || 'No synopsis available.';
        document.getElementById('cinema-ov-cast').textContent = (m.cast && m.cast.length) ? ('Cast: ' + m.cast.join(', ')) : '';

        var epPanel = document.getElementById('cinema-episodes-panel');
        epPanel.style.display = 'none';
        document.getElementById('movie-overlay').classList.add('open');
        if (typeof syncBackgroundActivityState === 'function') syncBackgroundActivityState();

        var playTask = selectPlayerSource(activePlayerSources.inpage ? 'inpage' : 'trailer');

        if (m.source === 'tvmaze' && m.externalId) {
          try {
            var epRes = await fetch('https://api.tvmaze.com/shows/' + encodeURIComponent(m.externalId) + '?embed[]=episodes&embed[]=cast');
            if (epRes.ok && activeMovieObj === m) {
              var details = await epRes.json();
              var castArr = (details && details._embedded && Array.isArray(details._embedded.cast))
                ? details._embedded.cast.slice(0, 8).map(function (c) {
                    return c && c.person ? (c.person.name + (c.character && c.character.name ? ' (' + c.character.name + ')' : '')) : '';
                  }).filter(Boolean)
                : [];
              if (castArr.length) document.getElementById('cinema-ov-cast').textContent = 'Cast: ' + castArr.join(', ');
              var epsRaw = (details && details._embedded && Array.isArray(details._embedded.episodes)) ? details._embedded.episodes : [];
              activeMovieEpisodes = epsRaw.map(function (ep) {
                return {
                  id: ep.id,
                  season: Number(ep.season || 1),
                  number: Number(ep.number || 1),
                  name: String(ep.name || ('Episode ' + (ep.number || 1))),
                  runtime: typeof ep.runtime === 'number' ? ep.runtime : null,
                  airdate: String(ep.airdate || ''),
                  summary: stripHtmlClient(ep.summary) || 'Episode synopsis unavailable.'
                };
              });
              if (activeMovieEpisodes.length > 0) {
                var seasonNums = [];
                activeMovieEpisodes.forEach(function (ep) {
                  if (seasonNums.indexOf(ep.season) === -1) seasonNums.push(ep.season);
                });
                seasonNums.sort(function (a, b) { return a - b; });
                var seasonSel = document.getElementById('cinema-season-select');
                seasonSel.innerHTML = '';
                seasonNums.forEach(function (sn) {
                  var opt = document.createElement('option');
                  opt.value = String(sn);
                  opt.textContent = 'Season ' + sn;
                  seasonSel.appendChild(opt);
                });
                seasonSel.value = String(seasonNums.indexOf(initSeason) !== -1 ? initSeason : seasonNums[0]);
                document.getElementById('cinema-episodes-heading').textContent = m.title + ' · ' + activeMovieEpisodes.length + ' Episodes';
                epPanel.style.display = 'flex';
                renderEpisodesForSeason(Number(seasonSel.value) || seasonNums[0]);
              }
            }
          } catch (_e) {}
        } else if (m.mediaType === 'tv') {
          try {
            var tvEpRes = await fetch('https://api.tvmaze.com/singlesearch/shows?q=' + encodeURIComponent(m.title) + '&embed=episodes');
            if (tvEpRes.ok && activeMovieObj === m) {
              var tvDet = await tvEpRes.json();
              var tvEps = (tvDet && tvDet._embedded && Array.isArray(tvDet._embedded.episodes)) ? tvDet._embedded.episodes : [];
              activeMovieEpisodes = tvEps.map(function (ep) {
                return {
                  id: ep.id,
                  season: Number(ep.season || 1),
                  number: Number(ep.number || 1),
                  name: String(ep.name || ('Episode ' + (ep.number || 1))),
                  runtime: typeof ep.runtime === 'number' ? ep.runtime : null,
                  airdate: String(ep.airdate || ''),
                  summary: stripHtmlClient(ep.summary) || 'Episode synopsis unavailable.'
                };
              });
              if (activeMovieEpisodes.length > 0) {
                var tvSeasons = [];
                activeMovieEpisodes.forEach(function (ep) {
                  if (tvSeasons.indexOf(ep.season) === -1) tvSeasons.push(ep.season);
                });
                tvSeasons.sort(function (a, b) { return a - b; });
                var tvSel = document.getElementById('cinema-season-select');
                tvSel.innerHTML = '';
                tvSeasons.forEach(function (sn) {
                  var opt = document.createElement('option');
                  opt.value = String(sn);
                  opt.textContent = 'Season ' + sn;
                  tvSel.appendChild(opt);
                });
                tvSel.value = String(tvSeasons.indexOf(initSeason) !== -1 ? initSeason : tvSeasons[0]);
                document.getElementById('cinema-episodes-heading').textContent = m.title + ' · ' + activeMovieEpisodes.length + ' Episodes';
                epPanel.style.display = 'flex';
                renderEpisodesForSeason(Number(tvSel.value) || tvSeasons[0]);
              }
            }
          } catch (_e) {}
        }
        await playTask;
      }

      document.querySelectorAll('#cinema-source-switcher [data-player-source]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var mode = btn.getAttribute('data-player-source') || 'inpage';
          selectPlayerSource(mode);
        });
      });

      var ovPlutoBtn = document.getElementById('btn-ov-pluto-proxy');
      if (ovPlutoBtn) {
        ovPlutoBtn.addEventListener('click', function () {
          var target = activeMovieObj && activeMovieObj.title && activeMovieObj.id !== 'hub:pluto-tubi-help'
            ? ('https://pluto.tv/us/search/details/channels/' + encodeURIComponent(activeMovieObj.title))
            : 'https://pluto.tv';
          document.getElementById('movie-ov-close').click();
          openInValBrowse(target);
        });
      }

      var ovTubiBtn = document.getElementById('btn-ov-tubi-proxy');
      if (ovTubiBtn) {
        ovTubiBtn.addEventListener('click', function () {
          var target = activeMovieObj && activeMovieObj.title && activeMovieObj.id !== 'hub:pluto-tubi-help'
            ? ('https://tubitv.com/search/' + encodeURIComponent(activeMovieObj.title))
            : 'https://tubitv.com';
          document.getElementById('movie-ov-close').click();
          openInValBrowse(target);
        });
      }

      var ovBlobBtn = document.getElementById('btn-ov-blob-window');
      if (ovBlobBtn) {
        ovBlobBtn.addEventListener('click', function () {
          var target = activeMovieObj && activeMovieObj.watchPageUrl && /^https?:/i.test(activeMovieObj.watchPageUrl)
            ? activeMovieObj.watchPageUrl
            : 'https://tubitv.com';
          openUrlInStandaloneBlob(target, activeMovieObj ? activeMovieObj.title : 'Tubi');
        });
      }

      document.getElementById('cinema-season-select').addEventListener('change', function () {
        renderEpisodesForSeason(Number(this.value) || 1);
      });

      document.getElementById('cinema-fallback-retry').addEventListener('click', function () {
        if (activeMovieObj) {
          selectPlayerSource(activePlayerSource);
        }
      });

      document.getElementById('cinema-fallback-proxy').addEventListener('click', function () {
        var target = activeMovieObj && activeMovieObj.watchPageUrl && /^https?:/i.test(activeMovieObj.watchPageUrl)
          ? activeMovieObj.watchPageUrl
          : 'https://tubitv.com';
        document.getElementById('movie-ov-close').click();
        openInValBrowse(target);
      });

      var fbBlobBtn = document.getElementById('cinema-fallback-blob');
      if (fbBlobBtn) {
        fbBlobBtn.addEventListener('click', function () {
          var target = activeMovieObj && activeMovieObj.watchPageUrl && /^https?:/i.test(activeMovieObj.watchPageUrl)
            ? activeMovieObj.watchPageUrl
            : 'https://tubitv.com';
          openUrlInStandaloneBlob(target, activeMovieObj ? activeMovieObj.title : 'Streaming Hub');
        });
      }

      document.getElementById('movie-ov-theater').addEventListener('click', function () {
        var ov = document.getElementById('movie-overlay');
        var wide = ov.classList.toggle('theater-wide');
        this.textContent = wide ? 'Standard Width' : 'Theater Mode';
      });

      document.getElementById('movie-ov-fs').addEventListener('click', function () {
        var st = document.getElementById('movie-ov-stage');
        if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
        else if (st && st.requestFullscreen) st.requestFullscreen().catch(function () {});
      });

      document.getElementById('movie-ov-close').addEventListener('click', function () {
        activeMovieObj = null;
        document.getElementById('cinema-player-frame').removeAttribute('src');
        document.getElementById('movie-overlay').classList.remove('open');
        document.getElementById('movie-overlay').classList.remove('theater-wide');
        document.getElementById('movie-ov-theater').textContent = 'Theater Mode';
        if (typeof syncBackgroundActivityState === 'function') syncBackgroundActivityState();
        if (typeof refreshFallbackActivity === 'function') refreshFallbackActivity();
      });

      var movPipBtn = document.getElementById('movie-ov-pip');
      if (movPipBtn) {
        movPipBtn.addEventListener('click', function () {
          if (!activeMovieObj) return;
          var frameUrl = document.getElementById('cinema-player-frame').getAttribute('src') || activeMovieObj.watchPageUrl || '';
          var movTitle = activeMovieObj.title;
          document.getElementById('movie-ov-close').click();
          if (frameUrl && typeof openVuxPip === 'function') {
            openVuxPip(frameUrl, movTitle, false);
          }
        });
      }

      document.getElementById('movie-ov-proxy').addEventListener('click', function () {
        var u = activeMovieObj && activeMovieObj.watchPageUrl
          ? activeMovieObj.watchPageUrl
          : (activeMovieObj && activeMovieObj.title ? ('https://tubitv.com/search/' + encodeURIComponent(activeMovieObj.title)) : 'https://tubitv.com');
        document.getElementById('movie-ov-close').click();
        openInValBrowse(u);
      });

      document.getElementById('btn-movies-tmdb-shortcut').addEventListener('click', function () {
        document.getElementById('btn-open-settings').click();
        var cloakTab = document.querySelector('#settings-tabs [data-stab="cloak"]');
        if (cloakTab) cloakTab.click();
        var ki = document.getElementById('tmdb-api-key-input');
        if (ki) setTimeout(function () { ki.focus(); }, 60);
      });

      document.querySelectorAll('#movie-genres .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          movieGenre = btn.getAttribute('data-genre') || 'all';
          document.querySelectorAll('#movie-genres .pill-btn').forEach(function (b) { b.classList.toggle('active', b === btn); });
          renderMoviesFiltered();
        });
      });

      document.getElementById('movies-query').addEventListener('input', function () {
        if (!this.value.trim()) cinemaSearchResults = null;
        renderMoviesFiltered();
      });

      document.getElementById('btn-movies-reset').addEventListener('click', function () {
        document.getElementById('movies-query').value = '';
        cinemaSearchResults = null;
        movieGenre = 'all';
        document.querySelectorAll('#movie-genres .pill-btn').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-genre') === 'all');
        });
        renderMoviesFiltered();
      });

      document.getElementById('movies-search-form').addEventListener('submit', async function (e) {
        e.preventDefault();
        var q = (document.getElementById('movies-query').value || '').trim();
        if (!q) {
          cinemaSearchResults = null;
          renderMoviesFiltered();
          return;
        }
        document.getElementById('movies-status').textContent = 'Searching Vux Cinema for "' + q + '"...';
        var tmdbKey = (safeLSGet('valem_tmdb_api_key') || '').trim();
        try {
          var resArr = await Promise.all([
            fetch(CFG.tvmazeSearchUrl + encodeURIComponent(q)).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }),
            tmdbKey
              ? fetch('https://api.themoviedb.org/3/search/multi?api_key=' + encodeURIComponent(tmdbKey) + '&query=' + encodeURIComponent(q)).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
              : Promise.resolve(null)
          ]);
          var mappedTv = Array.isArray(resArr[0]) ? resArr[0].map(function (entry) { return normalizeTvMazeClient(entry && entry.show); }).filter(Boolean) : [];
          var mappedTmdb = (resArr[1] && Array.isArray(resArr[1].results))
            ? resArr[1].results.slice(0, 14).map(function (it) { return normalizeTmdbClient(it); }).filter(Boolean)
            : [];
          var localHits = quickWatchCatalogCache.concat(trendingCatalogCache).filter(function (c) {
            return (c.title + ' ' + c.summary).toLowerCase().indexOf(q.toLowerCase()) !== -1;
          });
          var mergedSearch = localHits.concat(mappedTmdb).concat(mappedTv);
          if (mergedSearch.length > 0) {
            cinemaSearchResults = mergedSearch;
            renderMoviesFiltered();
            document.getElementById('movies-status').textContent = 'Found ' + mergedSearch.length + ' results for "' + q + '"';
          } else {
            cinemaSearchResults = null;
            renderMoviesFiltered();
            document.getElementById('movies-status').textContent = 'Filtering built-in cinema catalog';
          }
        } catch (_e) {
          cinemaSearchResults = null;
          renderMoviesFiltered();
        }
      });

      renderStreamingChannels();
      renderQuickWatchGrid();

      /* Deferred until Movies view opens for faster startup */

      /* ---------------- BOOKS & MANGA (GUTENDEX) ---------------- */
      var booksLoadedOnce = false;
      var bookFontSize = 17;
      var FALLBACK_BOOKS = [
        { id: 1661, title: 'The Adventures of Sherlock Holmes', authors: [{ name: 'Doyle, Arthur Conan' }], download_count: 68420, formats: { 'text/plain; charset=utf-8': 'https://www.gutenberg.org/ebooks/1661.txt.utf-8' } },
        { id: 345, title: 'Dracula', authors: [{ name: 'Stoker, Bram' }], download_count: 54120, formats: { 'text/plain; charset=utf-8': 'https://www.gutenberg.org/ebooks/345.txt.utf-8' } },
        { id: 84, title: 'Frankenstein; Or, The Modern Prometheus', authors: [{ name: 'Shelley, Mary' }], download_count: 89210, formats: { 'text/plain; charset=utf-8': 'https://www.gutenberg.org/ebooks/84.txt.utf-8' } },
        { id: 11, title: "Alice's Adventures in Wonderland", authors: [{ name: 'Carroll, Lewis' }], download_count: 47890, formats: { 'text/plain; charset=utf-8': 'https://www.gutenberg.org/ebooks/11.txt.utf-8' } }
      ];

      function renderBooks(list) {
        var grid = document.getElementById('books-grid');
        grid.innerHTML = '';
        list.forEach(function (b) {
          var card = document.createElement('div');
          card.className = 'book-card';
          if (b.formats && b.formats['image/jpeg']) {
            var img = document.createElement('img');
            img.className = 'book-cover';
            img.src = b.formats['image/jpeg'];
            img.alt = b.title;
            img.loading = 'lazy';
            card.appendChild(img);
          }
          var col = document.createElement('div');
          col.style.cssText = 'flex:1;min-width:0;display:flex;flex-direction:column;justify-content:space-between;gap:8px;';
          var t = document.createElement('div');
          t.innerHTML = '<div style="font-size:13px;font-weight:700;color:var(--text);"></div><div class="sub" style="margin-top:3px;"></div>';
          t.children[0].textContent = b.title;
          t.children[1].textContent = ((b.authors || []).map(function (a) { return a.name; }).join(', ') || 'Classic Author') + ' · ' + Number(b.download_count || 0).toLocaleString() + ' reads';
          var acts = document.createElement('div');
          acts.className = 'pill-row';
          var readBtn = document.createElement('button');
          readBtn.type = 'button';
          readBtn.className = 'btn btn-primary';
          readBtn.style.height = '28px';
          readBtn.textContent = 'Read';
          readBtn.onclick = function () { openBook(b); };
          var pxBtn = document.createElement('button');
          pxBtn.type = 'button';
          pxBtn.className = 'btn';
          pxBtn.style.height = '28px';
          pxBtn.textContent = 'Proxy';
          pxBtn.onclick = function () { openInValBrowse('https://www.gutenberg.org/ebooks/' + b.id); };
          acts.appendChild(readBtn);
          acts.appendChild(pxBtn);
          col.appendChild(t);
          col.appendChild(acts);
          card.appendChild(col);
          grid.appendChild(card);
        });
      }

      async function searchBooks(term) {
        var q = String(term || '').trim() || 'classic';
        document.getElementById('books-status').textContent = 'Searching Gutendex for "' + q + '"...';
        try {
          var res = await fetch('https://gutendex.com/books?search=' + encodeURIComponent(q));
          var data = await res.json();
          var items = Array.isArray(data && data.results) ? data.results.slice(0, 18) : [];
          renderBooks(items.length ? items : FALLBACK_BOOKS);
          document.getElementById('books-status').textContent = items.length ? ('Found ' + items.length + ' readable titles') : 'Showing classics';
        } catch (_e) {
          renderBooks(FALLBACK_BOOKS);
          document.getElementById('books-status').textContent = 'Showing offline Gutenberg classics';
        }
      }

      async function openBook(book) {
        var txtUrl = (book.formats && (book.formats['text/plain; charset=utf-8'] || book.formats['text/plain; charset=us-ascii'] || book.formats['text/plain'])) || '';
        document.getElementById('book-ov-title').textContent = book.title;
        var bodyEl = document.getElementById('book-ov-body');
        bodyEl.textContent = 'Loading book text...';
        document.getElementById('book-overlay').classList.add('open');
        if (!txtUrl) {
          document.getElementById('book-overlay').classList.remove('open');
          openInValBrowse('https://www.gutenberg.org/ebooks/' + book.id);
          return;
        }
        var urls = [txtUrl, 'https://corsproxy.io/?' + encodeURIComponent(txtUrl), 'https://api.allorigins.win/raw?url=' + encodeURIComponent(txtUrl)];
        for (var i = 0; i < urls.length; i++) {
          try {
            var res = await fetch(urls[i]);
            if (res.ok) {
              var txt = await res.text();
              if (txt && txt.length > 80) { bodyEl.textContent = txt.slice(0, 180000); return; }
            }
          } catch (_e) {}
        }
        bodyEl.textContent = 'Direct plain-text fetch blocked; click Close and use the Proxy button to read via Scramjet.';
      }

      document.getElementById('book-ov-close').addEventListener('click', function () {
        document.getElementById('book-overlay').classList.remove('open');
      });
      document.getElementById('book-font-down').addEventListener('click', function () {
        bookFontSize = Math.max(13, bookFontSize - 1);
        document.getElementById('book-ov-body').style.fontSize = bookFontSize + 'px';
      });
      document.getElementById('book-font-up').addEventListener('click', function () {
        bookFontSize = Math.min(26, bookFontSize + 1);
        document.getElementById('book-ov-body').style.fontSize = bookFontSize + 'px';
      });
      document.querySelectorAll('#books-topics .pill-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          var topic = b.getAttribute('data-topic');
          document.getElementById('books-query').value = topic;
          searchBooks(topic);
        });
      });
      document.getElementById('books-search-form').addEventListener('submit', function (e) {
        e.preventDefault();
        searchBooks(document.getElementById('books-query').value);
      });

      /* ---------------- STUDYHUB ALL-IN-ONE MP3 PLAYER & AMBIENT MIXER ---------------- */
      var audioStations = Array.isArray(CFG.audioStations) && CFG.audioStations.length ? CFG.audioStations : [];
      var ambientSpecs = Array.isArray(CFG.ambientLayers) && CFG.ambientLayers.length ? CFG.ambientLayers : [];
      var globalAudioEl = document.getElementById('vux-global-audio');
      var audioVizCanvas = document.getElementById('vux-audio-viz');
      var audioVizCtx = audioVizCanvas ? audioVizCanvas.getContext('2d') : null;
      var audioPlayBtn = document.getElementById('vux-audio-play');
      var audioPrevBtn = document.getElementById('vux-audio-prev');
      var audioNextBtn = document.getElementById('vux-audio-next');
      var audioShuffleBtn = document.getElementById('vux-audio-shuffle');
      var audioRepeatBtn = document.getElementById('vux-audio-repeat');
      var audioSeekEl = document.getElementById('vux-audio-seek');
      var audioVolEl = document.getElementById('vux-audio-vol');
      var audioCurEl = document.getElementById('vux-audio-cur');
      var audioDurEl = document.getElementById('vux-audio-dur');
      var audioTitleEl = document.getElementById('vux-audio-track-title');
      var audioDescEl = document.getElementById('vux-audio-track-desc');
      var audioCatEl = document.getElementById('vux-audio-station-cat');
      var audioBadgeEl = document.getElementById('vux-audio-mode-badge');

      var audioMode = 'station'; // 'station' | 'library' | 'url' | 'file'
      var activeStationIdx = 0;
      var audioPlaying = false;
      var audioShuffle = false;
      var audioRepeat = false;
      var audioMasterVol = 0.8;
      var synthElapsed = 0;
      var synthStep = 0;
      var synthStepTimer = null;
      var synthSecTimer = null;
      var audioCtx = null;
      var audioMasterGain = null;
      var audioFilter = null;
      var audioAnalyser = null;
      var audioAnalyserData = null;
      var mediaElConnected = false;
      var audioVizRaf = 0;
      var ambientNodes = Object.create(null);
      var ambientVols = Object.create(null);
      try {
        var rawAmb = safeLSGet('vux_ambient_vols');
        if (rawAmb) ambientVols = JSON.parse(rawAmb) || Object.create(null);
      } catch (_e) {}

      /* ---------------- SEARCHABLE MUSIC LIBRARY (AUDIUS + PIPED + INTERNET ARCHIVE + PLAYLISTS) ---------------- */
      var AUDIUS_APP_NAME = 'Vux';
      var AUDIUS_DISCOVERY = 'https://discoveryprovider.audius.co/v1';
      var PIPED_INSTANCES = ['https://pipedapi.kavin.rocks', 'https://pipedapi.adminforge.de', 'https://api.piped.private.coffee'];
      var musicTrendingLoaded = false;
      var activeMusicGenre = 'Trending';
      var activeMusicSource = 'all';
      var musicLibraryTracks = [];
      var activeLibraryList = [];
      var activeLibraryIdx = -1;
      var musicPlaylistsState = { liked: [], custom: { Favorites: [] }, activePlaylist: 'Favorites' };
      try {
        var rawPl = safeLSGet('vux_music_playlists_v1');
        if (rawPl) {
          var parsedPl = JSON.parse(rawPl);
          if (parsedPl && typeof parsedPl === 'object') {
            musicPlaylistsState.liked = Array.isArray(parsedPl.liked) ? parsedPl.liked : [];
            musicPlaylistsState.custom = parsedPl.custom && typeof parsedPl.custom === 'object' ? parsedPl.custom : { Favorites: [] };
            musicPlaylistsState.activePlaylist = parsedPl.activePlaylist || Object.keys(musicPlaylistsState.custom)[0] || 'Favorites';
          }
        }
      } catch (_e) {}

      function saveMusicPlaylists() {
        safeLSSet('vux_music_playlists_v1', JSON.stringify(musicPlaylistsState));
      }

      function isTrackLiked(trackId) {
        return musicPlaylistsState.liked.some(function (t) { return t && t.id === trackId; });
      }

      function toggleTrackLiked(track) {
        if (!track || !track.id) return;
        var idx = musicPlaylistsState.liked.findIndex(function (t) { return t && t.id === track.id; });
        if (idx === -1) {
          musicPlaylistsState.liked.unshift(track);
          showToast('Saved "' + track.title + '" to Liked Songs');
        } else {
          musicPlaylistsState.liked.splice(idx, 1);
          showToast('Removed "' + track.title + '" from Liked Songs');
        }
        saveMusicPlaylists();
        if (activeMusicGenre === '__liked__') {
          musicLibraryTracks = musicPlaylistsState.liked.slice();
        }
        renderMusicPlaylistsBar();
        renderMusicLibraryTracks();
      }

      function addTrackToActivePlaylist(track) {
        if (!track || !track.id) return;
        var name = musicPlaylistsState.activePlaylist || 'Favorites';
        if (!Array.isArray(musicPlaylistsState.custom[name])) musicPlaylistsState.custom[name] = [];
        var list = musicPlaylistsState.custom[name];
        if (!list.some(function (t) { return t && t.id === track.id; })) {
          list.unshift(track);
          saveMusicPlaylists();
          renderMusicPlaylistsBar();
          showToast('Added "' + track.title + '" to playlist "' + name + '"');
        } else {
          showToast('Already in "' + name + '"');
        }
      }

      function normalizeAudiusTrack(tr) {
        if (!tr || !tr.id || !tr.title) return null;
        var art = tr.artwork && (tr.artwork['150x150'] || tr.artwork['480x480'] || tr.artwork['1000x1000']) || '';
        return {
          id: 'audius:' + String(tr.id),
          source: 'audius',
          title: String(tr.title).trim(),
          artist: (tr.user && (tr.user.name || tr.user.handle)) ? String(tr.user.name || tr.user.handle).trim() : 'Audius Artist',
          genre: String(tr.genre || 'Music').trim(),
          duration: Number(tr.duration || 0),
          cover: art,
          streamUrl: AUDIUS_DISCOVERY + '/tracks/' + encodeURIComponent(String(tr.id)) + '/stream?app_name=' + AUDIUS_APP_NAME
        };
      }

      function renderMusicPlaylistsBar() {
        var bar = document.getElementById('music-playlists-bar');
        if (!bar) return;
        bar.innerHTML = '';

        var likedBtn = document.createElement('button');
        likedBtn.type = 'button';
        likedBtn.className = 'pill-btn' + (activeMusicGenre === '__liked__' ? ' active' : '');
        likedBtn.style.height = '28px';
        likedBtn.textContent = 'Liked (' + musicPlaylistsState.liked.length + ')';
        likedBtn.onclick = function () {
          activeMusicGenre = '__liked__';
          document.querySelectorAll('#music-genre-pills .pill-btn').forEach(function (b) {
            b.classList.toggle('active', b.getAttribute('data-mgenre') === '__liked__');
          });
          musicLibraryTracks = musicPlaylistsState.liked.slice();
          var st = document.getElementById('music-library-status');
          if (st) st.textContent = 'Liked Songs (' + musicLibraryTracks.length + ' saved)';
          renderMusicPlaylistsBar();
          renderMusicLibraryTracks();
        };
        bar.appendChild(likedBtn);

        Object.keys(musicPlaylistsState.custom).forEach(function (pName) {
          var arr = Array.isArray(musicPlaylistsState.custom[pName]) ? musicPlaylistsState.custom[pName] : [];
          var pb = document.createElement('button');
          pb.type = 'button';
          pb.className = 'pill-btn' + (activeMusicGenre === '__pl__:' + pName ? ' active' : '');
          pb.style.height = '28px';
          pb.textContent = pName + ' (' + arr.length + ')';
          pb.onclick = function () {
            musicPlaylistsState.activePlaylist = pName;
            activeMusicGenre = '__pl__:' + pName;
            saveMusicPlaylists();
            document.querySelectorAll('#music-genre-pills .pill-btn').forEach(function (b) { b.classList.remove('active'); });
            musicLibraryTracks = arr.slice();
            var st = document.getElementById('music-library-status');
            if (st) st.textContent = 'Playlist: ' + pName + ' (' + arr.length + ' tracks)';
            renderMusicPlaylistsBar();
            renderMusicLibraryTracks();
          };
          bar.appendChild(pb);
        });
      }

      function renderMusicLibraryTracks() {
        var wrap = document.getElementById('music-library-results');
        if (!wrap) return;
        wrap.innerHTML = '';
        if (!musicLibraryTracks.length) {
          var emp = document.createElement('div');
          emp.className = 'sub';
          emp.style.padding = '12px 4px';
          emp.textContent = activeMusicGenre === '__liked__'
            ? 'No liked tracks yet — tap the heart button on any song to save it.'
            : 'No tracks loaded yet. Search a song or select a genre above.';
          wrap.appendChild(emp);
          return;
        }
        var currentPlayingTrack = (audioMode === 'library' && activeLibraryList[activeLibraryIdx]) ? activeLibraryList[activeLibraryIdx].id : '';
        musicLibraryTracks.forEach(function (tr, idx) {
          var row = document.createElement('div');
          row.className = 'music-track-row' + (currentPlayingTrack === tr.id ? ' active' : '');

          var left = document.createElement('div');
          left.style.cssText = 'display:flex;align-items:center;gap:11px;min-width:0;flex:1;';

          var coverBox = document.createElement('div');
          coverBox.className = 'music-cover-box';
          coverBox.textContent = String(tr.title || 'M').charAt(0).toUpperCase();
          if (tr.cover) {
            var cImg = document.createElement('img');
            cImg.src = tr.cover;
            cImg.alt = tr.title;
            cImg.loading = 'lazy';
            cImg.referrerPolicy = 'no-referrer';
            cImg.onerror = function () { cImg.style.display = 'none'; };
            coverBox.appendChild(cImg);
          }

          var info = document.createElement('div');
          info.style.cssText = 'min-width:0;flex:1;';
          var ttl = document.createElement('div');
          ttl.style.cssText = 'font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
          ttl.textContent = tr.title;
          var meta = document.createElement('div');
          meta.className = 'sub';
          meta.style.cssText = 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-variant-numeric:tabular-nums;';
          meta.textContent = tr.artist + ' · ' + (tr.genre || 'Music') + (tr.duration ? (' · ' + formatTrackTime(tr.duration)) : '');
          info.appendChild(ttl);
          info.appendChild(meta);

          left.appendChild(coverBox);
          left.appendChild(info);

          var right = document.createElement('div');
          right.className = 'pill-row';
          right.style.flexShrink = '0';

          var likeBtn = document.createElement('button');
          likeBtn.type = 'button';
          likeBtn.className = 'btn';
          likeBtn.style.cssText = 'height:28px;padding:0 9px;font-size:12px;';
          likeBtn.textContent = isTrackLiked(tr.id) ? '♥' : '♡';
          likeBtn.title = 'Like / Save Song';
          likeBtn.onclick = function () { toggleTrackLiked(tr); };

          var addPlBtn = document.createElement('button');
          addPlBtn.type = 'button';
          addPlBtn.className = 'btn';
          addPlBtn.style.cssText = 'height:28px;padding:0 9px;font-size:11px;';
          addPlBtn.textContent = '+ Playlist';
          addPlBtn.title = 'Add to active playlist (' + (musicPlaylistsState.activePlaylist || 'Favorites') + ')';
          addPlBtn.onclick = function () { addTrackToActivePlaylist(tr); };

          var playBtn = document.createElement('button');
          playBtn.type = 'button';
          playBtn.className = 'btn btn-primary';
          playBtn.style.cssText = 'height:28px;padding:0 11px;font-size:11px;';
          playBtn.textContent = (currentPlayingTrack === tr.id && audioPlaying) ? 'Playing' : 'Play';
          playBtn.onclick = function () { playLibraryTrack(idx); };

          right.appendChild(likeBtn);
          right.appendChild(addPlBtn);
          right.appendChild(playBtn);

          row.appendChild(left);
          row.appendChild(right);
          wrap.appendChild(row);
        });
      }

      async function resolvePipedAudioStream(videoId, preferredBase) {
        var bases = preferredBase ? [preferredBase].concat(PIPED_INSTANCES.filter(function (b) { return b !== preferredBase; })) : PIPED_INSTANCES.slice();
        for (var i = 0; i < bases.length; i++) {
          try {
            var res = await fetch(bases[i] + '/streams/' + encodeURIComponent(videoId));
            if (!res.ok) continue;
            var json = await res.json();
            var streams = Array.isArray(json && json.audioStreams) ? json.audioStreams : [];
            var playable = streams.filter(function (s) { return s && s.url && !s.videoOnly; });
            playable.sort(function (a, b) {
              var aM4a = /mp4|m4a/i.test(String(a.mimeType || '')) ? 1 : 0;
              var bM4a = /mp4|m4a/i.test(String(b.mimeType || '')) ? 1 : 0;
              if (aM4a !== bM4a) return bM4a - aM4a;
              return Number(b.bitrate || 0) - Number(a.bitrate || 0);
            });
            if (playable.length > 0) return playable[0].url;
          } catch (_e) {}
        }
        return '';
      }

      async function fetchPipedAudioSearch(queryText) {
        var q = String(queryText || 'lofi beats').trim();
        for (var i = 0; i < PIPED_INSTANCES.length; i++) {
          var base = PIPED_INSTANCES[i];
          try {
            var res = await fetch(base + '/search?q=' + encodeURIComponent(q) + '&filter=music_songs');
            if (!res.ok) continue;
            var json = await res.json();
            var items = Array.isArray(json && json.items) ? json.items : [];
            var out = [];
            items.slice(0, 14).forEach(function (it) {
              if (!it || !it.url || !it.title) return;
              var m = String(it.url).match(/[?&]v=([A-Za-z0-9_-]{6,})/) || String(it.url).match(/\\/watch\\?v=([A-Za-z0-9_-]{6,})/);
              var vid = m ? m[1] : String(it.url).replace(/^.*\\//, '');
              if (!vid) return;
              out.push({
                id: 'piped:' + vid,
                source: 'piped',
                pipedVideoId: vid,
                pipedBase: base,
                title: String(it.title).trim(),
                artist: String(it.uploaderName || 'Piped Music').trim(),
                genre: 'Piped Audio',
                duration: Number(it.duration || 0),
                cover: String(it.thumbnail || ''),
                streamUrl: ''
              });
            });
            if (out.length > 0) return out;
          } catch (_e) {}
        }
        return [];
      }

      async function playLibraryTrack(idx) {
        if (!musicLibraryTracks.length || !globalAudioEl) return;
        activeLibraryList = musicLibraryTracks.slice();
        activeLibraryIdx = ((idx % activeLibraryList.length) + activeLibraryList.length) % activeLibraryList.length;
        var tr = activeLibraryList[activeLibraryIdx];
        if (!tr) return;
        if (!tr.streamUrl && tr.source === 'piped' && tr.pipedVideoId) {
          if (audioCatEl) audioCatEl.textContent = 'PIPED AUDIO';
          if (audioTitleEl) audioTitleEl.textContent = tr.title;
          if (audioDescEl) audioDescEl.textContent = 'Resolving Piped audio stream...';
          tr.streamUrl = await resolvePipedAudioStream(tr.pipedVideoId, tr.pipedBase);
          if (!tr.streamUrl) {
            if (audioDescEl) audioDescEl.textContent = 'Piped stream unavailable — try next track';
            showToast('Piped stream unavailable for "' + tr.title + '"');
            return;
          }
        }
        if (!tr.streamUrl) return;
        audioMode = 'library';
        stopStationTimers();
        globalAudioEl.src = tr.streamUrl;
        if (audioCatEl) audioCatEl.textContent = String(tr.genre || 'MUSIC LIBRARY').toUpperCase();
        if (audioTitleEl) audioTitleEl.textContent = tr.title;
        if (audioDescEl) audioDescEl.textContent = tr.artist + (tr.duration ? (' · ' + formatTrackTime(tr.duration)) : '');
        renderAudioStations();
        renderMusicLibraryTracks();
        startAudioPlayback();
        if (typeof setCurrentUserActivity === 'function') {
          setCurrentUserActivity('music', 'Listening to ' + tr.title, tr.artist || 'Music Library', {
            mode: 'library',
            id: tr.id,
            title: tr.title,
            artist: tr.artist || 'Artist',
            source: tr.source || '',
            streamUrl: tr.streamUrl || '',
            pipedVideoId: tr.pipedVideoId || '',
            pipedBase: tr.pipedBase || '',
            genre: tr.genre || 'Music'
          });
        }
      }

      async function fetchArchiveAudioFallback(queryText) {
        try {
          var q = (queryText || 'chill instrumental') + ' AND mediatype:(audio)';
          var res = await fetch('https://archive.org/advancedsearch.php?q=' + encodeURIComponent(q) + '&fl[]=identifier,title,creator&rows=12&output=json');
          if (!res.ok) return [];
          var json = await res.json();
          var docs = (json && json.response && Array.isArray(json.response.docs)) ? json.response.docs : [];
          var out = [];
          for (var i = 0; i < Math.min(docs.length, 8); i++) {
            var d = docs[i];
            if (!d || !d.identifier) continue;
            var id = String(d.identifier).trim();
            var mRes = await fetch('https://archive.org/metadata/' + encodeURIComponent(id) + '/files');
            if (!mRes.ok) continue;
            var mJson = await mRes.json();
            var files = Array.isArray(mJson && mJson.result) ? mJson.result : [];
            var mp3 = files.find(function (f) { return f && f.name && /\\.(?:mp3|ogg|m4a)$/i.test(f.name); });
            if (mp3) {
              out.push({
                id: 'archive:' + id,
                source: 'archive',
                title: String(Array.isArray(d.title) ? d.title[0] : (d.title || id)),
                artist: String(Array.isArray(d.creator) ? d.creator[0] : (d.creator || 'Internet Archive')),
                genre: 'Public Audio',
                duration: Number(mp3.length || 0),
                cover: 'https://archive.org/services/img/' + encodeURIComponent(id),
                streamUrl: 'https://archive.org/download/' + encodeURIComponent(id) + '/' + encodeURIComponent(mp3.name)
              });
            }
          }
          return out;
        } catch (_e) {
          return [];
        }
      }

      async function loadAudiusGenreOrTrending(genre) {
        musicTrendingLoaded = true;
        activeMusicGenre = genre || 'Trending';
        var st = document.getElementById('music-library-status');
        var qLabel = activeMusicGenre === 'Trending' ? 'top chill beats' : activeMusicGenre;
        if (activeMusicSource === 'piped') {
          if (st) st.textContent = 'Loading ' + activeMusicGenre + ' from Piped...';
          var pList = await fetchPipedAudioSearch(qLabel);
          musicLibraryTracks = pList;
          if (st) st.textContent = pList.length ? ('Loaded ' + pList.length + ' Piped tracks') : 'No Piped results — switch source to All';
          renderMusicLibraryTracks();
          return;
        }
        if (activeMusicSource === 'archive') {
          if (st) st.textContent = 'Loading ' + activeMusicGenre + ' from Internet Archive...';
          var aList = await fetchArchiveAudioFallback(qLabel);
          musicLibraryTracks = aList;
          if (st) st.textContent = aList.length ? ('Loaded ' + aList.length + ' Archive tracks') : 'No Archive results';
          renderMusicLibraryTracks();
          return;
        }
        if (st) st.textContent = 'Loading ' + activeMusicGenre + ' tracks from Audius...';
        try {
          var url = AUDIUS_DISCOVERY + '/tracks/trending?app_name=' + AUDIUS_APP_NAME + '&limit=28';
          if (activeMusicGenre && activeMusicGenre !== 'Trending') {
            if (activeMusicGenre === 'Phonk' || activeMusicGenre === 'Lo-Fi') {
              url = AUDIUS_DISCOVERY + '/tracks/search?query=' + encodeURIComponent(activeMusicGenre) + '&app_name=' + AUDIUS_APP_NAME + '&limit=28';
            } else {
              url += '&genre=' + encodeURIComponent(activeMusicGenre);
            }
          }
          var res = await fetch(url);
          if (res.ok) {
            var json = await res.json();
            var list = Array.isArray(json && json.data) ? json.data.map(normalizeAudiusTrack).filter(Boolean) : [];
            if (list.length > 0) {
              musicLibraryTracks = list;
              if (st) st.textContent = 'Loaded ' + list.length + ' ' + activeMusicGenre + ' tracks';
              renderMusicLibraryTracks();
              return;
            }
          }
        } catch (_e) {}
        var pipedFb = await fetchPipedAudioSearch(qLabel);
        if (pipedFb.length > 0) {
          musicLibraryTracks = pipedFb;
          if (st) st.textContent = 'Loaded ' + pipedFb.length + ' Piped music tracks';
          renderMusicLibraryTracks();
          return;
        }
        var fb = await fetchArchiveAudioFallback(activeMusicGenre === 'Trending' ? 'lofi beats' : activeMusicGenre);
        musicLibraryTracks = fb;
        if (st) st.textContent = fb.length ? ('Loaded ' + fb.length + ' public tracks') : 'Offline — use StudyHub Stations or Custom URL below';
        renderMusicLibraryTracks();
      }

      async function searchMusicLibrary(query) {
        var q = String(query || '').trim();
        if (!q) {
          loadAudiusGenreOrTrending('Trending');
          return;
        }
        musicTrendingLoaded = true;
        var st = document.getElementById('music-library-status');
        if (activeMusicSource === 'piped') {
          if (st) st.textContent = 'Searching Piped for "' + q + '"...';
          var pOnly = await fetchPipedAudioSearch(q);
          musicLibraryTracks = pOnly;
          if (st) st.textContent = pOnly.length ? ('Found ' + pOnly.length + ' Piped results for "' + q + '"') : ('No Piped results for "' + q + '"');
          renderMusicLibraryTracks();
          return;
        }
        if (activeMusicSource === 'archive') {
          if (st) st.textContent = 'Searching Internet Archive for "' + q + '"...';
          var aOnly = await fetchArchiveAudioFallback(q);
          musicLibraryTracks = aOnly;
          if (st) st.textContent = aOnly.length ? ('Found ' + aOnly.length + ' Archive results for "' + q + '"') : ('No Archive results for "' + q + '"');
          renderMusicLibraryTracks();
          return;
        }
        if (st) st.textContent = 'Searching Audius & Piped for "' + q + '"...';
        var combined = [];
        try {
          var res = await fetch(AUDIUS_DISCOVERY + '/tracks/search?query=' + encodeURIComponent(q) + '&app_name=' + AUDIUS_APP_NAME + '&limit=22');
          if (res.ok) {
            var json = await res.json();
            var audiusList = Array.isArray(json && json.data) ? json.data.map(normalizeAudiusTrack).filter(Boolean) : [];
            combined = combined.concat(audiusList);
          }
        } catch (_e) {}
        if (activeMusicSource === 'all' || combined.length === 0) {
          var pipedList = await fetchPipedAudioSearch(q);
          combined = combined.concat(pipedList);
        }
        if (combined.length > 0) {
          musicLibraryTracks = combined;
          if (st) st.textContent = 'Found ' + combined.length + ' tracks for "' + q + '"';
          renderMusicLibraryTracks();
          return;
        }
        var fb = await fetchArchiveAudioFallback(q);
        musicLibraryTracks = fb;
        if (st) st.textContent = fb.length ? ('Found ' + fb.length + ' Archive audio tracks') : ('No live results for "' + q + '"');
        renderMusicLibraryTracks();
      }

      var musicSourceSelectEl = document.getElementById('music-source-select');
      if (musicSourceSelectEl) {
        musicSourceSelectEl.addEventListener('change', function () {
          activeMusicSource = musicSourceSelectEl.value || 'all';
          var qVal = (document.getElementById('music-library-search-input') && document.getElementById('music-library-search-input').value || '').trim();
          if (qVal) searchMusicLibrary(qVal);
          else loadAudiusGenreOrTrending(activeMusicGenre === '__liked__' ? 'Trending' : activeMusicGenre);
        });
      }

      function loadMusicTrendingIfNeeded() {
        if (!musicTrendingLoaded) loadAudiusGenreOrTrending('Trending');
      }

      document.querySelectorAll('#music-genre-pills .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var g = btn.getAttribute('data-mgenre') || 'Trending';
          document.querySelectorAll('#music-genre-pills .pill-btn').forEach(function (b) { b.classList.toggle('active', b === btn); });
          if (g === '__liked__') {
            activeMusicGenre = '__liked__';
            musicLibraryTracks = musicPlaylistsState.liked.slice();
            var st = document.getElementById('music-library-status');
            if (st) st.textContent = 'Liked Songs (' + musicLibraryTracks.length + ' saved)';
            renderMusicPlaylistsBar();
            renderMusicLibraryTracks();
          } else {
            loadAudiusGenreOrTrending(g);
            renderMusicPlaylistsBar();
          }
        });
      });

      var musicSearchForm = document.getElementById('music-library-search-form');
      var musicSearchIn = document.getElementById('music-library-search-input');
      if (musicSearchForm && musicSearchIn) {
        musicSearchForm.addEventListener('submit', function (e) {
          e.preventDefault();
          searchMusicLibrary(musicSearchIn.value);
        });
      }

      var newPlForm = document.getElementById('music-new-playlist-form');
      var newPlIn = document.getElementById('music-new-playlist-name');
      if (newPlForm && newPlIn) {
        newPlForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var nm = (newPlIn.value || '').trim().slice(0, 32);
          if (!nm) return;
          if (!Array.isArray(musicPlaylistsState.custom[nm])) musicPlaylistsState.custom[nm] = [];
          musicPlaylistsState.activePlaylist = nm;
          newPlIn.value = '';
          saveMusicPlaylists();
          renderMusicPlaylistsBar();
          showToast('Created playlist "' + nm + '"');
        });
      }

      /* Deferred until Music view opens for faster startup */

      function formatTrackTime(sec) {
        var s = Math.max(0, Math.floor(Number.isFinite(sec) ? sec : 0));
        return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
      }

      function ensureVuxAudioEngine() {
        var Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        if (!audioCtx) {
          audioCtx = new Ctx();
          audioMasterGain = audioCtx.createGain();
          audioMasterGain.gain.value = audioMasterVol;
          audioFilter = audioCtx.createBiquadFilter();
          audioFilter.type = 'lowpass';
          audioFilter.frequency.value = 1100;
          audioAnalyser = audioCtx.createAnalyser();
          audioAnalyser.fftSize = 64;
          audioAnalyserData = new Uint8Array(audioAnalyser.frequencyBinCount);
          audioFilter.connect(audioMasterGain);
          audioMasterGain.connect(audioAnalyser);
          audioAnalyser.connect(audioCtx.destination);
        }
        if (audioCtx.state === 'suspended') {
          audioCtx.resume().catch(function () {});
        }
        return audioCtx;
      }

      function broadcastAudioState() {
        var st = audioStations[activeStationIdx];
        var lib = activeLibraryList[activeLibraryIdx];
        var title = audioMode === 'station' && st ? st.title : (audioMode === 'library' && lib ? lib.title : (audioTitleEl ? audioTitleEl.textContent : 'Vux Audio'));
        var artist = audioMode === 'station' && st ? (st.artist + ' · ' + st.genre) : (audioMode === 'library' && lib ? lib.artist : 'Custom Audio Stream');
        var frame = document.getElementById('valbrowse-proxy-frame');
        if (frame && frame.contentWindow) {
          try {
            frame.contentWindow.postMessage({
              type: 'vux-audio-state',
              playing: audioPlaying,
              label: audioPlaying ? title : 'Nothing playing',
              title: title,
              artist: artist
            }, '*');
          } catch (_e) {}
        }
      }

      function updateAudioTimeUi() {
        if (audioMode === 'station') {
          var st = audioStations[activeStationIdx];
          var dur = st ? st.durationSec : 180;
          if (audioCurEl) audioCurEl.textContent = formatTrackTime(synthElapsed);
          if (audioDurEl) audioDurEl.textContent = formatTrackTime(dur);
          if (audioSeekEl) {
            audioSeekEl.max = String(dur);
            audioSeekEl.value = String(Math.min(dur, Math.floor(synthElapsed)));
          }
        } else if (globalAudioEl) {
          var elDur = Number.isFinite(globalAudioEl.duration) && globalAudioEl.duration > 0 ? globalAudioEl.duration : 0;
          if (audioCurEl) audioCurEl.textContent = formatTrackTime(globalAudioEl.currentTime || 0);
          if (audioDurEl) audioDurEl.textContent = elDur ? formatTrackTime(elDur) : '--:--';
          if (audioSeekEl && elDur) {
            audioSeekEl.max = String(Math.floor(elDur));
            audioSeekEl.value = String(Math.floor(globalAudioEl.currentTime || 0));
          }
        }
      }

      function stopStationTimers() {
        if (synthStepTimer) { clearInterval(synthStepTimer); synthStepTimer = null; }
        if (synthSecTimer) { clearInterval(synthSecTimer); synthSecTimer = null; }
      }

      function triggerStationChord() {
        var st = audioStations[activeStationIdx];
        if (!st || !audioCtx || !audioFilter || audioMode !== 'station' || !audioPlaying) return;
        if (synthStep % 4 === 0) {
          var chords = st.chords || [[261.63, 329.63, 392, 493.88]];
          var chord = chords[Math.floor(synthStep / 4) % chords.length];
          var now = audioCtx.currentTime;
          var durSec = (60 / (st.bpm || 76)) * 2.2;
          chord.forEach(function (freq) {
            var osc = audioCtx.createOscillator();
            var gain = audioCtx.createGain();
            osc.type = st.waveform || 'triangle';
            osc.frequency.setValueAtTime(freq, now);
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.linearRampToValueAtTime(0.042, now + 0.09);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + durSec);
            osc.connect(gain);
            gain.connect(audioFilter);
            osc.start(now);
            osc.stop(now + durSec + 0.05);
          });
        }
        synthStep += 1;
      }

      function drawAudioViz() {
        audioVizRaf = 0;
        if (!audioVizCtx || !audioVizCanvas) return;
        var w = audioVizCanvas.width;
        var h = audioVizCanvas.height;
        audioVizCtx.clearRect(0, 0, w, h);
        var accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#ffffff';
        var bars = 32;
        var barW = (w - 16) / bars;
        if (audioAnalyser && audioAnalyserData && audioPlaying) {
          audioAnalyser.getByteFrequencyData(audioAnalyserData);
        }
        var t = performance.now() * 0.003;
        for (var i = 0; i < bars; i++) {
          var rawVal = (audioPlaying && audioAnalyserData) ? audioAnalyserData[i % audioAnalyserData.length] / 255 : 0;
          var waveFallback = audioPlaying ? (0.18 + 0.42 * Math.abs(Math.sin(t + i * 0.35))) : (0.08 + 0.04 * Math.sin(i * 0.4));
          var amp = Math.max(0.08, Math.min(0.95, rawVal * 0.85 + waveFallback * (rawVal > 0.02 ? 0.15 : 1)));
          var bh = Math.max(6, Math.round(amp * (h - 16)));
          var x = 8 + i * barW;
          var y = h - 8 - bh;
          audioVizCtx.fillStyle = accent;
          audioVizCtx.globalAlpha = audioPlaying ? (0.45 + amp * 0.55) : 0.24;
          audioVizCtx.fillRect(x, y, Math.max(3, barW - 4), bh);
        }
        audioVizCtx.globalAlpha = 1;
        if (currentView === 'music' && !document.hidden && (audioPlaying || hasAnyActiveAmbient())) {
          audioVizRaf = requestAnimationFrame(drawAudioViz);
        }
      }

      function syncAudioVizLoop() {
        if (audioVizRaf) { cancelAnimationFrame(audioVizRaf); audioVizRaf = 0; }
        if (currentView === 'music') {
          audioVizRaf = requestAnimationFrame(drawAudioViz);
        }
      }

      function renderAudioStations() {
        var wrap = document.getElementById('vux-audio-stations');
        if (!wrap) return;
        wrap.innerHTML = '';
        audioStations.forEach(function (st, idx) {
          var card = document.createElement('button');
          card.type = 'button';
          card.className = 'mp3-station-card' + (audioMode === 'station' && activeStationIdx === idx ? ' active' : '');
          card.setAttribute('data-station-id', st.id);
          var t = document.createElement('div');
          t.style.cssText = 'font-size:13px;font-weight:700;';
          t.textContent = st.title;
          var sub = document.createElement('div');
          sub.className = 'sub';
          sub.textContent = st.genre + ' · ' + st.bpm + ' BPM';
          card.appendChild(t);
          card.appendChild(sub);
          card.onclick = function () {
            selectStation(idx, true);
          };
          wrap.appendChild(card);
        });
      }

      function pauseAudioPlayback() {
        audioPlaying = false;
        stopStationTimers();
        if (globalAudioEl && !globalAudioEl.paused) {
          try { globalAudioEl.pause(); } catch (_e) {}
        }
        if (audioPlayBtn) audioPlayBtn.textContent = 'Play';
        if (audioBadgeEl) audioBadgeEl.textContent = 'Paused';
        broadcastAudioState();
        renderMusicLibraryTracks();
        syncAudioVizLoop();
        if (typeof refreshFallbackActivity === 'function' && currentUserActivity && currentUserActivity.kind === 'music') {
          refreshFallbackActivity();
        }
      }

      function startAudioPlayback() {
        ensureVuxAudioEngine();
        audioPlaying = true;
        if (typeof recordVuxStat === 'function') recordVuxStat('tracksPlayed', 1);
        if (audioMode === 'station') {
          if (globalAudioEl && !globalAudioEl.paused) {
            try { globalAudioEl.pause(); } catch (_e) {}
          }
          var st = audioStations[activeStationIdx];
          if (audioFilter && audioCtx && st) {
            audioFilter.frequency.setTargetAtTime(st.filterHz || 1050, audioCtx.currentTime, 0.05);
          }
          stopStationTimers();
          synthStep = 0;
          triggerStationChord();
          var stepMs = Math.max(160, Math.round((60 / ((st && st.bpm) || 76) / 2) * 1000));
          synthStepTimer = setInterval(triggerStationChord, stepMs);
          synthSecTimer = setInterval(function () {
            if (!audioPlaying || audioMode !== 'station') return;
            synthElapsed += 1;
            var dur = (st && st.durationSec) || 180;
            if (synthElapsed >= dur) {
              if (audioRepeat) synthElapsed = 0;
              else stepStation(1);
            }
            updateAudioTimeUi();
          }, 1000);
        } else if (globalAudioEl) {
          stopStationTimers();
          if (audioMode === 'file' && !mediaElConnected && audioCtx && audioMasterGain) {
            try {
              var srcNode = audioCtx.createMediaElementSource(globalAudioEl);
              srcNode.connect(audioMasterGain);
              mediaElConnected = true;
            } catch (_e) {}
          }
          globalAudioEl.volume = audioMasterVol;
          globalAudioEl.play().catch(function () {});
        }
        if (audioPlayBtn) audioPlayBtn.textContent = 'Pause';
        if (audioBadgeEl) audioBadgeEl.textContent = 'Playing';
        broadcastAudioState();
        renderMusicLibraryTracks();
        syncAudioVizLoop();
      }

      function selectStation(idx, autoPlay) {
        if (!audioStations.length) return;
        activeStationIdx = ((idx % audioStations.length) + audioStations.length) % audioStations.length;
        audioMode = 'station';
        synthElapsed = 0;
        var st = audioStations[activeStationIdx];
        if (audioCatEl) audioCatEl.textContent = 'STUDYHUB STATION · ' + st.genre.toUpperCase();
        if (audioTitleEl) audioTitleEl.textContent = st.title;
        if (audioDescEl) audioDescEl.textContent = st.artist + ' · ' + st.bpm + ' BPM';
        renderAudioStations();
        renderMusicLibraryTracks();
        updateAudioTimeUi();
        if (autoPlay || audioPlaying) {
          startAudioPlayback();
          if (typeof setCurrentUserActivity === 'function') {
            setCurrentUserActivity('music', 'Listening to ' + st.title, st.artist || 'StudyHub Station', {
              mode: 'station',
              stationIdx: activeStationIdx,
              title: st.title,
              artist: st.artist || 'StudyHub'
            });
          }
        } else broadcastAudioState();
      }

      function stepStation(delta) {
        if (audioMode === 'library' && activeLibraryList.length > 0) {
          if (audioShuffle && activeLibraryList.length > 1) {
            var nextLib = activeLibraryIdx;
            while (nextLib === activeLibraryIdx) nextLib = Math.floor(Math.random() * activeLibraryList.length);
            activeLibraryIdx = nextLib;
          } else {
            activeLibraryIdx = ((activeLibraryIdx + delta) % activeLibraryList.length + activeLibraryList.length) % activeLibraryList.length;
          }
          var tr = activeLibraryList[activeLibraryIdx];
          if (tr && globalAudioEl) {
            globalAudioEl.src = tr.streamUrl;
            if (audioCatEl) audioCatEl.textContent = String(tr.genre || 'MUSIC LIBRARY').toUpperCase();
            if (audioTitleEl) audioTitleEl.textContent = tr.title;
            if (audioDescEl) audioDescEl.textContent = tr.artist;
            renderMusicLibraryTracks();
            startAudioPlayback();
          }
          return;
        }
        if (!audioStations.length) return;
        if (audioShuffle && audioStations.length > 1) {
          var nextIdx = activeStationIdx;
          while (nextIdx === activeStationIdx) {
            nextIdx = Math.floor(Math.random() * audioStations.length);
          }
          selectStation(nextIdx, true);
        } else {
          selectStation(activeStationIdx + delta, true);
        }
      }

      function handleExternalAudioControl(action) {
        if (action === 'prev') stepStation(-1);
        else if (action === 'next') stepStation(1);
        else if (action === 'toggle') {
          if (audioPlaying) pauseAudioPlayback();
          else startAudioPlayback();
        }
      }

      if (audioPlayBtn) {
        audioPlayBtn.addEventListener('click', function () {
          if (audioPlaying) pauseAudioPlayback();
          else startAudioPlayback();
        });
      }
      if (audioPrevBtn) audioPrevBtn.addEventListener('click', function () { stepStation(-1); });
      if (audioNextBtn) audioNextBtn.addEventListener('click', function () { stepStation(1); });
      if (audioShuffleBtn) {
        audioShuffleBtn.addEventListener('click', function () {
          audioShuffle = !audioShuffle;
          audioShuffleBtn.classList.toggle('active', audioShuffle);
          audioShuffleBtn.textContent = 'Shuffle: ' + (audioShuffle ? 'On' : 'Off');
        });
      }
      if (audioRepeatBtn) {
        audioRepeatBtn.addEventListener('click', function () {
          audioRepeat = !audioRepeat;
          audioRepeatBtn.classList.toggle('active', audioRepeat);
          audioRepeatBtn.textContent = 'Repeat: ' + (audioRepeat ? 'On' : 'Off');
          if (globalAudioEl) globalAudioEl.loop = audioRepeat;
        });
      }
      if (audioSeekEl) {
        audioSeekEl.addEventListener('input', function () {
          var v = Number(audioSeekEl.value) || 0;
          if (audioMode === 'station') {
            synthElapsed = v;
          } else if (globalAudioEl && Number.isFinite(globalAudioEl.duration)) {
            globalAudioEl.currentTime = v;
          }
          updateAudioTimeUi();
        });
      }
      if (audioVolEl) {
        audioVolEl.addEventListener('input', function () {
          audioMasterVol = Math.max(0, Math.min(1, Number(audioVolEl.value) / 100));
          if (audioMasterGain && audioCtx) {
            audioMasterGain.gain.setTargetAtTime(audioMasterVol, audioCtx.currentTime, 0.04);
          }
          if (globalAudioEl) globalAudioEl.volume = audioMasterVol;
        });
      }

      if (globalAudioEl) {
        globalAudioEl.addEventListener('timeupdate', updateAudioTimeUi);
        globalAudioEl.addEventListener('ended', function () {
          if (audioRepeat) {
            globalAudioEl.currentTime = 0;
            globalAudioEl.play().catch(function () {});
          } else {
            stepStation(1);
          }
        });
        globalAudioEl.addEventListener('error', function () {
          if (audioMode === 'library' || audioMode === 'url') {
            if (audioBadgeEl) audioBadgeEl.textContent = 'Stream Unavailable';
            showToast('Audio stream failed to load — try another track or station.');
          }
        });
      }

      var mp3Form = document.getElementById('vux-custom-mp3-form');
      var mp3UrlIn = document.getElementById('vux-custom-mp3-url');
      if (mp3Form && mp3UrlIn && globalAudioEl) {
        mp3Form.addEventListener('submit', function (e) {
          e.preventDefault();
          var raw = (mp3UrlIn.value || '').trim();
          if (!raw || /^(javascript|data|vbscript|file):/i.test(raw)) return;
          audioMode = 'url';
          stopStationTimers();
          globalAudioEl.src = raw;
          if (audioCatEl) audioCatEl.textContent = 'CUSTOM STREAM';
          if (audioTitleEl) audioTitleEl.textContent = raw.split('/').pop().split('?')[0] || 'Custom MP3 Stream';
          if (audioDescEl) audioDescEl.textContent = raw;
          renderAudioStations();
          startAudioPlayback();
        });
      }

      var localAudioIn = document.getElementById('local-audio-input');
      if (localAudioIn && globalAudioEl) {
        localAudioIn.addEventListener('change', function (e) {
          var f = e.target.files && e.target.files[0];
          if (!f) return;
          audioMode = 'file';
          stopStationTimers();
          globalAudioEl.src = URL.createObjectURL(f);
          if (audioCatEl) audioCatEl.textContent = 'LOCAL AUDIO FILE';
          if (audioTitleEl) audioTitleEl.textContent = f.name;
          if (audioDescEl) audioDescEl.textContent = Math.round(f.size / 1024) + ' KB · Local Device';
          renderAudioStations();
          startAudioPlayback();
        });
      }

      /* ---------------- AMBIENT SOUND MIXER (RAIN, FIREPLACE, CAFE, KEYBOARD) ---------------- */
      function hasAnyActiveAmbient() {
        return Object.keys(ambientVols).some(function (k) { return Number(ambientVols[k]) > 0; });
      }

      function createNoiseBuffer(ctx, secs) {
        var len = Math.floor(ctx.sampleRate * secs);
        var buf = ctx.createBuffer(1, len, ctx.sampleRate);
        var out = buf.getChannelData(0);
        var last = 0;
        for (var i = 0; i < len; i++) {
          var white = Math.random() * 2 - 1;
          last = (last + 0.04 * white) / 1.04;
          out[i] = last * 3.2;
        }
        return buf;
      }

      function setAmbientLayerVolume(layerId, volPct) {
        var vol = Math.max(0, Math.min(100, Number(volPct) || 0));
        ambientVols[layerId] = vol;
        safeLSSet('vux_ambient_vols', JSON.stringify(ambientVols));
        if (vol <= 0) {
          if (ambientNodes[layerId]) {
            try {
              if (ambientNodes[layerId].gain && audioCtx) {
                ambientNodes[layerId].gain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.05);
              }
            } catch (_e) {}
          }
          renderAmbientMixer();
          return;
        }
        var ctx = ensureVuxAudioEngine();
        if (!ctx || !audioAnalyser) return;
        if (!ambientNodes[layerId]) {
          var gainNode = ctx.createGain();
          gainNode.gain.value = (vol / 100) * 0.25;
          gainNode.connect(audioAnalyser);
          if (layerId === 'keyboard') {
            var kTimer = setInterval(function () {
              var curV = Number(ambientVols.keyboard || 0);
              if (curV <= 0 || !audioCtx || document.hidden) return;
              if (Math.random() < 0.65) {
                var o = audioCtx.createOscillator();
                var kg = audioCtx.createGain();
                o.type = 'triangle';
                o.frequency.setValueAtTime(420 + Math.random() * 340, audioCtx.currentTime);
                kg.gain.setValueAtTime(0.0001, audioCtx.currentTime);
                kg.gain.linearRampToValueAtTime((curV / 100) * 0.08, audioCtx.currentTime + 0.004);
                kg.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.032);
                o.connect(kg);
                kg.connect(gainNode);
                o.start();
                o.stop(audioCtx.currentTime + 0.036);
              }
            }, 145);
            ambientNodes[layerId] = { gain: gainNode, timer: kTimer };
          } else {
            var src = ctx.createBufferSource();
            src.buffer = createNoiseBuffer(ctx, 3);
            src.loop = true;
            var flt = ctx.createBiquadFilter();
            if (layerId === 'rain') { flt.type = 'bandpass'; flt.frequency.value = 1150; flt.Q.value = 0.6; }
            else if (layerId === 'fireplace') { flt.type = 'lowpass'; flt.frequency.value = 460; }
            else { flt.type = 'bandpass'; flt.frequency.value = 720; flt.Q.value = 1.1; }
            src.connect(flt);
            flt.connect(gainNode);
            src.start();
            ambientNodes[layerId] = { gain: gainNode, src: src, flt: flt };
          }
        } else {
          ambientNodes[layerId].gain.gain.setTargetAtTime((vol / 100) * 0.25, ctx.currentTime, 0.05);
        }
        renderAmbientMixer();
        syncAudioVizLoop();
      }

      function renderAmbientMixer() {
        var wrap = document.getElementById('vux-ambient-list');
        if (!wrap) return;
        wrap.innerHTML = '';
        ambientSpecs.forEach(function (spec) {
          var v = Math.max(0, Math.min(100, Number(ambientVols[spec.id] || 0)));
          var row = document.createElement('div');
          row.className = 'ambient-row';
          var meta = document.createElement('div');
          meta.style.minWidth = '130px';
          var nm = document.createElement('div');
          nm.style.cssText = 'font-size:13px;font-weight:700;';
          nm.textContent = spec.label;
          var ds = document.createElement('div');
          ds.className = 'sub';
          ds.textContent = spec.description;
          meta.appendChild(nm);
          meta.appendChild(ds);

          var ctrls = document.createElement('div');
          ctrls.className = 'pill-row';
          var sl = document.createElement('input');
          sl.type = 'range';
          sl.min = '0';
          sl.max = '100';
          sl.value = String(v);
          sl.style.cssText = 'width:100px;accent-color:var(--accent);';
          sl.setAttribute('aria-label', spec.label + ' ambient volume');
          sl.oninput = function () { setAmbientLayerVolume(spec.id, Number(sl.value)); };
          var tog = document.createElement('button');
          tog.type = 'button';
          tog.className = 'pill-btn' + (v > 0 ? ' active' : '');
          tog.style.height = '28px';
          tog.textContent = v > 0 ? (v + '%') : 'Off';
          tog.onclick = function () {
            setAmbientLayerVolume(spec.id, v > 0 ? 0 : 48);
          };
          ctrls.appendChild(sl);
          ctrls.appendChild(tog);
          row.appendChild(meta);
          row.appendChild(ctrls);
          wrap.appendChild(row);
        });
      }

      /* Deferred until Music view opens for faster startup */

      /* ---------------- VUX.AI (CUSTOM-SKINNED DUCK.AI OVER SCRAMJET EMBED + WISP) ---------------- */
      var aiFrameEl = document.getElementById('ai-panel-frame');
      var aiLoadingEl = document.getElementById('ai-panel-loading');
      var aiLoadingMsgEl = document.getElementById('ai-panel-loading-msg');
      var aiStatusEl = document.getElementById('ai-panel-status');
      var aiModelEl = document.getElementById('ai-model-indicator');
      var aiRequestSeq = 1;
      var pendingScramResolvers = Object.create(null);

      window.addEventListener('message', function (ev) {
        if (!ev || !ev.data) return;
        if (ev.data.type === 'valem-scram-url-ready') {
          var resolver = pendingScramResolvers[ev.data.requestId];
          if (resolver) {
            delete pendingScramResolvers[ev.data.requestId];
            resolver(ev.data);
          }
          return;
        }
        if (ev.data.type === 'vux-ai-wisp-status' && ev.data.label && aiStatusEl) {
          aiStatusEl.textContent = ev.data.label;
          return;
        }
        if (ev.data.type === 'vux-ai-model-update' && ev.data.model && aiModelEl) {
          aiModelEl.textContent = 'Model: ' + ev.data.model;
          return;
        }
        if (ev.data.type === 'vux-ai-ready') {
          if (aiLoadingEl) aiLoadingEl.classList.remove('open');
          injectAiFrameSkin();
        }
      });

      function resolveScramUrlViaBridge(targetUrl, optionalWispUrl) {
        return new Promise(function (resolve) {
          var proxyFrame = document.getElementById('valbrowse-proxy-frame');
          var reqId = 'aireq_' + (aiRequestSeq++);
          var timer = setTimeout(function () {
            delete pendingScramResolvers[reqId];
            resolve({ ok: false, encodedUrl: CFG.origin + '/scram/' + encodeURIComponent(targetUrl), targetUrl: targetUrl, wispUrl: optionalWispUrl || CFG.defaultWisp });
          }, 15000);
          pendingScramResolvers[reqId] = function (data) {
            clearTimeout(timer);
            resolve(data);
          };
          try {
            if (proxyFrame && proxyFrame.contentWindow) {
              proxyFrame.contentWindow.postMessage({
                type: 'valem-resolve-scram-url',
                requestId: reqId,
                targetUrl: targetUrl,
                wispUrl: optionalWispUrl || ''
              }, '*');
            } else {
              clearTimeout(timer);
              delete pendingScramResolvers[reqId];
              resolve({ ok: false, encodedUrl: CFG.origin + '/scram/' + encodeURIComponent(targetUrl), targetUrl: targetUrl, wispUrl: optionalWispUrl || CFG.defaultWisp });
            }
          } catch (_e) {
            clearTimeout(timer);
            delete pendingScramResolvers[reqId];
            resolve({ ok: false, encodedUrl: CFG.origin + '/scram/' + encodeURIComponent(targetUrl), targetUrl: targetUrl, wispUrl: optionalWispUrl || CFG.defaultWisp });
          }
        });
      }

      function getCurrentVuxThemeTokens() {
        var cs = getComputedStyle(document.documentElement);
        return {
          bg: cs.getPropertyValue('--bg').trim() || '#000000',
          bgSec: cs.getPropertyValue('--surface-2').trim() || '#121212',
          surface: cs.getPropertyValue('--surface').trim() || '#0a0a0a',
          text: cs.getPropertyValue('--text').trim() || '#ffffff',
          muted: cs.getPropertyValue('--muted').trim() || '#9ca3af',
          border: cs.getPropertyValue('--border').trim() || '#1f1f1f',
          primary: cs.getPropertyValue('--accent').trim() || '#ffffff',
          font: cs.getPropertyValue('--font-ui').trim() || "'Plus Jakarta Sans', system-ui, sans-serif",
          light: document.documentElement.getAttribute('data-light') === '1' ? '1' : '0'
        };
      }

      function injectAiFrameSkin() {
        try {
          if (aiFrameEl && aiFrameEl.contentWindow) {
            var tokens = getCurrentVuxThemeTokens();
            aiFrameEl.contentWindow.postMessage(Object.assign({ type: 'vux-ai-skin' }, tokens), '*');
          }
        } catch (_e) {}
      }

      function loadVuxAi(forceReload) {
        var targetUrl = CFG.vuxAiTargetUrl || 'https://duck.ai';
        var renderWisp = CFG.renderWispUrl || 'wss://my-wisp-server-ocnq.onrender.com/wisp/';
        if (aiLoadingEl) aiLoadingEl.classList.add('open');
        if (aiLoadingMsgEl) aiLoadingMsgEl.textContent = forceReload
          ? 'Starting fresh Vux.ai session via Wisp...'
          : 'Connecting Vux.ai via Scramjet v2 & Wisp...';
        if (aiStatusEl) aiStatusEl.textContent = 'Connecting Render Wisp...';

        var tokens = getCurrentVuxThemeTokens();
        var q = [
          'embed=ai',
          'url=' + encodeURIComponent(targetUrl),
          'wisp=' + encodeURIComponent(renderWisp),
          'bg=' + encodeURIComponent(tokens.bg),
          'bgSec=' + encodeURIComponent(tokens.bgSec),
          'surface=' + encodeURIComponent(tokens.surface),
          'text=' + encodeURIComponent(tokens.text),
          'muted=' + encodeURIComponent(tokens.muted),
          'border=' + encodeURIComponent(tokens.border),
          'primary=' + encodeURIComponent(tokens.primary),
          'font=' + encodeURIComponent(tokens.font),
          'light=' + encodeURIComponent(tokens.light)
        ];
        if (forceReload) q.push('_vux=' + Date.now());
        var embedUrl = CFG.origin + '/scramjet-browser.html?' + q.join('&');

        if (aiFrameEl) {
          aiFrameEl.onload = function () {
            injectAiFrameSkin();
          };
          aiFrameEl.src = embedUrl;
          setTimeout(function () {
            if (aiLoadingEl) aiLoadingEl.classList.remove('open');
            injectAiFrameSkin();
          }, 9000);
        }
      }

      function startNewAiChat() {
        try {
          if (aiFrameEl && aiFrameEl.contentWindow && aiFrameEl.getAttribute('src')) {
            aiFrameEl.contentWindow.postMessage({ type: 'vux-ai-newchat' }, '*');
            showToast('Started new Vux.ai conversation.');
            return;
          }
        } catch (_e) {}
        loadVuxAi(true);
      }

      var aiDismissBtn = document.getElementById('ai-panel-dismiss-load');
      if (aiDismissBtn && aiLoadingEl) {
        aiDismissBtn.addEventListener('click', function () {
          aiLoadingEl.classList.remove('open');
        });
      }

      var aiNewChatBtn = document.getElementById('ai-panel-newchat');
      if (aiNewChatBtn) {
        aiNewChatBtn.addEventListener('click', startNewAiChat);
      }

      var aiReloadBtn = document.getElementById('ai-panel-reload');
      if (aiReloadBtn) {
        aiReloadBtn.addEventListener('click', function () {
          loadVuxAi(true);
        });
      }

      var aiOpenTabBtn = document.getElementById('ai-panel-open-tab');
      if (aiOpenTabBtn) {
        aiOpenTabBtn.addEventListener('click', function () {
          openInValBrowse(CFG.vuxAiTargetUrl || 'https://duck.ai');
        });
      }

      var aiFsBtn = document.getElementById('ai-panel-fs');
      if (aiFsBtn) {
        aiFsBtn.addEventListener('click', function () {
          var st = document.getElementById('ai-panel-stage');
          if (!st) return;
          if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
          else if (st.requestFullscreen) st.requestFullscreen().catch(function () {});
        });
      }

      /* ---------------- CUSTOMIZATION STUDIO STATE & ENGINES ---------------- */
      var settingsModal = document.getElementById('settings-modal');
      var activePresetCat = 'All';
      var presetSearchQuery = '';
      var activePresetId = safeLSGet('valbrowse_color_preset') || 'liquid-glass';

      var activeAnimCat = 'All';
      var animSearchQuery = '';
      var activeDynCat = 'All';
      var dynSearchQuery = '';
      var activeFontCat = 'All';
      var fontSearchQuery = '';
      var fontPreviewSample = 'The quick brown fox jumps — 12345';
      var layoutSearchQuery = '';

      var activeGoogleFontKey = '';

      function buildGoogleFontHref(fontFamily) {
        var clean = String(fontFamily || '').replace(/['"]/g, '').trim();
        return 'https://fonts.googleapis.com/css2?family=' + encodeURIComponent(clean).replace(/%20/g, '+') + ':wght@400;600;700&display=swap';
      }

      function ensureGoogleFontLoaded(fontFamily) {
        var clean = String(fontFamily || '').replace(/['"]/g, '').trim();
        var link = document.getElementById('vux-active-google-font');
        if (!clean) {
          activeGoogleFontKey = '';
          if (link && link.parentNode) link.parentNode.removeChild(link);
          return;
        }
        if (activeGoogleFontKey === clean && link) return;
        activeGoogleFontKey = clean;
        try {
          if (!link) {
            link = document.createElement('link');
            link.id = 'vux-active-google-font';
            link.rel = 'stylesheet';
            document.head.appendChild(link);
          }
          link.href = buildGoogleFontHref(clean);
        } catch (_e) {}
      }

      function getContrastInk(hex) {
        var clean = String(hex || '').replace('#', '');
        if (!/^[0-9a-f]{6}$/i.test(clean)) return '#09090b';
        var toLin = function (v) {
          var s = v / 255;
          return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
        };
        var r = parseInt(clean.slice(0, 2), 16);
        var g = parseInt(clean.slice(2, 4), 16);
        var b = parseInt(clean.slice(4, 6), 16);
        var lum = 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
        return lum > 0.24 ? '#09090b' : '#ffffff';
      }

      function applyColorPreset(presetId) {
        activePresetId = presetId || 'liquid-glass';
        safeLSSet('valbrowse_color_preset', activePresetId);

        var root = document.documentElement;
        root.setAttribute('data-theme-preset', activePresetId);
        if (document.body) document.body.setAttribute('data-theme-preset', activePresetId);

        var p = null;
        for (var i = 0; i < CFG.themePresets.length; i++) {
          if (CFG.themePresets[i].id === activePresetId) { p = CFG.themePresets[i]; break; }
        }

        var tokens;
        if (!p) {
          tokens = {
            bg: '#060913',
            bgSec: '#0d1424',
            surface: '#0d1424',
            surface2: '#121b30',
            text: '#f8fafc',
            muted: '#94a3b8',
            accent: '#e2e8f0',
            border: '#2d3b59',
            isLight: false
          };
        } else {
          tokens = {
            bg: p.bgPrimary,
            bgSec: p.bgSecondary,
            surface: p.bgCard,
            surface2: p.bgSecondary,
            text: p.textPrimary,
            muted: p.textMuted,
            accent: p.accent,
            border: p.border,
            isLight: Boolean(p.isLight)
          };
        }

        root.style.setProperty('--bg', tokens.bg);
        root.style.setProperty('--rail', tokens.bgSec);
        root.style.setProperty('--surface', tokens.surface);
        root.style.setProperty('--surface-2', tokens.surface2);
        root.style.setProperty('--text', tokens.text);
        root.style.setProperty('--muted', tokens.muted);
        root.style.setProperty('--accent', tokens.accent);
        root.style.setProperty('--accent-hover', tokens.accent);
        root.style.setProperty('--accent-text', getContrastInk(tokens.accent));
        root.style.setProperty('--accent-soft', 'color-mix(in srgb, ' + tokens.accent + ' 16%, transparent)');
        root.style.setProperty('--border', tokens.border);
        root.style.setProperty('--border-strong', tokens.accent);

        var frame = document.getElementById('valbrowse-proxy-frame');
        if (frame && frame.contentWindow) {
          try {
            frame.contentWindow.postMessage({
              type: 'scramjet-theme',
              presetId: activePresetId,
              bg: tokens.bg,
              bgSec: tokens.bgSec,
              surface: tokens.surface,
              text: tokens.text,
              muted: tokens.muted,
              border: tokens.border,
              primary: tokens.accent,
              light: tokens.isLight ? '1' : '0'
            }, '*');
          } catch (_e) {}
        }

        if (settingsModal && settingsModal.classList.contains('open')) {
          renderColorPresetsGrid();
        }
        if (typeof injectAiFrameSkin === 'function') injectAiFrameSkin();
      }

      function renderColorPresetsGrid() {
        var grid = document.getElementById('color-presets-grid');
        var shownEl = document.getElementById('themes-count-shown');
        if (!grid) return;
        grid.innerHTML = '';
        var q = String(presetSearchQuery || '').trim().toLowerCase();
        var filtered = CFG.themePresets.filter(function (t) {
          var matchCat = activePresetCat === 'All' || t.studioCategory === activePresetCat || t.category === activePresetCat;
          var matchQ = !q || t.name.toLowerCase().indexOf(q) !== -1 || String(t.studioCategory || t.category).toLowerCase().indexOf(q) !== -1;
          return matchCat && matchQ;
        });
        if (shownEl) shownEl.textContent = String(filtered.length);
        if (filtered.length === 0) {
          var empty = document.createElement('div');
          empty.className = 'sub';
          empty.style.gridColumn = '1 / -1';
          empty.textContent = 'No themes matching "' + presetSearchQuery + '"';
          grid.appendChild(empty);
          return;
        }
        filtered.forEach(function (t) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'preset-item' + (t.id === activePresetId ? ' active' : '');
          b.setAttribute('data-preset-id', t.id);

          var sw = document.createElement('span');
          sw.className = 'preset-swatches';
          var d1 = document.createElement('span');
          d1.className = 'preset-dot';
          d1.style.background = t.bgPrimary;
          var d2 = document.createElement('span');
          d2.className = 'preset-dot';
          d2.style.background = t.bgCard;
          var d3 = document.createElement('span');
          d3.className = 'preset-dot';
          d3.style.background = t.accent;
          sw.appendChild(d1);
          sw.appendChild(d2);
          sw.appendChild(d3);

          var nm = document.createElement('span');
          nm.style.cssText = 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
          nm.textContent = t.name;

          b.appendChild(sw);
          b.appendChild(nm);
          b.addEventListener('click', function () {
            applyColorPreset(t.id);
          });
          grid.appendChild(b);
        });
      }

      document.querySelectorAll('#preset-cat-pills .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activePresetCat = btn.getAttribute('data-pcat') || 'All';
          document.querySelectorAll('#preset-cat-pills .pill-btn').forEach(function (b) {
            b.classList.toggle('active', b === btn);
          });
          renderColorPresetsGrid();
        });
      });

      var presetSearchEl = document.getElementById('preset-search');
      if (presetSearchEl) {
        presetSearchEl.addEventListener('input', function () {
          presetSearchQuery = presetSearchEl.value || '';
          renderColorPresetsGrid();
        });
      }

      var presetRandomEl = document.getElementById('btn-preset-random');
      if (presetRandomEl) {
        presetRandomEl.addEventListener('click', function () {
          var pool = CFG.themePresets.filter(function (t) { return t.id !== activePresetId; });
          if (!pool.length) return;
          var pick = pool[Math.floor(Math.random() * pool.length)];
          applyColorPreset(pick.id);
          var activeBtn = document.querySelector('#color-presets-grid .preset-item.active');
          if (activeBtn && activeBtn.scrollIntoView) {
            activeBtn.scrollIntoView({ block: 'nearest' });
          }
        });
      }

      document.getElementById('btn-preset-reset-coral').addEventListener('click', function () {
        applyColorPreset('liquid-glass');
      });
      var amoledPresetBtn = document.getElementById('btn-preset-amoled');
      if (amoledPresetBtn) {
        amoledPresetBtn.addEventListener('click', function () {
          applyColorPreset('amoled-black');
        });
      }

      document.getElementById('valbrowse-proxy-frame').addEventListener('load', function () {
        applyColorPreset(activePresetId);
        applyCustomSettings(customSettings);
        if (typeof broadcastAudioState === 'function') broadcastAudioState();
        if (typeof broadcastProxyExtensions === 'function') broadcastProxyExtensions();
      });

      /* ---------------- CUSTOM SETTINGS STATE (BG FX, COLOR SHIFTS, FONTS, LAYOUTS) ---------------- */
      var DEFAULT_CUSTOM_SETTINGS = {
        uiShell: 'vux-amoled',
        randomizeShellOnLaunch: false,
        homeLayout: 'split',
        navPosition: 'left',
        density: 'cozy',
        layoutPresetId: 'left-collapsible-default',
        bgStyle: 'aurora',
        animatedBgId: 'abg-particle-nebula-1',
        animBgSpeed: 1,
        animBgOpacity: 0.72,
        wallpaperOpacity: 0.55,
        dynamicBgId: 'off',
        dynBgSpeed: 1,
        dynBgOpacity: 0.72,
        fontFamily: '',
        uiRadius: 12,
        glowStrength: 1,
        glassBlur: 24,
        fontScale: 1,
        showClock: true,
        showShortcuts: true,
        reducedMotion: false,
        perfMode: 'normal',
        ultraLowEnd: false,
        liteMode: false,
        autoSleepTabs: false,
        cursorTrail: 'glow',
        customCss: '',
        autoCloakOnSwitch: false,
        autoCloakPreset: 'classroom',
        panicUrl: CFG.panicUrl
      };

      var customSettings = Object.assign({}, DEFAULT_CUSTOM_SETTINGS);
      try {
        var rawCustomSaved = safeLSGet('valem_custom_settings');
        if (rawCustomSaved) {
          customSettings = Object.assign({}, DEFAULT_CUSTOM_SETTINGS, JSON.parse(rawCustomSaved));
        }
        var savedUiShell = safeLSGet('vux_ui_shell_id');
        if (savedUiShell) customSettings.uiShell = savedUiShell;
        if (safeLSGet('vux_random_shell_on_launch') === '1') customSettings.randomizeShellOnLaunch = true;
        var savedPerfOverride = safeLSGet('vux_lite_mode_override');
        if (savedPerfOverride === 'ultra-low-end') {
          customSettings.perfMode = 'ultra-low-end';
          customSettings.ultraLowEnd = true;
          customSettings.liteMode = true;
        } else if (savedPerfOverride === '1' || savedPerfOverride === 'lite') {
          customSettings.perfMode = 'lite';
          customSettings.ultraLowEnd = false;
          customSettings.liteMode = true;
        } else if (savedPerfOverride === '0' || savedPerfOverride === 'normal') {
          customSettings.perfMode = 'normal';
          customSettings.ultraLowEnd = false;
          customSettings.liteMode = false;
        } else if (customSettings.ultraLowEnd || customSettings.perfMode === 'ultra-low-end') {
          customSettings.perfMode = 'ultra-low-end';
          customSettings.ultraLowEnd = true;
          customSettings.liteMode = true;
        } else if (customSettings.liteMode) {
          customSettings.perfMode = 'lite';
          customSettings.ultraLowEnd = false;
        }
      } catch (_e) {}

      function detectLowEndDeviceSignals() {
        var reasons = [];
        var ultra = false;
        try {
          if (typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency > 0) {
            if (navigator.hardwareConcurrency <= 2) {
              ultra = true;
              reasons.push('ultra-cpu-cores<=' + navigator.hardwareConcurrency);
            } else if (navigator.hardwareConcurrency <= 4) {
              reasons.push('cpu-cores<=' + navigator.hardwareConcurrency);
            }
          }
          if (typeof navigator.deviceMemory === 'number' && navigator.deviceMemory > 0) {
            if (navigator.deviceMemory <= 2) {
              ultra = true;
              reasons.push('ultra-ram<=' + navigator.deviceMemory + 'gb');
            } else if (navigator.deviceMemory <= 4) {
              reasons.push('ram<=' + navigator.deviceMemory + 'gb');
            }
          }
          if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            reasons.push('reduced-motion');
          }
          if (/CrOS/i.test(navigator.userAgent || '')) {
            reasons.push('chromeos');
          }
        } catch (_e) {}
        return {
          tier: ultra ? 'ultra-low-end' : (reasons.length > 0 ? 'lite' : 'normal'),
          reasons: reasons
        };
      }

      var liteNoticePill = document.getElementById('vux-lite-pill');
      var liteNoticeText = document.getElementById('vux-lite-pill-text');
      function showLiteNoticePill(show, tierMode) {
        if (!liteNoticePill) return;
        if (liteNoticeText) {
          liteNoticeText.textContent = tierMode === 'ultra-low-end'
            ? 'Extra Low-End / Potato Mode Auto-Enabled for Maximum Speed (Change in Settings)'
            : 'Lite Mode Auto-Enabled for Smooth Performance (Change in Settings)';
        }
        liteNoticePill.classList.toggle('open', Boolean(show));
      }
      var litePillSettingsBtn = document.getElementById('btn-lite-pill-settings');
      var litePillDismissBtn = document.getElementById('btn-lite-pill-dismiss');
      if (litePillSettingsBtn) {
        litePillSettingsBtn.addEventListener('click', function () {
          showLiteNoticePill(false);
          openStudioModal('layout');
        });
      }
      if (litePillDismissBtn) {
        litePillDismissBtn.addEventListener('click', function () {
          showLiteNoticePill(false);
          safeSSSet('vux_lite_notice_dismissed', '1');
        });
      }

      function enableAutoLiteMode(reasonTag, tierMode) {
        if (safeLSGet('vux_lite_mode_override') !== null) return;
        var nextTier = tierMode === 'ultra-low-end' ? 'ultra-low-end' : 'lite';
        customSettings.perfMode = nextTier;
        customSettings.ultraLowEnd = nextTier === 'ultra-low-end';
        customSettings.liteMode = true;
        customSettings.glassBlur = 0;
        customSettings.cursorTrail = 'off';
        customSettings.animatedBgId = 'off';
        customSettings.dynamicBgId = 'off';
        customSettings.autoSleepTabs = true;
        if (nextTier === 'ultra-low-end') {
          customSettings.reducedMotion = true;
          customSettings.fontFamily = '';
        }
        if (typeof applyCustomSettings === 'function') applyCustomSettings(customSettings);
        if (safeSSGet('vux_lite_notice_dismissed') !== '1') {
          showLiteNoticePill(true, nextTier);
        }
        try { document.body.setAttribute('data-lite-reason', String(reasonTag || 'auto')); } catch (_e) {}
      }

      if (safeLSGet('vux_lite_mode_override') === null) {
        var hwDetect = detectLowEndDeviceSignals();
        if (hwDetect.tier !== 'normal') {
          var isAutoUltra = hwDetect.tier === 'ultra-low-end';
          customSettings.perfMode = hwDetect.tier;
          customSettings.ultraLowEnd = isAutoUltra;
          customSettings.liteMode = true;
          customSettings.glassBlur = 0;
          customSettings.cursorTrail = 'off';
          customSettings.animatedBgId = 'off';
          customSettings.dynamicBgId = 'off';
          customSettings.autoSleepTabs = true;
          if (isAutoUltra) {
            customSettings.reducedMotion = true;
            customSettings.fontFamily = '';
          }
          if (safeSSGet('vux_lite_notice_dismissed') !== '1') {
            setTimeout(function () { showLiteNoticePill(true, hwDetect.tier); }, 350);
          }
        } else if (typeof requestAnimationFrame === 'function') {
          setTimeout(function runStartupFpsBenchmark() {
            if (safeLSGet('vux_lite_mode_override') !== null || customSettings.liteMode || document.hidden) return;
            var benchStart = performance.now();
            var benchFrames = 0;
            function step(now) {
              if (safeLSGet('vux_lite_mode_override') !== null || customSettings.liteMode || document.hidden) return;
              benchFrames += 1;
              var elapsed = now - benchStart;
              if (elapsed >= 2000) {
                var avgFps = (benchFrames * 1000) / Math.max(1, elapsed);
                if (benchFrames >= 5 && avgFps < 35) {
                  enableAutoLiteMode('fps<35', 'lite');
                }
                return;
              }
              requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
          }, 1700);
        }
      }

      /* ---------------- ANIMATED CANVAS BACKGROUND ENGINE (100 PRESETS) ---------------- */
      var bgCanvasEl = document.getElementById('vb-bg-canvas');
      var bgCtx = bgCanvasEl ? bgCanvasEl.getContext('2d') : null;
      var animBgRafId = 0;
      var animLastTs = 0;
      var animPhase = 0;
      var animParticles = [];

      function unmountBgCanvas() {
        var existing = document.getElementById('vb-bg-canvas');
        if (existing && existing.parentNode) {
          existing.parentNode.removeChild(existing);
        }
        bgCanvasEl = null;
        bgCtx = null;
      }

      function ensureBgCanvasMounted() {
        var existing = document.getElementById('vb-bg-canvas');
        if (existing) {
          bgCanvasEl = existing;
          if (!bgCtx && typeof existing.getContext === 'function') bgCtx = existing.getContext('2d');
          return;
        }
        if (customSettings && customSettings.ultraLowEnd) return;
        var created = document.createElement('canvas');
        created.className = 'vb-bg-canvas';
        created.id = 'vb-bg-canvas';
        created.setAttribute('aria-hidden', 'true');
        var cursorRef = document.getElementById('vux-cursor-canvas');
        if (cursorRef && cursorRef.parentNode) {
          cursorRef.parentNode.insertBefore(created, cursorRef);
        } else if (document.body.firstChild) {
          document.body.insertBefore(created, document.body.firstChild);
        } else {
          document.body.appendChild(created);
        }
        bgCanvasEl = created;
        bgCtx = created.getContext('2d');
      }
      for (var pi = 0; pi < 56; pi++) {
        animParticles.push({
          x: Math.random(),
          y: Math.random(),
          vx: (Math.random() - 0.5) * 0.0014,
          vy: (Math.random() - 0.5) * 0.0014,
          r: 1.2 + Math.random() * 2.4,
          phase: Math.random() * Math.PI * 2
        });
      }

      function findAnimPreset(id) {
        if (!id || id === 'off') return null;
        var normId = id === 'anim-particle-nebula-1' ? 'abg-particle-nebula-1' : id;
        for (var i = 0; i < CFG.animatedBgPresets.length; i++) {
          if (CFG.animatedBgPresets[i].id === normId) return CFG.animatedBgPresets[i];
        }
        return null;
      }

      function resizeBgCanvas() {
        if (!bgCanvasEl) return;
        var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        var w = Math.max(1, Math.floor(window.innerWidth * dpr));
        var h = Math.max(1, Math.floor(window.innerHeight * dpr));
        if (bgCanvasEl.width !== w || bgCanvasEl.height !== h) {
          bgCanvasEl.width = w;
          bgCanvasEl.height = h;
        }
      }
      window.addEventListener('resize', resizeBgCanvas);

      function isBackgroundCanvasBusy() {
        if (document.hidden || document.visibilityState === 'hidden') return true;
        var modOv = document.getElementById('module-overlay');
        if (modOv && modOv.classList.contains('open')) return true;
        var movOv = document.getElementById('movie-overlay');
        if (movOv && movOv.classList.contains('open')) return true;
        if (retroGameRunning && isViewVisible('retro')) return true;
        if (isViewVisible('ai')) return true;
        if (isViewVisible('browser') && activeProxyTabInBrowser) return true;
        return false;
      }

      function drawAnimatedBgFrame(ts) {
        animBgRafId = 0;
        var preset = findAnimPreset(customSettings.animatedBgId);
        if (!preset || customSettings.reducedMotion || isBackgroundCanvasBusy() || !bgCtx || !bgCanvasEl) {
          return;
        }
        resizeBgCanvas();
        var w = bgCanvasEl.width;
        var h = bgCanvasEl.height;
        var dt = animLastTs ? Math.min(0.06, (ts - animLastTs) / 1000) : 0.016;
        animLastTs = ts;
        var speed = (preset.speedMul || 1) * (customSettings.animBgSpeed || 1);
        animPhase += dt * speed;

        var accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#ffffff';
        bgCtx.clearRect(0, 0, w, h);

        var algo = preset.algo;
        var hueBase = (preset.hueOffset + animPhase * 14) % 360;
        var count = Math.max(8, Math.round(28 * (preset.density || 1)));

        if (algo === 'waves' || algo === 'minimal' || algo === 'flow') {
          var layers = algo === 'minimal' ? 4 : Math.min(9, Math.max(4, Math.round(preset.paramA || 5)));
          for (var li = 0; li < layers; li++) {
            bgCtx.beginPath();
            var yBase = h * (0.18 + (li / Math.max(1, layers - 1)) * 0.64);
            var amp = (algo === 'minimal' ? 18 : 34) * (preset.density || 1);
            bgCtx.strokeStyle = li % 2 === 0 ? accent : ('hsla(' + ((hueBase + li * 28) % 360) + ', 82%, 64%, 0.55)');
            bgCtx.lineWidth = algo === 'flow' ? 2.6 : 1.7;
            bgCtx.globalAlpha = algo === 'minimal' ? 0.35 : 0.52;
            for (var x = 0; x <= w; x += 24) {
              var nx = x / w;
              var y = yBase + Math.sin(nx * (4 + li * 0.45) + animPhase * (1 + li * 0.12)) * amp +
                Math.cos(nx * 2.5 - animPhase * 0.8 + li) * (amp * 0.4);
              if (x === 0) bgCtx.moveTo(x, y);
              else bgCtx.lineTo(x, y);
            }
            bgCtx.stroke();
          }
          bgCtx.globalAlpha = 1;
        } else if (algo === 'sacred' || algo === 'rings' || algo === 'tunnel') {
          var cx = w * 0.5;
          var cy = h * 0.5;
          var maxR = Math.min(w, h) * 0.44;
          var ringCount = algo === 'tunnel' ? 12 : Math.min(10, Math.max(4, Math.round(preset.paramA || 6)));
          for (var ri = 0; ri < ringCount; ri++) {
            var prog = ((ri / ringCount) + (algo === 'tunnel' ? (animPhase * 0.18) : 0)) % 1;
            var r = algo === 'tunnel' ? (prog * maxR) : (maxR * (0.2 + (ri / ringCount) * 0.78));
            var rot = animPhase * (ri % 2 === 0 ? 0.32 : -0.25);
            bgCtx.save();
            bgCtx.translate(cx, cy);
            bgCtx.rotate(rot);
            bgCtx.strokeStyle = ri % 2 === 0 ? accent : ('hsla(' + ((hueBase + ri * 32) % 360) + ', 85%, 65%, 0.55)');
            bgCtx.lineWidth = 1.4;
            bgCtx.globalAlpha = algo === 'tunnel' ? (1 - prog) * 0.72 : 0.45;
            if (algo === 'sacred') {
              var petals = Math.max(5, Math.round(preset.paramA || 6));
              for (var pt = 0; pt < petals; pt++) {
                var ang = (pt / petals) * Math.PI * 2;
                bgCtx.beginPath();
                bgCtx.arc(Math.cos(ang) * r * 0.5, Math.sin(ang) * r * 0.5, r * 0.5, 0, Math.PI * 2);
                bgCtx.stroke();
              }
            } else {
              bgCtx.beginPath();
              bgCtx.arc(0, 0, r, 0, Math.PI * 2);
              bgCtx.stroke();
            }
            bgCtx.restore();
          }
          bgCtx.globalAlpha = 1;
        } else if (algo === 'matrix' || algo === 'cybergrid') {
          if (algo === 'matrix') {
            var cols = Math.min(44, Math.max(16, count));
            var colW = w / cols;
            bgCtx.font = Math.max(11, Math.round(colW * 0.45)) + 'px monospace';
            for (var mc = 0; mc < cols; mc++) {
              var dropY = ((animPhase * 120 * (0.7 + (mc % 5) * 0.18) + mc * 67) % (h + 160)) - 80;
              bgCtx.fillStyle = mc % 3 === 0 ? accent : ('hsla(' + ((hueBase + mc * 6) % 360) + ', 88%, 62%, 0.65)');
              for (var trail = 0; trail < 6; trail++) {
                bgCtx.globalAlpha = Math.max(0.08, 0.72 - trail * 0.11);
                var ch = String.fromCharCode(48 + ((mc + trail + Math.floor(animPhase * 8)) % 42));
                bgCtx.fillText(ch, mc * colW + 4, dropY - trail * 18);
              }
            }
            bgCtx.globalAlpha = 1;
          } else {
            var horizon = h * 0.48;
            bgCtx.strokeStyle = accent;
            bgCtx.lineWidth = 1.2;
            bgCtx.globalAlpha = 0.42;
            for (var gx = -8; gx <= 8; gx++) {
              bgCtx.beginPath();
              bgCtx.moveTo(w * 0.5 + gx * (w * 0.03), horizon);
              bgCtx.lineTo(w * 0.5 + gx * (w * 0.16), h);
              bgCtx.stroke();
            }
            for (var gy = 0; gy < 10; gy++) {
              var gp = ((gy / 10) + (animPhase * 0.28)) % 1;
              var py = horizon + Math.pow(gp, 1.8) * (h - horizon);
              bgCtx.beginPath();
              bgCtx.moveTo(0, py);
              bgCtx.lineTo(w, py);
              bgCtx.stroke();
            }
            bgCtx.globalAlpha = 1;
          }
        } else if (algo === 'liquid' || algo === 'caustics') {
          var blobs = Math.min(7, Math.max(3, Math.round(preset.paramA || 4)));
          for (var bi = 0; bi < blobs; bi++) {
            var bx = w * (0.5 + 0.34 * Math.sin(animPhase * 0.55 + bi * 1.9));
            var by = h * (0.5 + 0.34 * Math.cos(animPhase * 0.42 + bi * 2.3));
            var br = Math.min(w, h) * (0.24 + 0.08 * Math.sin(animPhase + bi));
            var grad = bgCtx.createRadialGradient(bx, by, 10, bx, by, br);
            grad.addColorStop(0, 'hsla(' + ((hueBase + bi * 48) % 360) + ', 84%, 60%, 0.44)');
            grad.addColorStop(1, 'hsla(' + ((hueBase + bi * 48) % 360) + ', 84%, 50%, 0)');
            bgCtx.fillStyle = grad;
            bgCtx.beginPath();
            bgCtx.arc(bx, by, br, 0, Math.PI * 2);
            bgCtx.fill();
          }
        } else {
          // nebula / constellation with soft cosmic blooms + glowing stardust
          if (algo === 'nebula') {
            for (var ni = 0; ni < 3; ni++) {
              var nx = w * (0.22 + ni * 0.28 + 0.08 * Math.sin(animPhase * 0.45 + ni * 1.7));
              var ny = h * (0.3 + (ni % 2) * 0.36 + 0.09 * Math.cos(animPhase * 0.38 + ni * 2.1));
              var nr = Math.min(w, h) * (0.32 + 0.06 * Math.sin(animPhase + ni));
              var nGrad = bgCtx.createRadialGradient(nx, ny, 8, nx, ny, nr);
              nGrad.addColorStop(0, 'hsla(' + ((hueBase + ni * 42) % 360) + ', 88%, 62%, 0.24)');
              nGrad.addColorStop(0.55, 'hsla(' + ((hueBase + ni * 42 + 24) % 360) + ', 82%, 52%, 0.09)');
              nGrad.addColorStop(1, 'hsla(' + ((hueBase + ni * 42) % 360) + ', 82%, 45%, 0)');
              bgCtx.fillStyle = nGrad;
              bgCtx.beginPath();
              bgCtx.arc(nx, ny, nr, 0, Math.PI * 2);
              bgCtx.fill();
            }
          }
          var nCount = Math.min(animParticles.length, customSettings.liteMode ? 18 : Math.max(24, count));
          for (var i1 = 0; i1 < nCount; i1++) {
            var p1 = animParticles[i1];
            p1.x = (p1.x + p1.vx * speed + 1) % 1;
            p1.y = (p1.y + p1.vy * speed + 1) % 1;
            var px1 = p1.x * w;
            var py1 = p1.y * h;
            var starR = p1.r * (0.95 + 0.35 * Math.sin(animPhase * 2 + p1.phase));
            var starColor = i1 % 4 === 0 ? accent : ('hsla(' + ((hueBase + i1 * 9) % 360) + ', 88%, 74%, 0.88)');

            if (i1 % 3 === 0) {
              bgCtx.fillStyle = i1 % 4 === 0 ? accent : ('hsla(' + ((hueBase + i1 * 9) % 360) + ', 88%, 72%, 0.22)');
              bgCtx.globalAlpha = 0.24;
              bgCtx.beginPath();
              bgCtx.arc(px1, py1, starR * 3.4, 0, Math.PI * 2);
              bgCtx.fill();
              bgCtx.globalAlpha = 1;
            }

            bgCtx.fillStyle = starColor;
            bgCtx.beginPath();
            bgCtx.arc(px1, py1, starR, 0, Math.PI * 2);
            bgCtx.fill();

            if (algo === 'constellation') {
              for (var i2 = i1 + 1; i2 < nCount; i2++) {
                var p2 = animParticles[i2];
                var dx = (p2.x - p1.x) * w;
                var dy = (p2.y - p1.y) * h;
                var dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 155) {
                  bgCtx.strokeStyle = 'hsla(' + hueBase + ', 82%, 70%, ' + ((1 - dist / 155) * 0.34).toFixed(3) + ')';
                  bgCtx.lineWidth = 1;
                  bgCtx.beginPath();
                  bgCtx.moveTo(px1, py1);
                  bgCtx.lineTo(p2.x * w, p2.y * h);
                  bgCtx.stroke();
                }
              }
            }
          }
        }

        animBgRafId = requestAnimationFrame(drawAnimatedBgFrame);
      }

      function syncAnimatedBgEngine() {
        if (animBgRafId) {
          cancelAnimationFrame(animBgRafId);
          animBgRafId = 0;
        }
        if (customSettings && customSettings.ultraLowEnd) {
          document.body.setAttribute('data-bg-busy', '1');
          document.body.setAttribute('data-anim-bg-on', '0');
          unmountBgCanvas();
          return;
        }
        ensureBgCanvasMounted();
        var preset = findAnimPreset(customSettings.animatedBgId);
        var busyNow = isBackgroundCanvasBusy();
        var active = Boolean(preset && !customSettings.reducedMotion && !busyNow);
        document.body.setAttribute('data-bg-busy', busyNow ? '1' : '0');
        document.body.setAttribute('data-anim-bg-on', active ? '1' : '0');
        document.documentElement.style.setProperty('--anim-bg-opacity', String(customSettings.animBgOpacity || 0.72));
        if (active) {
          animLastTs = 0;
          animBgRafId = requestAnimationFrame(drawAnimatedBgFrame);
        } else if (bgCtx && bgCanvasEl) {
          bgCtx.clearRect(0, 0, bgCanvasEl.width, bgCanvasEl.height);
        }
      }

      /* ---------------- DYNAMIC COLOR-CHANGING BACKGROUND ENGINE (100 PRESETS) ---------------- */
      var dynBgEl = document.getElementById('vb-dynamic-bg');
      var dynBgTimer = null;
      var dynPhase = 0;

      function findDynPreset(id) {
        if (!id || id === 'off') return null;
        for (var i = 0; i < CFG.dynamicColorBgPresets.length; i++) {
          if (CFG.dynamicColorBgPresets[i].id === id) return CFG.dynamicColorBgPresets[i];
        }
        return null;
      }

      function renderDynBgStep() {
        var preset = findDynPreset(customSettings.dynamicBgId);
        if (!preset || !dynBgEl || customSettings.reducedMotion || isBackgroundCanvasBusy()) return;
        dynPhase += 0.04 * (customSettings.dynBgSpeed || 1);
        var ang = Math.round((preset.angle + dynPhase * 28) % 360);
        var shiftPct = Math.round(50 + Math.sin(dynPhase) * 28);
        if (preset.mode === 'conic') {
          dynBgEl.style.background = 'conic-gradient(from ' + ang + 'deg at ' + shiftPct + '% 50%, ' + preset.colors[0] + ', ' + preset.colors[1] + ', ' + preset.colors[2] + ', ' + preset.colors[0] + ')';
        } else if (preset.mode === 'pulse') {
          dynBgEl.style.background = 'radial-gradient(circle at ' + shiftPct + '% ' + (100 - shiftPct) + '%, ' + preset.colors[1] + ' 0%, ' + preset.colors[2] + ' 42%, ' + preset.colors[0] + ' 100%)';
        } else {
          dynBgEl.style.background = 'linear-gradient(' + ang + 'deg, ' + preset.colors[0] + ' 0%, ' + preset.colors[1] + ' ' + shiftPct + '%, ' + preset.colors[2] + ' 100%)';
        }
      }

      function syncDynamicColorEngine() {
        if (dynBgTimer) {
          clearInterval(dynBgTimer);
          dynBgTimer = null;
        }
        if (customSettings && customSettings.ultraLowEnd) {
          document.body.setAttribute('data-dyn-bg-on', '0');
          if (dynBgEl) dynBgEl.style.background = '#000000';
          return;
        }
        var preset = findDynPreset(customSettings.dynamicBgId);
        var busyNow = isBackgroundCanvasBusy();
        var active = Boolean(preset && !busyNow);
        document.body.setAttribute('data-bg-busy', busyNow ? '1' : '0');
        document.body.setAttribute('data-dyn-bg-on', active ? '1' : '0');
        document.documentElement.style.setProperty('--dyn-bg-opacity', String(customSettings.dynBgOpacity || 0.72));
        if (active && dynBgEl) {
          renderDynBgStep();
          if (!customSettings.reducedMotion) {
            dynBgTimer = setInterval(renderDynBgStep, 80);
          }
        } else if (dynBgEl) {
          dynBgEl.style.background = 'none';
        }
      }

      function syncBackgroundActivityState() {
        syncAnimatedBgEngine();
        syncDynamicColorEngine();
      }

      var vuxFaviconEl = document.getElementById('vux-favicon');
      var VUX_DEFAULT_FAVICON = vuxFaviconEl ? (vuxFaviconEl.getAttribute('href') || '') : '';
      var AUTO_CLOAK_PRESETS = {
        classroom: {
          title: 'Home - Classroom',
          icon: CFG.classroomFavicon || 'https://ssl.gstatic.com/classroom/favicon.png'
        },
        docs: {
          title: 'Study Notes - Google Docs',
          icon: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#2563eb"/><rect x="8" y="9" width="16" height="3" rx="1.5" fill="#fff"/><rect x="8" y="15" width="16" height="3" rx="1.5" fill="#fff"/><rect x="8" y="21" width="11" height="3" rx="1.5" fill="#fff"/></svg>')
        },
        canvas: {
          title: 'Dashboard | Canvas',
          icon: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#e11d48"/><circle cx="16" cy="16" r="8" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 3"/></svg>')
        },
        khan: {
          title: 'Khan Academy | Free Online Courses',
          icon: 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#059669"/><path d="M16 6l8 5v9c0 4-3.5 6.8-8 8-4.5-1.2-8-4-8-8v-9l8-5z" fill="#fff"/></svg>')
        }
      };

      function applyAutoCloakState(hiddenNow) {
        var baseTitle = safeLSGet('valem_cloak_title') || 'Vux — Isolated Workspace';
        if (hiddenNow && customSettings && customSettings.autoCloakOnSwitch) {
          var preset = AUTO_CLOAK_PRESETS[customSettings.autoCloakPreset || 'classroom'] || AUTO_CLOAK_PRESETS.classroom;
          document.title = preset.title;
          if (vuxFaviconEl) vuxFaviconEl.setAttribute('href', preset.icon);
        } else {
          document.title = baseTitle;
          if (vuxFaviconEl && VUX_DEFAULT_FAVICON) vuxFaviconEl.setAttribute('href', VUX_DEFAULT_FAVICON);
        }
      }

      document.addEventListener('visibilitychange', function () {
        syncBackgroundActivityState();
        applyAutoCloakState(Boolean(document.hidden));
      });

      /* ---------------- STUDIO GRIDS RENDERERS ---------------- */
      function renderAnimBgGrid() {
        var grid = document.getElementById('animbg-grid');
        var countEl = document.getElementById('animbg-count-shown');
        if (!grid) return;
        grid.innerHTML = '';
        var q = animSearchQuery.trim().toLowerCase();
        var list = CFG.animatedBgPresets.filter(function (p) {
          var matchCat = activeAnimCat === 'All' || p.category === activeAnimCat;
          var matchQ = !q || p.name.toLowerCase().indexOf(q) !== -1 || p.category.toLowerCase().indexOf(q) !== -1 || p.algo.toLowerCase().indexOf(q) !== -1;
          return matchCat && matchQ;
        });
        if (countEl) countEl.textContent = String(list.length);
        list.forEach(function (p) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'studio-card-btn' + (customSettings.animatedBgId === p.id ? ' active' : '');
          b.setAttribute('data-animbg-id', p.id);
          b.innerHTML = '<div style="font-size:12px;font-weight:700;"></div><div class="sub" style="font-family:var(--font-mono);font-size:10px;"></div>';
          b.children[0].textContent = p.name;
          b.children[1].textContent = p.category + ' · ' + p.algo;
          b.onclick = function () {
            customSettings.animatedBgId = p.id;
            applyCustomSettings(customSettings);
            renderAnimBgGrid();
          };
          grid.appendChild(b);
        });
      }

      function renderDynBgGrid() {
        var grid = document.getElementById('dynbg-grid');
        var countEl = document.getElementById('dynbg-count-shown');
        if (!grid) return;
        grid.innerHTML = '';
        var q = dynSearchQuery.trim().toLowerCase();
        var list = CFG.dynamicColorBgPresets.filter(function (p) {
          var matchCat = activeDynCat === 'All' || p.category === activeDynCat;
          var matchQ = !q || p.name.toLowerCase().indexOf(q) !== -1 || p.category.toLowerCase().indexOf(q) !== -1;
          return matchCat && matchQ;
        });
        if (countEl) countEl.textContent = String(list.length);
        list.forEach(function (p) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'studio-card-btn' + (customSettings.dynamicBgId === p.id ? ' active' : '');
          b.setAttribute('data-dynbg-id', p.id);
          var bar = document.createElement('div');
          bar.className = 'dyn-swatch-bar';
          bar.style.background = 'linear-gradient(' + p.angle + 'deg, ' + p.colors[0] + ', ' + p.colors[1] + ', ' + p.colors[2] + ')';
          var nm = document.createElement('div');
          nm.style.cssText = 'font-size:12px;font-weight:700;margin-top:2px;';
          nm.textContent = p.name;
          var sub = document.createElement('div');
          sub.className = 'sub';
          sub.style.cssText = 'font-family:var(--font-mono);font-size:10px;';
          sub.textContent = p.category + ' · ' + p.mode;
          b.appendChild(bar);
          b.appendChild(nm);
          b.appendChild(sub);
          b.onclick = function () {
            customSettings.dynamicBgId = p.id;
            applyCustomSettings(customSettings);
            renderDynBgGrid();
          };
          grid.appendChild(b);
        });
      }

      function renderFontsGrid() {
        var grid = document.getElementById('fonts-grid');
        var countEl = document.getElementById('fonts-count-shown');
        if (!grid) return;
        grid.innerHTML = '';
        var q = fontSearchQuery.trim().toLowerCase();
        var list = CFG.fontLibrary.filter(function (f) {
          var matchCat = activeFontCat === 'All' || f.category === activeFontCat;
          var matchQ = !q || f.name.toLowerCase().indexOf(q) !== -1 || f.category.toLowerCase().indexOf(q) !== -1;
          return matchCat && matchQ;
        });
        if (countEl) countEl.textContent = String(list.length);
        list.forEach(function (f) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'studio-card-btn' + (customSettings.fontFamily === f.family ? ' active' : '');
          b.setAttribute('data-font-family', f.family);
          var nm = document.createElement('div');
          nm.style.cssText = 'font-size:12px;font-weight:700;';
          nm.textContent = f.name;
          var cat = document.createElement('div');
          cat.className = 'sub';
          cat.style.cssText = 'font-family:var(--font-mono);font-size:10px;';
          cat.textContent = f.category;
          var sample = document.createElement('div');
          sample.style.cssText = 'font-size:13px;color:var(--accent);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;width:100%;margin-top:2px;';
          sample.style.fontFamily = "'" + f.family + "', " + f.fallback;
          sample.textContent = fontPreviewSample || 'The quick brown fox jumps — 12345';
          b.appendChild(nm);
          b.appendChild(cat);
          b.appendChild(sample);
          b.onclick = function () {
            ensureGoogleFontLoaded(f.family);
            customSettings.fontFamily = f.family;
            applyCustomSettings(customSettings);
            renderFontsGrid();
          };
          grid.appendChild(b);
        });
      }

      function renderLayoutsGrid() {
        var grid = document.getElementById('layouts-grid');
        if (!grid) return;
        grid.innerHTML = '';
        var q = layoutSearchQuery.trim().toLowerCase();
        var list = CFG.layoutPresets.filter(function (lp) {
          return !q || lp.name.toLowerCase().indexOf(q) !== -1 || lp.description.toLowerCase().indexOf(q) !== -1 || lp.navPosition.indexOf(q) !== -1;
        });
        list.forEach(function (lp) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'studio-card-btn' + (customSettings.layoutPresetId === lp.id ? ' active' : '');
          b.setAttribute('data-layout-preset-id', lp.id);
          var nm = document.createElement('div');
          nm.style.cssText = 'font-size:12px;font-weight:700;';
          nm.textContent = lp.name;
          var meta = document.createElement('div');
          meta.className = 'eyebrow';
          meta.style.fontSize = '9px';
          meta.textContent = lp.navPosition.toUpperCase() + ' · ' + lp.homeLayout.toUpperCase() + ' · ' + lp.radius + 'px';
          var desc = document.createElement('div');
          desc.className = 'sub';
          desc.style.fontSize = '11px';
          desc.textContent = lp.description;
          b.appendChild(nm);
          b.appendChild(meta);
          b.appendChild(desc);
          b.onclick = function () {
            customSettings.layoutPresetId = lp.id;
            customSettings.navPosition = lp.navPosition;
            customSettings.homeLayout = lp.homeLayout;
            customSettings.uiRadius = lp.radius;
            customSettings.density = lp.density;
            applyRailMode(lp.railMode);
            applyCustomSettings(customSettings);
            renderLayoutsGrid();
          };
          grid.appendChild(b);
        });
      }

      function applyCustomSettings(next) {
        customSettings = Object.assign({}, DEFAULT_CUSTOM_SETTINGS, next || {});
        if (
          customSettings.homeLayout !== 'normal' &&
          customSettings.homeLayout !== 'side' &&
          customSettings.homeLayout !== 'minimal'
        ) {
          customSettings.homeLayout = 'split';
        }
        if (
          customSettings.navPosition !== 'right' &&
          customSettings.navPosition !== 'top' &&
          customSettings.navPosition !== 'dock' &&
          customSettings.navPosition !== 'zen'
        ) {
          customSettings.navPosition = 'left';
        }
        safeLSSet('valem_custom_settings', JSON.stringify(customSettings));
        safeLSSet('vux_ui_shell_id', customSettings.uiShell || 'vux-amoled');
        safeLSSet('vux_random_shell_on_launch', customSettings.randomizeShellOnLaunch ? '1' : '0');
        safeLSSet('valem_panic_url', customSettings.panicUrl || CFG.panicUrl);
        CFG.panicUrl = customSettings.panicUrl || 'https://classroom.google.com';

        var root = document.documentElement;
        var perfTier = customSettings.ultraLowEnd ? 'ultra-low-end' : (customSettings.liteMode ? 'lite' : 'normal');
        customSettings.perfMode = perfTier;
        customSettings.ultraLowEnd = perfTier === 'ultra-low-end';
        if (customSettings.ultraLowEnd) customSettings.liteMode = true;

        root.classList.toggle('ultra-low-end', Boolean(customSettings.ultraLowEnd));
        document.body.classList.toggle('ultra-low-end', Boolean(customSettings.ultraLowEnd));
        document.body.setAttribute('data-perf-mode', perfTier);
        document.body.setAttribute('data-ui-shell', customSettings.uiShell || 'vux-amoled');
        document.body.setAttribute('data-bg-style', customSettings.bgStyle || 'aurora');
        document.body.setAttribute('data-home-layout', customSettings.homeLayout || 'split');
        document.body.setAttribute('data-nav-pos', customSettings.navPosition || 'left');
        document.body.setAttribute('data-density', customSettings.density || 'cozy');
        document.body.setAttribute('data-reduced-motion', (customSettings.reducedMotion || customSettings.liteMode) ? '1' : '0');
        document.body.setAttribute('data-lite-mode', customSettings.liteMode ? '1' : '0');
        root.style.setProperty('--ui-radius', (customSettings.uiRadius || 12) + 'px');
        root.style.setProperty('--glow-strength', customSettings.ultraLowEnd ? '0' : String(typeof customSettings.glowStrength === 'number' ? customSettings.glowStrength : 1));
        root.style.setProperty('--glass-blur', (customSettings.liteMode ? 0 : (typeof customSettings.glassBlur === 'number' ? customSettings.glassBlur : 14)) + 'px');
        root.style.setProperty('--font-scale', String(customSettings.fontScale || 1));

        var fontSpec = '';
        if (customSettings.ultraLowEnd) {
          ensureGoogleFontLoaded('');
          var sysStack = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
          root.style.setProperty('--font-ui', sysStack);
          root.style.setProperty('--font-display', sysStack);
        } else if (customSettings.fontFamily) {
          ensureGoogleFontLoaded(customSettings.fontFamily);
          var cleanFam = String(customSettings.fontFamily).replace(/['"]/g, '');
          fontSpec = encodeURIComponent(cleanFam).replace(/%20/g, '+') + ':wght@400;600;700';
          var fontStack = "'" + cleanFam + "', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif";
          root.style.setProperty('--font-ui', fontStack);
          root.style.setProperty('--font-display', fontStack);
        } else {
          ensureGoogleFontLoaded('');
          root.style.setProperty('--font-ui', "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif");
          root.style.setProperty('--font-display', "'Outfit', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif");
        }

        document.querySelectorAll('#home-layout-pills .pill-btn').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-homelayout') === customSettings.homeLayout);
        });
        document.querySelectorAll('#perf-tier-pills .pill-btn').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-perftier') === perfTier);
        });
        document.querySelectorAll('#bg-style-pills .pill-btn').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-bgstyle') === customSettings.bgStyle);
        });
        document.querySelectorAll('#radius-pills .pill-btn').forEach(function (b) {
          b.classList.toggle('active', Number(b.getAttribute('data-radius')) === Number(customSettings.uiRadius));
        });
        document.querySelectorAll('#font-scale-pills .pill-btn[data-fscale]').forEach(function (b) {
          b.classList.toggle('active', Number(b.getAttribute('data-fscale')) === Number(customSettings.fontScale));
        });

        var glowRange = document.getElementById('custom-glow-range');
        var glowPctEl = document.getElementById('glow-pct-val');
        var pctVal = Math.round((typeof customSettings.glowStrength === 'number' ? customSettings.glowStrength : 1) * 100);
        if (glowRange) glowRange.value = String(pctVal);
        if (glowPctEl) glowPctEl.textContent = pctVal + '%';

        var animSpdEl = document.getElementById('animbg-speed-range');
        var animSpdVal = document.getElementById('animbg-speed-val');
        var animOpEl = document.getElementById('animbg-opacity-range');
        var animOpVal = document.getElementById('animbg-opacity-val');
        if (animSpdEl) animSpdEl.value = String(Math.round((customSettings.animBgSpeed || 1) * 100));
        if (animSpdVal) animSpdVal.textContent = Number(customSettings.animBgSpeed || 1).toFixed(1) + 'x';
        if (animOpEl) animOpEl.value = String(Math.round((customSettings.animBgOpacity || 0.72) * 100));
        if (animOpVal) animOpVal.textContent = Math.round((customSettings.animBgOpacity || 0.72) * 100) + '%';

        var dynSpdEl = document.getElementById('dynbg-speed-range');
        var dynSpdVal = document.getElementById('dynbg-speed-val');
        var dynOpEl = document.getElementById('dynbg-opacity-range');
        var dynOpVal = document.getElementById('dynbg-opacity-val');
        if (dynSpdEl) dynSpdEl.value = String(Math.round((customSettings.dynBgSpeed || 1) * 100));
        if (dynSpdVal) dynSpdVal.textContent = Number(customSettings.dynBgSpeed || 1).toFixed(1) + 'x';
        if (dynOpEl) dynOpEl.value = String(Math.round((customSettings.dynBgOpacity || 0.72) * 100));
        if (dynOpVal) dynOpVal.textContent = Math.round((customSettings.dynBgOpacity || 0.72) * 100) + '%';

        var blurBtn = document.getElementById('btn-toggle-blur');
        if (blurBtn) {
          var blurOn = Number(customSettings.glassBlur) > 0;
          blurBtn.classList.toggle('active', blurOn);
          blurBtn.textContent = 'Glass Blur: ' + (blurOn ? 'On' : 'Off');
        }
        var clockBtn = document.getElementById('btn-toggle-clock');
        if (clockBtn) {
          clockBtn.classList.toggle('active', Boolean(customSettings.showClock));
          clockBtn.textContent = 'Live Clock: ' + (customSettings.showClock ? 'On' : 'Off');
        }
        var scBtn = document.getElementById('btn-toggle-shortcuts');
        if (scBtn) {
          scBtn.classList.toggle('active', Boolean(customSettings.showShortcuts));
          scBtn.textContent = 'Launchpad: ' + (customSettings.showShortcuts ? 'On' : 'Off');
        }
        var motionBtn = document.getElementById('btn-toggle-motion');
        if (motionBtn) {
          motionBtn.classList.toggle('active', Boolean(customSettings.reducedMotion));
          motionBtn.textContent = 'Motion: ' + (customSettings.reducedMotion ? 'Reduced' : 'Smooth');
        }
        syncAutoSleepToggleUi();
        var panicSel = document.getElementById('panic-url-select');
        if (panicSel && customSettings.panicUrl) {
          panicSel.value = customSettings.panicUrl;
        }
        var autoCloakBtn = document.getElementById('btn-toggle-auto-cloak');
        if (autoCloakBtn) {
          var acOn = Boolean(customSettings.autoCloakOnSwitch);
          autoCloakBtn.classList.toggle('active', acOn);
          autoCloakBtn.textContent = 'Auto-Cloak: ' + (acOn ? 'On' : 'Off');
        }
        var autoCloakPresetSel = document.getElementById('auto-cloak-preset');
        if (autoCloakPresetSel && customSettings.autoCloakPreset) {
          autoCloakPresetSel.value = customSettings.autoCloakPreset;
        }

        var hasGlobalFx = Boolean(
          !customSettings.ultraLowEnd &&
          (hasWallpaperActive ||
          ((customSettings.animatedBgId !== 'off' || customSettings.dynamicBgId !== 'off') &&
          !customSettings.reducedMotion))
        );
        document.body.setAttribute('data-has-fx', hasGlobalFx ? '1' : '0');
        document.documentElement.style.setProperty('--wallpaper-opacity', String(Math.max(0.15, Math.min(1, Number(customSettings.wallpaperOpacity || 0.55)))));
        var wpOpRangeEl = document.getElementById('wallpaper-opacity-range');
        var wpOpValEl = document.getElementById('wallpaper-opacity-val');
        if (wpOpRangeEl) wpOpRangeEl.value = String(Math.round((Number(customSettings.wallpaperOpacity) || 0.55) * 100));
        if (wpOpValEl) wpOpValEl.textContent = Math.round((Number(customSettings.wallpaperOpacity) || 0.55) * 100) + '%';

        document.querySelectorAll('#cursor-trail-pills .pill-btn').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-cursortrail') === (customSettings.cursorTrail || 'glow'));
        });

        var userCssEl = document.getElementById('vux-user-custom-css');
        if (userCssEl) userCssEl.textContent = String(customSettings.customCss || '').slice(0, 1800);
        var customCssInput = document.getElementById('vux-custom-css-input');
        if (customCssInput && document.activeElement !== customCssInput) {
          customCssInput.value = String(customSettings.customCss || '');
        }

        syncAnimatedBgEngine();
        syncDynamicColorEngine();

        var frame = document.getElementById('valbrowse-proxy-frame');
        if (frame && frame.contentWindow) {
          try {
            frame.contentWindow.postMessage({
              type: 'valem-custom-settings',
              settings: Object.assign({}, customSettings, {
                fontSpec: fontSpec,
                hasGlobalFx: hasGlobalFx
              })
            }, '*');
          } catch (_e) {}
        }
        if (typeof injectAiFrameSkin === 'function') injectAiFrameSkin();
      }

      function activateSettingsTab(target) {
        document.querySelectorAll('#settings-tabs .pill-btn').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-stab') === target);
        });
        document.querySelectorAll('.settings-pane').forEach(function (pane) {
          pane.classList.toggle('active', pane.id === 'spane-' + target);
        });
        if (target === 'appearance') renderColorPresetsGrid();
        else if (target === 'uihub' && typeof renderUiHubGalleries === 'function') renderUiHubGalleries();
        else if (target === 'animbg') renderAnimBgGrid();
        else if (target === 'dynbg') renderDynBgGrid();
        else if (target === 'fonts') renderFontsGrid();
        else if (target === 'layout') renderLayoutsGrid();
        else if (target === 'scripts' && typeof renderUserscriptsList === 'function') {
          renderUserscriptsList();
          if (typeof refreshAdblockSwStats === 'function') refreshAdblockSwStats();
        }
      }

      function openStudioModal(initialTab) {
        activateSettingsTab(initialTab || 'appearance');
        settingsModal.classList.add('open');
      }

      document.querySelectorAll('#settings-tabs .pill-btn').forEach(function (tabBtn) {
        tabBtn.addEventListener('click', function () {
          activateSettingsTab(tabBtn.getAttribute('data-stab'));
        });
      });

      /* ---------------- PROXY UI HUB (15 SHELLS GALLERY & ZERO-RELOAD SWITCHER) ---------------- */
      var uiHubModalEl = document.getElementById('vux-ui-hub-modal');
      var uiHubCloseBtn = document.getElementById('btn-close-ui-hub');
      var wsUiHubBtn = document.getElementById('btn-ws-ui-hub');
      var wsCloakInstantBtn = document.getElementById('btn-ws-cloak-instant');
      var modalUiHubGrid = document.getElementById('modal-uihub-grid');
      var studioUiHubGrid = document.getElementById('studio-uihub-grid');
      var modalUiHubSearch = document.getElementById('modal-uihub-search');
      var studioUiHubSearch = document.getElementById('studio-uihub-search');
      var studioUiHubCount = document.getElementById('studio-uihub-count');
      var randomShellModalBtn = document.getElementById('btn-toggle-random-shell');
      var randomShellStudioBtn = document.getElementById('btn-studio-random-shell');
      var activeUiHubCat = 'All';
      var uiHubSearchQuery = '';

      function triggerInstantStealthCloak() {
        safeLSSet('valem_cloak_title', 'Home - Classroom');
        document.title = 'Home - Classroom';
        var fav = document.getElementById('vux-favicon');
        if (fav) fav.href = CFG.classroomFavicon;
        showToast('Tab cloaked as Google Classroom.');
      }
      if (wsCloakInstantBtn) {
        wsCloakInstantBtn.addEventListener('click', triggerInstantStealthCloak);
      }

      function findUiShell(shellId) {
        var list = Array.isArray(CFG.proxyUiShells) ? CFG.proxyUiShells : [];
        for (var i = 0; i < list.length; i++) {
          if (list[i].id === shellId) return list[i];
        }
        return list[0] || null;
      }

      function syncShellPaletteVars(shell) {
        if (!shell || !shell.palette) return;
        var p = shell.palette;
        var root = document.documentElement;
        root.style.setProperty('--bg', p.bg);
        root.style.setProperty('--rail', p.bgSec);
        root.style.setProperty('--surface', p.surface);
        root.style.setProperty('--surface-2', p.bgSec);
        root.style.setProperty('--text', p.text);
        root.style.setProperty('--muted', p.muted);
        root.style.setProperty('--accent', p.accent);
        root.style.setProperty('--accent-hover', p.accent);
        root.style.setProperty('--accent-text', getContrastInk(p.accent));
        root.style.setProperty('--accent-soft', 'color-mix(in srgb, ' + p.accent + ' 16%, transparent)');
        root.style.setProperty('--border', p.border);
        root.style.setProperty('--border-strong', p.accent);

        root.setAttribute('data-theme-preset', shell.id || 'shell');
        if (document.body) document.body.setAttribute('data-theme-preset', shell.id || 'shell');

        var frame = document.getElementById('valbrowse-proxy-frame');
        if (frame && frame.contentWindow) {
          try {
            frame.contentWindow.postMessage({
              type: 'scramjet-theme',
              presetId: shell.id || '',
              bg: p.bg,
              bgSec: p.bgSec,
              surface: p.surface,
              text: p.text,
              muted: p.muted,
              border: p.border,
              primary: p.accent,
              light: p.isLight ? '1' : '0'
            }, '*');
          } catch (_e) {}
        }
        if (typeof injectAiFrameSkin === 'function') injectAiFrameSkin();
      }

      function syncRandomShellToggleUi() {
        var on = Boolean(customSettings && customSettings.randomizeShellOnLaunch);
        [randomShellModalBtn, randomShellStudioBtn].forEach(function (btn) {
          if (!btn) return;
          btn.classList.toggle('active', on);
          btn.textContent = 'Randomize on Launch: ' + (on ? 'On' : 'Off');
        });
      }

      function syncShellNavStates() {
        var activeId = (customSettings && customSettings.uiShell) || 'vux-amoled';
        var sh = findUiShell(activeId);
        if (wsUiHubBtn && sh) {
          wsUiHubBtn.textContent = 'UI Hub: ' + sh.name;
        }
        document.querySelectorAll('#vux-shell-dock [data-dock-view]').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-dock-view') === currentView);
        });
        document.querySelectorAll('#vux-shell-corner-pills [data-corner-view]').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-corner-view') === currentView);
        });
      }

      function applyUiShell(shellId, opts) {
        var options = opts || {};
        var sh = findUiShell(shellId);
        if (!sh) return;
        customSettings.uiShell = sh.id;
        safeLSSet('vux_ui_shell_id', sh.id);

        if (sh.navMode === 'right') {
          customSettings.navPosition = 'right';
          applyRailMode('expanded');
        } else if (sh.navMode === 'top') {
          customSettings.navPosition = 'top';
          applyRailMode('expanded');
        } else if (sh.navMode === 'dock') {
          customSettings.navPosition = 'dock';
          applyRailMode('compact');
        } else if (sh.navMode === 'compact-left') {
          customSettings.navPosition = 'left';
          applyRailMode('compact');
        } else if (sh.navMode === 'hidden-min') {
          customSettings.navPosition = 'zen';
          applyRailMode('hidden');
        } else {
          customSettings.navPosition = 'left';
          applyRailMode('expanded');
        }

        customSettings.homeLayout = sh.homeLayout || 'split';
        customSettings.uiRadius = typeof sh.radius === 'number' ? sh.radius : 12;
        if (!customSettings.liteMode) {
          customSettings.glassBlur = typeof sh.glassBlur === 'number' ? sh.glassBlur : 14;
        }

        if (!options.keepColors) {
          syncShellPaletteVars(sh);
        }
        applyCustomSettings(customSettings);
        syncShellNavStates();
        if (typeof syncWorkspaceStageLayout === 'function') syncWorkspaceStageLayout();
        renderUiHubGalleries();
        if (!options.silent) {
          showToast('UI Shell: ' + sh.name + ' applied with zero reload.');
        }
      }

      function buildShellWireframeHtml(sh) {
        var p = sh.palette;
        var kind = sh.previewKind;

        function liveWrap(inner) {
          return '<div class="uihub-preview" style="background:' + p.bg + ';color:' + p.text + ';">' +
            '<div class="uihub-live-viewport"><div class="uihub-live-canvas" style="background:' + p.bg + ';color:' + p.text + ';border-color:' + p.border + ';">' +
            inner +
            '</div></div></div>';
        }

        if (kind === 'solara-desktop') {
          return liveWrap(
            '<div class="ulc-solara-desktop" style="background:radial-gradient(circle at 20% 20%,' + p.accent + '33,transparent 55%),' + p.bg + ';">' +
              '<div class="ulc-solara-icons">' +
                '<div class="ulc-solara-icon" style="background:' + p.surface + ';border-color:' + p.accent + ';color:' + p.accent + ';">Browser</div>' +
                '<div class="ulc-solara-icon" style="background:' + p.surface + ';">Games</div>' +
                '<div class="ulc-solara-icon" style="background:' + p.surface + ';">Apps</div>' +
                '<div class="ulc-solara-icon" style="background:' + p.surface + ';">Chat</div>' +
                '<div class="ulc-solara-icon" style="background:' + p.surface + ';">Cinema</div>' +
                '<div class="ulc-solara-icon" style="background:' + p.surface + ';">Studio</div>' +
              '</div>' +
              '<div class="ulc-solara-win" style="background:' + p.surface + 'ee;border-color:' + p.border + ';">' +
                '<div style="display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid ' + p.border + ';padding-bottom:10px;">' +
                  '<strong style="font-size:17px;">SolaraOS Workspace</strong>' +
                  '<span style="color:' + p.accent + ';font-size:13px;font-weight:700;">● ● ●</span>' +
                '</div>' +
                '<div class="ulc-search-big" style="width:100%;background:' + p.bgSec + ';border-color:' + p.accent + ';color:' + p.muted + ';">' +
                  '<span>Search the web securely...</span><span style="color:' + p.accent + ';">→</span>' +
                '</div>' +
                '<div class="ulc-card-row" style="justify-content:flex-start;">' +
                  '<div class="ulc-app-card" style="background:' + p.bgSec + ';border-color:' + p.border + ';"><span>Discord</span><span style="color:' + p.accent + ';font-size:11px;">Open</span></div>' +
                  '<div class="ulc-app-card" style="background:' + p.bgSec + ';border-color:' + p.border + ';"><span>YouTube</span><span style="color:' + p.accent + ';font-size:11px;">Open</span></div>' +
                  '<div class="ulc-app-card" style="background:' + p.bgSec + ';border-color:' + p.border + ';"><span>Roblox / Now.gg</span><span style="color:' + p.accent + ';font-size:11px;">Play</span></div>' +
                '</div>' +
              '</div>' +
              '<div class="ulc-taskbar" style="background:' + p.bgSec + 'ee;border-color:' + p.border + ';">' +
                '<strong style="color:' + p.accent + ';font-size:14px;">⊞ Solara</strong>' +
                '<div class="ulc-tabs"><span class="ulc-tab" style="background:' + p.accent + ';color:#000;">Browser</span><span class="ulc-tab" style="background:' + p.surface + ';">Games</span><span class="ulc-tab" style="background:' + p.surface + ';">Cinema</span><span class="ulc-tab" style="background:' + p.surface + ';">Chat</span></div>' +
                '<span style="font-size:13px;color:' + p.muted + ';">12:48 PM</span>' +
              '</div>' +
            '</div>'
          );
        }

        if (kind === 'cosmic-top') {
          return liveWrap(
            '<div class="ulc-bar" style="background:' + p.bgSec + ';border-color:' + p.border + ';">' +
              '<strong style="font-size:17px;color:' + p.accent + ';">INTERSTELLAR</strong>' +
              '<div class="ulc-tabs">' +
                '<span class="ulc-tab" style="background:' + p.accent + ';color:#09090b;">Home</span>' +
                '<span class="ulc-tab" style="background:' + p.surface + ';">Games</span>' +
                '<span class="ulc-tab" style="background:' + p.surface + ';">Apps</span>' +
                '<span class="ulc-tab" style="background:' + p.surface + ';">Settings</span>' +
              '</div>' +
            '</div>' +
            '<div class="ulc-stage" style="background:radial-gradient(circle at 50% 35%,' + p.accent + '28,transparent 65%);">' +
              '<div class="ulc-hero-title" style="color:' + p.text + ';text-shadow:0 0 28px ' + p.accent + ';">Interstellar</div>' +
              '<div class="ulc-search-big" style="background:' + p.surface + ';border-color:' + p.accent + ';box-shadow:0 0 28px ' + p.accent + '44;color:' + p.muted + ';">' +
                '<span>Search freely or enter a URL...</span><span style="color:' + p.accent + ';">GO</span>' +
              '</div>' +
              '<div class="ulc-card-row">' +
                '<div class="ulc-circle-app" style="background:' + p.surface + ';border-color:' + p.accent + ';">YT</div>' +
                '<div class="ulc-circle-app" style="background:' + p.surface + ';border-color:' + p.border + ';">DC</div>' +
                '<div class="ulc-circle-app" style="background:' + p.surface + ';border-color:' + p.border + ';">TT</div>' +
                '<div class="ulc-circle-app" style="background:' + p.surface + ';border-color:' + p.border + ';">GM</div>' +
                '<div class="ulc-circle-app" style="background:' + p.surface + ';border-color:' + p.border + ';">AI</div>' +
              '</div>' +
            '</div>'
          );
        }

        if (kind === 'shadow-cloak') {
          return liveWrap(
            '<div class="ulc-bar" style="background:' + p.bgSec + ';border-color:' + p.border + ';">' +
              '<strong style="font-size:16px;color:' + p.text + ';">SHADOW // STEALTH</strong>' +
              '<div class="ulc-tabs">' +
                '<span class="ulc-tab" style="background:' + p.surface + ';border-color:' + p.accent + ';">Proxy</span>' +
                '<span class="ulc-tab" style="background:' + p.surface + ';">Games</span>' +
                '<span class="ulc-tab" style="background:' + p.surface + ';">Instant Cloak</span>' +
                '<span class="ulc-tab" style="background:' + p.surface + ';">Boss Doc</span>' +
              '</div>' +
            '</div>' +
            '<div class="ulc-stage" style="background:' + p.bg + ';">' +
              '<div class="ulc-hero-title" style="color:' + p.accent + ';font-size:52px;">Shadow</div>' +
              '<div class="ulc-search-big" style="background:' + p.surface + ';border-color:' + p.border + ';border-radius:10px;color:' + p.muted + ';">' +
                '<span>Enter stealth URL or search query...</span><span style="color:' + p.accent + ';">⌘</span>' +
              '</div>' +
              '<div style="display:flex;gap:12px;">' +
                '<span class="ulc-tab" style="background:' + p.surface + ';border-color:' + p.border + ';">about:blank / :blob</span>' +
                '<span class="ulc-tab" style="background:' + p.surface + ';border-color:' + p.border + ';">Esc Panic</span>' +
              '</div>' +
            '</div>'
          );
        }

        if (kind === 'monoxide-deck') {
          return liveWrap(
            '<div class="ulc-bar" style="background:' + p.bgSec + ';border-color:' + p.border + ';">' +
              '<strong style="font-size:16px;letter-spacing:0.14em;color:' + p.accent + ';">MONOXIDE</strong>' +
              '<div class="ulc-omni" style="background:' + p.surface + ';border-color:' + p.border + ';color:' + p.muted + ';"><span>vux://monoxide</span><span>Libcurl</span></div>' +
              '<span class="ulc-tab" style="background:' + p.accent + ';color:#000;">New Tab</span>' +
            '</div>' +
            '<div class="ulc-body">' +
              '<div class="ulc-rail compact" style="background:' + p.bgSec + ';border-color:' + p.border + ';">' +
                '<div class="ulc-nav-item" style="background:' + p.accent + ';color:#000;">M</div>' +
                '<div class="ulc-nav-item" style="background:' + p.surface + ';">G</div>' +
                '<div class="ulc-nav-item" style="background:' + p.surface + ';">A</div>' +
                '<div class="ulc-nav-item" style="background:' + p.surface + ';">C</div>' +
              '</div>' +
              '<div class="ulc-stage">' +
                '<div class="ulc-hero-title" style="color:' + p.text + ';">Monoxide</div>' +
                '<div class="ulc-search-big" style="background:' + p.surface + ';border-color:' + p.accent + ';color:' + p.muted + ';"><span>Search cleanly in obsidian mode...</span><span style="color:' + p.accent + ';">↵</span></div>' +
                '<div class="ulc-card-row">' +
                  '<div class="ulc-app-card" style="background:' + p.surface + ';border-color:' + p.border + ';"><span>Browser</span><span style="color:' + p.muted + ';font-size:11px;">Active</span></div>' +
                  '<div class="ulc-app-card" style="background:' + p.surface + ';border-color:' + p.border + ';"><span>Games</span><span style="color:' + p.muted + ';font-size:11px;">Catalog</span></div>' +
                  '<div class="ulc-app-card" style="background:' + p.surface + ';border-color:' + p.border + ';"><span>Apps</span><span style="color:' + p.muted + ';font-size:11px;">36</span></div>' +
                '</div>' +
              '</div>' +
            '</div>'
          );
        }

        if (kind === 'boba-rail') {
          return liveWrap(
            '<div class="ulc-body">' +
              '<div class="ulc-rail compact" style="width:74px;background:' + p.bgSec + ';border-color:' + p.accent + '55;">' +
                '<div class="ulc-nav-item" style="background:' + p.accent + ';color:#140d09;border-radius:18px;">Boba</div>' +
                '<div class="ulc-nav-item" style="background:' + p.surface + ';border-radius:14px;">Play</div>' +
                '<div class="ulc-nav-item" style="background:' + p.surface + ';border-radius:14px;">Watch</div>' +
                '<div class="ulc-nav-item" style="background:' + p.surface + ';border-radius:14px;">Chat</div>' +
              '</div>' +
              '<div class="ulc-stage" style="align-items:flex-start;padding:34px 44px;background:radial-gradient(circle at 80% 20%,' + p.accent + '22,transparent 55%);">' +
                '<div class="ulc-hero-title" style="color:' + p.accent + ';">Boba Workspace</div>' +
                '<div class="ulc-search-big" style="width:100%;border-radius:20px;background:' + p.surface + ';border-color:' + p.accent + '88;color:' + p.muted + ';"><span>Sip &amp; browse via Scramjet + Render Wisp...</span><span style="color:' + p.accent + ';">→</span></div>' +
                '<div class="ulc-card-row" style="justify-content:flex-start;">' +
                  '<div class="ulc-app-card" style="border-radius:18px;background:' + p.surface + ';border-color:' + p.border + ';"><span>Arcade</span><span style="color:' + p.accent + ';font-size:11px;">Warm Glass</span></div>' +
                  '<div class="ulc-app-card" style="border-radius:18px;background:' + p.surface + ';border-color:' + p.border + ';"><span>Music</span><span style="color:' + p.accent + ';font-size:11px;">Lofi Mix</span></div>' +
                  '<div class="ulc-app-card" style="border-radius:18px;background:' + p.surface + ';border-color:' + p.border + ';"><span>Social</span><span style="color:' + p.accent + ';font-size:11px;">#0001</span></div>' +
                '</div>' +
              '</div>' +
            '</div>'
          );
        }

        if (kind === 'frogies-arcade') {
          return liveWrap(
            '<div class="ulc-bar" style="background:' + p.bgSec + ';border-color:' + p.accent + '66;">' +
              '<strong style="font-size:18px;color:' + p.accent + ';">FROGIE&apos;S ARCADE</strong>' +
              '<div class="ulc-tabs">' +
                '<span class="ulc-tab" style="background:' + p.accent + ';color:#031208;">Games</span>' +
                '<span class="ulc-tab" style="background:' + p.surface + ';">Proxy</span>' +
                '<span class="ulc-tab" style="background:' + p.surface + ';">Apps</span>' +
                '<span class="ulc-tab" style="background:' + p.surface + ';">Cinema</span>' +
              '</div>' +
            '</div>' +
            '<div class="ulc-stage" style="background:radial-gradient(circle at 50% 0%,' + p.accent + '28,transparent 60%);">' +
              '<div class="ulc-hero-title" style="color:' + p.accent + ';">Frogie&apos;s Arcade</div>' +
              '<div class="ulc-search-big" style="background:' + p.surface + ';border-color:' + p.accent + ';color:' + p.muted + ';"><span>Search 1,000+ games or unblock URLs...</span><span style="color:' + p.accent + ';">PLAY</span></div>' +
              '<div class="ulc-card-row">' +
                '<div class="ulc-app-card" style="background:' + p.surface + ';border-color:' + p.accent + ';"><span>gn-math</span><span style="color:' + p.accent + ';font-size:11px;">Featured</span></div>' +
                '<div class="ulc-app-card" style="background:' + p.surface + ';border-color:' + p.border + ';"><span>Seraph</span><span style="color:' + p.accent + ';font-size:11px;">Hot</span></div>' +
                '<div class="ulc-app-card" style="background:' + p.surface + ';border-color:' + p.border + ';"><span>CKV</span><span style="color:' + p.accent + ';font-size:11px;">Catalog</span></div>' +
                '<div class="ulc-app-card" style="background:' + p.surface + ';border-color:' + p.border + ';"><span>Retro</span><span style="color:' + p.accent + ';font-size:11px;">ROMs</span></div>' +
              '</div>' +
            '</div>'
          );
        }

        if (kind === 'voya-spatial') {
          return liveWrap(
            '<div class="ulc-bar" style="background:' + p.bgSec + ';border-color:' + p.border + ';">' +
              '<strong style="font-size:17px;color:' + p.accent + ';">VOYA</strong>' +
              '<div class="ulc-omni" style="background:' + p.surface + ';border-color:' + p.accent + '55;color:' + p.muted + ';"><span>Spatial explorer omnibox...</span><span style="color:' + p.accent + ';">Wisp</span></div>' +
              '<div class="ulc-tabs"><span class="ulc-tab" style="background:' + p.surface + ';">Cinema</span><span class="ulc-tab" style="background:' + p.surface + ';">Apps</span></div>' +
            '</div>' +
            '<div class="ulc-stage" style="background:radial-gradient(circle at 25% 30%,' + p.accent + '2b,transparent 55%);">' +
              '<div class="ulc-hero-title" style="color:' + p.text + ';">Voya Spatial</div>' +
              '<div class="ulc-search-big" style="background:' + p.surface + 'cc;border-color:' + p.accent + ';color:' + p.muted + ';"><span>Navigate privately anywhere...</span><span style="color:' + p.accent + ';">Launch</span></div>' +
              '<div class="ulc-card-row">' +
                '<div class="ulc-app-card" style="width:170px;background:' + p.surface + ';border-color:' + p.accent + '55;"><span>Web Explorer</span><span style="color:' + p.accent + ';font-size:11px;">Scramjet v2</span></div>' +
                '<div class="ulc-app-card" style="width:170px;background:' + p.surface + ';border-color:' + p.border + ';"><span>Vux Cinema</span><span style="color:' + p.accent + ';font-size:11px;">3 Servers</span></div>' +
                '<div class="ulc-app-card" style="width:170px;background:' + p.surface + ';border-color:' + p.border + ';"><span>Discord Social</span><span style="color:' + p.accent + ';font-size:11px;">Live</span></div>' +
              '</div>' +
            '</div>'
          );
        }

        var isRight = kind === 'right-organic';
        var isCompactRail = kind === 'compact-split';
        var showLeftRail = kind === 'amoled-sidebar' || kind === 'compact-split' || kind === 'arc-tabs' || isRight;
        var isDock = kind === 'macos-dock' || kind === 'utopia-clock';
        var railHtml = showLeftRail
          ? '<div class="ulc-rail' + (isCompactRail ? ' compact' : '') + (isRight ? ' right' : '') + '" style="background:' + p.bgSec + ';border-color:' + p.border + ';">' +
              '<div class="ulc-nav-item" style="background:' + p.accent + ';color:#09090b;">Browser</div>' +
              (!isCompactRail ? '<div class="ulc-nav-item" style="background:' + p.surface + ';">Games</div><div class="ulc-nav-item" style="background:' + p.surface + ';">Cinema</div><div class="ulc-nav-item" style="background:' + p.surface + ';">Chat</div>' : '') +
            '</div>'
          : '';
        var brandTitle = kind === 'google-search'
          ? '<span style="color:#4285F4;">G</span><span style="color:#EA4335;">o</span><span style="color:#FBBC05;">o</span><span style="color:#4285F4;">g</span><span style="color:#34A853;">l</span><span style="color:#EA4335;">e</span>'
          : (kind === 'utopia-clock' ? '12:48' : sh.name);
        var dockHtml = isDock
          ? '<div class="ulc-dock" style="background:' + p.surface + ';border-color:' + p.border + ';"><span class="ulc-tab" style="background:' + p.accent + ';color:#09090b;">Browser</span><span class="ulc-tab" style="background:' + p.bgSec + ';">Games</span><span class="ulc-tab" style="background:' + p.bgSec + ';">Cinema</span><span class="ulc-tab" style="background:' + p.bgSec + ';">Chat</span></div>'
          : '';

        return liveWrap(
          '<div class="ulc-bar" style="background:' + p.bgSec + ';border-color:' + p.border + ';">' +
            '<strong style="font-size:15px;color:' + p.accent + ';">' + sh.name + '</strong>' +
            '<div class="ulc-omni" style="background:' + p.surface + ';border-color:' + p.border + ';color:' + p.muted + ';"><span>vux://workspace</span><span>Scramjet v2</span></div>' +
            '<span class="ulc-tab" style="background:' + p.accent + ';color:#09090b;">Wisp</span>' +
          '</div>' +
          '<div class="ulc-body">' +
            railHtml +
            '<div class="ulc-stage">' +
              '<div class="ulc-hero-title" style="color:' + (kind === 'google-search' ? '#fff' : p.accent) + ';">' + brandTitle + '</div>' +
              '<div class="ulc-search-big" style="background:' + p.surface + ';border-color:' + p.border + ';border-radius:' + (kind === 'retro-bar' ? '6px' : '999px') + ';color:' + p.muted + ';">' +
                '<span>Search Brave or enter URL...</span><span style="color:' + p.accent + ';">→</span>' +
              '</div>' +
              '<div class="ulc-card-row">' +
                '<div class="ulc-app-card" style="background:' + p.surface + ';border-color:' + p.border + ';"><span>Games</span><span style="color:' + p.accent + ';font-size:11px;">Ready</span></div>' +
                '<div class="ulc-app-card" style="background:' + p.surface + ';border-color:' + p.border + ';"><span>Cinema</span><span style="color:' + p.accent + ';font-size:11px;">Stream</span></div>' +
                '<div class="ulc-app-card" style="background:' + p.surface + ';border-color:' + p.border + ';"><span>Apps</span><span style="color:' + p.accent + ';font-size:11px;">36</span></div>' +
              '</div>' +
              dockHtml +
            '</div>' +
          '</div>'
        );
      }

      function renderUiHubInto(gridEl, countEl) {
        if (!gridEl) return;
        var list = Array.isArray(CFG.proxyUiShells) ? CFG.proxyUiShells : [];
        var q = String(uiHubSearchQuery || '').trim().toLowerCase();
        var filtered = list.filter(function (sh) {
          var matchCat = activeUiHubCat === 'All' || sh.category === activeUiHubCat;
          var matchQ = !q || sh.name.toLowerCase().indexOf(q) !== -1 || sh.tagline.toLowerCase().indexOf(q) !== -1 || sh.category.toLowerCase().indexOf(q) !== -1;
          return matchCat && matchQ;
        });
        if (countEl) countEl.textContent = String(filtered.length);
        gridEl.innerHTML = '';
        if (!filtered.length) {
          var empty = document.createElement('div');
          empty.className = 'sub';
          empty.style.gridColumn = '1 / -1';
          empty.textContent = 'No UI shells match "' + uiHubSearchQuery + '"';
          gridEl.appendChild(empty);
          return;
        }
        var activeId = (customSettings && customSettings.uiShell) || 'vux-amoled';
        filtered.forEach(function (sh) {
          var card = document.createElement('button');
          card.type = 'button';
          card.className = 'uihub-card' + (sh.id === activeId ? ' active' : '');
          card.setAttribute('data-ui-shell-card', sh.id);

          var previewWrap = document.createElement('div');
          previewWrap.innerHTML = buildShellWireframeHtml(sh);
          if (previewWrap.firstChild) card.appendChild(previewWrap.firstChild);

          var head = document.createElement('div');
          head.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:6px;';
          var nm = document.createElement('strong');
          nm.style.cssText = 'font-size:13px;font-weight:700;color:var(--text);';
          nm.textContent = sh.name;
          var st = document.createElement('span');
          st.style.cssText = 'font-family:var(--font-mono);font-size:10px;color:' + (sh.id === activeId ? 'var(--accent)' : 'var(--muted)') + ';font-weight:700;';
          st.textContent = sh.id === activeId ? 'Active' : 'Apply';
          head.appendChild(nm);
          head.appendChild(st);

          var desc = document.createElement('div');
          desc.className = 'sub';
          desc.style.cssText = 'line-height:1.4;font-size:11px;';
          desc.textContent = sh.tagline;

          var meta = document.createElement('div');
          meta.className = 'uihub-meta';
          meta.textContent = sh.category + ' · ' + (sh.navMode === 'dock' ? 'Bottom Dock' : sh.navMode === 'top' ? 'Top Bar' : sh.navMode === 'right' ? 'Right Rail' : sh.navMode === 'hidden-min' ? 'Minimal Auto-Hide' : 'Left Rail');

          card.appendChild(head);
          card.appendChild(desc);
          card.appendChild(meta);
          card.addEventListener('click', function () {
            applyUiShell(sh.id);
          });
          gridEl.appendChild(card);
        });
      }

      function renderUiHubGalleries() {
        renderUiHubInto(modalUiHubGrid, null);
        renderUiHubInto(studioUiHubGrid, studioUiHubCount);
        syncRandomShellToggleUi();
      }

      function openUiHubModal() {
        renderUiHubGalleries();
        if (uiHubModalEl) uiHubModalEl.classList.add('open');
      }
      function closeUiHubModal() {
        if (uiHubModalEl) uiHubModalEl.classList.remove('open');
      }

      if (wsUiHubBtn) wsUiHubBtn.addEventListener('click', openUiHubModal);
      if (uiHubCloseBtn) uiHubCloseBtn.addEventListener('click', closeUiHubModal);
      if (uiHubModalEl) {
        uiHubModalEl.addEventListener('click', function (ev) {
          if (ev.target === uiHubModalEl) closeUiHubModal();
        });
      }

      function syncUiHubCategoryPills() {
        document.querySelectorAll('#modal-uihub-cats .pill-btn, #studio-uihub-cats .pill-btn').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-shcat') === activeUiHubCat);
        });
      }
      document.querySelectorAll('#modal-uihub-cats .pill-btn, #studio-uihub-cats .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeUiHubCat = btn.getAttribute('data-shcat') || 'All';
          syncUiHubCategoryPills();
          renderUiHubGalleries();
        });
      });

      [modalUiHubSearch, studioUiHubSearch].forEach(function (inp) {
        if (!inp) return;
        inp.addEventListener('input', function () {
          uiHubSearchQuery = inp.value || '';
          if (modalUiHubSearch && modalUiHubSearch !== inp) modalUiHubSearch.value = uiHubSearchQuery;
          if (studioUiHubSearch && studioUiHubSearch !== inp) studioUiHubSearch.value = uiHubSearchQuery;
          renderUiHubGalleries();
        });
      });

      function toggleRandomizeShellOnLaunch() {
        customSettings.randomizeShellOnLaunch = !customSettings.randomizeShellOnLaunch;
        safeLSSet('vux_random_shell_on_launch', customSettings.randomizeShellOnLaunch ? '1' : '0');
        applyCustomSettings(customSettings);
        syncRandomShellToggleUi();
        showToast('Randomize UI Shell on Launch: ' + (customSettings.randomizeShellOnLaunch ? 'Enabled' : 'Disabled'));
      }
      if (randomShellModalBtn) randomShellModalBtn.addEventListener('click', toggleRandomizeShellOnLaunch);
      if (randomShellStudioBtn) randomShellStudioBtn.addEventListener('click', toggleRandomizeShellOnLaunch);

      // Dock, Corner Pills, Stealth 9-dot App Launcher & Arc Vertical Tab Stack listeners
      document.querySelectorAll('#vux-shell-dock [data-dock-view]').forEach(function (b) {
        b.addEventListener('click', function () {
          var v = b.getAttribute('data-dock-view');
          if (v) switchView(v);
          syncShellNavStates();
        });
      });
      document.querySelectorAll('#vux-shell-dock [data-dock-action]').forEach(function (b) {
        b.addEventListener('click', function () {
          var act = b.getAttribute('data-dock-action');
          if (act === 'uihub') openUiHubModal();
          else if (act === 'settings') openStudioModal('appearance');
        });
      });
      document.querySelectorAll('#vux-shell-corner-pills [data-corner-view]').forEach(function (b) {
        b.addEventListener('click', function () {
          var v = b.getAttribute('data-corner-view');
          if (v) switchView(v);
          syncShellNavStates();
        });
      });
      var stealthLauncherEl = document.getElementById('vux-stealth-launcher');
      var cornerAppsBtn = document.getElementById('btn-corner-apps');
      var stealthCloseBtn = document.getElementById('btn-stealth-close');
      if (cornerAppsBtn && stealthLauncherEl) {
        cornerAppsBtn.addEventListener('click', function (ev) {
          ev.stopPropagation();
          stealthLauncherEl.classList.toggle('open');
        });
      }
      if (stealthCloseBtn && stealthLauncherEl) {
        stealthCloseBtn.addEventListener('click', function () {
          stealthLauncherEl.classList.remove('open');
        });
      }
      document.addEventListener('click', function (ev) {
        if (!stealthLauncherEl || !stealthLauncherEl.classList.contains('open')) return;
        if (!stealthLauncherEl.contains(ev.target) && ev.target !== cornerAppsBtn) {
          stealthLauncherEl.classList.remove('open');
        }
      });
      document.querySelectorAll('#vux-stealth-launcher [data-stealth-view]').forEach(function (b) {
        b.addEventListener('click', function () {
          var v = b.getAttribute('data-stealth-view');
          if (stealthLauncherEl) stealthLauncherEl.classList.remove('open');
          if (v) switchView(v);
          syncShellNavStates();
        });
      });
      document.querySelectorAll('#vux-stealth-launcher [data-stealth-action]').forEach(function (b) {
        b.addEventListener('click', function () {
          var act = b.getAttribute('data-stealth-action');
          if (stealthLauncherEl) stealthLauncherEl.classList.remove('open');
          if (act === 'uihub') openUiHubModal();
          else if (act === 'settings') openStudioModal('appearance');
        });
      });

      function postArcTabAction(payload) {
        var frame = document.getElementById('valbrowse-proxy-frame');
        if (frame && frame.contentWindow) {
          try { frame.contentWindow.postMessage(Object.assign({ type: 'vux-tab-action' }, payload), '*'); } catch (_e) {}
        }
      }
      var arcNewTabBtn = document.getElementById('btn-arc-new-tab');
      if (arcNewTabBtn) {
        arcNewTabBtn.addEventListener('click', function () {
          switchView('browser');
          postArcTabAction({ action: 'newTab' });
        });
      }
      document.querySelectorAll('#vux-arc-pinned-row [data-arc-go]').forEach(function (b) {
        b.addEventListener('click', function () {
          var url = b.getAttribute('data-arc-go');
          if (url) openInValBrowse(url);
        });
      });
      function renderArcTabsStack(tabList, activeTabIdVal) {
        var host = document.getElementById('vux-arc-tabs-list');
        if (!host) return;
        host.innerHTML = '';
        tabList.forEach(function (t) {
          var row = document.createElement('div');
          row.className = 'vux-arc-tab-row' + (t.id === activeTabIdVal ? ' active' : '');
          var lbl = document.createElement('span');
          lbl.style.cssText = 'flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
          lbl.textContent = t.title || 'New Tab';
          var xBtn = document.createElement('button');
          xBtn.type = 'button';
          xBtn.className = 'btn';
          xBtn.style.cssText = 'height:18px;padding:0 5px;font-size:10px;border:none;background:transparent;';
          xBtn.innerHTML = '&times;';
          xBtn.addEventListener('click', function (ev) {
            ev.stopPropagation();
            postArcTabAction({ action: 'close', tabId: t.id });
          });
          row.addEventListener('click', function () {
            switchView('browser');
            postArcTabAction({ action: 'activate', tabId: t.id });
          });
          row.appendChild(lbl);
          row.appendChild(xBtn);
          host.appendChild(row);
        });
      }

      document.querySelectorAll('#animbg-cat-pills .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeAnimCat = btn.getAttribute('data-animcat') || 'All';
          document.querySelectorAll('#animbg-cat-pills .pill-btn').forEach(function (b) { b.classList.toggle('active', b === btn); });
          renderAnimBgGrid();
        });
      });
      var animSearchEl = document.getElementById('animbg-search');
      if (animSearchEl) animSearchEl.addEventListener('input', function () { animSearchQuery = animSearchEl.value || ''; renderAnimBgGrid(); });
      var animOffBtn = document.getElementById('btn-animbg-off');
      if (animOffBtn) animOffBtn.addEventListener('click', function () { customSettings.animatedBgId = 'off'; applyCustomSettings(customSettings); renderAnimBgGrid(); });
      var animSpdRange = document.getElementById('animbg-speed-range');
      if (animSpdRange) animSpdRange.addEventListener('input', function () { customSettings.animBgSpeed = Number(animSpdRange.value) / 100; applyCustomSettings(customSettings); });
      var animOpRange = document.getElementById('animbg-opacity-range');
      if (animOpRange) animOpRange.addEventListener('input', function () { customSettings.animBgOpacity = Number(animOpRange.value) / 100; applyCustomSettings(customSettings); });

      /* ---------------- LIVE WALLPAPER UPLOADER (INDEXEDDB) ---------------- */
      var WP_DB_NAME = 'vux_wallpaper_db_v1';
      var WP_STORE = 'wallpaper';
      var wallpaperVideoEl = document.getElementById('vb-wallpaper-video');
      var wallpaperImgEl = document.getElementById('vb-wallpaper-img');
      var wallpaperStatusEl = document.getElementById('vux-wallpaper-status');
      var wallpaperInputEl = document.getElementById('vux-wallpaper-input');
      var wallpaperUploadBtn = document.getElementById('btn-wallpaper-upload');
      var wallpaperClearBtn = document.getElementById('btn-wallpaper-clear');
      var wallpaperOpacityRange = document.getElementById('wallpaper-opacity-range');
      var wallpaperObjectUrl = '';
      var hasWallpaperActive = false;

      function openWallpaperIDB() {
        return new Promise(function (resolve, reject) {
          if (!window.indexedDB) { reject(new Error('IndexedDB unavailable')); return; }
          var req = indexedDB.open(WP_DB_NAME, 1);
          req.onupgradeneeded = function () {
            var db = req.result;
            if (!db.objectStoreNames.contains(WP_STORE)) db.createObjectStore(WP_STORE);
          };
          req.onsuccess = function () { resolve(req.result); };
          req.onerror = function () { reject(req.error || new Error('IDB open failed')); };
        });
      }

      async function saveWallpaperIDB(record) {
        var db = await openWallpaperIDB();
        return new Promise(function (resolve, reject) {
          var tx = db.transaction(WP_STORE, 'readwrite');
          tx.objectStore(WP_STORE).put(record, 'active');
          tx.oncomplete = function () { db.close(); resolve(true); };
          tx.onerror = function () { db.close(); reject(tx.error); };
        });
      }

      async function loadWallpaperIDB() {
        var db = await openWallpaperIDB();
        return new Promise(function (resolve) {
          var tx = db.transaction(WP_STORE, 'readonly');
          var req = tx.objectStore(WP_STORE).get('active');
          req.onsuccess = function () { db.close(); resolve(req.result || null); };
          req.onerror = function () { db.close(); resolve(null); };
        });
      }

      async function clearWallpaperIDB() {
        var db = await openWallpaperIDB();
        return new Promise(function (resolve) {
          var tx = db.transaction(WP_STORE, 'readwrite');
          tx.objectStore(WP_STORE).delete('active');
          tx.oncomplete = function () { db.close(); resolve(true); };
          tx.onerror = function () { db.close(); resolve(false); };
        });
      }

      function applyWallpaperRecord(rec) {
        if (wallpaperObjectUrl) {
          try { URL.revokeObjectURL(wallpaperObjectUrl); } catch (_e) {}
          wallpaperObjectUrl = '';
        }
        if (!rec || !rec.blob) {
          hasWallpaperActive = false;
          document.body.setAttribute('data-wallpaper-on', '0');
          if (wallpaperVideoEl) { wallpaperVideoEl.style.display = 'none'; wallpaperVideoEl.removeAttribute('src'); }
          if (wallpaperImgEl) { wallpaperImgEl.style.display = 'none'; wallpaperImgEl.removeAttribute('src'); }
          if (wallpaperStatusEl) wallpaperStatusEl.textContent = 'Persists in IndexedDB across reloads behind Vux\\'s translucent glass UI';
          if (typeof applyCustomSettings === 'function') applyCustomSettings(customSettings);
          return;
        }
        wallpaperObjectUrl = URL.createObjectURL(rec.blob);
        var isGif = /gif/i.test(rec.mime || '') || /\\.gif$/i.test(rec.name || '');
        if (isGif) {
          if (wallpaperVideoEl) { wallpaperVideoEl.style.display = 'none'; wallpaperVideoEl.removeAttribute('src'); }
          if (wallpaperImgEl) { wallpaperImgEl.src = wallpaperObjectUrl; wallpaperImgEl.style.display = 'block'; }
        } else {
          if (wallpaperImgEl) { wallpaperImgEl.style.display = 'none'; wallpaperImgEl.removeAttribute('src'); }
          if (wallpaperVideoEl) {
            wallpaperVideoEl.src = wallpaperObjectUrl;
            wallpaperVideoEl.style.display = 'block';
            wallpaperVideoEl.play().catch(function () {});
          }
        }
        hasWallpaperActive = true;
        document.body.setAttribute('data-wallpaper-on', '1');
        if (wallpaperStatusEl) wallpaperStatusEl.textContent = 'Active: ' + (rec.name || 'Live Wallpaper') + ' (' + Math.max(0.1, rec.blob.size / (1024 * 1024)).toFixed(1) + ' MB)';
        if (typeof applyCustomSettings === 'function') applyCustomSettings(customSettings);
      }

      async function hydrateWallpaperFromIDB() {
        try {
          var rec = await loadWallpaperIDB();
          if (rec && rec.blob) applyWallpaperRecord(rec);
        } catch (_e) {}
      }

      if (wallpaperUploadBtn && wallpaperInputEl) {
        wallpaperUploadBtn.addEventListener('click', function () { wallpaperInputEl.click(); });
      }
      if (wallpaperInputEl) {
        wallpaperInputEl.addEventListener('change', async function () {
          var file = wallpaperInputEl.files && wallpaperInputEl.files[0];
          wallpaperInputEl.value = '';
          if (!file) return;
          if (!/\\.(mp4|webm|gif)$/i.test(file.name) && !/^video\\/(mp4|webm)$|^image\\/gif$/i.test(file.type)) {
            showToast('Please choose a .mp4, .webm, or .gif file.');
            return;
          }
          if (file.size > 120 * 1024 * 1024) {
            showToast('Wallpaper file must be 120 MB or smaller.');
            return;
          }
          var rec = { blob: file, name: file.name, mime: file.type, updatedAt: Date.now() };
          try {
            await saveWallpaperIDB(rec);
            applyWallpaperRecord(rec);
            showToast('Live wallpaper saved to IndexedDB!');
          } catch (_err) {
            showToast('Could not store wallpaper in IndexedDB.');
          }
        });
      }
      if (wallpaperClearBtn) {
        wallpaperClearBtn.addEventListener('click', async function () {
          await clearWallpaperIDB().catch(function () {});
          applyWallpaperRecord(null);
          showToast('Live wallpaper removed.');
        });
      }
      if (wallpaperOpacityRange) {
        wallpaperOpacityRange.addEventListener('input', function () {
          customSettings.wallpaperOpacity = Number(wallpaperOpacityRange.value) / 100;
          applyCustomSettings(customSettings);
        });
      }

      document.querySelectorAll('#dynbg-cat-pills .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeDynCat = btn.getAttribute('data-dyncat') || 'All';
          document.querySelectorAll('#dynbg-cat-pills .pill-btn').forEach(function (b) { b.classList.toggle('active', b === btn); });
          renderDynBgGrid();
        });
      });
      var dynSearchEl = document.getElementById('dynbg-search');
      if (dynSearchEl) dynSearchEl.addEventListener('input', function () { dynSearchQuery = dynSearchEl.value || ''; renderDynBgGrid(); });
      var dynOffBtn = document.getElementById('btn-dynbg-off');
      if (dynOffBtn) dynOffBtn.addEventListener('click', function () { customSettings.dynamicBgId = 'off'; applyCustomSettings(customSettings); renderDynBgGrid(); });
      var dynSpdRange = document.getElementById('dynbg-speed-range');
      if (dynSpdRange) dynSpdRange.addEventListener('input', function () { customSettings.dynBgSpeed = Number(dynSpdRange.value) / 100; applyCustomSettings(customSettings); });
      var dynOpRange = document.getElementById('dynbg-opacity-range');
      if (dynOpRange) dynOpRange.addEventListener('input', function () { customSettings.dynBgOpacity = Number(dynOpRange.value) / 100; applyCustomSettings(customSettings); });

      document.querySelectorAll('#fonts-cat-pills .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeFontCat = btn.getAttribute('data-fcat') || 'All';
          document.querySelectorAll('#fonts-cat-pills .pill-btn').forEach(function (b) { b.classList.toggle('active', b === btn); });
          renderFontsGrid();
        });
      });
      var fontsSearchEl = document.getElementById('fonts-search');
      if (fontsSearchEl) fontsSearchEl.addEventListener('input', function () { fontSearchQuery = fontsSearchEl.value || ''; renderFontsGrid(); });
      var fontPreviewIn = document.getElementById('font-preview-sample');
      if (fontPreviewIn) fontPreviewIn.addEventListener('input', function () { fontPreviewSample = fontPreviewIn.value || ''; renderFontsGrid(); });
      var fontResetBtn = document.getElementById('btn-font-reset');
      if (fontResetBtn) fontResetBtn.addEventListener('click', function () { customSettings.fontFamily = ''; applyCustomSettings(customSettings); renderFontsGrid(); });

      var layoutsSearchEl = document.getElementById('layouts-search');
      if (layoutsSearchEl) layoutsSearchEl.addEventListener('input', function () { layoutSearchQuery = layoutsSearchEl.value || ''; renderLayoutsGrid(); });

      document.querySelectorAll('#bg-style-pills .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          customSettings.bgStyle = btn.getAttribute('data-bgstyle') || 'aurora';
          applyCustomSettings(customSettings);
        });
      });

      document.querySelectorAll('#radius-pills .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          customSettings.uiRadius = Number(btn.getAttribute('data-radius')) || 12;
          applyCustomSettings(customSettings);
        });
      });

      document.querySelectorAll('#font-scale-pills .pill-btn[data-fscale]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          customSettings.fontScale = Number(btn.getAttribute('data-fscale')) || 1;
          applyCustomSettings(customSettings);
        });
      });

      document.querySelectorAll('#home-layout-pills .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          customSettings.homeLayout = btn.getAttribute('data-homelayout') || 'split';
          applyCustomSettings(customSettings);
          switchView('browser');
        });
      });

      document.querySelectorAll('#sidebar-mode-pills .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          applyRailMode(btn.getAttribute('data-railmode') || 'expanded');
        });
      });

      var glowInput = document.getElementById('custom-glow-range');
      if (glowInput) {
        glowInput.addEventListener('input', function () {
          customSettings.glowStrength = Number(glowInput.value) / 100;
          applyCustomSettings(customSettings);
        });
      }

      var blurToggleBtn = document.getElementById('btn-toggle-blur');
      if (blurToggleBtn) {
        blurToggleBtn.addEventListener('click', function () {
          customSettings.glassBlur = Number(customSettings.glassBlur) > 0 ? 0 : 14;
          applyCustomSettings(customSettings);
        });
      }

      var clockToggleBtn = document.getElementById('btn-toggle-clock');
      if (clockToggleBtn) {
        clockToggleBtn.addEventListener('click', function () {
          customSettings.showClock = !customSettings.showClock;
          applyCustomSettings(customSettings);
        });
      }

      var scToggleBtn = document.getElementById('btn-toggle-shortcuts');
      if (scToggleBtn) {
        scToggleBtn.addEventListener('click', function () {
          customSettings.showShortcuts = !customSettings.showShortcuts;
          applyCustomSettings(customSettings);
        });
      }

      function syncAutoSleepToggleUi() {
        var autoSleepBtn = document.getElementById('btn-toggle-autosleep');
        if (autoSleepBtn) {
          var asOn = Boolean(customSettings.autoSleepTabs);
          autoSleepBtn.classList.toggle('active', asOn);
          autoSleepBtn.textContent = 'Auto-Sleep Tabs: ' + (asOn ? 'On' : 'Off');
        }
      }

      var motionToggleBtn = document.getElementById('btn-toggle-motion');
      if (motionToggleBtn) {
        motionToggleBtn.addEventListener('click', function () {
          customSettings.reducedMotion = !customSettings.reducedMotion;
          applyCustomSettings(customSettings);
        });
      }

      function applyPerformanceTier(nextTier) {
        var tier = nextTier === 'ultra-low-end' ? 'ultra-low-end' : (nextTier === 'lite' ? 'lite' : 'normal');
        safeLSSet('vux_lite_mode_override', tier);
        customSettings.perfMode = tier;
        customSettings.ultraLowEnd = tier === 'ultra-low-end';
        customSettings.liteMode = tier !== 'normal';
        showLiteNoticePill(false);
        if (tier === 'ultra-low-end') {
          customSettings.glassBlur = 0;
          customSettings.cursorTrail = 'off';
          customSettings.autoSleepTabs = true;
          customSettings.reducedMotion = true;
          customSettings.animatedBgId = 'off';
          customSettings.dynamicBgId = 'off';
        } else if (tier === 'lite') {
          customSettings.glassBlur = 0;
          customSettings.cursorTrail = 'off';
          customSettings.autoSleepTabs = true;
          customSettings.reducedMotion = false;
          if (typeof ensureLiveMqttStarted === 'function') ensureLiveMqttStarted();
        } else {
          customSettings.glassBlur = 14;
          customSettings.reducedMotion = false;
          if (customSettings.cursorTrail === 'off') customSettings.cursorTrail = 'glow';
          if (typeof ensureLiveMqttStarted === 'function') ensureLiveMqttStarted();
        }
        dirtyViews.modules = true;
        dirtyViews.gnmath = true;
        dirtyViews.seraph = true;
        dirtyViews.gmshelf = true;
        dirtyViews.ckv = true;
        applyCustomSettings(customSettings);
        flushVisibleCatalogView();
        showToast(
          tier === 'ultra-low-end'
            ? 'Extra Low-End / Potato Mode active — canvas unmounted & zero-effect text cards enabled.'
            : (tier === 'lite' ? 'Lite Mode enabled for smooth performance.' : 'Normal visual mode restored.')
        );
      }

      document.querySelectorAll('#perf-tier-pills .pill-btn').forEach(function (tierBtn) {
        tierBtn.addEventListener('click', function () {
          applyPerformanceTier(tierBtn.getAttribute('data-perftier'));
        });
      });

      var autoSleepToggleBtn = document.getElementById('btn-toggle-autosleep');
      if (autoSleepToggleBtn) {
        autoSleepToggleBtn.addEventListener('click', function () {
          customSettings.autoSleepTabs = !customSettings.autoSleepTabs;
          applyCustomSettings(customSettings);
          showToast(customSettings.autoSleepTabs ? 'Auto-Sleep Inactive Tabs enabled (5m idle).' : 'Auto-Sleep Inactive Tabs disabled.');
        });
      }

      var customCloakInput = document.getElementById('custom-cloak-title');
      var applyCustomCloakBtn = document.getElementById('btn-apply-custom-cloak');
      if (applyCustomCloakBtn && customCloakInput) {
        applyCustomCloakBtn.addEventListener('click', function () {
          var nextTitle = (customCloakInput.value || '').trim();
          if (!nextTitle) return;
          document.title = nextTitle;
          safeLSSet('valem_cloak_title', nextTitle);
          showToast('Tab title cloaked as "' + nextTitle + '"');
        });
      }

      var panicSelectEl = document.getElementById('panic-url-select');
      if (panicSelectEl) {
        panicSelectEl.addEventListener('change', function () {
          customSettings.panicUrl = panicSelectEl.value || 'https://classroom.google.com';
          applyCustomSettings(customSettings);
        });
      }
      var autoCloakToggleBtn = document.getElementById('btn-toggle-auto-cloak');
      if (autoCloakToggleBtn) {
        autoCloakToggleBtn.addEventListener('click', function () {
          customSettings.autoCloakOnSwitch = !customSettings.autoCloakOnSwitch;
          applyCustomSettings(customSettings);
          showToast(customSettings.autoCloakOnSwitch ? 'Auto-Cloak on tab switch enabled.' : 'Auto-Cloak on tab switch disabled.');
        });
      }
      var autoCloakPresetEl = document.getElementById('auto-cloak-preset');
      if (autoCloakPresetEl) {
        autoCloakPresetEl.addEventListener('change', function () {
          customSettings.autoCloakPreset = autoCloakPresetEl.value || 'classroom';
          applyCustomSettings(customSettings);
        });
      }

      var tmdbKeyInput = document.getElementById('tmdb-api-key-input');
      var tmdbStatusEl = document.getElementById('tmdb-key-status');
      var saveTmdbBtn = document.getElementById('btn-save-tmdb-key');
      var clearTmdbBtn = document.getElementById('btn-clear-tmdb-key');

      function refreshTmdbUi() {
        var cur = (safeLSGet('valem_tmdb_api_key') || '').trim();
        if (tmdbKeyInput) tmdbKeyInput.value = cur;
        if (tmdbStatusEl) {
          tmdbStatusEl.textContent = cur
            ? 'TMDB API key saved in localStorage — trending TMDB movies & official YouTube trailers enabled.'
            : 'Optional — leave blank to use free TVMaze + Internet Archive catalog with no key required.';
        }
      }
      refreshTmdbUi();

      if (saveTmdbBtn && tmdbKeyInput) {
        saveTmdbBtn.addEventListener('click', function () {
          var key = (tmdbKeyInput.value || '').trim();
          safeLSSet('valem_tmdb_api_key', key);
          refreshTmdbUi();
          loadCinemaLiveCatalog();
          showToast(key ? 'TMDB API key saved — refreshing Movies & TV.' : 'TMDB key cleared.');
        });
      }

      if (clearTmdbBtn) {
        clearTmdbBtn.addEventListener('click', function () {
          safeLSSet('valem_tmdb_api_key', '');
          refreshTmdbUi();
          loadCinemaLiveCatalog();
          showToast('TMDB API key removed.');
        });
      }

      var resetAllCustomBtn = document.getElementById('btn-reset-all-custom');
      if (resetAllCustomBtn) {
        resetAllCustomBtn.addEventListener('click', function () {
          applyColorPreset('liquid-glass');
          applyRailMode('expanded');
          applyCustomSettings(DEFAULT_CUSTOM_SETTINGS);
          document.title = 'Vux — Isolated Workspace';
          showToast('All Vux custom settings restored to defaults.');
        });
      }

      document.querySelectorAll('#cursor-trail-pills .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          customSettings.cursorTrail = btn.getAttribute('data-cursortrail') || 'glow';
          applyCustomSettings(customSettings);
          if (typeof recordVuxStat === 'function') recordVuxStat('themesTried', 1);
        });
      });

      function encodeVuxShareCodeClient(payload) {
        var json = JSON.stringify(payload);
        var bytes = new TextEncoder().encode(json);
        var bin = '';
        for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
        return 'VUX1:' + btoa(bin).replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');
      }

      function decodeVuxShareCodeClient(raw) {
        var s = String(raw || '').trim();
        if (s.indexOf('VUX1:') !== 0) return null;
        var b64 = s.slice(5).replace(/-/g, '+').replace(/_/g, '/');
        if (!b64) return null;
        try {
          while (b64.length % 4) b64 += '=';
          var bin = atob(b64);
          var bytes = new Uint8Array(bin.length);
          for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          return JSON.parse(new TextDecoder().decode(bytes));
        } catch (_e) {
          return null;
        }
      }

      var exportCodeBtn = document.getElementById('btn-vux-export-code');
      var importCodeBtn = document.getElementById('btn-vux-import-code');
      var shareCodeInput = document.getElementById('vux-share-code-input');
      if (exportCodeBtn && shareCodeInput) {
        exportCodeBtn.addEventListener('click', function () {
          var code = encodeVuxShareCodeClient({
            presetId: activePresetId,
            animBgId: customSettings.animatedBgId,
            dynBgId: customSettings.dynamicBgId,
            fontId: customSettings.fontFamily || '',
            layoutId: customSettings.layoutPresetId,
            cursorTrail: customSettings.cursorTrail || 'glow',
            customCss: customSettings.customCss || ''
          });
          shareCodeInput.value = code;
          try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code); } catch (_e) {}
          showToast('VUX1 share code generated & copied!');
        });
      }
      if (importCodeBtn && shareCodeInput) {
        importCodeBtn.addEventListener('click', function () {
          var parsed = decodeVuxShareCodeClient(shareCodeInput.value);
          if (!parsed) {
            showToast('Invalid VUX1 share code.');
            return;
          }
          if (parsed.presetId) applyColorPreset(parsed.presetId);
          if (parsed.animBgId) customSettings.animatedBgId = parsed.animBgId;
          if (parsed.dynBgId) customSettings.dynamicBgId = parsed.dynBgId;
          if (typeof parsed.fontId === 'string') customSettings.fontFamily = parsed.fontId;
          if (parsed.layoutId) customSettings.layoutPresetId = parsed.layoutId;
          if (parsed.cursorTrail) customSettings.cursorTrail = parsed.cursorTrail;
          if (typeof parsed.customCss === 'string') customSettings.customCss = parsed.customCss.slice(0, 1800);
          applyCustomSettings(customSettings);
          if (typeof recordVuxStat === 'function') recordVuxStat('themesTried', 1);
          showToast('Imported Vux theme & settings!');
        });
      }

      var applyCssBtn = document.getElementById('btn-vux-apply-css');
      var clearCssBtn = document.getElementById('btn-vux-clear-css');
      var cssTextarea = document.getElementById('vux-custom-css-input');
      if (applyCssBtn && cssTextarea) {
        applyCssBtn.addEventListener('click', function () {
          customSettings.customCss = (cssTextarea.value || '').slice(0, 1800);
          applyCustomSettings(customSettings);
          showToast('Custom CSS applied to Vux.');
        });
      }
      if (clearCssBtn && cssTextarea) {
        clearCssBtn.addEventListener('click', function () {
          cssTextarea.value = '';
          customSettings.customCss = '';
          applyCustomSettings(customSettings);
          showToast('Custom CSS cleared.');
        });
      }

      document.getElementById('btn-open-settings').addEventListener('click', function () {
        openStudioModal('appearance');
      });
      document.getElementById('btn-close-settings').addEventListener('click', function () {
        settingsModal.classList.remove('open');
      });
      settingsModal.addEventListener('click', function (ev) {
        if (ev.target === settingsModal) {
          settingsModal.classList.remove('open');
        }
      });
      document.querySelectorAll('[data-cloak]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var t = btn.getAttribute('data-cloak');
          document.title = t;
          if (customCloakInput) customCloakInput.value = t;
          safeLSSet('valem_cloak_title', t);
        });
      });

      /* ---------------- LIVE MULTI-DEVICE MQTT + #0001 TAGS, PROFILE, FRIENDS, GROUPS, MOD & WEBRTC ---------------- */
      var onlineCountEl = document.getElementById('vux-online-count');
      var chatStatusBadgeEl = document.getElementById('chat-sync-status');
      var presenceTabId = 'vux_' + Math.random().toString(36).slice(2, 10);
      var presencePeers = Object.create(null);
      var presenceMeta = Object.create(null);
      presencePeers[presenceTabId] = Date.now();
      var presenceChan = typeof BroadcastChannel === 'function' ? new BroadcastChannel('vux_presence_channel') : null;
      var chatSyncChan = typeof BroadcastChannel === 'function' ? new BroadcastChannel('vux_chat_sync') : null;
      var rtcSyncChan = typeof BroadcastChannel === 'function' ? new BroadcastChannel('vux_rtc_sync') : null;
      var dmSyncChan = typeof BroadcastChannel === 'function' ? new BroadcastChannel('vux_dm_sync') : null;
      var modSyncChan = typeof BroadcastChannel === 'function' ? new BroadcastChannel('vux_mod_chan') : null;
      var friendSyncChan = typeof BroadcastChannel === 'function' ? new BroadcastChannel('vux_friend_chan') : null;
      var groupSyncChan = typeof BroadcastChannel === 'function' ? new BroadcastChannel('vux_group_chan') : null;
      var seenMqttMsgIds = Object.create(null);
      var seenMqttReacts = Object.create(null);
      var seenRtcOps = Object.create(null);
      var seenDmIds = Object.create(null);
      var seenModIds = Object.create(null);
      var seenGroupMsgIds = Object.create(null);
      var lastChatSendAt = 0;

      function formatTagClient(num) {
        var clamped = Math.max(1, Math.min(99999, Math.floor(Number(num) || 2)));
        var s = String(clamped);
        while (s.length < 4) s = '0' + s;
        return '#' + s;
      }

      function parseTagNumClient(raw) {
        var m = String(raw || '').trim().match(/^#?(\\d{1,5})$/);
        if (!m) return null;
        var v = Number(m[1]);
        return isFinite(v) && v >= 1 ? v : null;
      }

      function normalizeTagClient(raw) {
        var n = parseTagNumClient(raw);
        return n ? formatTagClient(n) : '';
      }

      function hashPinClient(pin, salt) {
        var input = String(salt || 'vux-owner-0001') + '::' + String(pin || '').trim();
        var h1 = 0x811c9dc5;
        var h2 = 0x9e3779b9;
        for (var i = 0; i < input.length; i++) {
          var c = input.charCodeAt(i);
          h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
          h2 = Math.imul(h2 ^ (c + i * 17), 0x85ebca6b) >>> 0;
        }
        return ('00000000' + h1.toString(16)).slice(-8) + ('00000000' + h2.toString(16)).slice(-8);
      }

      function createOwnerModSig(targetTag, action, ts, pinHash) {
        return hashPinClient(String(targetTag) + '|' + String(action) + '|' + String(ts) + '|' + String(pinHash), 'vux-mod-sig-v1');
      }

      var avatarPresetsList = Array.isArray(CFG.avatarPresets) ? CFG.avatarPresets : [];
      function findAvatarPresetById(id) {
        for (var i = 0; i < avatarPresetsList.length; i++) {
          if (avatarPresetsList[i] && avatarPresetsList[i].id === id) return avatarPresetsList[i];
        }
        return avatarPresetsList[0] || null;
      }

      function allocateNextSequentialTag() {
        var cur = Number(safeLSGet('vux_id_counter_v1') || '1');
        var next = Math.max(2, (isFinite(cur) ? Math.floor(cur) : 1) + 1);
        safeLSSet('vux_id_counter_v1', String(next));
        var t = formatTagClient(next);
        safeLSSet('vux_user_tag_v1', t);
        return t;
      }

      var initialStoredTag = normalizeTagClient(safeLSGet('vux_user_tag_v1'));
      var ownerClaimedFlag = safeLSGet('vux_owner_claimed_v1') === '1' && Boolean(safeLSGet('vux_owner_pin_hash_v1'));
      if (!initialStoredTag || (initialStoredTag === '#0001' && !ownerClaimedFlag)) {
        initialStoredTag = allocateNextSequentialTag();
      } else {
        var existingNum = parseTagNumClient(initialStoredTag);
        if (existingNum && existingNum > Number(safeLSGet('vux_id_counter_v1') || '1')) {
          safeLSSet('vux_id_counter_v1', String(existingNum));
        }
      }

      var CHAT_COLORS = ['#ffffff', '#38bdf8', '#34d399', '#a855f7', '#f59e0b', '#ec4899'];
      var chatProfile = {
        name: ownerClaimedFlag ? 'Val' : ('Guest-' + initialStoredTag.replace('#', '')),
        color: CHAT_COLORS[1],
        tag: ownerClaimedFlag ? '#0001' : initialStoredTag,
        prevTag: initialStoredTag === '#0001' ? '' : initialStoredTag,
        bio: '',
        status: 'online',
        border: ownerClaimedFlag ? 'owner-gold' : 'none',
        avatarPresetId: 'preset-1',
        avatarDataUrl: '',
        isOwner: ownerClaimedFlag
      };
      try {
        var savedProf = safeLSGet('vux_chat_profile');
        if (savedProf) {
          var parsedProf = JSON.parse(savedProf);
          if (parsedProf && typeof parsedProf === 'object') {
            chatProfile = Object.assign(chatProfile, parsedProf);
          }
        }
      } catch (_e) {}
      if (!ownerClaimedFlag) {
        chatProfile.isOwner = false;
        if (!chatProfile.tag || chatProfile.tag === '#0001') {
          chatProfile.tag = chatProfile.prevTag && chatProfile.prevTag !== '#0001' ? chatProfile.prevTag : initialStoredTag;
        }
      } else {
        chatProfile.isOwner = true;
        chatProfile.tag = '#0001';
      }
      safeLSSet('vux_user_tag_v1', chatProfile.tag);
      safeLSSet('vux_chat_profile', JSON.stringify(chatProfile));

      var bannedTagsMap = Object.create(null);
      var mutedTagsMap = Object.create(null);
      try {
        var sb = safeLSGet('vux_banned_tags_v1');
        if (sb) bannedTagsMap = JSON.parse(sb) || Object.create(null);
      } catch (_e) {}
      try {
        var sm = safeLSGet('vux_muted_tags_v1');
        if (sm) mutedTagsMap = JSON.parse(sm) || Object.create(null);
      } catch (_e) {}

      var friendsList = [];
      var friendRequests = [];
      try {
        var sf = safeLSGet('vux_friends_v1');
        if (sf) friendsList = JSON.parse(sf) || [];
      } catch (_e) {}
      try {
        var sfr = safeLSGet('vux_friend_reqs_v1');
        if (sfr) friendRequests = JSON.parse(sfr) || [];
      } catch (_e) {}

      var groupChats = [];
      var groupMessagesMap = Object.create(null);
      try {
        var sg = safeLSGet('vux_group_chats_v1');
        if (sg) groupChats = JSON.parse(sg) || [];
      } catch (_e) {}
      try {
        var sgm = safeLSGet('vux_group_msgs_v1');
        if (sgm) groupMessagesMap = JSON.parse(sgm) || Object.create(null);
      } catch (_e) {}

      function persistModLists() {
        try { safeLSSet('vux_banned_tags_v1', JSON.stringify(bannedTagsMap)); } catch (_e) {}
        try { safeLSSet('vux_muted_tags_v1', JSON.stringify(mutedTagsMap)); } catch (_e) {}
      }
      function persistFriends() {
        try { safeLSSet('vux_friends_v1', JSON.stringify(friendsList.slice(0, 120))); } catch (_e) {}
        try { safeLSSet('vux_friend_reqs_v1', JSON.stringify(friendRequests.slice(0, 60))); } catch (_e) {}
      }
      function persistGroups() {
        try { safeLSSet('vux_group_chats_v1', JSON.stringify(groupChats.slice(0, 40))); } catch (_e) {}
        try { safeLSSet('vux_group_msgs_v1', JSON.stringify(groupMessagesMap)); } catch (_e) {}
      }

      var currentUserActivity = { kind: 'browsing', label: 'Browsing Vux', detail: '', payload: null };

      function sanitizeActivityPayload(act) {
        if (!act || typeof act !== 'object') return null;
        var kind = String(act.kind || '').trim();
        if (kind !== 'game' && kind !== 'movie' && kind !== 'music' && kind !== 'browsing') return null;
        var label = String(act.label || '').trim().slice(0, 80);
        if (!label) return null;
        return {
          kind: kind,
          label: label,
          detail: String(act.detail || '').trim().slice(0, 48),
          payload: act.payload && typeof act.payload === 'object' ? act.payload : null
        };
      }

      function applyAvatarVisual(el, metaObj) {
        if (!el) return;
        var m = metaObj || {};
        var nm = String(m.name || 'V').trim() || 'V';
        var col = /^#[0-9a-f]{6}$/i.test(String(m.color || '')) ? m.color : '#38bdf8';
        var border = String(m.border || 'none');
        el.className = 'chat-avatar av-border-' + (border === 'neon-pulse' || border === 'prismatic' || border === 'owner-gold' || border === 'cyber-scan' ? border : 'none');
        el.innerHTML = '';
        var dataUrl = String(m.avatarDataUrl || '');
        if (dataUrl.indexOf('data:image/') === 0) {
          el.style.background = '#111114';
          var img = document.createElement('img');
          img.src = dataUrl;
          img.alt = nm;
          el.appendChild(img);
          return;
        }
        var preset = m.avatarPresetId ? findAvatarPresetById(m.avatarPresetId) : null;
        if (preset) {
          el.style.background = preset.gradient;
          el.style.color = '#ffffff';
          var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          svg.setAttribute('viewBox', '0 0 36 36');
          svg.setAttribute('fill', 'none');
          svg.setAttribute('stroke', 'currentColor');
          svg.setAttribute('stroke-width', '2.1');
          svg.setAttribute('stroke-linecap', 'round');
          svg.setAttribute('stroke-linejoin', 'round');
          var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          path.setAttribute('d', preset.glyphPath);
          svg.appendChild(path);
          el.appendChild(svg);
          return;
        }
        el.style.background = col;
        el.style.color = getContrastInk(col);
        el.textContent = nm.charAt(0).toUpperCase();
      }

      function buildSelfPresenceEnvelope(op) {
        return {
          op: op || 'ping',
          type: op || 'ping',
          id: presenceTabId,
          tag: chatProfile.tag,
          name: chatProfile.name,
          color: chatProfile.color,
          bio: chatProfile.bio || '',
          status: chatProfile.status || 'online',
          border: chatProfile.border || 'none',
          avatarPresetId: chatProfile.avatarPresetId || 'preset-1',
          avatarDataUrl: (chatProfile.avatarDataUrl && chatProfile.avatarDataUrl.length < 28000) ? chatProfile.avatarDataUrl : '',
          isOwner: Boolean(chatProfile.isOwner && chatProfile.tag === '#0001'),
          activity: currentUserActivity
        };
      }

      function upsertPresencePeer(id, dataObj, colorArg, actArg) {
        if (!id) return;
        var info = (dataObj && typeof dataObj === 'object') ? dataObj : { name: dataObj, color: colorArg, activity: actArg };
        presencePeers[id] = Date.now();
        var prev = presenceMeta[id] || {};
        var tagVal = normalizeTagClient(info.tag) || prev.tag || '';
        var tagN = parseTagNumClient(tagVal);
        if (tagN && tagN > Number(safeLSGet('vux_id_counter_v1') || '1')) {
          safeLSSet('vux_id_counter_v1', String(tagN));
        }
        var nextAct = info.activity ? sanitizeActivityPayload(info.activity) : (id === presenceTabId ? sanitizeActivityPayload(currentUserActivity) : (prev.activity || null));
        var isOwnerPeer = Boolean(info.isOwner && tagVal === '#0001');
        presenceMeta[id] = {
          id: id,
          tag: tagVal || '#0002',
          name: String(info.name || prev.name || (id === presenceTabId ? chatProfile.name : 'Vux User')).slice(0, 24),
          color: /^#[0-9a-f]{6}$/i.test(String(info.color || '')) ? info.color : (prev.color || '#38bdf8'),
          bio: String(info.bio !== undefined ? info.bio : (prev.bio || '')).slice(0, 100),
          status: String(info.status || prev.status || 'online'),
          border: String(info.border || prev.border || 'none'),
          avatarPresetId: String(info.avatarPresetId || prev.avatarPresetId || 'preset-1'),
          avatarDataUrl: String(info.avatarDataUrl !== undefined ? info.avatarDataUrl : (prev.avatarDataUrl || '')),
          isOwner: isOwnerPeer,
          activity: nextAct,
          lastSeen: Date.now()
        };
      }
      upsertPresencePeer(presenceTabId, buildSelfPresenceEnvelope('ping'));

      function broadcastPresencePingNow() {
        var env = buildSelfPresenceEnvelope('ping');
        upsertPresencePeer(presenceTabId, env);
        if (typeof renderChatOnlineUsers === 'function') renderChatOnlineUsers();
        if (typeof renderActivityFeed === 'function') renderActivityFeed();
        if (presenceChan) {
          try { presenceChan.postMessage(env); } catch (_e) {}
        }
        if (typeof mqttPublishJson === 'function' && typeof mqttReady !== 'undefined' && mqttReady) {
          mqttPublishJson('vux-global-chat-v1/presence', env);
        }
      }

      function setCurrentUserActivity(kind, label, detail, payload) {
        currentUserActivity = {
          kind: kind || 'browsing',
          label: String(label || 'Browsing Vux').slice(0, 80),
          detail: String(detail || '').slice(0, 48),
          payload: payload || null
        };
        upsertPresencePeer(presenceTabId, buildSelfPresenceEnvelope('ping'));
        if (typeof renderChatOnlineUsers === 'function') renderChatOnlineUsers();
        if (typeof renderActivityFeed === 'function') renderActivityFeed();
        broadcastPresencePingNow();
      }

      function refreshFallbackActivity() {
        if (activeModuleObj) return;
        if (activeMovieObj) {
          setCurrentUserActivity('movie', 'Watching ' + activeMovieObj.title, activeMovieObj.source || 'Cinema', {
            id: activeMovieObj.id,
            externalId: activeMovieObj.externalId,
            source: activeMovieObj.source,
            title: activeMovieObj.title,
            watchPageUrl: activeMovieObj.watchPageUrl || ''
          });
          return;
        }
        if (audioPlaying && audioTitleEl && audioTitleEl.textContent) {
          setCurrentUserActivity('music', 'Listening to ' + audioTitleEl.textContent, audioDescEl ? audioDescEl.textContent : 'Audio', null);
          return;
        }
        setCurrentUserActivity('browsing', 'Browsing Vux', '', null);
      }

      function updateOnlineBadgeCount() {
        var now = Date.now();
        upsertPresencePeer(presenceTabId, buildSelfPresenceEnvelope('ping'));
        var count = 0;
        Object.keys(presencePeers).forEach(function (id) {
          if (now - presencePeers[id] > 42000) {
            delete presencePeers[id];
            delete presenceMeta[id];
          } else {
            count += 1;
          }
        });
        if (onlineCountEl) {
          onlineCountEl.textContent = Math.max(1, count) + ' active';
        }
        if (typeof renderChatOnlineUsers === 'function') renderChatOnlineUsers();
        if (typeof renderActivityFeed === 'function') renderActivityFeed();
        if (typeof renderOwnerModLists === 'function') renderOwnerModLists();
      }

      if (presenceChan) {
        presenceChan.onmessage = function (ev) {
          if (!ev || !ev.data) return;
          if ((ev.data.type === 'ping' || ev.data.op === 'ping') && ev.data.id) {
            upsertPresencePeer(ev.data.id, ev.data);
            updateOnlineBadgeCount();
          } else if ((ev.data.type === 'bye' || ev.data.op === 'bye') && ev.data.id) {
            delete presencePeers[ev.data.id];
            delete presenceMeta[ev.data.id];
            updateOnlineBadgeCount();
          }
        };
        try { presenceChan.postMessage(buildSelfPresenceEnvelope('ping')); } catch (_e) {}
      }

      /* Pure-JS MQTT 3.1.1 over WebSockets (Cross-Device Real-Time Room, Presence, DMs, Friends, Groups, Mod & WebRTC) */
      var MQTT_BROKERS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
      var mqttBrokerIdx = 0;
      var mqttSocket = null;
      var mqttReady = false;
      var mqttRxBuf = new Uint8Array(0);
      var mqttPingTimer = null;
      var mqttReconnectTimer = null;
      var mqttEncoder = typeof TextEncoder === 'function' ? new TextEncoder() : null;
      var mqttDecoder = typeof TextDecoder === 'function' ? new TextDecoder() : null;

      function setChatSyncStatusLabel(label) {
        if (chatStatusBadgeEl) chatStatusBadgeEl.textContent = label;
      }

      function mqttEncUtf8(str) {
        var bytes = mqttEncoder ? mqttEncoder.encode(String(str || '')) : [];
        var out = new Uint8Array(2 + bytes.length);
        out[0] = (bytes.length >> 8) & 0xff;
        out[1] = bytes.length & 0xff;
        out.set(bytes, 2);
        return out;
      }

      function mqttEncRemLen(len) {
        var arr = [];
        do {
          var d = len % 128;
          len = Math.floor(len / 128);
          if (len > 0) d |= 128;
          arr.push(d);
        } while (len > 0);
        return arr;
      }

      function mqttConcatBytes(parts) {
        var total = 0;
        for (var i = 0; i < parts.length; i++) total += parts[i].length;
        var res = new Uint8Array(total);
        var off = 0;
        for (var j = 0; j < parts.length; j++) {
          res.set(parts[j], off);
          off += parts[j].length;
        }
        return res;
      }

      function mqttSendConnect() {
        if (!mqttSocket || mqttSocket.readyState !== 1) return;
        var varHdr = new Uint8Array([0x00, 0x04, 0x4d, 0x51, 0x54, 0x54, 0x04, 0x02, 0x00, 0x3c]);
        var cid = mqttEncUtf8('vux_' + presenceTabId);
        var payloadLen = varHdr.length + cid.length;
        var fix = new Uint8Array([0x10].concat(mqttEncRemLen(payloadLen)));
        mqttSocket.send(mqttConcatBytes([fix, varHdr, cid]));
      }

      function mqttSendSubscribe(topics) {
        if (!mqttSocket || mqttSocket.readyState !== 1) return;
        var parts = [new Uint8Array([0x00, 0x01])];
        for (var i = 0; i < topics.length; i++) {
          parts.push(mqttEncUtf8(topics[i]));
          parts.push(new Uint8Array([0x00]));
        }
        var body = mqttConcatBytes(parts);
        var fix = new Uint8Array([0x82].concat(mqttEncRemLen(body.length)));
        mqttSocket.send(mqttConcatBytes([fix, body]));
      }

      function mqttPublishJson(topic, obj) {
        if (!mqttSocket || mqttSocket.readyState !== 1 || !mqttReady || !mqttEncoder) return;
        try {
          var tBytes = mqttEncUtf8(topic);
          var pBytes = mqttEncoder.encode(JSON.stringify(obj));
          var body = mqttConcatBytes([tBytes, pBytes]);
          var fix = new Uint8Array([0x30].concat(mqttEncRemLen(body.length)));
          mqttSocket.send(mqttConcatBytes([fix, body]));
        } catch (_e) {}
      }

      function subscribeSocialMqttTopics() {
        if (!mqttReady) return;
        mqttSendSubscribe([
          'vux-global-chat-v1/msg/+',
          'vux-global-chat-v1/react/+',
          'vux-global-chat-v1/presence',
          'vux-global-chat-v1/rtc/' + presenceTabId,
          'vux-global-chat-v1/dm/' + presenceTabId,
          'vux-global-chat-v1/friend/' + chatProfile.tag,
          'vux-global-chat-v1/group-invite/' + chatProfile.tag,
          'vux-global-chat-v1/group-msg/+',
          'vux-global-chat-v1/mod'
        ]);
      }

      function handleMqttIncomingPacket(byte0, pkt) {
        var ptype = byte0 >> 4;
        if (ptype === 2) {
          if (pkt.length >= 2 && pkt[1] === 0) {
            mqttReady = true;
            setChatSyncStatusLabel('MQTT Live');
            subscribeSocialMqttTopics();
            mqttPublishJson('vux-global-chat-v1/presence', buildSelfPresenceEnvelope('ping'));
          }
          return;
        }
        if (ptype === 3 && pkt.length >= 2 && mqttDecoder) {
          var qos = (byte0 >> 1) & 0x03;
          var tLen = (pkt[0] << 8) | pkt[1];
          if (2 + tLen > pkt.length) return;
          var topic = mqttDecoder.decode(pkt.subarray(2, 2 + tLen));
          var offset = 2 + tLen + (qos > 0 ? 2 : 0);
          if (qos === 1 && 2 + tLen + 2 <= pkt.length && mqttSocket && mqttSocket.readyState === 1) {
            mqttSocket.send(new Uint8Array([0x40, 0x02, pkt[2 + tLen], pkt[3 + tLen]]));
          }
          var payloadStr = mqttDecoder.decode(pkt.subarray(offset));
          try {
            var data = JSON.parse(payloadStr);
            if (!data || typeof data !== 'object') return;
            if (topic === 'vux-global-chat-v1/presence') {
              if (data.op === 'bye' && data.id && data.id !== presenceTabId) {
                delete presencePeers[data.id];
                delete presenceMeta[data.id];
                updateOnlineBadgeCount();
              } else if (data.id) {
                upsertPresencePeer(data.id, data);
                updateOnlineBadgeCount();
              }
            } else if (topic.indexOf('vux-global-chat-v1/rtc/') === 0) {
              if (typeof handleRtcSignal === 'function') handleRtcSignal(data);
            } else if (topic.indexOf('vux-global-chat-v1/dm/') === 0) {
              if (typeof handleIncomingDmPayload === 'function') handleIncomingDmPayload(data);
            } else if (topic.indexOf('vux-global-chat-v1/friend/') === 0) {
              if (typeof handleIncomingFriendEvent === 'function') handleIncomingFriendEvent(data);
            } else if (topic.indexOf('vux-global-chat-v1/group-invite/') === 0) {
              if (typeof handleIncomingGroupInvite === 'function') handleIncomingGroupInvite(data);
            } else if (topic.indexOf('vux-global-chat-v1/group-msg/') === 0) {
              if (typeof handleIncomingGroupMsg === 'function') handleIncomingGroupMsg(data);
            } else if (topic === 'vux-global-chat-v1/mod') {
              if (typeof handleIncomingModEvent === 'function') handleIncomingModEvent(data);
            } else if (topic.indexOf('vux-global-chat-v1/msg/') === 0) {
              if (!data.id || !data.text || seenMqttMsgIds[data.id]) return;
              seenMqttMsgIds[data.id] = true;
              if (chatMessages.some(function (m) { return m && m.id === data.id; })) return;
              if (data.peerId && data.author) {
                upsertPresencePeer(data.peerId, {
                  name: data.author,
                  color: data.avatarColor,
                  tag: data.authorTag,
                  isOwner: data.isOwner,
                  avatarPresetId: data.avatarPresetId,
                  avatarDataUrl: data.avatarDataUrl,
                  border: data.avatarBorder
                });
              }
              chatMessages.push({
                id: String(data.id).slice(0, 64),
                channelId: String(data.channelId || 'general').slice(0, 24),
                peerId: data.peerId ? String(data.peerId).slice(0, 32) : undefined,
                author: String(data.author || 'Guest').slice(0, 24),
                authorTag: normalizeTagClient(data.authorTag) || undefined,
                isOwner: Boolean(data.isOwner && data.authorTag === '#0001'),
                avatarColor: /^#[0-9a-f]{6}$/i.test(String(data.avatarColor || '')) ? data.avatarColor : '#ffffff',
                avatarPresetId: data.avatarPresetId ? String(data.avatarPresetId) : undefined,
                avatarDataUrl: data.avatarDataUrl ? String(data.avatarDataUrl) : undefined,
                avatarBorder: data.avatarBorder ? String(data.avatarBorder) : undefined,
                text: String(data.text).slice(0, 420),
                activityCard: sanitizeActivityPayload(data.activityCard),
                timestamp: Number(data.timestamp) || Date.now(),
                replyToAuthor: data.replyToAuthor ? String(data.replyToAuthor).slice(0, 24) : undefined,
                replyToSnippet: data.replyToSnippet ? String(data.replyToSnippet).slice(0, 80) : undefined,
                reactions: data.reactions && typeof data.reactions === 'object' ? data.reactions : {}
              });
              persistAndBroadcastChat();
              renderChatView();
            } else if (topic.indexOf('vux-global-chat-v1/react/') === 0) {
              if (!data.msgId || !data.emoji) return;
              var rk = String(data.msgId) + '|' + String(data.emoji) + '|' + String(data.peerId || '') + '|' + String(data.seq || '');
              if (seenMqttReacts[rk]) return;
              seenMqttReacts[rk] = true;
              if (data.peerId === presenceTabId) return;
              var target = chatMessages.find(function (m) { return m && m.id === data.msgId; });
              if (target) {
                target.reactions = target.reactions || {};
                target.reactions[data.emoji] = Number(target.reactions[data.emoji] || 0) + 1;
                persistAndBroadcastChat();
                renderChatView();
              }
            }
          } catch (_e) {}
        }
      }

      function processMqttRxBytes(chunk) {
        mqttRxBuf = mqttConcatBytes([mqttRxBuf, new Uint8Array(chunk)]);
        while (mqttRxBuf.length >= 2) {
          var mul = 1;
          var remLen = 0;
          var idx = 1;
          var complete = true;
          while (true) {
            if (idx >= mqttRxBuf.length) { complete = false; break; }
            var b = mqttRxBuf[idx];
            remLen += (b & 127) * mul;
            mul *= 128;
            idx += 1;
            if ((b & 128) === 0 || idx >= 5) break;
          }
          if (!complete || mqttRxBuf.length < idx + remLen) break;
          var byte0 = mqttRxBuf[0];
          var pkt = mqttRxBuf.subarray(idx, idx + remLen);
          mqttRxBuf = mqttRxBuf.subarray(idx + remLen);
          handleMqttIncomingPacket(byte0, pkt);
        }
      }

      function connectLiveMqtt() {
        if (mqttReconnectTimer) { clearTimeout(mqttReconnectTimer); mqttReconnectTimer = null; }
        if (mqttPingTimer) { clearInterval(mqttPingTimer); mqttPingTimer = null; }
        mqttReady = false;
        mqttRxBuf = new Uint8Array(0);
        setChatSyncStatusLabel('Connecting...');
        try {
          var url = MQTT_BROKERS[mqttBrokerIdx % MQTT_BROKERS.length];
          var ws = new WebSocket(url, 'mqtt');
          ws.binaryType = 'arraybuffer';
          mqttSocket = ws;
          ws.onopen = function () {
            if (mqttSocket !== ws) return;
            mqttSendConnect();
            mqttPingTimer = setInterval(function () {
              if (ws.readyState === 1) {
                try { ws.send(new Uint8Array([0xc0, 0x00])); } catch (_e) {}
                if (mqttReady) {
                  mqttPublishJson('vux-global-chat-v1/presence', buildSelfPresenceEnvelope('ping'));
                }
              }
            }, 15000);
          };
          ws.onmessage = function (ev) {
            if (mqttSocket !== ws || !ev || !ev.data) return;
            if (ev.data instanceof ArrayBuffer) processMqttRxBytes(ev.data);
          };
          ws.onerror = function () {};
          ws.onclose = function () {
            if (mqttSocket !== ws) return;
            mqttReady = false;
            if (mqttPingTimer) { clearInterval(mqttPingTimer); mqttPingTimer = null; }
            setChatSyncStatusLabel('Local Sync');
            mqttBrokerIdx += 1;
            mqttReconnectTimer = setTimeout(connectLiveMqtt, 4500);
          };
        } catch (_e) {
          setChatSyncStatusLabel('Local Sync');
        }
      }

      setInterval(function () {
        if (customSettings && customSettings.ultraLowEnd && currentView !== 'chat' && !activeCallPeerId) {
          return;
        }
        var env = buildSelfPresenceEnvelope('ping');
        if (presenceChan) {
          try { presenceChan.postMessage(env); } catch (_e) {}
        }
        if (mqttReady) {
          mqttPublishJson('vux-global-chat-v1/presence', env);
        }
        updateOnlineBadgeCount();
      }, 15000);

      window.addEventListener('beforeunload', function () {
        if (typeof teardownActiveCall === 'function') teardownActiveCall(true);
        if (presenceChan) {
          try { presenceChan.postMessage({ type: 'bye', op: 'bye', id: presenceTabId }); } catch (_e) {}
        }
        if (mqttReady) {
          mqttPublishJson('vux-global-chat-v1/presence', { id: presenceTabId, op: 'bye' });
        }
      });

      /* ---------------- LIVE FPS, PING & WAKE WISP STATUS PILL ---------------- */
      var fpsTextEl = document.getElementById('vux-fps-text');
      var pingTextEl = document.getElementById('vux-ping-text');
      var wakeWispBtn = document.getElementById('btn-wake-wisp');
      var fpsFrames = 0;
      var fpsLastSample = performance.now();

      function tickFpsMonitor(now) {
        if (customSettings && customSettings.ultraLowEnd) return;
        fpsFrames += 1;
        if (now - fpsLastSample >= 950) {
          var fps = Math.round((fpsFrames * 1000) / Math.max(1, now - fpsLastSample));
          if (fpsTextEl) fpsTextEl.textContent = Math.min(240, Math.max(1, fps)) + ' FPS';
          fpsFrames = 0;
          fpsLastSample = now;
        }
        if (!document.hidden) requestAnimationFrame(tickFpsMonitor);
      }
      if (!(customSettings && customSettings.ultraLowEnd)) {
        requestAnimationFrame(tickFpsMonitor);
      }
      document.addEventListener('visibilitychange', function () {
        if (!document.hidden && !(customSettings && customSettings.ultraLowEnd)) {
          fpsFrames = 0;
          fpsLastSample = performance.now();
          requestAnimationFrame(tickFpsMonitor);
        }
      });

      function probeWispLatency(manualWake) {
        var activeWisp = (safeLSGet('valbrowse_wisp_url') || CFG.defaultWisp || 'wss://my-wisp-server-ocnq.onrender.com/wisp/').trim();
        if (manualWake) {
          fetch('https://my-wisp-server-ocnq.onrender.com/', { mode: 'no-cors' }).catch(function () {});
        }
        var t0 = performance.now();
        if (pingTextEl) pingTextEl.textContent = 'Wisp: ...';
        try {
          var ws = new WebSocket(activeWisp);
          var done = false;
          var fallbackTimer = setTimeout(function () {
            if (done) return;
            done = true;
            try { ws.close(); } catch (_e) {}
            if (pingTextEl) pingTextEl.textContent = 'Wisp: Wait';
          }, 4500);
          ws.onopen = function () {
            if (done) return;
            done = true;
            clearTimeout(fallbackTimer);
            var ms = Math.max(1, Math.round(performance.now() - t0));
            if (pingTextEl) pingTextEl.textContent = 'Wisp: ' + ms + 'ms';
            if (manualWake) showToast('Wisp awake (' + ms + 'ms) — ' + activeWisp);
            try { ws.close(); } catch (_e) {}
          };
          ws.onerror = function () {
            if (done) return;
            done = true;
            clearTimeout(fallbackTimer);
            var ms = Math.max(1, Math.round(performance.now() - t0));
            if (pingTextEl) pingTextEl.textContent = 'Wisp: ' + ms + 'ms';
          };
        } catch (_e) {
          if (pingTextEl) pingTextEl.textContent = 'Wisp: Ready';
        }
      }
      if (wakeWispBtn) {
        wakeWispBtn.addEventListener('click', function () { probeWispLatency(true); });
      }
      setTimeout(function () { probeWispLatency(false); }, 1800);

      /* ---------------- 1-ON-1 WEBRTC VOICE CALLING, SOUNDBOARD & CONTEXT MENU ---------------- */
      var ctxMenuEl = document.getElementById('vux-user-ctx-menu');
      var ctxTargetLabel = document.getElementById('vux-ctx-target-label');
      var ctxCallBtn = document.getElementById('ctx-call-user');
      var ctxDmBtn = document.getElementById('ctx-dm-user');
      var ctxFriendBtn = document.getElementById('ctx-friend-user');
      var ctxCopyBtn = document.getElementById('ctx-copy-user');
      var ctxMuteBtn = document.getElementById('ctx-mute-user');
      var ctxBanBtn = document.getElementById('ctx-ban-user');
      var ctxTargetUser = null;

      var incCallModal = document.getElementById('vux-incoming-call-modal');
      var incAvatarEl = document.getElementById('vux-inc-avatar');
      var incNameEl = document.getElementById('vux-inc-name');
      var incAcceptBtn = document.getElementById('vux-inc-accept');
      var incDeclineBtn = document.getElementById('vux-inc-decline');

      var callDockEl = document.getElementById('vux-call-dock');
      var callLocalRingEl = document.getElementById('vux-call-local-ring');
      var callRemoteRingEl = document.getElementById('vux-call-remote-ring');
      var callPeerNameEl = document.getElementById('vux-call-peer-name');
      var callTimerEl = document.getElementById('vux-call-timer');
      var callMuteBtn = document.getElementById('vux-call-mute');
      var callDeafenBtn = document.getElementById('vux-call-deafen');
      var callHangupBtn = document.getElementById('vux-call-hangup');
      var rtcRemoteAudioEl = document.getElementById('vux-rtc-remote-audio');

      var rtcState = {
        callId: '',
        peerId: '',
        peerName: '',
        peerColor: '#38bdf8',
        pc: null,
        localStream: null,
        remoteStream: null,
        muted: false,
        deafened: false,
        connectedAt: 0,
        timerInterval: null,
        ringTimer: null,
        pendingIce: [],
        incomingOffer: null,
        audioCtx: null,
        vadRaf: 0
      };

      function resolvePeerIdByName(name) {
        if (!name) return '';
        var lower = String(name).toLowerCase();
        var ids = Object.keys(presenceMeta);
        for (var i = 0; i < ids.length; i++) {
          var pm = presenceMeta[ids[i]];
          if (pm && pm.id !== presenceTabId && (String(pm.name || '').toLowerCase() === lower || String(pm.tag || '').toLowerCase() === lower)) {
            return pm.id;
          }
        }
        return '';
      }

      function resolvePeerIdByTag(tag) {
        var norm = normalizeTagClient(tag);
        if (!norm) return '';
        var ids = Object.keys(presenceMeta);
        for (var i = 0; i < ids.length; i++) {
          var pm = presenceMeta[ids[i]];
          if (pm && pm.id !== presenceTabId && pm.tag === norm) return pm.id;
        }
        return '';
      }

      function sendRtcSignal(targetPeerId, payload) {
        if (!targetPeerId) return;
        var msg = Object.assign({
          seq: Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          from: presenceTabId,
          fromTag: chatProfile.tag,
          fromName: chatProfile.name || 'Guest',
          fromColor: chatProfile.color || '#38bdf8',
          to: targetPeerId
        }, payload);
        if (rtcSyncChan) {
          try { rtcSyncChan.postMessage(msg); } catch (_e) {}
        }
        if (mqttReady) {
          mqttPublishJson('vux-global-chat-v1/rtc/' + targetPeerId, msg);
        }
      }

      function playCallSoundboardFx(soundId) {
        try {
          var AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          var ctx = rtcState.audioCtx || new AC();
          rtcState.audioCtx = ctx;
          if (ctx.state === 'suspended') ctx.resume().catch(function () {});
          var t0 = ctx.currentTime;
          if (soundId === 'airhorn') {
            [370, 440, 554.37].forEach(function (f) {
              var o = ctx.createOscillator();
              var g = ctx.createGain();
              o.type = 'sawtooth';
              o.frequency.setValueAtTime(f, t0);
              o.frequency.linearRampToValueAtTime(f * 0.96, t0 + 0.55);
              g.gain.setValueAtTime(0.001, t0);
              g.gain.linearRampToValueAtTime(0.07, t0 + 0.03);
              g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.58);
              o.connect(g);
              g.connect(ctx.destination);
              o.start(t0);
              o.stop(t0 + 0.6);
            });
          } else if (soundId === 'vine-boom') {
            var bo = ctx.createOscillator();
            var bg = ctx.createGain();
            bo.type = 'sine';
            bo.frequency.setValueAtTime(115, t0);
            bo.frequency.exponentialRampToValueAtTime(34, t0 + 0.55);
            bg.gain.setValueAtTime(0.24, t0);
            bg.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.72);
            bo.connect(bg);
            bg.connect(ctx.destination);
            bo.start(t0);
            bo.stop(t0 + 0.74);
          } else if (soundId === 'applause') {
            for (var k = 0; k < 6; k++) {
              var ao = ctx.createOscillator();
              var ag = ctx.createGain();
              ao.type = 'triangle';
              ao.frequency.setValueAtTime(320 + k * 55, t0 + k * 0.07);
              ag.gain.setValueAtTime(0.001, t0 + k * 0.07);
              ag.gain.linearRampToValueAtTime(0.06, t0 + k * 0.07 + 0.015);
              ag.gain.exponentialRampToValueAtTime(0.0001, t0 + k * 0.07 + 0.14);
              ao.connect(ag);
              ag.connect(ctx.destination);
              ao.start(t0 + k * 0.07);
              ao.stop(t0 + k * 0.07 + 0.16);
            }
          } else {
            var br = ctx.createOscillator();
            var brg = ctx.createGain();
            br.type = 'sawtooth';
            br.frequency.setValueAtTime(175, t0);
            br.frequency.exponentialRampToValueAtTime(98, t0 + 0.34);
            brg.gain.setValueAtTime(0.09, t0);
            brg.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.36);
            br.connect(brg);
            brg.connect(ctx.destination);
            br.start(t0);
            br.stop(t0 + 0.38);
          }
        } catch (_e) {}
      }

      document.querySelectorAll('#vux-call-sfx-row [data-callsfx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var sid = btn.getAttribute('data-callsfx') || 'airhorn';
          if (!rtcState.deafened) playCallSoundboardFx(sid);
          if (rtcState.peerId && rtcState.callId) {
            sendRtcSignal(rtcState.peerId, { op: 'call-sfx', callId: rtcState.callId, soundId: sid });
          }
          showToast('Soundboard: ' + btn.textContent);
        });
      });

      function playCallRingtoneBurst() {
        try {
          var AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          var ctx = rtcState.audioCtx || new AC();
          rtcState.audioCtx = ctx;
          if (ctx.state === 'suspended') ctx.resume().catch(function () {});
          [587.33, 783.99].forEach(function (freq, idx) {
            var osc = ctx.createOscillator();
            var gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            var t0 = ctx.currentTime + idx * 0.14;
            gain.gain.setValueAtTime(0.001, t0);
            gain.gain.exponentialRampToValueAtTime(0.06, t0 + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.28);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t0);
            osc.stop(t0 + 0.3);
          });
        } catch (_e) {}
      }

      function stopIncomingRingtone() {
        if (rtcState.ringTimer) {
          clearInterval(rtcState.ringTimer);
          rtcState.ringTimer = null;
        }
        if (incCallModal) incCallModal.classList.remove('open');
      }

      function startVoiceActivityRings() {
        if (rtcState.vadRaf) cancelAnimationFrame(rtcState.vadRaf);
        try {
          var AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          var ctx = rtcState.audioCtx || new AC();
          rtcState.audioCtx = ctx;
          if (ctx.state === 'suspended') ctx.resume().catch(function () {});

          var localAn = null;
          var remoteAn = null;
          if (rtcState.localStream && rtcState.localStream.getAudioTracks().length) {
            var lSrc = ctx.createMediaStreamSource(rtcState.localStream);
            localAn = ctx.createAnalyser();
            localAn.fftSize = 256;
            lSrc.connect(localAn);
          }
          if (rtcState.remoteStream && rtcState.remoteStream.getAudioTracks().length) {
            var rSrc = ctx.createMediaStreamSource(rtcState.remoteStream);
            remoteAn = ctx.createAnalyser();
            remoteAn.fftSize = 256;
            rSrc.connect(remoteAn);
          }
          var buf = new Uint8Array(128);
          function measure(an) {
            if (!an) return 0;
            an.getByteTimeDomainData(buf);
            var peak = 0;
            for (var i = 0; i < buf.length; i++) {
              var d = Math.abs(buf[i] - 128);
              if (d > peak) peak = d;
            }
            return peak;
          }
          function loop() {
            if (!rtcState.pc) return;
            if (callLocalRingEl) {
              callLocalRingEl.classList.toggle('speaking', !rtcState.muted && measure(localAn) > 7);
            }
            if (callRemoteRingEl) {
              callRemoteRingEl.classList.toggle('speaking', !rtcState.deafened && measure(remoteAn) > 7);
            }
            rtcState.vadRaf = requestAnimationFrame(loop);
          }
          rtcState.vadRaf = requestAnimationFrame(loop);
        } catch (_e) {}
      }

      function updateCallDockUi(statusText) {
        if (!callDockEl) return;
        var active = Boolean(rtcState.callId && rtcState.peerId);
        callDockEl.classList.toggle('active', active);
        if (!active) return;
        if (callPeerNameEl) callPeerNameEl.textContent = rtcState.peerName || 'Voice Call';
        if (callLocalRingEl) {
          callLocalRingEl.style.background = chatProfile.color || '#ffffff';
          callLocalRingEl.style.color = getContrastInk(chatProfile.color || '#ffffff');
          callLocalRingEl.textContent = String(chatProfile.name || 'Y').charAt(0).toUpperCase();
        }
        if (callRemoteRingEl) {
          callRemoteRingEl.style.background = rtcState.peerColor || '#38bdf8';
          callRemoteRingEl.style.color = getContrastInk(rtcState.peerColor || '#38bdf8');
          callRemoteRingEl.textContent = String(rtcState.peerName || 'P').charAt(0).toUpperCase();
        }
        if (callMuteBtn) callMuteBtn.textContent = rtcState.muted ? 'Unmute' : 'Mute';
        if (callDeafenBtn) callDeafenBtn.textContent = rtcState.deafened ? 'Undeafen' : 'Deafen';
        if (callTimerEl && statusText) callTimerEl.textContent = statusText;
      }

      function formatCallElapsed(sec) {
        var m = Math.floor(sec / 60);
        var s = sec % 60;
        return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
      }

      function startCallDurationClock() {
        if (rtcState.timerInterval) clearInterval(rtcState.timerInterval);
        rtcState.connectedAt = Date.now();
        if (callTimerEl) callTimerEl.textContent = '00:00';
        rtcState.timerInterval = setInterval(function () {
          if (!rtcState.connectedAt || !callTimerEl) return;
          var sec = Math.max(0, Math.floor((Date.now() - rtcState.connectedAt) / 1000));
          callTimerEl.textContent = formatCallElapsed(sec);
        }, 1000);
      }

      function teardownActiveCall(notifyRemote) {
        if (notifyRemote && rtcState.peerId && rtcState.callId) {
          sendRtcSignal(rtcState.peerId, { op: 'call-hangup', callId: rtcState.callId });
        }
        stopIncomingRingtone();
        if (rtcState.vadRaf) { cancelAnimationFrame(rtcState.vadRaf); rtcState.vadRaf = 0; }
        if (rtcState.timerInterval) { clearInterval(rtcState.timerInterval); rtcState.timerInterval = null; }
        if (rtcState.pc) {
          try { rtcState.pc.close(); } catch (_e) {}
          rtcState.pc = null;
        }
        if (rtcState.localStream) {
          try {
            rtcState.localStream.getTracks().forEach(function (t) { t.stop(); });
          } catch (_e) {}
          rtcState.localStream = null;
        }
        rtcState.remoteStream = null;
        if (rtcRemoteAudioEl) {
          try { rtcRemoteAudioEl.srcObject = null; } catch (_e) {}
        }
        rtcState.callId = '';
        rtcState.peerId = '';
        rtcState.peerName = '';
        rtcState.muted = false;
        rtcState.deafened = false;
        rtcState.connectedAt = 0;
        rtcState.pendingIce = [];
        rtcState.incomingOffer = null;
        if (callLocalRingEl) callLocalRingEl.classList.remove('speaking');
        if (callRemoteRingEl) callRemoteRingEl.classList.remove('speaking');
        updateCallDockUi();
      }

      async function createCallPeerConnection(targetPeerId, callId) {
        if (typeof RTCPeerConnection !== 'function') {
          throw new Error('WebRTC is not supported in this browser.');
        }
        var pc = new RTCPeerConnection({
          iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
        });
        rtcState.pc = pc;
        rtcState.pendingIce = [];

        if (!rtcState.localStream) {
          rtcState.localStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
        }
        rtcState.localStream.getAudioTracks().forEach(function (track) {
          track.enabled = !rtcState.muted && !rtcState.deafened;
          pc.addTrack(track, rtcState.localStream);
        });

        pc.onicecandidate = function (ev) {
          if (ev && ev.candidate) {
            sendRtcSignal(targetPeerId, { op: 'rtc-ice', callId: callId, candidate: ev.candidate });
          }
        };

        pc.ontrack = function (ev) {
          if (!ev || !ev.streams || !ev.streams[0]) return;
          rtcState.remoteStream = ev.streams[0];
          if (rtcRemoteAudioEl) {
            rtcRemoteAudioEl.srcObject = rtcState.remoteStream;
            rtcRemoteAudioEl.muted = Boolean(rtcState.deafened);
            rtcRemoteAudioEl.play().catch(function () {});
          }
          startCallDurationClock();
          startVoiceActivityRings();
        };

        pc.onconnectionstatechange = function () {
          if (pc.connectionState === 'connected') {
            startCallDurationClock();
            startVoiceActivityRings();
          } else if (pc.connectionState === 'failed' || pc.connectionState === 'closed') {
            if (rtcState.callId === callId) {
              showToast('Voice call disconnected.');
              teardownActiveCall(false);
            }
          }
        };
        return pc;
      }

      async function initiateVoiceCall(target) {
        if (!chatProfile.isOwner && bannedTagsMap[chatProfile.tag]) {
          showToast('Voice calling disabled while banned.');
          return;
        }
        var resolvedId = (target && target.peerId) || (target && target.tag ? resolvePeerIdByTag(target.tag) : '');
        if (!resolvedId || resolvedId === presenceTabId) {
          showToast('That user is currently offline or is your own session.');
          return;
        }
        if (rtcState.callId) {
          showToast('Already in a voice call. End current call first.');
          return;
        }
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          showToast('Microphone access requires HTTPS or localhost.');
          return;
        }
        try {
          var stream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
          var cid = 'call_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
          rtcState.callId = cid;
          rtcState.peerId = resolvedId;
          rtcState.peerName = target.name || 'Vux User';
          rtcState.peerColor = target.color || '#38bdf8';
          rtcState.localStream = stream;
          updateCallDockUi('Calling...');
          sendRtcSignal(resolvedId, { op: 'call-invite', callId: cid });
          showToast('Calling ' + rtcState.peerName + '...');
        } catch (_err) {
          teardownActiveCall(false);
          showToast('Microphone permission required for voice calls.');
        }
      }

      async function acceptIncomingCall() {
        var offerPayload = rtcState.incomingOffer;
        if (!offerPayload) return;
        stopIncomingRingtone();
        try {
          rtcState.callId = offerPayload.callId;
          rtcState.peerId = offerPayload.from;
          rtcState.peerName = offerPayload.fromName || 'Vux User';
          rtcState.peerColor = offerPayload.fromColor || '#38bdf8';
          rtcState.incomingOffer = null;
          if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            throw new Error('Microphone unavailable');
          }
          rtcState.localStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
          updateCallDockUi('Connecting...');
          sendRtcSignal(rtcState.peerId, { op: 'call-accept', callId: rtcState.callId });
        } catch (_e) {
          sendRtcSignal(offerPayload.from, { op: 'call-decline', callId: offerPayload.callId });
          teardownActiveCall(false);
          showToast('Could not access microphone to answer call.');
        }
      }

      function declineIncomingCall() {
        var offerPayload = rtcState.incomingOffer;
        stopIncomingRingtone();
        rtcState.incomingOffer = null;
        if (offerPayload && offerPayload.from) {
          sendRtcSignal(offerPayload.from, { op: 'call-decline', callId: offerPayload.callId });
        }
      }

      async function handleRtcSignal(data) {
        if (!data || data.to !== presenceTabId || data.from === presenceTabId) return;
        var sigKey = String(data.op) + '|' + String(data.callId || '') + '|' + String(data.seq || '');
        if (data.op !== 'rtc-ice' && seenRtcOps[sigKey]) return;
        seenRtcOps[sigKey] = true;

        if (data.fromName) upsertPresencePeer(data.from, { name: data.fromName, color: data.fromColor, tag: data.fromTag });

        if (data.op === 'call-invite') {
          if (rtcState.callId || rtcState.incomingOffer || (!chatProfile.isOwner && bannedTagsMap[chatProfile.tag])) {
            sendRtcSignal(data.from, { op: 'call-decline', callId: data.callId, busy: true });
            return;
          }
          rtcState.incomingOffer = data;
          if (incAvatarEl) {
            incAvatarEl.style.background = data.fromColor || '#38bdf8';
            incAvatarEl.style.color = getContrastInk(data.fromColor || '#38bdf8');
            incAvatarEl.textContent = String(data.fromName || 'V').charAt(0).toUpperCase();
          }
          if (incNameEl) incNameEl.textContent = (data.fromName || 'Vux User') + (data.fromTag ? (' (' + data.fromTag + ')') : '');
          if (incCallModal) incCallModal.classList.add('open');
          playCallRingtoneBurst();
          if (rtcState.ringTimer) clearInterval(rtcState.ringTimer);
          rtcState.ringTimer = setInterval(playCallRingtoneBurst, 2200);
        } else if (data.op === 'call-accept') {
          if (!rtcState.callId || rtcState.callId !== data.callId || rtcState.peerId !== data.from) return;
          updateCallDockUi('Connecting...');
          try {
            var pc = await createCallPeerConnection(data.from, data.callId);
            var offer = await pc.createOffer();
            await pc.setLocalDescription(offer);
            sendRtcSignal(data.from, { op: 'rtc-offer', callId: data.callId, sdp: offer });
          } catch (_e) {
            teardownActiveCall(true);
          }
        } else if (data.op === 'call-decline') {
          if (rtcState.callId === data.callId) {
            showToast((data.fromName || 'User') + (data.busy ? ' is on another call.' : ' declined the call.'));
            teardownActiveCall(false);
          }
        } else if (data.op === 'call-hangup') {
          if (rtcState.incomingOffer && rtcState.incomingOffer.callId === data.callId) {
            stopIncomingRingtone();
            rtcState.incomingOffer = null;
          }
          if (rtcState.callId === data.callId) {
            showToast((rtcState.peerName || 'Peer') + ' ended the call.');
            teardownActiveCall(false);
          }
        } else if (data.op === 'call-sfx') {
          if (rtcState.callId === data.callId && !rtcState.deafened) {
            playCallSoundboardFx(data.soundId || 'airhorn');
            showToast((data.fromName || 'Peer') + ' played ' + String(data.soundId || 'SFX'));
          }
        } else if (data.op === 'rtc-offer') {
          if (!rtcState.callId || rtcState.callId !== data.callId) return;
          try {
            var pcAns = await createCallPeerConnection(data.from, data.callId);
            await pcAns.setRemoteDescription(new RTCSessionDescription(data.sdp));
            for (var i = 0; i < rtcState.pendingIce.length; i++) {
              await pcAns.addIceCandidate(new RTCIceCandidate(rtcState.pendingIce[i]));
            }
            rtcState.pendingIce = [];
            var answer = await pcAns.createAnswer();
            await pcAns.setLocalDescription(answer);
            sendRtcSignal(data.from, { op: 'rtc-answer', callId: data.callId, sdp: answer });
          } catch (_e) {
            teardownActiveCall(true);
          }
        } else if (data.op === 'rtc-answer') {
          if (rtcState.pc && rtcState.callId === data.callId) {
            try {
              await rtcState.pc.setRemoteDescription(new RTCSessionDescription(data.sdp));
              for (var j = 0; j < rtcState.pendingIce.length; j++) {
                await rtcState.pc.addIceCandidate(new RTCIceCandidate(rtcState.pendingIce[j]));
              }
              rtcState.pendingIce = [];
            } catch (_e) {}
          }
        } else if (data.op === 'rtc-ice') {
          if (rtcState.callId !== data.callId || !data.candidate) return;
          if (rtcState.pc && rtcState.pc.remoteDescription) {
            try { await rtcState.pc.addIceCandidate(new RTCIceCandidate(data.candidate)); } catch (_e) {}
          } else {
            rtcState.pendingIce.push(data.candidate);
          }
        }
      }

      if (rtcSyncChan) {
        rtcSyncChan.onmessage = function (ev) {
          if (ev && ev.data) handleRtcSignal(ev.data);
        };
      }
      if (incAcceptBtn) incAcceptBtn.addEventListener('click', acceptIncomingCall);
      if (incDeclineBtn) incDeclineBtn.addEventListener('click', declineIncomingCall);
      if (callMuteBtn) {
        callMuteBtn.addEventListener('click', function () {
          rtcState.muted = !rtcState.muted;
          if (rtcState.localStream) {
            rtcState.localStream.getAudioTracks().forEach(function (t) { t.enabled = !rtcState.muted && !rtcState.deafened; });
          }
          updateCallDockUi();
        });
      }
      if (callDeafenBtn) {
        callDeafenBtn.addEventListener('click', function () {
          rtcState.deafened = !rtcState.deafened;
          if (rtcRemoteAudioEl) rtcRemoteAudioEl.muted = rtcState.deafened;
          if (rtcState.localStream) {
            rtcState.localStream.getAudioTracks().forEach(function (t) { t.enabled = !rtcState.muted && !rtcState.deafened; });
          }
          updateCallDockUi();
        });
      }
      if (callHangupBtn) {
        callHangupBtn.addEventListener('click', function () { teardownActiveCall(true); });
      }

      function closeUserContextMenu() {
        if (ctxMenuEl) ctxMenuEl.classList.remove('open');
      }

      function openUserContextMenu(clientX, clientY, userObj) {
        if (!ctxMenuEl || !userObj) return;
        var targetTag = normalizeTagClient(userObj.tag);
        var resolvedPeer = userObj.peerId || (targetTag ? resolvePeerIdByTag(targetTag) : resolvePeerIdByName(userObj.name));
        ctxTargetUser = {
          peerId: resolvedPeer,
          tag: targetTag || '',
          name: String(userObj.name || 'Guest').slice(0, 24),
          color: userObj.color || '#38bdf8'
        };
        if (ctxTargetLabel) {
          ctxTargetLabel.textContent = ctxTargetUser.name + (ctxTargetUser.tag ? (' ' + ctxTargetUser.tag) : '') + (resolvedPeer === presenceTabId ? ' (You)' : (resolvedPeer ? ' · Online' : ' · Offline'));
        }
        if (ctxCallBtn) {
          var canCall = Boolean(resolvedPeer && resolvedPeer !== presenceTabId);
          ctxCallBtn.disabled = !canCall;
          ctxCallBtn.title = canCall ? 'Start 1-on-1 WebRTC voice call' : 'User must be online in another Vux session to call';
        }
        if (ctxDmBtn) {
          ctxDmBtn.disabled = resolvedPeer === presenceTabId;
        }
        if (ctxFriendBtn) {
          ctxFriendBtn.disabled = !ctxTargetUser.tag || ctxTargetUser.tag === chatProfile.tag;
        }
        var showOwnerTools = Boolean(chatProfile.isOwner && chatProfile.tag === '#0001' && ctxTargetUser.tag && ctxTargetUser.tag !== '#0001');
        if (ctxMuteBtn) {
          ctxMuteBtn.style.display = showOwnerTools ? 'flex' : 'none';
          ctxMuteBtn.textContent = (ctxTargetUser.tag && mutedTagsMap[ctxTargetUser.tag]) ? ('🔊 Unmute ' + ctxTargetUser.tag) : ('🔇 Mute ' + (ctxTargetUser.tag || '#ID'));
        }
        if (ctxBanBtn) {
          ctxBanBtn.style.display = showOwnerTools ? 'flex' : 'none';
          ctxBanBtn.textContent = (ctxTargetUser.tag && bannedTagsMap[ctxTargetUser.tag]) ? ('🔓 Unban ' + ctxTargetUser.tag) : ('🔨 Ban ' + (ctxTargetUser.tag || '#ID'));
        }
        var maxX = Math.max(8, window.innerWidth - 220);
        var maxY = Math.max(8, window.innerHeight - 210);
        ctxMenuEl.style.left = Math.min(maxX, Math.max(8, clientX)) + 'px';
        ctxMenuEl.style.top = Math.min(maxY, Math.max(8, clientY)) + 'px';
        ctxMenuEl.classList.add('open');
      }

      document.addEventListener('click', function (ev) {
        if (ctxMenuEl && ctxMenuEl.classList.contains('open') && !ctxMenuEl.contains(ev.target)) {
          closeUserContextMenu();
        }
      });
      window.addEventListener('blur', closeUserContextMenu);

      if (ctxCallBtn) {
        ctxCallBtn.addEventListener('click', function () {
          var t = ctxTargetUser;
          closeUserContextMenu();
          initiateVoiceCall(t);
        });
      }
      if (ctxDmBtn) {
        ctxDmBtn.addEventListener('click', function () {
          var t = ctxTargetUser;
          closeUserContextMenu();
          if (t && typeof openDirectMessageThread === 'function') {
            openDirectMessageThread(t);
          }
        });
      }
      if (ctxFriendBtn) {
        ctxFriendBtn.addEventListener('click', function () {
          var t = ctxTargetUser;
          closeUserContextMenu();
          if (t && t.tag) sendFriendRequestToTag(t.tag, t.name);
        });
      }
      if (ctxCopyBtn) {
        ctxCopyBtn.addEventListener('click', function () {
          var t = ctxTargetUser;
          closeUserContextMenu();
          if (t && t.name) {
            var copyText = t.name + (t.tag ? (' ' + t.tag) : '');
            try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(copyText); } catch (_e) {}
            showToast('Copied: ' + copyText);
          }
        });
      }
      if (ctxMuteBtn) {
        ctxMuteBtn.addEventListener('click', function () {
          var t = ctxTargetUser;
          closeUserContextMenu();
          if (t && t.tag) {
            var act = mutedTagsMap[t.tag] ? 'unmute' : 'mute';
            dispatchOwnerModAction(t.tag, act, '');
          }
        });
      }
      if (ctxBanBtn) {
        ctxBanBtn.addEventListener('click', function () {
          var t = ctxTargetUser;
          closeUserContextMenu();
          if (t && t.tag) {
            var modTargetIn = document.getElementById('vux-mod-target-tag');
            if (modTargetIn) modTargetIn.value = t.tag;
            var modModal = document.getElementById('vux-owner-mod-modal');
            if (modModal) {
              renderOwnerModLists();
              modModal.classList.add('open');
            }
          }
        });
      }

      /* ---------------- #0001 OWNER PIN AUTH, BAN ENFORCEMENT, PROFILE CUSTOMIZER, FRIENDS & GROUPS ---------------- */
      var banScreenEl = document.getElementById('vux-ban-screen');
      var banTagLabelEl = document.getElementById('vux-ban-tag-label');
      var banReasonTextEl = document.getElementById('vux-ban-reason-text');
      var banLeaveChatBtn = document.getElementById('vux-ban-leave-chat');

      function enforceModerationState() {
        var isSelfBanned = Boolean(!chatProfile.isOwner && bannedTagsMap[chatProfile.tag]);
        if (banTagLabelEl) banTagLabelEl.textContent = chatProfile.tag;
        if (banReasonTextEl) {
          var bInfo = bannedTagsMap[chatProfile.tag];
          banReasonTextEl.textContent = (bInfo && bInfo.reason)
            ? ('Reason: ' + bInfo.reason + ' — enforced by 👑 Owner #0001.')
            : 'Access to Vux Chat and WebRTC voice calling was suspended by 👑 Owner #0001.';
        }
        if (isSelfBanned) {
          if (rtcState.callId) teardownActiveCall(true);
          if (banScreenEl && currentView === 'chat') banScreenEl.classList.add('open');
        } else if (banScreenEl) {
          banScreenEl.classList.remove('open');
        }
      }
      if (banLeaveChatBtn) {
        banLeaveChatBtn.addEventListener('click', function () {
          if (banScreenEl) banScreenEl.classList.remove('open');
          switchView('browser');
        });
      }

      function dispatchOwnerModAction(rawTag, action, reason) {
        if (!chatProfile.isOwner || chatProfile.tag !== '#0001') {
          showToast('Only verified 👑 Owner #0001 can moderate IDs.');
          return;
        }
        var targetTag = normalizeTagClient(rawTag);
        if (!targetTag || targetTag === '#0001') {
          showToast('Enter a valid #0002+ user tag.');
          return;
        }
        var pinHash = safeLSGet('vux_owner_pin_hash_v1') || '';
        if (!pinHash) {
          showToast('Verify your Owner #0001 PIN first.');
          return;
        }
        var ts = Date.now();
        var sig = createOwnerModSig(targetTag, action, ts, pinHash);
        var payload = {
          id: 'mod_' + ts + '_' + Math.random().toString(36).slice(2, 6),
          op: action,
          targetTag: targetTag,
          reason: String(reason || '').trim().slice(0, 120),
          ts: ts,
          sig: sig,
          ownerPinHash: pinHash
        };
        applyModPayload(payload);
        if (modSyncChan) { try { modSyncChan.postMessage(payload); } catch (_e) {} }
        if (mqttReady) mqttPublishJson('vux-global-chat-v1/mod', payload);
        showToast('Owner #0001: ' + action.toUpperCase() + ' ' + targetTag);
      }

      function applyModPayload(data) {
        if (!data || !data.op) return;
        if (data.id && seenModIds[data.id]) return;
        if (data.id) seenModIds[data.id] = true;

        var knownHash = safeLSGet('vux_known_owner_pin_hash_v1') || safeLSGet('vux_owner_pin_hash_v1') || '';
        if (data.op === 'claim') {
          if (data.ownerPinHash && (!knownHash || knownHash === data.ownerPinHash)) {
            safeLSSet('vux_known_owner_pin_hash_v1', String(data.ownerPinHash));
          }
          return;
        }

        if (data.ownerPinHash && !knownHash) {
          knownHash = String(data.ownerPinHash);
          safeLSSet('vux_known_owner_pin_hash_v1', knownHash);
        }
        var expectedSig = createOwnerModSig(data.targetTag, data.op, Number(data.ts), knownHash);
        if (!knownHash || expectedSig !== data.sig) return;

        var tg = normalizeTagClient(data.targetTag);
        if (!tg || tg === '#0001') return;
        if (data.op === 'ban') {
          bannedTagsMap[tg] = { reason: data.reason || 'Moderated by Owner #0001', ts: Number(data.ts) || Date.now() };
        } else if (data.op === 'unban') {
          delete bannedTagsMap[tg];
        } else if (data.op === 'mute') {
          mutedTagsMap[tg] = { reason: data.reason || 'Muted by Owner #0001', ts: Number(data.ts) || Date.now() };
        } else if (data.op === 'unmute') {
          delete mutedTagsMap[tg];
        }
        persistModLists();
        enforceModerationState();
        if (typeof renderOwnerModLists === 'function') renderOwnerModLists();
        if (typeof renderChatView === 'function') renderChatView();
      }

      function handleIncomingModEvent(data) {
        applyModPayload(data);
      }
      if (modSyncChan) {
        modSyncChan.onmessage = function (ev) {
          if (ev && ev.data) applyModPayload(ev.data);
        };
      }

      var ownerAuthModal = document.getElementById('vux-owner-auth-modal');
      var ownerAuthForm = document.getElementById('vux-owner-auth-form');
      var ownerPinIn = document.getElementById('vux-owner-pin-input');
      var ownerReleaseBtn = document.getElementById('vux-owner-release-btn');
      var btnOpenOwnerAuth = document.getElementById('btn-open-owner-auth');
      var btnCloseOwnerAuth = document.getElementById('vux-owner-auth-close');
      var btnOpenOwnerMod = document.getElementById('btn-open-owner-mod');
      var ownerModModal = document.getElementById('vux-owner-mod-modal');
      var ownerModClose = document.getElementById('vux-owner-mod-close');

      function refreshProfileHeaderUi() {
        var avPrev = document.getElementById('chat-my-avatar-preview');
        var nameLbl = document.getElementById('chat-my-name-label');
        var idPill = document.getElementById('chat-my-id-pill');
        var stDot = document.getElementById('chat-my-status-dot');
        var stLbl = document.getElementById('chat-my-status-label');
        var ownBadge = document.getElementById('chat-my-owner-badge');
        var badgeChat = document.getElementById('badge-chat');

        applyAvatarVisual(avPrev, chatProfile);
        if (nameLbl) nameLbl.textContent = chatProfile.name || 'Guest';
        if (idPill) idPill.textContent = chatProfile.tag || '#0002';
        if (badgeChat) badgeChat.textContent = chatProfile.isOwner ? '👑#0001' : (chatProfile.tag || '#ID');
        if (stDot) stDot.className = 'vux-status-dot st-' + (chatProfile.status || 'online');
        if (stLbl) {
          var stMatch = (CFG.userStatusOptions || []).find(function (s) { return s.id === chatProfile.status; });
          stLbl.textContent = stMatch ? stMatch.label : 'Online';
        }
        var isOwn = Boolean(chatProfile.isOwner && chatProfile.tag === '#0001');
        if (ownBadge) ownBadge.style.display = isOwn ? 'inline-flex' : 'none';
        if (btnOpenOwnerMod) btnOpenOwnerMod.style.display = isOwn ? 'inline-flex' : 'none';
        if (ownerReleaseBtn) ownerReleaseBtn.style.display = isOwn ? 'inline-flex' : 'none';
      }

      if (btnOpenOwnerAuth && ownerAuthModal) {
        btnOpenOwnerAuth.addEventListener('click', function () {
          refreshProfileHeaderUi();
          if (ownerPinIn) ownerPinIn.value = '';
          ownerAuthModal.classList.add('open');
          if (ownerPinIn) setTimeout(function () { ownerPinIn.focus(); }, 30);
        });
      }
      if (btnCloseOwnerAuth && ownerAuthModal) {
        btnCloseOwnerAuth.addEventListener('click', function () { ownerAuthModal.classList.remove('open'); });
      }
      if (ownerAuthModal) {
        ownerAuthModal.addEventListener('click', function (e) { if (e.target === ownerAuthModal) ownerAuthModal.classList.remove('open'); });
      }
      if (ownerAuthForm && ownerPinIn) {
        ownerAuthForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var pin = (ownerPinIn.value || '').trim();
          if (pin.length < 4) {
            showToast('Owner PIN must be at least 4 characters.');
            return;
          }
          var enteredHash = hashPinClient(pin, 'vux-owner-0001');
          var knownHash = safeLSGet('vux_known_owner_pin_hash_v1') || safeLSGet('vux_owner_pin_hash_v1') || '';
          if (knownHash && knownHash !== enteredHash) {
            showToast('Incorrect Owner #0001 PIN.');
            return;
          }
          safeLSSet('vux_owner_pin_hash_v1', enteredHash);
          safeLSSet('vux_known_owner_pin_hash_v1', enteredHash);
          safeLSSet('vux_owner_claimed_v1', '1');
          if (chatProfile.tag !== '#0001') chatProfile.prevTag = chatProfile.tag;
          chatProfile.tag = '#0001';
          chatProfile.isOwner = true;
          if (!chatProfile.name || chatProfile.name.indexOf('Guest') === 0) chatProfile.name = 'Val';
          if (!chatProfile.border || chatProfile.border === 'none') chatProfile.border = 'owner-gold';
          safeLSSet('vux_user_tag_v1', '#0001');
          safeLSSet('vux_chat_profile', JSON.stringify(chatProfile));
          refreshProfileHeaderUi();
          subscribeSocialMqttTopics();
          broadcastPresencePingNow();
          var ts = Date.now();
          var claimPayload = {
            id: 'claim_' + ts,
            op: 'claim',
            targetTag: '#0001',
            ts: ts,
            sig: createOwnerModSig('#0001', 'claim', ts, enteredHash),
            ownerPinHash: enteredHash
          };
          if (modSyncChan) { try { modSyncChan.postMessage(claimPayload); } catch (_e) {} }
          if (mqttReady) mqttPublishJson('vux-global-chat-v1/mod', claimPayload);
          enforceModerationState();
          renderChatView();
          ownerAuthModal.classList.remove('open');
          showToast('👑 Verified as Owner #0001 (Val)!');
        });
      }
      if (ownerReleaseBtn) {
        ownerReleaseBtn.addEventListener('click', function () {
          safeLSSet('vux_owner_claimed_v1', '0');
          chatProfile.isOwner = false;
          chatProfile.tag = (chatProfile.prevTag && chatProfile.prevTag !== '#0001') ? chatProfile.prevTag : allocateNextSequentialTag();
          if (chatProfile.border === 'owner-gold') chatProfile.border = 'none';
          safeLSSet('vux_user_tag_v1', chatProfile.tag);
          safeLSSet('vux_chat_profile', JSON.stringify(chatProfile));
          refreshProfileHeaderUi();
          subscribeSocialMqttTopics();
          broadcastPresencePingNow();
          enforceModerationState();
          renderChatView();
          if (ownerAuthModal) ownerAuthModal.classList.remove('open');
          showToast('Signed out of #0001 — active tag: ' + chatProfile.tag);
        });
      }

      function renderOwnerModLists() {
        var onList = document.getElementById('vux-mod-online-list');
        var regList = document.getElementById('vux-mod-registry-list');
        if (onList) {
          onList.innerHTML = '';
          Object.keys(presencePeers).forEach(function (id) {
            var m = presenceMeta[id];
            if (!m || m.tag === '#0001') return;
            var row = document.createElement('div');
            row.className = 'chat-peer-row';
            row.style.justifyContent = 'space-between';
            var lbl = document.createElement('span');
            lbl.style.fontSize = '12px';
            lbl.textContent = m.name + ' (' + (m.tag || '#0002') + ')';
            var acts = document.createElement('div');
            acts.className = 'pill-row';
            var mb = document.createElement('button');
            mb.type = 'button';
            mb.className = 'btn';
            mb.style.cssText = 'height:22px;padding:0 7px;font-size:10px;';
            mb.textContent = mutedTagsMap[m.tag] ? 'Unmute' : 'Mute';
            mb.onclick = function () { dispatchOwnerModAction(m.tag, mutedTagsMap[m.tag] ? 'unmute' : 'mute', ''); };
            var bb = document.createElement('button');
            bb.type = 'button';
            bb.className = 'btn';
            bb.style.cssText = 'height:22px;padding:0 7px;font-size:10px;border-color:rgba(244,63,94,0.5);color:#fda4af;';
            bb.textContent = bannedTagsMap[m.tag] ? 'Unban' : 'Ban';
            bb.onclick = function () { dispatchOwnerModAction(m.tag, bannedTagsMap[m.tag] ? 'unban' : 'ban', document.getElementById('vux-mod-reason') ? document.getElementById('vux-mod-reason').value : ''); };
            acts.appendChild(mb);
            acts.appendChild(bb);
            row.appendChild(lbl);
            row.appendChild(acts);
            onList.appendChild(row);
          });
          if (!onList.children.length) {
            onList.innerHTML = '<div class="sub" style="padding:4px 6px;">No other online #IDs detected right now — enter any #0002+ ID above.</div>';
          }
        }
        if (regList) {
          regList.innerHTML = '';
          Object.keys(bannedTagsMap).forEach(function (tg) {
            var row = document.createElement('div');
            row.className = 'chat-peer-row';
            row.style.justifyContent = 'space-between';
            row.innerHTML = '<span style="font-size:12px;color:#fda4af;">🔨 BANNED ' + tg + '</span>';
            var ub = document.createElement('button');
            ub.type = 'button';
            ub.className = 'btn';
            ub.style.cssText = 'height:22px;padding:0 8px;font-size:10px;';
            ub.textContent = 'Unban';
            ub.onclick = function () { dispatchOwnerModAction(tg, 'unban', ''); };
            row.appendChild(ub);
            regList.appendChild(row);
          });
          Object.keys(mutedTagsMap).forEach(function (tg) {
            var row = document.createElement('div');
            row.className = 'chat-peer-row';
            row.style.justifyContent = 'space-between';
            row.innerHTML = '<span style="font-size:12px;color:#fcd34d;">🔇 MUTED ' + tg + '</span>';
            var um = document.createElement('button');
            um.type = 'button';
            um.className = 'btn';
            um.style.cssText = 'height:22px;padding:0 8px;font-size:10px;';
            um.textContent = 'Unmute';
            um.onclick = function () { dispatchOwnerModAction(tg, 'unmute', ''); };
            row.appendChild(um);
            regList.appendChild(row);
          });
          if (!regList.children.length) {
            regList.innerHTML = '<div class="sub" style="padding:4px 6px;">No banned or muted #IDs.</div>';
          }
        }
      }

      if (btnOpenOwnerMod && ownerModModal) {
        btnOpenOwnerMod.addEventListener('click', function () {
          renderOwnerModLists();
          ownerModModal.classList.add('open');
        });
      }
      if (ownerModClose && ownerModModal) {
        ownerModClose.addEventListener('click', function () { ownerModModal.classList.remove('open'); });
      }
      if (ownerModModal) {
        ownerModModal.addEventListener('click', function (e) { if (e.target === ownerModModal) ownerModModal.classList.remove('open'); });
      }
      var modMuteBtn = document.getElementById('vux-mod-mute-btn');
      var modBanBtn = document.getElementById('vux-mod-ban-btn');
      if (modMuteBtn) {
        modMuteBtn.addEventListener('click', function () {
          var tg = document.getElementById('vux-mod-target-tag') ? document.getElementById('vux-mod-target-tag').value : '';
          var rsn = document.getElementById('vux-mod-reason') ? document.getElementById('vux-mod-reason').value : '';
          dispatchOwnerModAction(tg, 'mute', rsn);
        });
      }
      if (modBanBtn) {
        modBanBtn.addEventListener('click', function () {
          var tg = document.getElementById('vux-mod-target-tag') ? document.getElementById('vux-mod-target-tag').value : '';
          var rsn = document.getElementById('vux-mod-reason') ? document.getElementById('vux-mod-reason').value : '';
          dispatchOwnerModAction(tg, 'ban', rsn);
        });
      }

      /* Profile & Avatar Customizer Modal */
      var profileModal = document.getElementById('vux-profile-modal');
      var btnOpenProfModal = document.getElementById('btn-open-profile-modal');
      var btnCloseProfModal = document.getElementById('vux-profile-close');
      var profNameIn = document.getElementById('vux-prof-name-in');
      var profStatusSel = document.getElementById('vux-prof-status-sel');
      var profBioIn = document.getElementById('vux-prof-bio-in');
      var profBordersEl = document.getElementById('vux-prof-borders');
      var profUploadIn = document.getElementById('vux-pfp-upload');
      var profClearUploadBtn = document.getElementById('vux-pfp-clear-upload');
      var profPresetGrid = document.getElementById('vux-avatar-preset-grid');
      var profSaveBtn = document.getElementById('vux-profile-save');
      var draftProfState = { border: 'none', avatarPresetId: 'preset-1', avatarDataUrl: '' };

      function renderProfileModalDraft() {
        if (profBordersEl) {
          profBordersEl.querySelectorAll('[data-avborder]').forEach(function (b) {
            b.classList.toggle('active', b.getAttribute('data-avborder') === draftProfState.border);
          });
        }
        if (profPresetGrid) {
          profPresetGrid.innerHTML = '';
          avatarPresetsList.forEach(function (pr) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'avatar-preset-btn' + (!draftProfState.avatarDataUrl && draftProfState.avatarPresetId === pr.id ? ' active' : '');
            b.style.background = pr.gradient;
            b.title = pr.label;
            b.innerHTML = '<svg viewBox="0 0 36 36" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="' + pr.glyphPath + '"/></svg>';
            b.onclick = function () {
              draftProfState.avatarPresetId = pr.id;
              draftProfState.avatarDataUrl = '';
              renderProfileModalDraft();
            };
            profPresetGrid.appendChild(b);
          });
        }
      }

      if (profBordersEl) {
        profBordersEl.querySelectorAll('[data-avborder]').forEach(function (b) {
          b.addEventListener('click', function () {
            draftProfState.border = b.getAttribute('data-avborder') || 'none';
            renderProfileModalDraft();
          });
        });
      }
      if (profUploadIn) {
        profUploadIn.addEventListener('change', function () {
          var file = profUploadIn.files && profUploadIn.files[0];
          if (!file) return;
          var reader = new FileReader();
          reader.onload = function (ev) {
            var img = new Image();
            img.onload = function () {
              try {
                var c = document.createElement('canvas');
                c.width = 128;
                c.height = 128;
                var ctx = c.getContext('2d');
                var side = Math.min(img.width, img.height);
                var sx = Math.max(0, (img.width - side) / 2);
                var sy = Math.max(0, (img.height - side) / 2);
                ctx.drawImage(img, sx, sy, side, side, 0, 0, 128, 128);
                draftProfState.avatarDataUrl = c.toDataURL('image/webp', 0.82);
                renderProfileModalDraft();
                showToast('Custom PFP cropped (128×128) — click Save Profile!');
              } catch (_e) {}
            };
            img.src = String(ev.target && ev.target.result ? ev.target.result : '');
          };
          reader.readAsDataURL(file);
        });
      }
      if (profClearUploadBtn) {
        profClearUploadBtn.addEventListener('click', function () {
          draftProfState.avatarDataUrl = '';
          if (profUploadIn) profUploadIn.value = '';
          renderProfileModalDraft();
        });
      }
      if (btnOpenProfModal && profileModal) {
        btnOpenProfModal.addEventListener('click', function () {
          if (profNameIn) profNameIn.value = chatProfile.name || '';
          if (profStatusSel) profStatusSel.value = chatProfile.status || 'online';
          if (profBioIn) profBioIn.value = chatProfile.bio || '';
          draftProfState.border = chatProfile.border || 'none';
          draftProfState.avatarPresetId = chatProfile.avatarPresetId || 'preset-1';
          draftProfState.avatarDataUrl = chatProfile.avatarDataUrl || '';
          renderProfileModalDraft();
          profileModal.classList.add('open');
        });
      }
      if (btnCloseProfModal && profileModal) {
        btnCloseProfModal.addEventListener('click', function () { profileModal.classList.remove('open'); });
      }
      if (profileModal) {
        profileModal.addEventListener('click', function (e) { if (e.target === profileModal) profileModal.classList.remove('open'); });
      }
      if (profSaveBtn) {
        profSaveBtn.addEventListener('click', function () {
          if (profNameIn) chatProfile.name = (profNameIn.value || '').trim().slice(0, 20) || 'Guest';
          if (profStatusSel) chatProfile.status = profStatusSel.value || 'online';
          if (profBioIn) chatProfile.bio = (profBioIn.value || '').trim().slice(0, 100);
          chatProfile.border = draftProfState.border || 'none';
          chatProfile.avatarPresetId = draftProfState.avatarPresetId || 'preset-1';
          chatProfile.avatarDataUrl = draftProfState.avatarDataUrl || '';
          safeLSSet('vux_chat_profile', JSON.stringify(chatProfile));
          refreshProfileHeaderUi();
          broadcastPresencePingNow();
          renderChatView();
          if (profileModal) profileModal.classList.remove('open');
          showToast('Profile & avatar saved!');
        });
      }

      /* Friends, Friend Requests & Live Activity Feed */
      var activeSocialTab = 'channels';
      var socialTabBtns = document.querySelectorAll('#chat-sidebar-tabs [data-socialtab]');
      function setSocialSidebarTab(tabId) {
        activeSocialTab = tabId || 'channels';
        socialTabBtns.forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-socialtab') === activeSocialTab);
        });
        ['channels', 'friends', 'groups', 'dms'].forEach(function (pane) {
          var el = document.getElementById('social-pane-' + pane);
          if (el) el.style.display = pane === activeSocialTab ? 'flex' : 'none';
        });
      }
      socialTabBtns.forEach(function (b) {
        b.addEventListener('click', function () {
          setSocialSidebarTab(b.getAttribute('data-socialtab') || 'channels');
        });
      });

      function sendFriendRequestToTag(rawTag, optName) {
        var norm = normalizeTagClient(rawTag);
        if (!norm) {
          showToast('Enter a valid tag like #0002');
          return;
        }
        if (norm === chatProfile.tag) {
          showToast('Cannot add your own tag.');
          return;
        }
        if (friendsList.some(function (f) { return f && f.tag === norm; })) {
          showToast(norm + ' is already in your friends list.');
          return;
        }
        var ev = {
          id: 'fr_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          op: 'request',
          fromTag: chatProfile.tag,
          fromName: chatProfile.name,
          fromPeerId: presenceTabId,
          toTag: norm,
          toName: optName || '',
          ts: Date.now()
        };
        if (friendSyncChan) { try { friendSyncChan.postMessage(ev); } catch (_e) {} }
        if (mqttReady) mqttPublishJson('vux-global-chat-v1/friend/' + norm, ev);
        showToast('Sent friend request to ' + norm + '!');
      }

      function handleIncomingFriendEvent(data) {
        if (!data || !data.op) return;
        if (data.toTag !== chatProfile.tag) return;
        if (data.op === 'request') {
          if (friendsList.some(function (f) { return f && f.tag === data.fromTag; })) return;
          if (!friendRequests.some(function (r) { return r && r.fromTag === data.fromTag; })) {
            friendRequests.push({
              fromTag: data.fromTag,
              fromName: data.fromName || 'Vux User',
              fromPeerId: data.fromPeerId || ''
            });
            persistFriends();
            renderFriendsSidebar();
            showToast('Friend request from ' + (data.fromName || 'User') + ' (' + data.fromTag + ')');
          }
        } else if (data.op === 'accept') {
          if (!friendsList.some(function (f) { return f && f.tag === data.fromTag; })) {
            friendsList.push({
              tag: data.fromTag,
              name: data.fromName || 'Friend',
              peerId: data.fromPeerId || ''
            });
            persistFriends();
            renderFriendsSidebar();
            showToast((data.fromName || data.fromTag) + ' accepted your friend request!');
          }
        }
      }
      if (friendSyncChan) {
        friendSyncChan.onmessage = function (ev) {
          if (ev && ev.data) handleIncomingFriendEvent(ev.data);
        };
      }

      function renderFriendsSidebar() {
        var reqEl = document.getElementById('chat-friend-requests');
        var listEl = document.getElementById('chat-friends-list');
        if (reqEl) {
          reqEl.innerHTML = '';
          friendRequests.forEach(function (req, idx) {
            var row = document.createElement('div');
            row.className = 'chat-peer-row';
            row.style.justifyContent = 'space-between';
            row.innerHTML = '<span style="font-size:11px;font-weight:700;">' + req.fromName + ' ' + req.fromTag + '</span>';
            var btns = document.createElement('div');
            btns.className = 'pill-row';
            var acc = document.createElement('button');
            acc.type = 'button';
            acc.className = 'btn btn-primary';
            acc.style.cssText = 'height:20px;padding:0 6px;font-size:10px;';
            acc.textContent = 'Accept';
            acc.onclick = function () {
              friendRequests.splice(idx, 1);
              if (!friendsList.some(function (f) { return f && f.tag === req.fromTag; })) {
                friendsList.push({ tag: req.fromTag, name: req.fromName, peerId: req.fromPeerId || '' });
              }
              persistFriends();
              var ack = { op: 'accept', fromTag: chatProfile.tag, fromName: chatProfile.name, fromPeerId: presenceTabId, toTag: req.fromTag };
              if (friendSyncChan) { try { friendSyncChan.postMessage(ack); } catch (_e) {} }
              if (mqttReady) mqttPublishJson('vux-global-chat-v1/friend/' + req.fromTag, ack);
              renderFriendsSidebar();
            };
            var dec = document.createElement('button');
            dec.type = 'button';
            dec.className = 'btn';
            dec.style.cssText = 'height:20px;padding:0 6px;font-size:10px;';
            dec.textContent = '×';
            dec.onclick = function () {
              friendRequests.splice(idx, 1);
              persistFriends();
              renderFriendsSidebar();
            };
            btns.appendChild(acc);
            btns.appendChild(dec);
            row.appendChild(btns);
            reqEl.appendChild(row);
          });
        }
        if (listEl) {
          listEl.innerHTML = '';
          if (!friendsList.length) {
            listEl.innerHTML = '<div class="sub" style="padding:3px 6px;font-size:11px;">Add friends by #ID above or right-click users</div>';
            return;
          }
          friendsList.forEach(function (fr) {
            var onlineId = resolvePeerIdByTag(fr.tag);
            var meta = onlineId ? presenceMeta[onlineId] : null;
            var row = document.createElement('div');
            row.className = 'chat-peer-row';
            row.style.justifyContent = 'space-between';
            var left = document.createElement('div');
            left.style.cssText = 'display:flex;align-items:center;gap:6px;min-width:0;flex:1;';
            var dot = document.createElement('span');
            dot.className = 'vux-status-dot ' + (meta ? ('st-' + (meta.status || 'online')) : '');
            if (!meta) dot.style.background = '#52525b';
            var nm = document.createElement('span');
            nm.style.cssText = 'font-size:11px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
            nm.textContent = (meta ? meta.name : fr.name) + ' ' + fr.tag;
            left.appendChild(dot);
            left.appendChild(nm);
            var acts = document.createElement('div');
            acts.className = 'pill-row';
            var dmBtn = document.createElement('button');
            dmBtn.type = 'button';
            dmBtn.className = 'btn';
            dmBtn.style.cssText = 'height:20px;padding:0 6px;font-size:10px;';
            dmBtn.textContent = 'DM';
            dmBtn.onclick = function () {
              openDirectMessageThread({ peerId: onlineId || ('tag_' + fr.tag), tag: fr.tag, name: (meta ? meta.name : fr.name), color: (meta ? meta.color : '#38bdf8') });
            };
            acts.appendChild(dmBtn);
            if (onlineId) {
              var clBtn = document.createElement('button');
              clBtn.type = 'button';
              clBtn.className = 'btn btn-primary';
              clBtn.style.cssText = 'height:20px;padding:0 6px;font-size:10px;';
              clBtn.textContent = 'Call';
              clBtn.onclick = function () { initiateVoiceCall({ peerId: onlineId, tag: fr.tag, name: meta.name, color: meta.color }); };
              acts.appendChild(clBtn);
            }
            row.appendChild(left);
            row.appendChild(acts);
            listEl.appendChild(row);
          });
        }
      }

      var addFriendForm = document.getElementById('chat-add-friend-form');
      var addFriendInput = document.getElementById('chat-add-friend-input');
      if (addFriendForm && addFriendInput) {
        addFriendForm.addEventListener('submit', function (e) {
          e.preventDefault();
          sendFriendRequestToTag(addFriendInput.value);
          addFriendInput.value = '';
        });
      }

      var activityFeedEl = document.getElementById('chat-activity-feed');
      var btnToggleActFeed = document.getElementById('btn-toggle-activity-feed');
      if (btnToggleActFeed && activityFeedEl) {
        btnToggleActFeed.addEventListener('click', function () {
          activityFeedEl.classList.toggle('open');
          btnToggleActFeed.classList.toggle('active', activityFeedEl.classList.contains('open'));
          renderActivityFeed();
        });
      }

      function renderActivityFeed() {
        if (!activityFeedEl) return;
        activityFeedEl.innerHTML = '';
        var cards = [];
        Object.keys(presencePeers).forEach(function (id) {
          var m = presenceMeta[id];
          if (!m) return;
          if (m.activity && m.activity.kind !== 'browsing') {
            cards.push({ meta: m, act: m.activity });
          }
        });
        if (!cards.length) {
          var empty = document.createElement('div');
          empty.className = 'sub';
          empty.style.fontSize = '11px';
          empty.textContent = 'No friends in a game, movie, or track right now — launch one or share your own activity!';
          activityFeedEl.appendChild(empty);
          return;
        }
        cards.forEach(function (item) {
          var card = document.createElement('div');
          card.className = 'chat-feed-card';
          var left = document.createElement('div');
          left.style.cssText = 'min-width:0;flex:1;';
          left.innerHTML = '<div style="font-size:11px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + item.meta.name + ' <span style="opacity:0.65;">' + (item.meta.tag || '') + '</span></div>' +
            '<div class="sub" style="font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + item.act.label + '</div>';
          var jBtn = document.createElement('button');
          jBtn.type = 'button';
          jBtn.className = 'btn btn-primary';
          jBtn.style.cssText = 'height:24px;padding:0 9px;font-size:10px;flex-shrink:0;';
          jBtn.textContent = 'Join';
          jBtn.onclick = function () {
            if (typeof launchSharedActivity === 'function') launchSharedActivity(item.act);
          };
          card.appendChild(left);
          card.appendChild(jBtn);
          activityFeedEl.appendChild(card);
        });
      }

      /* Group Chats */
      var createGroupModal = document.getElementById('vux-create-group-modal');
      var btnOpenCreateGroup = document.getElementById('btn-open-create-group');
      var btnCloseCreateGroup = document.getElementById('vux-group-create-close');
      var createGroupForm = document.getElementById('vux-create-group-form');
      var groupNameIn = document.getElementById('vux-group-name-in');
      var groupInvitesIn = document.getElementById('vux-group-invites-in');
      var groupFriendChecks = document.getElementById('vux-group-friend-checks');
      var activeChatMode = 'channel';
      var activeChatChannel = 'general';
      var activeDmKey = '';
      var activeGroupId = '';
      var chatReplyState = null;

      function handleIncomingGroupInvite(data) {
        if (!data || !data.id || !data.name) return;
        if (Array.isArray(data.members) && data.members.indexOf(chatProfile.tag) === -1 && data.targetTag !== chatProfile.tag) return;
        if (!groupChats.some(function (g) { return g && g.id === data.id; })) {
          groupChats.push({
            id: String(data.id),
            name: String(data.name).slice(0, 32),
            members: Array.isArray(data.members) ? data.members : [chatProfile.tag],
            creatorTag: String(data.creatorTag || '#0002')
          });
          persistGroups();
          renderGroupsSidebar();
          showToast('Added to group chat: ' + data.name);
        }
      }

      function handleIncomingGroupMsg(data) {
        if (!data || !data.id || !data.groupId || !data.text || seenGroupMsgIds[data.id]) return;
        seenGroupMsgIds[data.id] = true;
        if (!groupChats.some(function (g) { return g && g.id === data.groupId; })) return;
        groupMessagesMap[data.groupId] = groupMessagesMap[data.groupId] || [];
        if (groupMessagesMap[data.groupId].some(function (m) { return m && m.id === data.id; })) return;
        groupMessagesMap[data.groupId].push(data);
        groupMessagesMap[data.groupId] = groupMessagesMap[data.groupId].slice(-150);
        persistGroups();
        renderChatView();
      }
      if (groupSyncChan) {
        groupSyncChan.onmessage = function (ev) {
          if (!ev || !ev.data) return;
          if (ev.data.op === 'invite') handleIncomingGroupInvite(ev.data.group);
          else if (ev.data.op === 'msg') handleIncomingGroupMsg(ev.data.msg);
        };
      }

      function renderGroupsSidebar() {
        var el = document.getElementById('chat-groups-list');
        if (!el) return;
        el.innerHTML = '';
        if (!groupChats.length) {
          el.innerHTML = '<div class="sub" style="padding:3px 6px;font-size:11px;">No group rooms yet — click + New</div>';
          return;
        }
        groupChats.forEach(function (grp) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'chat-ch-btn' + (activeChatMode === 'group' && activeGroupId === grp.id ? ' active' : '');
          btn.textContent = '👥 ' + grp.name + ' (' + (grp.members ? grp.members.length : 1) + ')';
          btn.onclick = function () {
            activeChatMode = 'group';
            activeGroupId = grp.id;
            renderChatView();
          };
          el.appendChild(btn);
        });
      }

      if (btnOpenCreateGroup && createGroupModal) {
        btnOpenCreateGroup.addEventListener('click', function () {
          if (groupNameIn) groupNameIn.value = '';
          if (groupInvitesIn) groupInvitesIn.value = '';
          if (groupFriendChecks) {
            groupFriendChecks.innerHTML = '';
            friendsList.forEach(function (fr) {
              var b = document.createElement('button');
              b.type = 'button';
              b.className = 'pill-btn';
              b.style.cssText = 'height:24px;padding:0 8px;font-size:10px;';
              b.textContent = '+ ' + fr.name + ' (' + fr.tag + ')';
              b.onclick = function () {
                if (!groupInvitesIn) return;
                var cur = groupInvitesIn.value ? groupInvitesIn.value.split(',').map(function (s) { return s.trim(); }).filter(Boolean) : [];
                if (cur.indexOf(fr.tag) === -1) cur.push(fr.tag);
                groupInvitesIn.value = cur.join(', ');
              };
              groupFriendChecks.appendChild(b);
            });
          }
          createGroupModal.classList.add('open');
          if (groupNameIn) setTimeout(function () { groupNameIn.focus(); }, 30);
        });
      }
      if (btnCloseCreateGroup && createGroupModal) {
        btnCloseCreateGroup.addEventListener('click', function () { createGroupModal.classList.remove('open'); });
      }
      if (createGroupModal) {
        createGroupModal.addEventListener('click', function (e) { if (e.target === createGroupModal) createGroupModal.classList.remove('open'); });
      }
      if (createGroupForm && groupNameIn) {
        createGroupForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var gName = (groupNameIn.value || '').trim().slice(0, 32);
          if (!gName) return;
          var rawInv = groupInvitesIn ? groupInvitesIn.value : '';
          var members = [chatProfile.tag];
          rawInv.split(/[,\\s]+/).forEach(function (tok) {
            var nt = normalizeTagClient(tok);
            if (nt && members.indexOf(nt) === -1) members.push(nt);
          });
          var grp = {
            id: 'grp_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            name: gName,
            members: members,
            creatorTag: chatProfile.tag
          };
          groupChats.push(grp);
          groupMessagesMap[grp.id] = [];
          persistGroups();
          members.forEach(function (tg) {
            if (tg === chatProfile.tag) return;
            var invObj = Object.assign({ targetTag: tg }, grp);
            if (groupSyncChan) { try { groupSyncChan.postMessage({ op: 'invite', group: invObj }); } catch (_e) {} }
            if (mqttReady) mqttPublishJson('vux-global-chat-v1/group-invite/' + tg, invObj);
          });
          activeChatMode = 'group';
          activeGroupId = grp.id;
          setSocialSidebarTab('groups');
          renderChatView();
          if (createGroupModal) createGroupModal.classList.remove('open');
          showToast('Created group room: ' + gName);
        });
      }

      /* ---------------- BUILT-IN DISCORD-STYLED COMMUNITY CHAT & DIRECT MESSAGES (VUX CHAT) ---------------- */
      var chatChannels = Array.isArray(CFG.chatChannels) ? CFG.chatChannels : [{ id: 'general', name: 'general', topic: 'Vux chat' }];

      var dmThreads = Object.create(null);
      try {
        var savedDms = safeLSGet('vux_dm_threads_v1');
        if (savedDms) dmThreads = JSON.parse(savedDms) || Object.create(null);
      } catch (_e) {}

      var chatMessages = [];
      try {
        var savedChat = safeLSGet('vux_chat_messages_v1');
        if (savedChat) chatMessages = JSON.parse(savedChat) || [];
      } catch (_e) {}
      if (!Array.isArray(chatMessages) || !chatMessages.length) {
        chatMessages = Array.isArray(CFG.initialChatMessages) ? CFG.initialChatMessages.slice() : [];
        safeLSSet('vux_chat_messages_v1', JSON.stringify(chatMessages));
      }

      if (chatSyncChan) {
        chatSyncChan.onmessage = function (ev) {
          if (!ev || !ev.data || ev.data.type !== 'sync' || !Array.isArray(ev.data.messages)) return;
          chatMessages = ev.data.messages;
          safeLSSet('vux_chat_messages_v1', JSON.stringify(chatMessages));
          renderChatView();
        };
      }

      function persistAndBroadcastChat() {
        safeLSSet('vux_chat_messages_v1', JSON.stringify(chatMessages.slice(-240)));
        if (chatSyncChan) {
          try { chatSyncChan.postMessage({ type: 'sync', messages: chatMessages }); } catch (_e) {}
        }
      }

      function persistDms() {
        try { safeLSSet('vux_dm_threads_v1', JSON.stringify(dmThreads)); } catch (_e) {}
      }

      function handleIncomingDmPayload(data) {
        if (!data || !data.id || !data.text || seenDmIds[data.id]) return;
        if (data.to !== presenceTabId && data.from !== presenceTabId) return;
        seenDmIds[data.id] = true;
        var peerId = data.from === presenceTabId ? data.to : data.from;
        var peerName = data.from === presenceTabId ? (data.toName || 'Vux User') : (data.fromName || 'Vux User');
        var peerColor = data.from === presenceTabId ? (data.toColor || '#38bdf8') : (data.fromColor || '#38bdf8');
        if (peerId) upsertPresencePeer(peerId, { name: peerName, color: peerColor, tag: data.from === presenceTabId ? data.toTag : data.fromTag });
        var key = 'dm_' + peerId;
        if (!dmThreads[key]) {
          dmThreads[key] = { peerId: peerId, peerTag: data.from === presenceTabId ? (data.toTag || '') : (data.fromTag || ''), peerName: peerName, peerColor: peerColor, messages: [] };
        }
        dmThreads[key].peerName = peerName;
        dmThreads[key].peerColor = peerColor;
        dmThreads[key].messages.push({
          id: String(data.id).slice(0, 64),
          author: String(data.fromName || 'Guest').slice(0, 24),
          authorTag: normalizeTagClient(data.fromTag) || undefined,
          isOwner: Boolean(data.isOwner && data.fromTag === '#0001'),
          avatarColor: data.fromColor || '#38bdf8',
          peerId: String(data.from || '').slice(0, 32),
          text: String(data.text).slice(0, 420),
          activityCard: sanitizeActivityPayload(data.activityCard),
          timestamp: Number(data.timestamp) || Date.now()
        });
        dmThreads[key].messages = dmThreads[key].messages.slice(-120);
        persistDms();
        renderChatView();
        if (data.from !== presenceTabId && (!isViewVisible('chat') || activeChatMode !== 'dm' || activeDmKey !== key)) {
          showToast('DM from ' + peerName + ': ' + String(data.text).slice(0, 50));
        }
      }
      if (dmSyncChan) {
        dmSyncChan.onmessage = function (ev) {
          if (ev && ev.data) handleIncomingDmPayload(ev.data);
        };
      }

      function openDirectMessageThread(userObj) {
        if (!userObj) return;
        var peerId = userObj.peerId || (userObj.tag ? resolvePeerIdByTag(userObj.tag) : '') || resolvePeerIdByName(userObj.name) || ('name_' + String(userObj.name || 'guest').toLowerCase().replace(/[^a-z0-9]/g, ''));
        var key = 'dm_' + peerId;
        if (!dmThreads[key]) {
          dmThreads[key] = {
            peerId: peerId,
            peerTag: userObj.tag || '',
            peerName: userObj.name || 'Vux User',
            peerColor: userObj.color || '#38bdf8',
            messages: []
          };
          persistDms();
        }
        activeChatMode = 'dm';
        activeDmKey = key;
        setSocialSidebarTab('dms');
        switchView('chat');
        renderChatView();
        var msgInEl = document.getElementById('chat-message-input');
        if (msgInEl) setTimeout(function () { msgInEl.focus(); }, 30);
      }

      function renderChatOnlineUsers() {
        var listEl = document.getElementById('chat-online-users');
        var headEl = document.getElementById('chat-online-heading');
        if (!listEl) return;
        var ids = Object.keys(presencePeers).filter(function (id) { return presenceMeta[id]; });
        if (headEl) headEl.textContent = 'Online Users (' + Math.max(1, ids.length) + ')';
        listEl.innerHTML = '';
        ids.sort(function (a, b) {
          if (a === presenceTabId) return -1;
          if (b === presenceTabId) return 1;
          return String(presenceMeta[a].name || '').localeCompare(String(presenceMeta[b].name || ''));
        });
        ids.forEach(function (id) {
          var meta = presenceMeta[id];
          var row = document.createElement('div');
          row.className = 'chat-peer-row';
          var left = document.createElement('div');
          left.style.cssText = 'display:flex;align-items:center;gap:7px;min-width:0;flex:1;';
          var dot = document.createElement('span');
          dot.className = 'vux-status-dot st-' + (meta.status || 'online');
          var nameStack = document.createElement('div');
          nameStack.style.cssText = 'display:flex;flex-direction:column;min-width:0;flex:1;';
          var nmRow = document.createElement('div');
          nmRow.style.cssText = 'display:flex;align-items:center;gap:4px;min-width:0;';
          var nm = document.createElement('span');
          nm.style.cssText = 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;color:' + (meta.color || 'var(--text)') + ';';
          nm.textContent = meta.name + (id === presenceTabId ? ' (You)' : '');
          nmRow.appendChild(nm);
          if (meta.isOwner && meta.tag === '#0001') {
            var ow = document.createElement('span');
            ow.className = 'vux-owner-pill';
            ow.textContent = '👑 #0001';
            nmRow.appendChild(ow);
          } else if (meta.tag) {
            var tg = document.createElement('span');
            tg.className = 'vux-id-tag';
            tg.textContent = meta.tag;
            nmRow.appendChild(tg);
          }
          nameStack.appendChild(nmRow);
          if (meta.activity && meta.activity.label && meta.activity.kind !== 'browsing') {
            var actEl = document.createElement('span');
            actEl.className = 'chat-peer-activity';
            actEl.textContent = meta.activity.label;
            nameStack.appendChild(actEl);
          }
          left.appendChild(dot);
          left.appendChild(nameStack);

          var moreBtn = document.createElement('button');
          moreBtn.type = 'button';
          moreBtn.className = 'chat-peer-more-btn';
          moreBtn.textContent = '⋯';
          moreBtn.title = 'User actions (Call, DM, Add Friend, Copy)';
          moreBtn.onclick = function (ev) {
            ev.stopPropagation();
            var r = moreBtn.getBoundingClientRect();
            openUserContextMenu(r.left, r.bottom + 4, { peerId: id, tag: meta.tag, name: meta.name, color: meta.color });
          };
          row.addEventListener('contextmenu', function (ev) {
            ev.preventDefault();
            openUserContextMenu(ev.clientX, ev.clientY, { peerId: id, tag: meta.tag, name: meta.name, color: meta.color });
          });
          row.onclick = function (ev) {
            var r = row.getBoundingClientRect();
            openUserContextMenu(ev.clientX || r.left, (ev.clientY || r.bottom) + 4, { peerId: id, tag: meta.tag, name: meta.name, color: meta.color });
          };
          row.appendChild(left);
          row.appendChild(moreBtn);
          listEl.appendChild(row);
        });
      }

      function renderChatDmSidebar() {
        var dmListEl = document.getElementById('chat-dm-list');
        if (!dmListEl) return;
        dmListEl.innerHTML = '';
        var keys = Object.keys(dmThreads);
        if (!keys.length) {
          var empty = document.createElement('div');
          empty.className = 'sub';
          empty.style.cssText = 'padding:2px 6px;font-size:11px;';
          empty.textContent = 'Right-click a user to DM or call';
          dmListEl.appendChild(empty);
          return;
        }
        keys.forEach(function (k) {
          var thr = dmThreads[k];
          if (!thr) return;
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'chat-ch-btn' + (activeChatMode === 'dm' && activeDmKey === k ? ' active' : '');
          btn.textContent = '@ ' + thr.peerName + (thr.peerTag ? (' ' + thr.peerTag) : '');
          btn.onclick = function () {
            activeChatMode = 'dm';
            activeDmKey = k;
            renderChatView();
          };
          dmListEl.appendChild(btn);
        });
      }

      function renderChatProfileControls() {
        refreshProfileHeaderUi();
      }

      function reactToChatMsg(msg, emoji) {
        if (!msg || !emoji) return;
        msg.reactions = msg.reactions || {};
        msg.reactions[emoji] = Number(msg.reactions[emoji] || 0) + 1;
        persistAndBroadcastChat();
        renderChatView();
        mqttPublishJson('vux-global-chat-v1/react/' + (msg.channelId || activeChatChannel), {
          msgId: msg.id,
          emoji: emoji,
          peerId: presenceTabId,
          seq: Date.now()
        });
      }

      function renderChatView() {
        var chListEl = document.getElementById('chat-channel-list');
        var msgListEl = document.getElementById('chat-messages');
        var titleEl = document.getElementById('chat-active-channel-title');
        var topicEl = document.getElementById('chat-active-channel-topic');
        var msgInEl = document.getElementById('chat-message-input');
        var callDmBtn = document.getElementById('chat-call-dm-peer-btn');
        if (!chListEl || !msgListEl) return;

        chListEl.innerHTML = '';
        var activeSpec = chatChannels[0];
        chatChannels.forEach(function (ch) {
          if (ch.id === activeChatChannel) activeSpec = ch;
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'chat-ch-btn' + (activeChatMode === 'channel' && ch.id === activeChatChannel ? ' active' : '');
          btn.setAttribute('data-chat-channel', ch.id);
          btn.textContent = '# ' + ch.name;
          btn.onclick = function () {
            activeChatMode = 'channel';
            activeChatChannel = ch.id;
            renderChatView();
          };
          chListEl.appendChild(btn);
        });

        renderChatOnlineUsers();
        renderChatDmSidebar();
        renderFriendsSidebar();
        renderGroupsSidebar();
        refreshProfileHeaderUi();
        enforceModerationState();

        var activeDmThread = activeChatMode === 'dm' ? dmThreads[activeDmKey] : null;
        var activeGroup = activeChatMode === 'group' ? groupChats.find(function (g) { return g && g.id === activeGroupId; }) : null;
        if (activeDmThread) {
          if (titleEl) titleEl.textContent = '@ ' + activeDmThread.peerName;
          if (topicEl) topicEl.textContent = 'Private direct message thread · right-click or use Call User for 1-on-1 WebRTC voice';
          if (msgInEl) msgInEl.placeholder = 'Direct message @' + activeDmThread.peerName + '...';
          if (callDmBtn) {
            callDmBtn.style.display = 'inline-flex';
            callDmBtn.onclick = function () {
              initiateVoiceCall({
                peerId: activeDmThread.peerId,
                tag: activeDmThread.peerTag,
                name: activeDmThread.peerName,
                color: activeDmThread.peerColor
              });
            };
          }
        } else if (activeGroup) {
          if (titleEl) titleEl.textContent = '👥 ' + activeGroup.name;
          if (topicEl) topicEl.textContent = 'Members: ' + (activeGroup.members || []).join(', ');
          if (msgInEl) msgInEl.placeholder = 'Message ' + activeGroup.name + '...';
          if (callDmBtn) callDmBtn.style.display = 'none';
        } else {
          activeChatMode = 'channel';
          if (titleEl && activeSpec) titleEl.textContent = '#' + activeSpec.name;
          if (topicEl && activeSpec) topicEl.textContent = activeSpec.topic;
          if (msgInEl && activeSpec) msgInEl.placeholder = 'Message #' + activeSpec.name + '...';
          if (callDmBtn) callDmBtn.style.display = 'none';
        }

        var roomMsgs = activeDmThread
          ? (activeDmThread.messages || [])
          : (activeGroup
              ? (groupMessagesMap[activeGroup.id] || [])
              : chatMessages.filter(function (m) { return m && m.channelId === activeChatChannel; }));

        msgListEl.innerHTML = '';
        roomMsgs.forEach(function (m) {
          if (m.authorTag && bannedTagsMap[m.authorTag]) return;
          var row = document.createElement('div');
          row.className = 'chat-msg';
          var userCtxPayload = { peerId: m.peerId || '', tag: m.authorTag || '', name: m.author, color: m.avatarColor || '#38bdf8' };

          var av = document.createElement('div');
          applyAvatarVisual(av, {
            name: m.author,
            color: m.avatarColor || '#38bdf8',
            border: m.avatarBorder || (m.isOwner ? 'owner-gold' : 'none'),
            avatarPresetId: m.avatarPresetId,
            avatarDataUrl: m.avatarDataUrl
          });
          av.style.cursor = 'pointer';
          av.addEventListener('contextmenu', function (ev) {
            ev.preventDefault();
            openUserContextMenu(ev.clientX, ev.clientY, userCtxPayload);
          });

          var body = document.createElement('div');
          body.className = 'chat-msg-body';

          if (m.replyToAuthor) {
            var rep = document.createElement('div');
            rep.className = 'chat-reply-quote';
            rep.textContent = 'Replying to ' + m.replyToAuthor + ': ' + (m.replyToSnippet || '');
            body.appendChild(rep);
          }

          var meta = document.createElement('div');
          meta.style.cssText = 'display:flex;align-items:center;gap:6px;flex-wrap:wrap;';
          var auth = document.createElement('span');
          auth.style.cssText = 'font-size:13px;font-weight:700;cursor:pointer;color:' + (m.avatarColor || 'var(--accent)') + ';';
          auth.textContent = m.author;
          auth.title = 'Right-click for Call / DM / Add Friend';
          auth.addEventListener('contextmenu', function (ev) {
            ev.preventDefault();
            openUserContextMenu(ev.clientX, ev.clientY, userCtxPayload);
          });
          meta.appendChild(auth);
          if (m.isOwner && m.authorTag === '#0001') {
            var ownPill = document.createElement('span');
            ownPill.className = 'vux-owner-pill';
            ownPill.textContent = '👑 Owner #0001';
            meta.appendChild(ownPill);
          } else if (m.authorTag) {
            var idPillEl = document.createElement('span');
            idPillEl.className = 'vux-id-tag';
            idPillEl.textContent = m.authorTag;
            meta.appendChild(idPillEl);
          }
          var ts = document.createElement('span');
          ts.className = 'sub';
          ts.style.fontSize = '10px';
          ts.textContent = new Date(m.timestamp || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          meta.appendChild(ts);

          var txt = document.createElement('div');
          txt.style.cssText = 'font-size:13px;line-height:1.45;color:var(--text);word-break:break-word;';
          txt.textContent = m.text;

          var reacts = document.createElement('div');
          reacts.className = 'chat-reactions-row';
          var rxObj = m.reactions || {};
          Object.keys(rxObj).forEach(function (emoji) {
            if (!rxObj[emoji]) return;
            var pill = document.createElement('button');
            pill.type = 'button';
            pill.className = 'chat-react-pill';
            pill.textContent = emoji + ' ' + rxObj[emoji];
            pill.onclick = function () { reactToChatMsg(m, emoji); };
            reacts.appendChild(pill);
          });

          var tools = document.createElement('div');
          tools.className = 'chat-hover-tools';
          if (activeChatMode === 'channel') {
            ['🔥', '👍', '❤️', '🎮'].forEach(function (em) {
              var eb = document.createElement('button');
              eb.type = 'button';
              eb.className = 'chat-tool-btn';
              eb.textContent = em;
              eb.onclick = function () { reactToChatMsg(m, em); };
              tools.appendChild(eb);
            });
            var repBtn = document.createElement('button');
            repBtn.type = 'button';
            repBtn.className = 'chat-tool-btn';
            repBtn.textContent = 'Reply';
            repBtn.onclick = function () {
              chatReplyState = { author: m.author, snippet: String(m.text || '').slice(0, 60) };
              var ban = document.getElementById('chat-reply-banner');
              var pre = document.getElementById('chat-reply-preview');
              if (ban && pre) {
                pre.textContent = 'Replying to ' + m.author + ': "' + chatReplyState.snippet + '"';
                ban.style.display = 'flex';
              }
              if (msgInEl) msgInEl.focus();
            };
            tools.appendChild(repBtn);
          }
          var moreUserBtn = document.createElement('button');
          moreUserBtn.type = 'button';
          moreUserBtn.className = 'chat-tool-btn';
          moreUserBtn.textContent = '⋯';
          moreUserBtn.title = 'Call / DM / Add Friend / Copy';
          moreUserBtn.onclick = function () {
            var r = moreUserBtn.getBoundingClientRect();
            openUserContextMenu(r.left, r.bottom + 4, userCtxPayload);
          };
          tools.appendChild(moreUserBtn);

          body.appendChild(meta);
          body.appendChild(txt);
          if (m.activityCard && m.activityCard.label && m.activityCard.kind) {
            var acWrap = document.createElement('div');
            acWrap.className = 'chat-activity-card';
            var acLeft = document.createElement('div');
            acLeft.style.cssText = 'min-width:0;flex:1;display:flex;flex-direction:column;gap:2px;';
            var acEye = document.createElement('span');
            acEye.className = 'eyebrow';
            acEye.style.fontSize = '9px';
            acEye.textContent = m.activityCard.kind === 'game' ? 'SHARED GAME' : (m.activityCard.kind === 'movie' ? 'SHARED MOVIE / SHOW' : (m.activityCard.kind === 'music' ? 'SHARED TRACK' : 'ACTIVITY'));
            var acTitle = document.createElement('strong');
            acTitle.style.cssText = 'font-size:12px;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
            acTitle.textContent = m.activityCard.label;
            acLeft.appendChild(acEye);
            acLeft.appendChild(acTitle);
            if (m.activityCard.detail) {
              var acSub = document.createElement('span');
              acSub.className = 'sub';
              acSub.textContent = m.activityCard.detail;
              acLeft.appendChild(acSub);
            }
            var acBtn = document.createElement('button');
            acBtn.type = 'button';
            acBtn.className = 'btn btn-primary';
            acBtn.style.cssText = 'height:28px;padding:0 10px;font-size:11px;flex-shrink:0;';
            acBtn.textContent = m.activityCard.kind === 'game' ? 'Play Game' : (m.activityCard.kind === 'movie' ? 'Watch Now' : (m.activityCard.kind === 'music' ? 'Play Track' : 'Open'));
            acBtn.onclick = function () {
              if (typeof launchSharedActivity === 'function') launchSharedActivity(m.activityCard);
            };
            acWrap.appendChild(acLeft);
            acWrap.appendChild(acBtn);
            body.appendChild(acWrap);
          }
          if (reacts.children.length) body.appendChild(reacts);
          row.appendChild(av);
          row.appendChild(body);
          row.appendChild(tools);
          msgListEl.appendChild(row);
        });
        msgListEl.scrollTop = msgListEl.scrollHeight;
      }

      var chatReplyCancel = document.getElementById('chat-reply-cancel');
      if (chatReplyCancel) {
        chatReplyCancel.addEventListener('click', function () {
          chatReplyState = null;
          var ban = document.getElementById('chat-reply-banner');
          if (ban) ban.style.display = 'none';
        });
      }
      var chatClearBtn = document.getElementById('chat-clear-channel-btn');
      if (chatClearBtn) {
        chatClearBtn.addEventListener('click', function () {
          if (activeChatMode === 'dm' && dmThreads[activeDmKey]) {
            dmThreads[activeDmKey].messages = [];
            persistDms();
            renderChatView();
            showToast('Cleared DM thread.');
            return;
          }
          if (activeChatMode === 'group' && activeGroupId) {
            groupMessagesMap[activeGroupId] = [];
            persistGroups();
            renderChatView();
            showToast('Cleared group chat.');
            return;
          }
          var seeds = (CFG.initialChatMessages || []).filter(function (m) { return m.channelId === activeChatChannel; });
          chatMessages = chatMessages.filter(function (m) { return m.channelId !== activeChatChannel; }).concat(seeds);
          persistAndBroadcastChat();
          renderChatView();
          showToast('Reset #' + activeChatChannel + ' to starter messages.');
        });
      }
      var chatForm = document.getElementById('chat-composer-form');
      var chatInput = document.getElementById('chat-message-input');
      if (chatForm && chatInput) {
        chatForm.addEventListener('submit', function (e) {
          e.preventDefault();
          if (!chatProfile.isOwner && bannedTagsMap[chatProfile.tag]) {
            enforceModerationState();
            return;
          }
          if (!chatProfile.isOwner && mutedTagsMap[chatProfile.tag]) {
            showToast('You are muted by 👑 Owner #0001.');
            return;
          }
          var text = (chatInput.value || '').trim().slice(0, 420);
          if (!text) return;
          var now = Date.now();
          if (now - lastChatSendAt < 800) return;
          lastChatSendAt = now;

          if (activeChatMode === 'dm' && dmThreads[activeDmKey]) {
            var thr = dmThreads[activeDmKey];
            var dmPayload = {
              id: 'dm_' + now + '_' + Math.random().toString(36).slice(2, 7),
              from: presenceTabId,
              fromTag: chatProfile.tag,
              isOwner: Boolean(chatProfile.isOwner && chatProfile.tag === '#0001'),
              fromName: chatProfile.name || 'Guest',
              fromColor: chatProfile.color || '#38bdf8',
              to: thr.peerId,
              toTag: thr.peerTag || '',
              toName: thr.peerName,
              toColor: thr.peerColor,
              text: text,
              timestamp: now
            };
            chatInput.value = '';
            handleIncomingDmPayload(dmPayload);
            if (dmSyncChan) { try { dmSyncChan.postMessage(dmPayload); } catch (_e) {} }
            if (mqttReady) mqttPublishJson('vux-global-chat-v1/dm/' + thr.peerId, dmPayload);
            return;
          }

          if (activeChatMode === 'group' && activeGroupId) {
            var gMsg = {
              id: 'gmsg_' + now + '_' + Math.random().toString(36).slice(2, 7),
              groupId: activeGroupId,
              peerId: presenceTabId,
              author: chatProfile.name || 'Guest',
              authorTag: chatProfile.tag,
              isOwner: Boolean(chatProfile.isOwner && chatProfile.tag === '#0001'),
              avatarColor: chatProfile.color || '#38bdf8',
              avatarPresetId: chatProfile.avatarPresetId,
              avatarDataUrl: (chatProfile.avatarDataUrl && chatProfile.avatarDataUrl.length < 28000) ? chatProfile.avatarDataUrl : '',
              avatarBorder: chatProfile.border,
              text: text,
              timestamp: now,
              reactions: {}
            };
            chatInput.value = '';
            handleIncomingGroupMsg(gMsg);
            if (groupSyncChan) { try { groupSyncChan.postMessage({ op: 'msg', msg: gMsg }); } catch (_e) {} }
            if (mqttReady) mqttPublishJson('vux-global-chat-v1/group-msg/' + activeGroupId, gMsg);
            return;
          }

          var nextMsg = {
            id: 'msg_' + now + '_' + Math.random().toString(36).slice(2, 7),
            channelId: activeChatChannel,
            peerId: presenceTabId,
            author: chatProfile.name || 'Guest',
            authorTag: chatProfile.tag,
            isOwner: Boolean(chatProfile.isOwner && chatProfile.tag === '#0001'),
            avatarColor: chatProfile.color || '#38bdf8',
            avatarPresetId: chatProfile.avatarPresetId,
            avatarDataUrl: (chatProfile.avatarDataUrl && chatProfile.avatarDataUrl.length < 28000) ? chatProfile.avatarDataUrl : '',
            avatarBorder: chatProfile.border,
            text: text,
            timestamp: now,
            replyToAuthor: chatReplyState ? chatReplyState.author : undefined,
            replyToSnippet: chatReplyState ? chatReplyState.snippet : undefined,
            reactions: {}
          };
          seenMqttMsgIds[nextMsg.id] = true;
          chatMessages.push(nextMsg);
          chatInput.value = '';
          chatReplyState = null;
          var ban = document.getElementById('chat-reply-banner');
          if (ban) ban.style.display = 'none';
          persistAndBroadcastChat();
          renderChatView();
          mqttPublishJson('vux-global-chat-v1/msg/' + activeChatChannel, nextMsg);
          if (typeof recordVuxStat === 'function') recordVuxStat('messagesSent', 1);
        });
      }

      async function launchSharedActivity(card) {
        if (!card || !card.kind) return;
        var p = card.payload && typeof card.payload === 'object' ? card.payload : {};
        if (card.kind === 'game') {
          var foundGame = null;
          if (p.id && Array.isArray(mergedModules)) {
            foundGame = mergedModules.find(function (g) { return g && g.id === p.id; });
          }
          if (!foundGame && p.url && /^https?:/i.test(String(p.url))) {
            foundGame = {
              id: String(p.id || ('shared-' + Date.now())),
              name: String(p.name || card.label || 'Shared Game').replace(/^Playing\\s+/i, ''),
              provider: String(p.provider || 'shared'),
              url: String(p.url),
              baseUrl: /^https?:/i.test(String(p.baseUrl || '')) ? String(p.baseUrl) : ''
            };
          }
          if (foundGame) {
            launchStudyModule(foundGame);
          } else {
            switchView('modules');
            showToast('Could not match shared game URL — opened Games Hub.');
          }
        } else if (card.kind === 'movie') {
          var pool = typeof getActiveCinemaPool === 'function' ? getActiveCinemaPool() : [];
          var foundMovie = p.id ? pool.find(function (m) { return m && m.id === p.id; }) : null;
          if (!foundMovie && p.title) {
            foundMovie = {
              id: String(p.id || ('shared:' + Date.now())),
              externalId: String(p.externalId || ''),
              source: String(p.source || 'tvmaze'),
              title: String(p.title),
              year: String(p.year || ''),
              genres: [],
              summary: 'Shared via Vux Chat',
              watchPageUrl: /^https?:/i.test(String(p.watchPageUrl || '')) ? String(p.watchPageUrl) : ''
            };
          }
          if (foundMovie) openMovie(foundMovie);
          else switchView('movies');
        } else if (card.kind === 'music') {
          if (p.mode === 'station' && typeof p.stationIdx === 'number') {
            switchView('music');
            selectStation(p.stationIdx, true);
            return;
          }
          if (p.id && Array.isArray(musicLibraryTracks)) {
            var libIdx = musicLibraryTracks.findIndex(function (t) { return t && t.id === p.id; });
            if (libIdx !== -1) {
              switchView('music');
              playLibraryTrack(libIdx);
              return;
            }
          }
          if (p.streamUrl && /^https?:/i.test(String(p.streamUrl)) && globalAudioEl) {
            switchView('music');
            audioMode = 'library';
            stopStationTimers();
            globalAudioEl.src = String(p.streamUrl);
            if (audioCatEl) audioCatEl.textContent = String(p.genre || 'SHARED TRACK').toUpperCase();
            if (audioTitleEl) audioTitleEl.textContent = String(p.title || card.label);
            if (audioDescEl) audioDescEl.textContent = String(p.artist || 'Shared via Vux Chat');
            startAudioPlayback();
            setCurrentUserActivity('music', 'Listening to ' + String(p.title || card.label), String(p.artist || 'Shared'), p);
          } else {
            switchView('music');
            showToast('Opened MP3 Studio.');
          }
        } else {
          switchView('browser');
        }
      }

      var shareActivityBtn = document.getElementById('chat-share-activity-btn');
      if (shareActivityBtn) {
        shareActivityBtn.addEventListener('click', function () {
          if (!chatProfile.isOwner && mutedTagsMap[chatProfile.tag]) {
            showToast('You are muted by 👑 Owner #0001.');
            return;
          }
          var act = sanitizeActivityPayload(currentUserActivity);
          if (!act || act.kind === 'browsing') {
            if (activeModuleObj) {
              act = {
                kind: 'game',
                label: 'Playing ' + activeModuleObj.name,
                detail: String(activeModuleObj.provider || 'arcade').toUpperCase(),
                payload: { id: activeModuleObj.id, name: activeModuleObj.name, provider: activeModuleObj.provider, url: activeModuleObj.url, baseUrl: activeModuleObj.baseUrl || '' }
              };
            } else if (activeMovieObj) {
              act = {
                kind: 'movie',
                label: 'Watching ' + activeMovieObj.title,
                detail: String(activeMovieObj.source || 'Cinema'),
                payload: { id: activeMovieObj.id, externalId: activeMovieObj.externalId, source: activeMovieObj.source, title: activeMovieObj.title, watchPageUrl: activeMovieObj.watchPageUrl || '' }
              };
            } else if (audioTitleEl && audioTitleEl.textContent) {
              var trPayload = (audioMode === 'library' && activeLibraryList[activeLibraryIdx])
                ? { mode: 'library', id: activeLibraryList[activeLibraryIdx].id, title: activeLibraryList[activeLibraryIdx].title, artist: activeLibraryList[activeLibraryIdx].artist, streamUrl: activeLibraryList[activeLibraryIdx].streamUrl, genre: activeLibraryList[activeLibraryIdx].genre }
                : { mode: 'station', stationIdx: activeStationIdx, title: audioTitleEl.textContent, artist: audioDescEl ? audioDescEl.textContent : 'StudyHub' };
              act = {
                kind: 'music',
                label: 'Listening to ' + audioTitleEl.textContent,
                detail: audioDescEl ? audioDescEl.textContent : 'StudyHub Audio',
                payload: trPayload
              };
            }
          }
          if (!act || act.kind === 'browsing') {
            showToast('Launch a game, movie, or MP3 track first to share it!');
            return;
          }
          var now = Date.now();
          if (activeChatMode === 'dm' && dmThreads[activeDmKey]) {
            var thr = dmThreads[activeDmKey];
            var dmPayload = {
              id: 'dm_' + now + '_' + Math.random().toString(36).slice(2, 7),
              from: presenceTabId,
              fromTag: chatProfile.tag,
              isOwner: Boolean(chatProfile.isOwner && chatProfile.tag === '#0001'),
              fromName: chatProfile.name || 'Guest',
              fromColor: chatProfile.color || '#38bdf8',
              to: thr.peerId,
              toTag: thr.peerTag || '',
              toName: thr.peerName,
              toColor: thr.peerColor,
              text: act.label,
              activityCard: act,
              timestamp: now
            };
            handleIncomingDmPayload(dmPayload);
            if (dmSyncChan) { try { dmSyncChan.postMessage(dmPayload); } catch (_e) {} }
            if (mqttReady) mqttPublishJson('vux-global-chat-v1/dm/' + thr.peerId, dmPayload);
            return;
          }
          var actMsg = {
            id: 'msg_' + now + '_' + Math.random().toString(36).slice(2, 7),
            channelId: activeChatChannel,
            peerId: presenceTabId,
            author: chatProfile.name || 'Guest',
            authorTag: chatProfile.tag,
            isOwner: Boolean(chatProfile.isOwner && chatProfile.tag === '#0001'),
            avatarColor: chatProfile.color || '#38bdf8',
            avatarPresetId: chatProfile.avatarPresetId,
            avatarBorder: chatProfile.border,
            text: 'Shared live activity:',
            activityCard: act,
            timestamp: now,
            reactions: {}
          };
          seenMqttMsgIds[actMsg.id] = true;
          chatMessages.push(actMsg);
          persistAndBroadcastChat();
          renderChatView();
          mqttPublishJson('vux-global-chat-v1/msg/' + activeChatChannel, actMsg);
          showToast('Shared "' + act.label + '" to #' + activeChatChannel);
        });
      }

      var chatMqttStarted = false;
      function ensureLiveMqttStarted() {
        if (chatMqttStarted) return;
        chatMqttStarted = true;
        connectLiveMqtt();
      }

      updateOnlineBadgeCount();
      renderChatProfileControls();
      enforceModerationState();
      setTimeout(function () {
        if (customSettings && customSettings.ultraLowEnd && currentView !== 'chat') {
          setChatSyncStatusLabel('Paused (Potato Mode)');
          return;
        }
        ensureLiveMqttStarted();
      }, 450);

      /* ---------------- PICTURE-IN-PICTURE FLOATING BROWSER WIDGET ---------------- */
      var pipEl = document.getElementById('vux-pip-widget');
      var pipFrame = document.getElementById('vux-pip-frame');
      var pipTitleEl = document.getElementById('vux-pip-title');
      var pipDragHandle = document.getElementById('vux-pip-drag-handle');
      var pipMinBtn = document.getElementById('vux-pip-min');
      var pipCloseBtn = document.getElementById('vux-pip-close');

      async function openVuxPip(targetUrl, title, useProxy) {
        if (!pipEl || !pipFrame) return;
        if (pipTitleEl) pipTitleEl.textContent = title || 'Vux Mini Player';
        pipEl.classList.remove('minimized');
        pipEl.classList.add('open');
        pipFrame.removeAttribute('srcdoc');
        if (useProxy && /^https?:/i.test(String(targetUrl || ''))) {
          var res = await resolveScramUrlViaBridge(targetUrl);
          pipFrame.src = res.encodedUrl || (CFG.origin + '/scram/' + encodeURIComponent(targetUrl));
        } else {
          pipFrame.src = targetUrl;
        }
      }

      function openVuxPipSrcdoc(htmlStr, title) {
        if (!pipEl || !pipFrame) return;
        if (pipTitleEl) pipTitleEl.textContent = title || 'Vux Mini Window';
        pipEl.classList.remove('minimized');
        pipEl.classList.add('open');
        pipFrame.removeAttribute('src');
        pipFrame.srcdoc = htmlStr;
      }

      if (pipCloseBtn && pipEl && pipFrame) {
        pipCloseBtn.addEventListener('click', function () {
          pipEl.classList.remove('open');
          pipFrame.removeAttribute('srcdoc');
          pipFrame.removeAttribute('src');
        });
      }
      if (pipMinBtn && pipEl) {
        pipMinBtn.addEventListener('click', function () {
          var m = pipEl.classList.toggle('minimized');
          pipMinBtn.textContent = m ? 'Max' : 'Min';
        });
      }
      if (pipDragHandle && pipEl) {
        var dragOffX = 0, dragOffY = 0, draggingPip = false;
        pipDragHandle.addEventListener('pointerdown', function (e) {
          if (e.target && e.target.closest('button')) return;
          draggingPip = true;
          var rect = pipEl.getBoundingClientRect();
          dragOffX = e.clientX - rect.left;
          dragOffY = e.clientY - rect.top;
          pipEl.style.right = 'auto';
          pipEl.style.bottom = 'auto';
          pipEl.style.left = rect.left + 'px';
          pipEl.style.top = rect.top + 'px';
        });
        window.addEventListener('pointermove', function (e) {
          if (!draggingPip) return;
          var nx = Math.max(8, Math.min(window.innerWidth - 120, e.clientX - dragOffX));
          var ny = Math.max(8, Math.min(window.innerHeight - 48, e.clientY - dragOffY));
          pipEl.style.left = nx + 'px';
          pipEl.style.top = ny + 'px';
        });
        window.addEventListener('pointerup', function () { draggingPip = false; });
      }

      /* ---------------- FLOATING COMMAND PALETTE (CTRL+K) ---------------- */
      var cmdBackdrop = document.getElementById('vux-cmd-palette');
      var cmdInput = document.getElementById('vux-cmd-input');
      var cmdResultsEl = document.getElementById('vux-cmd-results');
      var cmdCloseBtn = document.getElementById('vux-cmd-close');
      var cmdSelIdx = 0;
      var cmdCurrentList = [];

      function buildCommandResults(query) {
        var q = String(query || '').trim().toLowerCase();
        var items = [];
        function add(title, category, action) {
          items.push({ title: title, category: category, action: action });
        }

        add('Vux Proxy Browser', 'View', function () { switchView('browser'); });
        add('Vux Community Chat (#general)', 'Chat', function () { activeChatChannel = 'general'; switchView('chat'); });
        add('Vux.ai Assistant', 'AI Tool', function () { switchView('ai'); });
        add('All Games Hub', 'Arcade', function () { switchView('modules'); });
        add('Seraph Games Provider', 'Arcade', function () { switchView('seraph'); });
        add('GMShelf Games Provider', 'Arcade', function () { switchView('gmshelf'); });
        add('CKV Games Provider', 'Arcade', function () { switchView('ckv'); });
        add('gn-math Script & Zones', 'Arcade', function () { switchView('gnmath'); });
        add('Retro Consoles Emulator (EmulatorJS)', 'Arcade', function () { switchView('retro'); });
        add('Movies & TV Theater', 'Cinema', function () { switchView('movies'); });
        add('StudyHub MP3 & Ambient Studio', 'Audio', function () { switchView('music'); });
        add('Quick Scratchpad Notes', 'Utility', function () { toggleNotesDrawer(true); });
        add('Utility Tools Drawer (Calc, Whiteboard, Timer)', 'Utility', function () { if (typeof toggleToolsDrawer === 'function') toggleToolsDrawer(true); });
        add('Scientific Calculator', 'Utility', function () { if (typeof toggleToolsDrawer === 'function') { toggleToolsDrawer(true); if (typeof activateToolTab === 'function') activateToolTab('calc'); } });
        add('Drawing Whiteboard Canvas', 'Utility', function () { if (typeof toggleToolsDrawer === 'function') { toggleToolsDrawer(true); if (typeof activateToolTab === 'function') activateToolTab('whiteboard'); } });
        add('Pomodoro Study Timer', 'Utility', function () { if (typeof toggleToolsDrawer === 'function') { toggleToolsDrawer(true); if (typeof activateToolTab === 'function') activateToolTab('timer'); } });
        add('Adblocker & Custom Userscripts', 'Proxy', function () { openStudioModal('scripts'); });
        add('Toggle Boss Screen (Fake Google Doc)', 'Stealth', function () { if (typeof toggleBossScreen === 'function') toggleBossScreen(); });
        add('Proxy UI Hub (' + (Array.isArray(CFG.proxyUiShells) ? CFG.proxyUiShells.length : 20) + ' Interface Shells)', 'Studio', function () { openUiHubModal(); });
        add('Customization Studio Settings', 'Studio', function () { openStudioModal('appearance'); });
        add('Cursive & Calligraphy Fonts', 'Studio', function () { activeFontCat = 'Cursive & Calligraphy'; openStudioModal('fonts'); });
        add('Streak & Achievement Badges', 'Profile', function () { openBadgesModal(); });

        if (Array.isArray(CFG.proxyUiShells) && q) {
          CFG.proxyUiShells.filter(function (sh) {
            return sh.name.toLowerCase().indexOf(q) !== -1 || sh.category.toLowerCase().indexOf(q) !== -1 || sh.tagline.toLowerCase().indexOf(q) !== -1;
          }).slice(0, 5).forEach(function (sh) {
            add('UI Shell: ' + sh.name, 'UI Hub', function () { applyUiShell(sh.id); });
          });
        }

        if (q) {
          if (q.indexOf('.') !== -1 || q.indexOf('http') === 0) {
            var direct = q.indexOf('http') === 0 ? q : ('https://' + q);
            add('Open "' + direct + '" in Vux Browser', 'Direct URL', function () { openInValBrowse(direct); });
          } else {
            add('Search "' + query.trim() + '" in Vux Browser', 'Web Search', function () { openInValBrowse(query.trim()); });
          }
          mergedModules.filter(function (m) { return m.name.toLowerCase().indexOf(q) !== -1; }).slice(0, 5).forEach(function (m) {
            add(m.name, 'Game (' + String(m.provider || 'arcade').toUpperCase() + ')', function () { launchStudyModule(m); });
          });
          getActiveCinemaPool().filter(function (m) { return m.title.toLowerCase().indexOf(q) !== -1; }).slice(0, 4).forEach(function (m) {
            add(m.title, 'Cinema', function () { openMovie(m); });
          });
          audioStations.filter(function (s) { return s.title.toLowerCase().indexOf(q) !== -1; }).slice(0, 3).forEach(function (s, idx) {
            add('Play ' + s.title, 'Audio Station', function () { switchView('music'); selectStation(audioStations.indexOf(s) !== -1 ? audioStations.indexOf(s) : idx, true); });
          });
          CFG.themePresets.filter(function (t) { return t.name.toLowerCase().indexOf(q) !== -1; }).slice(0, 4).forEach(function (t) {
            add('Apply Theme: ' + t.name, 'Studio Theme', function () { applyColorPreset(t.id); showToast('Theme: ' + t.name); });
          });
          CFG.fontLibrary.filter(function (f) { return f.name.toLowerCase().indexOf(q) !== -1; }).slice(0, 4).forEach(function (f) {
            add('Apply Font: ' + f.name, 'Font (' + f.category + ')', function () {
              ensureGoogleFontLoaded(f.family);
              customSettings.fontFamily = f.family;
              applyCustomSettings(customSettings);
              showToast('Font: ' + f.name);
            });
          });
        } else {
          items = items.slice(0, 12);
        }

        if (q) {
          var staticMatched = items.filter(function (it) {
            return it.category.indexOf('URL') !== -1 || it.category.indexOf('Web') !== -1 ||
              it.category.indexOf('Game') !== -1 || it.category.indexOf('Cinema') !== -1 ||
              it.category.indexOf('Audio') !== -1 || it.category.indexOf('Theme') !== -1 ||
              it.category.indexOf('Font') !== -1 || it.title.toLowerCase().indexOf(q) !== -1 || it.category.toLowerCase().indexOf(q) !== -1;
          });
          return staticMatched.slice(0, 14);
        }
        return items;
      }

      function renderCmdResults() {
        if (!cmdResultsEl || !cmdInput) return;
        cmdCurrentList = buildCommandResults(cmdInput.value);
        if (cmdSelIdx >= cmdCurrentList.length) cmdSelIdx = 0;
        cmdResultsEl.innerHTML = '';
        cmdCurrentList.forEach(function (it, idx) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'vux-cmd-item' + (idx === cmdSelIdx ? ' selected' : '');
          var t = document.createElement('span');
          t.style.cssText = 'font-size:13px;font-weight:600;';
          t.textContent = it.title;
          var c = document.createElement('span');
          c.className = 'eyebrow';
          c.style.fontSize = '10px';
          c.textContent = it.category;
          b.appendChild(t);
          b.appendChild(c);
          b.onclick = function () {
            closeCmdPalette();
            it.action();
          };
          cmdResultsEl.appendChild(b);
        });
      }

      function openCmdPalette() {
        if (!cmdBackdrop || !cmdInput) return;
        ensureAllCachedCatalogsHydrated();
        cmdBackdrop.classList.add('open');
        cmdInput.value = '';
        cmdSelIdx = 0;
        renderCmdResults();
        setTimeout(function () { cmdInput.focus(); }, 25);
      }

      function closeCmdPalette() {
        if (cmdBackdrop) cmdBackdrop.classList.remove('open');
      }

      var railCmdBtn = document.getElementById('btn-rail-cmdk');
      if (railCmdBtn) railCmdBtn.addEventListener('click', openCmdPalette);
      if (cmdCloseBtn) cmdCloseBtn.addEventListener('click', closeCmdPalette);
      if (cmdBackdrop) {
        cmdBackdrop.addEventListener('click', function (ev) {
          if (ev.target === cmdBackdrop) closeCmdPalette();
        });
      }
      if (cmdInput) {
        cmdInput.addEventListener('input', function () {
          cmdSelIdx = 0;
          renderCmdResults();
        });
        cmdInput.addEventListener('keydown', function (ev) {
          if (ev.key === 'ArrowDown') {
            ev.preventDefault();
            cmdSelIdx = (cmdSelIdx + 1) % Math.max(1, cmdCurrentList.length);
            renderCmdResults();
          } else if (ev.key === 'ArrowUp') {
            ev.preventDefault();
            cmdSelIdx = (cmdSelIdx - 1 + Math.max(1, cmdCurrentList.length)) % Math.max(1, cmdCurrentList.length);
            renderCmdResults();
          } else if (ev.key === 'Enter' && cmdCurrentList[cmdSelIdx]) {
            ev.preventDefault();
            var act = cmdCurrentList[cmdSelIdx].action;
            closeCmdPalette();
            act();
          }
        });
      }
      window.addEventListener('keydown', function (ev) {
        if (ev && (ev.ctrlKey || ev.metaKey) && String(ev.key || '').toLowerCase() === 'k') {
          ev.preventDefault();
          if (cmdBackdrop && cmdBackdrop.classList.contains('open')) closeCmdPalette();
          else openCmdPalette();
        }
      });

      /* ---------------- CUSTOM CURSOR TRAILS & CLICK RIPPLES ---------------- */
      var cursorCanvas = document.getElementById('vux-cursor-canvas');
      var cursorCtx = cursorCanvas ? cursorCanvas.getContext('2d') : null;
      var cursorPuffs = [];
      var cursorRipples = [];
      var cursorRaf = 0;

      function resizeCursorCanvas() {
        if (!cursorCanvas) return;
        if (cursorCanvas.width !== window.innerWidth || cursorCanvas.height !== window.innerHeight) {
          cursorCanvas.width = window.innerWidth;
          cursorCanvas.height = window.innerHeight;
        }
      }

      function tickCursorCanvas() {
        cursorRaf = 0;
        if (!cursorCtx || !cursorCanvas || document.hidden || customSettings.reducedMotion || customSettings.liteMode || (customSettings.cursorTrail || 'glow') === 'off') {
          if (cursorCtx && cursorCanvas) cursorCtx.clearRect(0, 0, cursorCanvas.width, cursorCanvas.height);
          cursorPuffs = [];
          cursorRipples = [];
          return;
        }
        resizeCursorCanvas();
        var w = cursorCanvas.width;
        var h = cursorCanvas.height;
        cursorCtx.clearRect(0, 0, w, h);
        var accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#ffffff';
        for (var i = cursorPuffs.length - 1; i >= 0; i--) {
          var p = cursorPuffs[i];
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.045;
          if (p.life <= 0) { cursorPuffs.splice(i, 1); continue; }
          cursorCtx.fillStyle = accent;
          cursorCtx.globalAlpha = p.life * 0.55;
          cursorCtx.beginPath();
          if (p.kind === 'stars') {
            cursorCtx.fillRect(p.x - p.r, p.y - 0.8, p.r * 2, 1.6);
            cursorCtx.fillRect(p.x - 0.8, p.y - p.r, 1.6, p.r * 2);
          } else {
            cursorCtx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
            cursorCtx.fill();
          }
        }
        for (var j = cursorRipples.length - 1; j >= 0; j--) {
          var rp = cursorRipples[j];
          rp.r += 2.1;
          rp.life -= 0.04;
          if (rp.life <= 0) { cursorRipples.splice(j, 1); continue; }
          cursorCtx.strokeStyle = accent;
          cursorCtx.lineWidth = 1.6;
          cursorCtx.globalAlpha = rp.life * 0.65;
          cursorCtx.beginPath();
          cursorCtx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          cursorCtx.stroke();
        }
        cursorCtx.globalAlpha = 1;
        if (cursorPuffs.length > 0 || cursorRipples.length > 0) {
          cursorRaf = requestAnimationFrame(tickCursorCanvas);
        }
      }

      window.addEventListener('pointermove', function (e) {
        if (customSettings.reducedMotion || customSettings.liteMode || (customSettings.cursorTrail || 'glow') === 'off') return;
        var kind = customSettings.cursorTrail || 'glow';
        cursorPuffs.push({
          x: e.clientX,
          y: e.clientY,
          vx: kind === 'sparks' ? (Math.random() - 0.5) * 1.8 : 0,
          vy: kind === 'sparks' ? (Math.random() - 0.5) * 1.8 : 0,
          r: kind === 'glow' ? 7 : 4.2,
          kind: kind,
          life: 1
        });
        if (cursorPuffs.length > 36) cursorPuffs.shift();
        if (!cursorRaf) cursorRaf = requestAnimationFrame(tickCursorCanvas);
      });
      window.addEventListener('pointerdown', function (e) {
        if (customSettings.reducedMotion || customSettings.liteMode || (customSettings.cursorTrail || 'glow') === 'off') return;
        cursorRipples.push({ x: e.clientX, y: e.clientY, r: 4, life: 1 });
        if (!cursorRaf) cursorRaf = requestAnimationFrame(tickCursorCanvas);
      });

      /* ---------------- QUICK SCRATCHPAD / NOTES DRAWER ---------------- */
      var notesDrawerEl = document.getElementById('vux-notes-drawer');
      var notesTextareaEl = document.getElementById('vux-notes-textarea');
      var notesStatsEl = document.getElementById('vux-notes-stats');
      var notesRailBtn = document.getElementById('btn-rail-notes');
      var notesCopyBtn = document.getElementById('vux-notes-copy');
      var notesClearBtn = document.getElementById('vux-notes-clear');
      var notesCloseBtn = document.getElementById('vux-notes-close');

      function updateNotesStats() {
        if (!notesTextareaEl || !notesStatsEl) return;
        var v = notesTextareaEl.value || '';
        var words = v.trim() ? v.trim().split(/\\s+/).length : 0;
        notesStatsEl.textContent = words + ' words · ' + v.length + ' chars';
      }
      function toggleNotesDrawer(forceOpen) {
        if (!notesDrawerEl) return;
        var open = typeof forceOpen === 'boolean' ? forceOpen : !notesDrawerEl.classList.contains('open');
        notesDrawerEl.classList.toggle('open', open);
        if (notesRailBtn) notesRailBtn.classList.toggle('active', open);
      }
      if (notesTextareaEl) {
        notesTextareaEl.value = safeLSGet('vux_scratchpad_notes') || '';
        updateNotesStats();
        notesTextareaEl.addEventListener('input', function () {
          safeLSSet('vux_scratchpad_notes', notesTextareaEl.value);
          updateNotesStats();
        });
      }
      if (notesRailBtn) notesRailBtn.addEventListener('click', function () { toggleNotesDrawer(); });
      if (notesCloseBtn) notesCloseBtn.addEventListener('click', function () { toggleNotesDrawer(false); });
      if (notesClearBtn && notesTextareaEl) {
        notesClearBtn.addEventListener('click', function () {
          notesTextareaEl.value = '';
          safeLSSet('vux_scratchpad_notes', '');
          updateNotesStats();
        });
      }
      if (notesCopyBtn && notesTextareaEl) {
        notesCopyBtn.addEventListener('click', function () {
          try { if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(notesTextareaEl.value || ''); } catch (_e) {}
          showToast('Scratchpad notes copied.');
        });
      }

      /* ---------------- DAILY STREAK & ACHIEVEMENT BADGES ---------------- */
      var badgesModal = document.getElementById('vux-badges-modal');
      var badgesGrid = document.getElementById('vux-badges-grid');
      var streakDaysEl = document.getElementById('badge-streak-days');
      var streakEyebrowEl = document.getElementById('vux-streak-eyebrow');
      var welcomeStreakPill = document.getElementById('vb-welcome-streak-pill');
      var userStats = {
        streakDays: 1,
        lastVisitDate: '',
        tabsOpened: 0,
        gamesLaunched: 0,
        themesTried: 0,
        messagesSent: 0,
        tracksPlayed: 0
      };
      try {
        var rawSt = safeLSGet('vux_user_stats');
        if (rawSt) userStats = Object.assign(userStats, JSON.parse(rawSt));
      } catch (_e) {}

      (function syncVisitStreak() {
        var today = new Date().toISOString().slice(0, 10);
        if (userStats.lastVisitDate !== today) {
          var nextStreak = 1;
          if (userStats.lastVisitDate) {
            var pMs = Date.parse(userStats.lastVisitDate + 'T00:00:00Z');
            var cMs = Date.parse(today + 'T00:00:00Z');
            if (Number.isFinite(pMs) && Number.isFinite(cMs) && Math.round((cMs - pMs) / 86400000) === 1) {
              nextStreak = Math.max(1, Number(userStats.streakDays || 1) + 1);
            }
          }
          userStats.streakDays = nextStreak;
          userStats.lastVisitDate = today;
          safeLSSet('vux_user_stats', JSON.stringify(userStats));
        }
      })();

      function isBadgeUnlocked(b) {
        if (b.id === 'first-launch') return true;
        if (b.id === 'tab-explorer') return userStats.tabsOpened >= 5;
        if (b.id === 'arcade-regular') return userStats.gamesLaunched >= 3;
        if (b.id === 'style-architect') return userStats.themesTried >= 3;
        if (b.id === 'chatterbox') return userStats.messagesSent >= 3;
        if (b.id === 'audiophile') return userStats.tracksPlayed >= 1;
        if (b.id === 'streak-3') return userStats.streakDays >= 3;
        if (b.id === 'power-user') return (userStats.tabsOpened + userStats.gamesLaunched) >= 10;
        return false;
      }

      function saveAndEvaluateBadges() {
        safeLSSet('vux_user_stats', JSON.stringify(userStats));
        var defs = Array.isArray(CFG.badgeDefs) ? CFG.badgeDefs : [];
        var unlockedCount = defs.filter(isBadgeUnlocked).length;
        if (streakDaysEl) streakDaysEl.textContent = userStats.streakDays + 'd';
        if (streakEyebrowEl) streakEyebrowEl.textContent = userStats.streakDays + '-Day Streak · ' + unlockedCount + '/' + defs.length + ' Unlocked';
        if (welcomeStreakPill) welcomeStreakPill.textContent = userStats.streakDays + '-Day Streak · ' + unlockedCount + '/' + defs.length + ' Badges Unlocked';
        if (badgesGrid) {
          badgesGrid.innerHTML = '';
          defs.forEach(function (b) {
            var ok = isBadgeUnlocked(b);
            var card = document.createElement('div');
            card.className = 'studio-card-btn' + (ok ? ' active' : '');
            card.style.cursor = 'default';
            var nm = document.createElement('div');
            nm.style.cssText = 'font-size:13px;font-weight:700;';
            nm.textContent = (ok ? '★ ' : '○ ') + b.name;
            var desc = document.createElement('div');
            desc.className = 'sub';
            desc.textContent = b.description;
            var st = document.createElement('div');
            st.className = 'eyebrow';
            st.style.fontSize = '9px';
            st.textContent = ok ? 'Unlocked' : 'Locked';
            card.appendChild(nm);
            card.appendChild(desc);
            card.appendChild(st);
            badgesGrid.appendChild(card);
          });
        }
      }

      function recordVuxStat(field, delta) {
        userStats[field] = Number(userStats[field] || 0) + (delta || 1);
        saveAndEvaluateBadges();
      }

      function openBadgesModal() {
        saveAndEvaluateBadges();
        if (badgesModal) badgesModal.classList.add('open');
      }
      var badgesRailBtn = document.getElementById('btn-rail-badges');
      var badgesCloseBtn = document.getElementById('vux-badges-close');
      if (badgesRailBtn) badgesRailBtn.addEventListener('click', openBadgesModal);
      if (badgesCloseBtn && badgesModal) badgesCloseBtn.addEventListener('click', function () { badgesModal.classList.remove('open'); });
      if (badgesModal) {
        badgesModal.addEventListener('click', function (ev) {
          if (ev.target === badgesModal) badgesModal.classList.remove('open');
        });
      }
      saveAndEvaluateBadges();

      /* ---------------- ANIMATED LOADING SCREEN & WELCOME OVERLAY ---------------- */
      var loaderEl = document.getElementById('vb-loader');
      var loaderCanvasEl = document.getElementById('vb-loader-canvas');
      var loaderBarFillEl = document.getElementById('vb-loader-bar-fill');
      var loaderFactEl = document.getElementById('vb-loader-fact');
      var loaderStatusEl = document.getElementById('vb-loader-status');
      var loaderNextFactBtn = document.getElementById('vb-loader-next-fact');
      var loaderSkipBtn = document.getElementById('vb-loader-skip');
      var welcomeEl = document.getElementById('vb-welcome');
      var welcomeDontShowEl = document.getElementById('vb-welcome-dont-show');
      var loaderDismissed = false;
      var loaderRafId = 0;

      function pickFunFact() {
        var facts = Array.isArray(CFG.funFacts) && CFG.funFacts.length ? CFG.funFacts : ['Vux isolates your browsing session with Scramjet v2 and Libcurl over Wisp.'];
        var picked = facts[Math.floor(Math.random() * facts.length)];
        if (loaderFactEl) loaderFactEl.textContent = picked;
      }

      function dismissWelcomeOverlay() {
        if (welcomeEl) welcomeEl.classList.remove('open');
        if (welcomeDontShowEl && welcomeDontShowEl.checked) {
          safeLSSet('valbrowse_hide_welcome', '1');
        }
      }

      function openWelcomeOverlay() {
        if (!welcomeEl) return;
        if (welcomeDontShowEl) {
          welcomeDontShowEl.checked = safeLSGet('valbrowse_hide_welcome') === '1';
        }
        welcomeEl.classList.add('open');
      }

      function finishLoadingScreen() {
        if (loaderDismissed) return;
        loaderDismissed = true;
        if (loaderBarFillEl) loaderBarFillEl.style.width = '100%';
        if (loaderEl) loaderEl.classList.add('done');
        if (loaderRafId) {
          cancelAnimationFrame(loaderRafId);
          loaderRafId = 0;
        }
        if (safeLSGet('valbrowse_hide_welcome') !== '1') {
          setTimeout(openWelcomeOverlay, 240);
        }
      }

      function runLoaderAnimation() {
        pickFunFact();
        var lCtx = loaderCanvasEl ? loaderCanvasEl.getContext('2d') : null;
        var startTs = performance.now();
        var durationMs = 1550;

        function tick(now) {
          if (loaderDismissed) return;
          var elapsed = now - startTs;
          var pct = Math.min(100, Math.max(12, Math.round((elapsed / durationMs) * 100)));
          if (loaderBarFillEl) loaderBarFillEl.style.width = pct + '%';
          if (loaderStatusEl) {
            if (pct < 40) loaderStatusEl.textContent = 'Warming Vux Scramjet + Libcurl Wisp engine...';
            else if (pct < 78) loaderStatusEl.textContent = 'Loading Vux.ai, GMShelf, Seraph & Customization Studio...';
            else loaderStatusEl.textContent = 'Ready — launching isolated Vux workspace...';
          }

          if (lCtx && loaderCanvasEl) {
            var w = loaderCanvasEl.width = window.innerWidth;
            var h = loaderCanvasEl.height = window.innerHeight;
            var t = now * 0.0012;
            var acc = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#ffffff';
            lCtx.clearRect(0, 0, w, h);
            for (var wave = 0; wave < 5; wave++) {
              lCtx.beginPath();
              lCtx.strokeStyle = acc;
              lCtx.globalAlpha = 0.14 + wave * 0.05;
              lCtx.lineWidth = 2;
              for (var x = 0; x <= w; x += 28) {
                var y = h * 0.5 + Math.sin(x * 0.005 + t * (1 + wave * 0.2) + wave) * (32 + wave * 12);
                if (x === 0) lCtx.moveTo(x, y);
                else lCtx.lineTo(x, y);
              }
              lCtx.stroke();
            }
            for (var dot = 0; dot < 24; dot++) {
              var dx = ((dot * 97 + t * 28) % w);
              var dy = h * (0.2 + 0.6 * Math.abs(Math.sin(dot + t * 0.5)));
              lCtx.fillStyle = acc;
              lCtx.globalAlpha = 0.26;
              lCtx.beginPath();
              lCtx.arc(dx, dy, 2.2, 0, Math.PI * 2);
              lCtx.fill();
            }
            lCtx.globalAlpha = 1;
          }

          if (elapsed >= durationMs) {
            finishLoadingScreen();
            return;
          }
          loaderRafId = requestAnimationFrame(tick);
        }
        loaderRafId = requestAnimationFrame(tick);
      }

      if (loaderNextFactBtn) loaderNextFactBtn.addEventListener('click', pickFunFact);
      if (loaderSkipBtn) loaderSkipBtn.addEventListener('click', finishLoadingScreen);
      var welcomeStartBtn = document.getElementById('vb-welcome-start');
      var welcomeCloseX = document.getElementById('vb-welcome-close-x');
      if (welcomeStartBtn) welcomeStartBtn.addEventListener('click', dismissWelcomeOverlay);
      if (welcomeCloseX) welcomeCloseX.addEventListener('click', dismissWelcomeOverlay);
      if (welcomeDontShowEl) {
        welcomeDontShowEl.addEventListener('change', function () {
          safeLSSet('valbrowse_hide_welcome', welcomeDontShowEl.checked ? '1' : '0');
        });
      }
      document.querySelectorAll('[data-welcome-go]').forEach(function (tile) {
        tile.addEventListener('click', function () {
          var dest = tile.getAttribute('data-welcome-go');
          dismissWelcomeOverlay();
          if (dest === 'ai') switchView('ai');
          else if (dest === 'studio') openStudioModal('appearance');
          else if (dest === 'chat') switchView('chat');
          else if (dest === 'ckv') switchView('ckv');
          else if (dest === 'gmshelf') switchView('gmshelf');
          else if (dest === 'seraph') switchView('seraph');
          else switchView('browser');
        });
      });
      var replayWelcomeBtn = document.getElementById('btn-replay-welcome');
      if (replayWelcomeBtn) {
        replayWelcomeBtn.addEventListener('click', function () {
          settingsModal.classList.remove('open');
          openWelcomeOverlay();
        });
      }

      /* ---------------- RETRO CONSOLE EMULATOR (EMULATORJS) ---------------- */
      var retroCore = 'auto';
      var retroRomBlobUrl = '';
      var retroRunnerBlobUrl = '';
      var retroDropzoneEl = document.getElementById('retro-rom-dropzone');
      var retroInputEl = document.getElementById('retro-rom-input');
      var retroPickBtn = document.getElementById('btn-retro-pick-rom');
      var retroFsBtn = document.getElementById('btn-retro-fullscreen');
      var retroEjectBtn = document.getElementById('btn-retro-eject');
      var retroFrameEl = document.getElementById('retro-player-frame');
      var retroEmptyEl = document.getElementById('retro-empty-state');
      var retroStatusEl = document.getElementById('retro-status');

      function detectRetroCoreFromFilename(name) {
        if (retroCore && retroCore !== 'auto') return retroCore;
        var lower = String(name || '').toLowerCase();
        if (lower.endsWith('.nds')) return 'nds';
        if (lower.endsWith('.n64') || lower.endsWith('.z64') || lower.endsWith('.v64')) return 'n64';
        if (lower.endsWith('.smc') || lower.endsWith('.sfc')) return 'snes';
        if (lower.endsWith('.nes')) return 'nes';
        if (lower.endsWith('.gb') || lower.endsWith('.gbc')) return 'gb';
        if (lower.endsWith('.bin') || lower.endsWith('.iso') || lower.endsWith('.chd') || lower.endsWith('.cue')) return 'psx';
        return 'gba';
      }

      function ejectRetroRom() {
        retroGameRunning = false;
        if (retroFrameEl) {
          retroFrameEl.style.display = 'none';
          retroFrameEl.removeAttribute('src');
        }
        if (retroEmptyEl) retroEmptyEl.style.display = 'flex';
        if (retroRomBlobUrl) { try { URL.revokeObjectURL(retroRomBlobUrl); } catch (_e) {} retroRomBlobUrl = ''; }
        if (retroRunnerBlobUrl) { try { URL.revokeObjectURL(retroRunnerBlobUrl); } catch (_e) {} retroRunnerBlobUrl = ''; }
        if (retroStatusEl) retroStatusEl.textContent = 'Ready — drop or upload any ROM file';
        if (typeof syncBackgroundActivityState === 'function') syncBackgroundActivityState();
      }

      function launchRetroRom(file) {
        if (!file || !retroFrameEl) return;
        ejectRetroRom();
        retroGameRunning = true;
        var core = detectRetroCoreFromFilename(file.name);
        retroRomBlobUrl = URL.createObjectURL(file);
        var accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#ffffff';
        var emuHtml = '<!DOCTYPE html><html><head><meta charset="utf-8" />' +
          '<style>html,body,#game{margin:0;padding:0;width:100%;height:100%;background:#000;overflow:hidden;}</style>' +
          '</head><body><div id="game"></div><script>' +
          'window.EJS_player = "#game";' +
          'window.EJS_core = ' + JSON.stringify(core) + ';' +
          'window.EJS_gameName = ' + JSON.stringify(file.name) + ';' +
          'window.EJS_gameUrl = ' + JSON.stringify(retroRomBlobUrl) + ';' +
          'window.EJS_pathtodata = "https://cdn.emulatorjs.org/stable/data/";' +
          'window.EJS_startOnLoaded = true;' +
          'window.EJS_color = ' + JSON.stringify(accent) + ';' +
          '<\\/script><script src="https://cdn.emulatorjs.org/stable/data/loader.js"><\\/script></body></html>';
        retroRunnerBlobUrl = URL.createObjectURL(new Blob([emuHtml], { type: 'text/html' }));
        if (retroEmptyEl) retroEmptyEl.style.display = 'none';
        retroFrameEl.style.display = 'block';
        retroFrameEl.src = retroRunnerBlobUrl;
        var mb = (file.size / (1024 * 1024)).toFixed(2);
        if (retroStatusEl) retroStatusEl.textContent = 'Running ' + file.name + ' (' + core.toUpperCase() + ' · ' + mb + ' MB)';
        if (typeof syncBackgroundActivityState === 'function') syncBackgroundActivityState();
        if (typeof recordVuxStat === 'function') recordVuxStat('gamesLaunched', 1);
      }

      document.querySelectorAll('#retro-system-pills .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          retroCore = btn.getAttribute('data-rcore') || 'auto';
          document.querySelectorAll('#retro-system-pills .pill-btn').forEach(function (b) {
            b.classList.toggle('active', b === btn);
          });
        });
      });
      if (retroPickBtn && retroInputEl) {
        retroPickBtn.addEventListener('click', function () { retroInputEl.click(); });
      }
      if (retroInputEl) {
        retroInputEl.addEventListener('change', function () {
          if (retroInputEl.files && retroInputEl.files[0]) {
            launchRetroRom(retroInputEl.files[0]);
            retroInputEl.value = '';
          }
        });
      }
      if (retroDropzoneEl) {
        retroDropzoneEl.addEventListener('dragover', function (ev) {
          ev.preventDefault();
          retroDropzoneEl.classList.add('drag-over');
        });
        retroDropzoneEl.addEventListener('dragleave', function () {
          retroDropzoneEl.classList.remove('drag-over');
        });
        retroDropzoneEl.addEventListener('drop', function (ev) {
          ev.preventDefault();
          retroDropzoneEl.classList.remove('drag-over');
          if (ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0]) {
            launchRetroRom(ev.dataTransfer.files[0]);
          }
        });
      }
      if (retroEjectBtn) retroEjectBtn.addEventListener('click', ejectRetroRom);
      if (retroFsBtn && retroFrameEl) {
        retroFsBtn.addEventListener('click', function () {
          if (retroFrameEl.requestFullscreen) retroFrameEl.requestFullscreen().catch(function () {});
        });
      }

      /* ---------------- BUILT-IN UTILITY TOOLS DRAWER (CALC, WHITEBOARD, POMODORO) ---------------- */
      var toolsDrawerEl = document.getElementById('vux-tools-drawer');
      var toolsRailBtn = document.getElementById('btn-rail-tools');
      var toolsWsBtn = document.getElementById('btn-ws-tools');
      var toolsCloseBtn = document.getElementById('vux-tools-close');

      function activateToolTab(tabId) {
        document.querySelectorAll('#vux-tools-tabs .pill-btn').forEach(function (b) {
          b.classList.toggle('active', b.getAttribute('data-tooltab') === tabId);
        });
        document.querySelectorAll('.vux-tools-pane').forEach(function (p) {
          p.classList.toggle('active', p.id === 'toolpane-' + tabId);
        });
      }
      function toggleToolsDrawer(forceOpen) {
        if (!toolsDrawerEl) return;
        var open = typeof forceOpen === 'boolean' ? forceOpen : !toolsDrawerEl.classList.contains('open');
        if (open && notesDrawerEl && notesDrawerEl.classList.contains('open')) {
          toggleNotesDrawer(false);
        }
        toolsDrawerEl.classList.toggle('open', open);
        if (toolsRailBtn) toolsRailBtn.classList.toggle('active', open);
        if (toolsWsBtn) toolsWsBtn.classList.toggle('active', open);
      }
      document.querySelectorAll('#vux-tools-tabs .pill-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activateToolTab(btn.getAttribute('data-tooltab') || 'calc');
        });
      });
      if (toolsRailBtn) toolsRailBtn.addEventListener('click', function () { toggleToolsDrawer(); });
      if (toolsWsBtn) toolsWsBtn.addEventListener('click', function () { toggleToolsDrawer(); });
      if (toolsCloseBtn) toolsCloseBtn.addEventListener('click', function () { toggleToolsDrawer(false); });

      /* Scientific Calculator */
      var calcExprEl = document.getElementById('vux-calc-expr');
      var calcResultEl = document.getElementById('vux-calc-result');
      var calcExpr = '';
      var calcLastAns = '0';

      function evaluateScientificExpr(raw) {
        var cleaned = String(raw || '').trim();
        if (!cleaned) return '0';
        var jsExpr = cleaned
          .replace(/ANS/g, '(' + calcLastAns + ')')
          .replace(/\\bpi\\b/g, 'Math.PI')
          .replace(/\\be\\b/g, 'Math.E')
          .replace(/\\bsin\\(/g, 'Math.sin(')
          .replace(/\\bcos\\(/g, 'Math.cos(')
          .replace(/\\btan\\(/g, 'Math.tan(')
          .replace(/\\blog\\(/g, 'Math.log10(')
          .replace(/\\bln\\(/g, 'Math.log(')
          .replace(/\\bsqrt\\(/g, 'Math.sqrt(')
          .replace(/\\^/g, '**');
        if (/[^0-9+\\-*/().,%\\sA-Za-z_]/.test(jsExpr)) return 'Error';
        var stripped = jsExpr.replace(/Math\\.(?:PI|E|sin|cos|tan|log10|log|sqrt)/g, '');
        if (/[A-Za-z_]/.test(stripped)) return 'Error';
        try {
          var val = Function('"use strict"; return (' + jsExpr + ');')();
          if (typeof val !== 'number' || !Number.isFinite(val)) return 'Error';
          return String(Math.round(val * 1e10) / 1e10);
        } catch (_e) {
          return 'Error';
        }
      }

      function handleCalcToken(tok) {
        if (tok === 'C') {
          calcExpr = '';
          if (calcExprEl) calcExprEl.textContent = '0';
          if (calcResultEl) calcResultEl.textContent = '0';
          return;
        }
        if (tok === 'DEL') {
          calcExpr = calcExpr.slice(0, -1);
          if (calcExprEl) calcExprEl.textContent = calcExpr || '0';
          return;
        }
        if (tok === '=') {
          var res = evaluateScientificExpr(calcExpr || calcLastAns);
          if (calcResultEl) calcResultEl.textContent = res;
          if (res !== 'Error') {
            calcLastAns = res;
            calcExpr = res;
          }
          return;
        }
        calcExpr += tok;
        if (calcExprEl) calcExprEl.textContent = calcExpr;
      }

      document.querySelectorAll('#vux-calc-grid [data-calc]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          handleCalcToken(btn.getAttribute('data-calc'));
        });
      });

      /* Drawing Whiteboard */
      var wbCanvas = document.getElementById('vux-wb-canvas');
      var wbCtx = wbCanvas ? wbCanvas.getContext('2d') : null;
      var wbColor = '#ffffff';
      var wbSize = 4;
      var wbEraser = false;
      var wbDrawing = false;
      var wbHistory = [];

      function pushWbUndoSnapshot() {
        if (!wbCanvas) return;
        try {
          wbHistory.push(wbCanvas.toDataURL('image/png'));
          if (wbHistory.length > 20) wbHistory.shift();
        } catch (_e) {}
      }
      function saveWbToStorage() {
        if (!wbCanvas) return;
        try { safeLSSet('vux_whiteboard_png_v1', wbCanvas.toDataURL('image/png')); } catch (_e) {}
      }
      if (wbCanvas && wbCtx) {
        wbCtx.fillStyle = '#09090b';
        wbCtx.fillRect(0, 0, wbCanvas.width, wbCanvas.height);
        var savedWb = safeLSGet('vux_whiteboard_png_v1');
        if (savedWb && savedWb.indexOf('data:image/') === 0) {
          var wbImg = new Image();
          wbImg.onload = function () { wbCtx.drawImage(wbImg, 0, 0, wbCanvas.width, wbCanvas.height); };
          wbImg.src = savedWb;
        }
        function getWbPt(ev) {
          var r = wbCanvas.getBoundingClientRect();
          return {
            x: ((ev.clientX - r.left) / (r.width || 1)) * wbCanvas.width,
            y: ((ev.clientY - r.top) / (r.height || 1)) * wbCanvas.height
          };
        }
        wbCanvas.addEventListener('pointerdown', function (ev) {
          pushWbUndoSnapshot();
          wbDrawing = true;
          try { wbCanvas.setPointerCapture(ev.pointerId); } catch (_e) {}
          var pt = getWbPt(ev);
          wbCtx.beginPath();
          wbCtx.moveTo(pt.x, pt.y);
          wbCtx.strokeStyle = wbEraser ? '#09090b' : wbColor;
          wbCtx.lineWidth = wbSize;
          wbCtx.lineCap = 'round';
          wbCtx.lineJoin = 'round';
          wbCtx.lineTo(pt.x + 0.01, pt.y + 0.01);
          wbCtx.stroke();
        });
        wbCanvas.addEventListener('pointermove', function (ev) {
          if (!wbDrawing) return;
          var pt = getWbPt(ev);
          wbCtx.lineTo(pt.x, pt.y);
          wbCtx.stroke();
        });
        var stopWbDraw = function () {
          if (!wbDrawing) return;
          wbDrawing = false;
          wbCtx.closePath();
          saveWbToStorage();
        };
        wbCanvas.addEventListener('pointerup', stopWbDraw);
        wbCanvas.addEventListener('pointercancel', stopWbDraw);
      }
      document.querySelectorAll('#vux-wb-colors [data-wbcolor]').forEach(function (sw) {
        sw.addEventListener('click', function () {
          wbColor = sw.getAttribute('data-wbcolor') || '#ffffff';
          wbEraser = false;
          var erBtn = document.getElementById('vux-wb-eraser');
          if (erBtn) { erBtn.classList.remove('active'); erBtn.textContent = 'Eraser: Off'; }
          document.querySelectorAll('#vux-wb-colors .vux-wb-swatch').forEach(function (b) { b.classList.toggle('active', b === sw); });
        });
      });
      var wbSizeIn = document.getElementById('vux-wb-size');
      var wbSizeVal = document.getElementById('vux-wb-size-val');
      if (wbSizeIn) {
        wbSizeIn.addEventListener('input', function () {
          wbSize = Number(wbSizeIn.value) || 4;
          if (wbSizeVal) wbSizeVal.textContent = wbSize + 'px';
        });
      }
      var wbEraserBtn = document.getElementById('vux-wb-eraser');
      if (wbEraserBtn) {
        wbEraserBtn.addEventListener('click', function () {
          wbEraser = !wbEraser;
          wbEraserBtn.classList.toggle('active', wbEraser);
          wbEraserBtn.textContent = 'Eraser: ' + (wbEraser ? 'On' : 'Off');
        });
      }
      var wbUndoBtn = document.getElementById('vux-wb-undo');
      if (wbUndoBtn && wbCanvas && wbCtx) {
        wbUndoBtn.addEventListener('click', function () {
          var prev = wbHistory.pop();
          if (!prev) return;
          var uImg = new Image();
          uImg.onload = function () {
            wbCtx.fillStyle = '#09090b';
            wbCtx.fillRect(0, 0, wbCanvas.width, wbCanvas.height);
            wbCtx.drawImage(uImg, 0, 0, wbCanvas.width, wbCanvas.height);
            saveWbToStorage();
          };
          uImg.src = prev;
        });
      }
      var wbClearBtn = document.getElementById('vux-wb-clear');
      if (wbClearBtn && wbCanvas && wbCtx) {
        wbClearBtn.addEventListener('click', function () {
          pushWbUndoSnapshot();
          wbCtx.fillStyle = '#09090b';
          wbCtx.fillRect(0, 0, wbCanvas.width, wbCanvas.height);
          saveWbToStorage();
        });
      }
      var wbSaveBtn = document.getElementById('vux-wb-save');
      if (wbSaveBtn && wbCanvas) {
        wbSaveBtn.addEventListener('click', function () {
          var a = document.createElement('a');
          a.href = wbCanvas.toDataURL('image/png');
          a.download = 'vux-whiteboard.png';
          a.click();
        });
      }

      /* Pomodoro Study Timer */
      var pomoTotalSec = 25 * 60;
      var pomoRemainingSec = 25 * 60;
      var pomoRunning = false;
      var pomoIntervalId = 0;
      var pomoSessionsCount = Number(safeLSGet('vux_pomo_sessions') || '0') || 0;
      var pomoDisplayEl = document.getElementById('vux-pomo-display');
      var pomoModeEl = document.getElementById('vux-pomo-mode-label');
      var pomoSessionsEl = document.getElementById('vux-pomo-sessions');
      var pomoStartBtn = document.getElementById('btn-pomo-start');
      var pomoResetBtn = document.getElementById('btn-pomo-reset');
      var pomoCustomIn = document.getElementById('vux-pomo-custom-mins');
      var pomoCustomBtn = document.getElementById('btn-pomo-set-custom');

      function formatPomoTime(sec) {
        var s = Math.max(0, Math.floor(sec));
        var m = Math.floor(s / 60);
        var r = s % 60;
        return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
      }
      function syncPomoUi() {
        if (pomoDisplayEl) pomoDisplayEl.textContent = formatPomoTime(pomoRemainingSec);
        if (pomoStartBtn) pomoStartBtn.textContent = pomoRunning ? 'Pause' : 'Start';
        if (pomoSessionsEl) pomoSessionsEl.textContent = pomoSessionsCount + ' focus sessions completed';
      }
      function playPomoChime() {
        try {
          var Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) return;
          var ac = new Ctx();
          [523.25, 659.25, 783.99].forEach(function (freq, idx) {
            var osc = ac.createOscillator();
            var gain = ac.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0.001, ac.currentTime + idx * 0.14);
            gain.gain.exponentialRampToValueAtTime(0.12, ac.currentTime + idx * 0.14 + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + idx * 0.14 + 0.45);
            osc.connect(gain);
            gain.connect(ac.destination);
            osc.start(ac.currentTime + idx * 0.14);
            osc.stop(ac.currentTime + idx * 0.14 + 0.46);
          });
        } catch (_e) {}
      }
      function stopPomoTimer() {
        pomoRunning = false;
        if (pomoIntervalId) { clearInterval(pomoIntervalId); pomoIntervalId = 0; }
        syncPomoUi();
      }
      if (pomoStartBtn) {
        pomoStartBtn.addEventListener('click', function () {
          if (pomoRunning) {
            stopPomoTimer();
            return;
          }
          if (pomoRemainingSec <= 0) pomoRemainingSec = pomoTotalSec;
          pomoRunning = true;
          syncPomoUi();
          pomoIntervalId = setInterval(function () {
            pomoRemainingSec -= 1;
            if (pomoRemainingSec <= 0) {
              pomoRemainingSec = 0;
              stopPomoTimer();
              pomoSessionsCount += 1;
              safeLSSet('vux_pomo_sessions', String(pomoSessionsCount));
              syncPomoUi();
              playPomoChime();
              showToast('Study Timer finished!');
              return;
            }
            syncPomoUi();
          }, 1000);
        });
      }
      if (pomoResetBtn) {
        pomoResetBtn.addEventListener('click', function () {
          stopPomoTimer();
          pomoRemainingSec = pomoTotalSec;
          syncPomoUi();
        });
      }
      document.querySelectorAll('#vux-pomo-presets [data-pomomins]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          stopPomoTimer();
          var mins = Number(btn.getAttribute('data-pomomins')) || 25;
          pomoTotalSec = mins * 60;
          pomoRemainingSec = pomoTotalSec;
          if (pomoModeEl) pomoModeEl.textContent = btn.getAttribute('data-pomolabel') || 'Focus Session';
          document.querySelectorAll('#vux-pomo-presets .pill-btn').forEach(function (b) { b.classList.toggle('active', b === btn); });
          syncPomoUi();
        });
      });
      if (pomoCustomBtn && pomoCustomIn) {
        pomoCustomBtn.addEventListener('click', function () {
          stopPomoTimer();
          var mins = Math.max(1, Math.min(180, Number(pomoCustomIn.value) || 25));
          pomoTotalSec = mins * 60;
          pomoRemainingSec = pomoTotalSec;
          if (pomoModeEl) pomoModeEl.textContent = 'Custom (' + mins + 'm)';
          syncPomoUi();
        });
      }
      syncPomoUi();

      /* ---------------- ADBLOCKER & CUSTOM USERSCRIPT MANAGER ---------------- */
      var adblockEnabledState = safeLSGet('vux_adblock_enabled') !== '0';
      var adblockToggleBtnEl = document.getElementById('btn-toggle-adblock');
      var adblockDescEl = document.getElementById('vux-adblock-desc');
      var adblockRefreshBtn = document.getElementById('btn-refresh-adblock-stats');
      var usNameIn = document.getElementById('vux-us-name');
      var usMatchIn = document.getElementById('vux-us-match');
      var usCodeIn = document.getElementById('vux-us-code');
      var usSaveBtn = document.getElementById('btn-vux-us-save');
      var usResetBtn = document.getElementById('btn-vux-us-reset');
      var usListEl = document.getElementById('vux-us-list');
      var editingUsId = '';

      function loadUserscripts() {
        try {
          var raw = safeLSGet('vux_userscripts_v1');
          var arr = raw ? JSON.parse(raw) : [];
          return Array.isArray(arr) ? arr : [];
        } catch (_e) {
          return [];
        }
      }
      var savedUserscripts = loadUserscripts();

      function syncAdblockToggleUi() {
        if (adblockToggleBtnEl) {
          adblockToggleBtnEl.classList.toggle('active', adblockEnabledState);
          adblockToggleBtnEl.textContent = 'Adblocker: ' + (adblockEnabledState ? 'On' : 'Off');
        }
      }

      async function refreshAdblockSwStats() {
        try {
          if (!('serviceWorker' in navigator)) return;
          var reg = await navigator.serviceWorker.getRegistration('/scram/');
          var sw = navigator.serviceWorker.controller || (reg && (reg.active || reg.waiting || reg.installing));
          if (!sw) return;
          var stats = await new Promise(function (resolve) {
            var ch = new MessageChannel();
            var timer = setTimeout(function () { resolve(null); }, 1000);
            ch.port1.onmessage = function (ev) { clearTimeout(timer); resolve(ev.data || null); };
            sw.postMessage({ scramjet$type: 'getAdblockStats' }, [ch.port2]);
          });
          if (stats && adblockDescEl) {
            adblockDescEl.textContent = (adblockEnabledState ? 'Active' : 'Paused') + ' · ' + Number(stats.blockedCount || 0) + ' ad/tracker requests blocked this session';
          }
        } catch (_e) {}
      }

      function broadcastProxyExtensions() {
        safeLSSet('vux_adblock_enabled', adblockEnabledState ? '1' : '0');
        safeLSSet('vux_userscripts_v1', JSON.stringify(savedUserscripts));
        var frame = document.getElementById('valbrowse-proxy-frame');
        if (frame && frame.contentWindow) {
          try {
            frame.contentWindow.postMessage({
              type: 'vux-proxy-extensions',
              adblockEnabled: adblockEnabledState,
              userscripts: savedUserscripts
            }, '*');
          } catch (_e) {}
        }
        try {
          if ('serviceWorker' in navigator) {
            navigator.serviceWorker.getRegistration('/scram/').then(function (reg) {
              var sw = navigator.serviceWorker.controller || (reg && reg.active);
              if (sw) {
                var ch = new MessageChannel();
                sw.postMessage({ scramjet$type: 'setAdblockEnabled', enabled: adblockEnabledState }, [ch.port2]);
              }
            }).catch(function () {});
          }
        } catch (_e) {}
      }

      function syncAdblockStateFromBrowser(enabled) {
        adblockEnabledState = Boolean(enabled);
        safeLSSet('vux_adblock_enabled', adblockEnabledState ? '1' : '0');
        syncAdblockToggleUi();
        refreshAdblockSwStats();
      }

      function renderUserscriptsList() {
        if (!usListEl) return;
        usListEl.innerHTML = '';
        if (!savedUserscripts.length) {
          var emp = document.createElement('div');
          emp.className = 'sub';
          emp.textContent = 'No custom userscripts saved yet. Create one above to run JS inside matching proxied pages.';
          usListEl.appendChild(emp);
          return;
        }
        savedUserscripts.forEach(function (us) {
          var row = document.createElement('div');
          row.className = 'setting-row';
          row.style.padding = '8px 10px';
          var meta = document.createElement('div');
          meta.className = 'setting-row-meta';
          var ttl = document.createElement('span');
          ttl.className = 'setting-row-title';
          ttl.textContent = us.name || 'Untitled Script';
          var sub = document.createElement('span');
          sub.className = 'setting-row-desc';
          sub.style.fontFamily = 'var(--font-mono)';
          sub.textContent = 'Match: ' + (us.match || '*') + ' · ' + String(us.code || '').length + ' chars';
          meta.appendChild(ttl);
          meta.appendChild(sub);

          var acts = document.createElement('div');
          acts.className = 'pill-row';
          var tog = document.createElement('button');
          tog.type = 'button';
          tog.className = 'pill-btn' + (us.enabled !== false ? ' active' : '');
          tog.style.cssText = 'height:26px;font-size:11px;';
          tog.textContent = us.enabled !== false ? 'Enabled' : 'Paused';
          tog.onclick = function () {
            us.enabled = us.enabled === false;
            broadcastProxyExtensions();
            renderUserscriptsList();
          };
          var edt = document.createElement('button');
          edt.type = 'button';
          edt.className = 'btn';
          edt.style.cssText = 'height:26px;font-size:11px;';
          edt.textContent = 'Edit';
          edt.onclick = function () {
            editingUsId = us.id;
            if (usNameIn) usNameIn.value = us.name || '';
            if (usMatchIn) usMatchIn.value = us.match || '*';
            if (usCodeIn) usCodeIn.value = us.code || '';
          };
          var del = document.createElement('button');
          del.type = 'button';
          del.className = 'btn';
          del.style.cssText = 'height:26px;font-size:11px;';
          del.textContent = 'Delete';
          del.onclick = function () {
            savedUserscripts = savedUserscripts.filter(function (x) { return x.id !== us.id; });
            if (editingUsId === us.id) editingUsId = '';
            broadcastProxyExtensions();
            renderUserscriptsList();
          };
          acts.appendChild(tog);
          acts.appendChild(edt);
          acts.appendChild(del);
          row.appendChild(meta);
          row.appendChild(acts);
          usListEl.appendChild(row);
        });
      }

      if (adblockToggleBtnEl) {
        adblockToggleBtnEl.addEventListener('click', function () {
          adblockEnabledState = !adblockEnabledState;
          syncAdblockToggleUi();
          broadcastProxyExtensions();
          setTimeout(refreshAdblockSwStats, 180);
        });
      }
      if (adblockRefreshBtn) adblockRefreshBtn.addEventListener('click', refreshAdblockSwStats);
      if (usSaveBtn) {
        usSaveBtn.addEventListener('click', function () {
          var nm = (usNameIn && usNameIn.value ? usNameIn.value : '').trim().slice(0, 48) || 'Custom Script';
          var mt = (usMatchIn && usMatchIn.value ? usMatchIn.value : '').trim().slice(0, 120) || '*';
          var cd = (usCodeIn && usCodeIn.value ? usCodeIn.value : '').trim();
          if (!cd) {
            showToast('Enter JavaScript code for your userscript first.');
            return;
          }
          if (editingUsId) {
            var existing = savedUserscripts.find(function (x) { return x.id === editingUsId; });
            if (existing) {
              existing.name = nm;
              existing.match = mt;
              existing.code = cd;
            }
            editingUsId = '';
          } else {
            savedUserscripts.push({
              id: 'us_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
              name: nm,
              match: mt,
              code: cd,
              enabled: true
            });
          }
          if (usNameIn) usNameIn.value = '';
          if (usMatchIn) usMatchIn.value = '*';
          if (usCodeIn) usCodeIn.value = '';
          broadcastProxyExtensions();
          renderUserscriptsList();
          showToast('Userscript "' + nm + '" saved & synced.');
        });
      }
      if (usResetBtn) {
        usResetBtn.addEventListener('click', function () {
          editingUsId = '';
          if (usNameIn) usNameIn.value = '';
          if (usMatchIn) usMatchIn.value = '*';
          if (usCodeIn) usCodeIn.value = '';
        });
      }
      syncAdblockToggleUi();
      renderUserscriptsList();

      /* ---------------- INSTANT BOSS SCREEN (DOUBLE-TAP SHIFT -> FAKE GOOGLE DOC) ---------------- */
      var bossScreenEl = document.getElementById('vux-boss-screen');
      var bossWsBtn = document.getElementById('btn-ws-boss');
      var bossExitBtn = document.getElementById('btn-boss-exit');
      var bossActive = false;
      var bossPrevTitle = '';
      var bossCleanShiftDown = false;
      var bossLastShiftTapAt = 0;

      function toggleBossScreen(forceState) {
        if (!bossScreenEl) return;
        var next = typeof forceState === 'boolean' ? forceState : !bossActive;
        if (next === bossActive) return;
        bossActive = next;
        bossScreenEl.classList.toggle('open', next);
        if (next) {
          bossPrevTitle = document.title;
          document.title = 'AP Biology Unit 4 Study Guide - Google Docs';
        } else {
          document.title = bossPrevTitle || safeLSGet('valem_cloak_title') || 'Vux';
        }
      }

      if (bossWsBtn) bossWsBtn.addEventListener('click', function () { toggleBossScreen(); });
      if (bossExitBtn) bossExitBtn.addEventListener('click', function () { toggleBossScreen(false); });

      window.addEventListener('keydown', function (e) {
        if (e && e.key === 'Shift') {
          if (!e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey) {
            bossCleanShiftDown = true;
          } else {
            bossCleanShiftDown = false;
          }
        } else {
          bossCleanShiftDown = false;
        }
      }, true);

      window.addEventListener('keyup', function (e) {
        if (e && e.key === 'Shift' && bossCleanShiftDown) {
          bossCleanShiftDown = false;
          var nowTap = Date.now();
          if (nowTap - bossLastShiftTapAt <= 420) {
            bossLastShiftTapAt = 0;
            toggleBossScreen();
          } else {
            bossLastShiftTapAt = nowTap;
          }
        }
      }, true);

      /* ---------------- BOOT ---------------- */
      var savedCloak = safeLSGet('valem_cloak_title');
      if (savedCloak) document.title = savedCloak;
      applyRailMode(railMode);
      applyColorPreset(activePresetId);
      if (customSettings.randomizeShellOnLaunch && Array.isArray(CFG.proxyUiShells) && CFG.proxyUiShells.length > 0) {
        var rndPool = CFG.proxyUiShells.filter(function (s) { return s.id !== customSettings.uiShell; });
        var pickShell = (rndPool.length ? rndPool : CFG.proxyUiShells)[Math.floor(Math.random() * (rndPool.length ? rndPool.length : CFG.proxyUiShells.length))];
        if (pickShell) applyUiShell(pickShell.id, { silent: true });
      } else if (customSettings.uiShell && customSettings.uiShell !== 'vux-amoled') {
        applyUiShell(customSettings.uiShell, { silent: true });
      } else {
        applyCustomSettings(customSettings);
        syncShellNavStates();
      }
      syncRandomShellToggleUi();
      hydrateWallpaperFromIDB();
      hydrateCachedCatalogsFromStorage();
      syncWorkspaceStageLayout();
      runLoaderAnimation();
    })();
  </script>

  <!-- Instant Fake Google Doc Boss Screen (Shift + Shift) -->
  <div class="vux-boss-screen" id="vux-boss-screen" role="dialog" aria-label="Study Notes Document">
    <div class="vux-boss-topbar">
      <div style="display:flex;align-items:center;gap:12px;">
        <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <path fill="#A1C2FA" d="M14 2v6h6z"/>
          <path fill="#FFFFFF" d="M8 12h8v1.4H8zm0 3h8v1.4H8zm0 3h5v1.4H8z"/>
        </svg>
        <div>
          <div style="display:flex;align-items:center;gap:8px;">
            <strong style="font-size:16px;font-weight:500;color:#1f1f1f;">AP Biology Unit 4 Study Guide</strong>
            <span style="font-size:11px;color:#5f6368;">Saved to Drive</span>
          </div>
          <div style="display:flex;gap:12px;font-size:12px;color:#444746;margin-top:2px;">
            <span>File</span><span>Edit</span><span>View</span><span>Insert</span><span>Format</span><span>Tools</span><span>Extensions</span><span>Help</span>
          </div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:10px;">
        <button type="button" id="btn-boss-exit" style="border:1px solid #dadce0;background:#fff;color:#444746;border-radius:18px;padding:6px 12px;font-size:12px;cursor:pointer;" title="Or double-tap Shift again">Resume Session (Shift×2)</button>
        <span style="background:#c2e7ff;color:#001d35;border-radius:18px;padding:7px 16px;font-size:13px;font-weight:600;">Share</span>
      </div>
    </div>
    <div class="vux-boss-toolbar" aria-hidden="true">
      <span>Undo</span><span>Redo</span><span>Print</span><span>|</span><span>100%</span><span>|</span><span>Normal text</span><span>|</span><span>Arial</span><span>11</span><span>|</span><strong>B</strong><em>I</em><u>U</u><span>|</span><span>Align</span><span>Line spacing</span><span>Checklist</span>
    </div>
    <div class="vux-boss-workspace">
      <div class="vux-boss-outline">
        <strong style="color:#1f1f1f;margin-bottom:4px;">Outline</strong>
        <span style="color:#1a73e8;font-weight:600;">1. Cell Communication</span>
        <span>2. Signal Transduction Pathways</span>
        <span>3. Feedback &amp; Homeostasis</span>
        <span>4. Mitosis &amp; Cell Cycle Checkpoints</span>
        <span>5. Key Review Questions</span>
      </div>
      <div class="vux-boss-page" contenteditable="true" spellcheck="false">
        <h1 style="font-size:22px;margin:0 0 10px;font-weight:700;color:#202124;">Unit 4: Cell Communication and Cell Cycle</h1>
        <p style="margin:0 0 14px;color:#5f6368;font-size:13px;">Course Notes · Updated Today · Double-tap Shift to toggle overlay</p>
        <h2 style="font-size:16px;margin:18px 0 8px;color:#1a73e8;">1. Overview of Cellular Signaling</h2>
        <p style="margin:0 0 12px;">Cells communicate over short and long distances using chemical messengers called ligands. Local signaling includes paracrine signaling (growth factors diffusing to nearby cells) and synaptic signaling across neurotransmitter junctions. Long-distance signaling relies primarily on endocrine hormones transported through the bloodstream to target tissues.</p>
        <h2 style="font-size:16px;margin:18px 0 8px;color:#1a73e8;">2. Signal Transduction Pathways</h2>
        <ul style="margin:0 0 14px 20px;padding:0;">
          <li><strong>Reception:</strong> A ligand binds specifically to a membrane-bound receptor (such as a G-protein coupled receptor or receptor tyrosine kinase) or an intracellular cytoplasmic receptor for hydrophobic steroid hormones.</li>
          <li><strong>Transduction:</strong> Conformational changes trigger a phosphorylation cascade using protein kinases and second messengers such as cyclic AMP (cAMP) and calcium ions (Ca²⁺), amplifying the initial signal.</li>
          <li><strong>Response:</strong> Activated transcription factors enter the nucleus to regulate gene expression or alter enzymatic activity in the cytoplasm.</li>
        </ul>
        <h2 style="font-size:16px;margin:18px 0 8px;color:#1a73e8;">3. Feedback Mechanisms &amp; Homeostasis</h2>
        <p style="margin:0 0 12px;">Negative feedback loops stabilize internal variables by counteracting deviations from a set point (e.g., insulin and glucagon regulating blood glucose concentration). Positive feedback amplifies a physiological response toward completion, such as oxytocin release during uterine contractions or ethylene gas accelerating fruit ripening.</p>
        <h2 style="font-size:16px;margin:18px 0 8px;color:#1a73e8;">4. Cell Cycle Regulation &amp; Checkpoints</h2>
        <p style="margin:0 0 12px;">Progression through G1, S, G2, and M phases is governed by cyclin-dependent kinases (CDKs) paired with oscillating cyclin concentrations. The G1 restriction checkpoint verifies cell size, nutrient availability, and DNA integrity; failure to pass directs the cell into a quiescent G0 state or triggers apoptosis via p53 activation.</p>
        <h2 style="font-size:16px;margin:18px 0 8px;color:#1a73e8;">5. Key Practice Summary</h2>
        <p style="margin:0;">Remember that mutations converting proto-oncogenes into hyperactive oncogenes or disabling tumor-suppressor genes disrupt checkpoint control, allowing unregulated mitotic division.</p>
      </div>
    </div>
  </div>
</body>
</html>`;
}
