import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  Film,
  Play,
  Maximize2,
  X,
  Globe,
  Loader2,
  ExternalLink,
  Tv,
  ShieldAlert,
  AppWindow,
} from 'lucide-react';
import {
  STREAMING_HUB_PLATFORMS,
  STREAMING_HUB_CATEGORIES,
  STREAMING_CHANNEL_GUIDE,
  QUICK_WATCH_IN_PAGE_CATALOG,
  filterStreamingChannels,
  buildScramjetLaunchUrl,
  type StreamingHubCategory,
  type StreamingHubPlatform,
  type CinemaPlayerSourceMode,
} from '../../utils/cinemaCatalog';
import {
  buildStandaloneBlobDocument,
  VUX_PANIC_REDIRECT_URL,
  VUX_STANDALONE_WINDOW_FEATURES,
  VUX_STANDALONE_WINDOW_NAME,
} from '../../utils/blobLauncher';

interface MoviesViewProps {
  onOpenInProxy: (url: string) => void;
}

interface QuickWatchDisplayItem {
  id: string;
  externalId: string;
  title: string;
  year?: string;
  providerLabel: string;
  genres: string[];
  desc: string;
  thumb: string;
  embedUrl: string;
  watchPageUrl: string;
  youtubeKey?: string | null;
}

function mapCatalogToDisplay(): QuickWatchDisplayItem[] {
  return QUICK_WATCH_IN_PAGE_CATALOG.map((item) => ({
    id: item.id,
    externalId: item.externalId,
    title: item.title,
    year: item.year,
    providerLabel: item.providerLabel,
    genres: item.genres,
    desc: item.summary,
    thumb: item.poster || '',
    embedUrl: item.embedUrl,
    watchPageUrl: item.watchPageUrl,
    youtubeKey: item.youtubeKey,
  }));
}

export const MoviesView: React.FC<MoviesViewProps> = ({ onOpenInProxy }) => {
  const [hubCategory, setHubCategory] = useState<'all' | StreamingHubCategory>('all');
  const [hubPlatform, setHubPlatform] = useState<'all' | StreamingHubPlatform>('all');

  const [query, setQuery] = useState('');
  const [quickWatchItems, setQuickWatchItems] = useState<QuickWatchDisplayItem[]>(() =>
    mapCatalogToDisplay()
  );
  const [status, setStatus] = useState('Pluto TV & Tubi Hub ready · Quick Watch streams in-page.');
  const [searching, setSearching] = useState(false);

  const [activeMovie, setActiveMovie] = useState<QuickWatchDisplayItem | null>(null);
  const [streamUrl, setStreamUrl] = useState<string | null>(null);
  const [embedUrl, setEmbedUrl] = useState<string | null>(null);
  const [playerSource, setPlayerSource] = useState<CinemaPlayerSourceMode>('inpage');
  const [streamMeta, setStreamMeta] = useState('');
  const [drmHelpOpen, setDrmHelpOpen] = useState(false);
  const [loadingStream, setLoadingStream] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const filteredChannels = useMemo(
    () => filterStreamingChannels(STREAMING_CHANNEL_GUIDE, hubCategory, hubPlatform),
    [hubCategory, hubPlatform]
  );

  const openUrlInStandaloneBlob = (targetUrl: string) => {
    const cleanTarget = String(targetUrl || '').trim();
    if (!cleanTarget) return;
    try {
      const origin = typeof window !== 'undefined' ? window.location.origin : '';
      const scramLaunchUrl = buildScramjetLaunchUrl(origin, cleanTarget);
      const html = buildStandaloneBlobDocument(scramLaunchUrl, VUX_PANIC_REDIRECT_URL);
      const blob = new Blob([html], { type: 'text/html' });
      const blobUrl = URL.createObjectURL(blob);
      const win = window.open(blobUrl, `${VUX_STANDALONE_WINDOW_NAME}_stream`, VUX_STANDALONE_WINDOW_FEATURES);
      setTimeout(() => {
        try {
          URL.revokeObjectURL(blobUrl);
        } catch {
          // ignore
        }
      }, 10000);
      if (!win || win.closed) {
        onOpenInProxy(cleanTarget);
      }
    } catch {
      onOpenInProxy(cleanTarget);
    }
  };

  const resetQuickWatch = () => {
    setQuery('');
    const list = mapCatalogToDisplay();
    setQuickWatchItems(list);
    setStatus(`Showing ${list.length} ad-free Quick Watch films.`);
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = query.trim();
    if (!clean) {
      resetQuickWatch();
      return;
    }
    setSearching(true);
    setStatus(`Searching Internet Archive for "${clean}"...`);
    try {
      const apiUrl = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(
        `${clean} AND mediatype:movies AND (collection:feature_films OR collection:classic_cartoons OR collection:SciFi_Horror)`
      )}&fl[]=identifier,title,description,year&rows=20&page=1&output=json`;
      const res = await fetch(apiUrl);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const docs = (data?.response?.docs || []) as Array<{
        identifier: string;
        title?: string | string[];
        description?: string | string[];
        year?: string | string[];
      }>;
      const mapped: QuickWatchDisplayItem[] = docs.map((d) => {
        const title = Array.isArray(d.title) ? d.title[0] || d.identifier : d.title || d.identifier;
        const descRaw = Array.isArray(d.description) ? d.description[0] : d.description;
        const yearRaw = Array.isArray(d.year) ? d.year[0] : d.year;
        return {
          id: `archive:${d.identifier}`,
          externalId: d.identifier,
          title,
          year: yearRaw ? String(yearRaw).slice(0, 4) : '',
          providerLabel: 'Internet Archive',
          genres: ['Public Domain', 'Full Movie'],
          desc: String(descRaw || 'Public domain film on Internet Archive.').replace(/<[^>]+>/g, ''),
          thumb: `https://archive.org/services/img/${encodeURIComponent(d.identifier)}`,
          embedUrl: `https://archive.org/embed/${encodeURIComponent(d.identifier)}`,
          watchPageUrl: `https://archive.org/details/${encodeURIComponent(d.identifier)}`,
        };
      });
      setQuickWatchItems(mapped);
      setStatus(
        mapped.length
          ? `Found ${mapped.length} Quick Watch titles matching "${clean}"`
          : `No Internet Archive titles matched "${clean}"`
      );
    } catch {
      setStatus('Archive search unavailable; showing curated Quick Watch films.');
      resetQuickWatch();
    } finally {
      setSearching(false);
    }
  };

  const loadInPageSource = async (movie: QuickWatchDisplayItem) => {
    setPlayerSource('inpage');
    setDrmHelpOpen(false);
    setStreamUrl(null);
    setEmbedUrl(movie.embedUrl);

    if (movie.embedUrl.includes('youtube-nocookie.com/embed/')) {
      setLoadingStream(false);
      setStreamMeta(`${movie.title} · YouTube Free Movies (In-Page)`);
      return;
    }

    setLoadingStream(true);
    setStreamMeta(`Resolving Internet Archive stream for "${movie.title}"...`);
    try {
      const res = await fetch(`https://archive.org/metadata/${encodeURIComponent(movie.externalId)}`);
      if (res.ok) {
        const meta = await res.json();
        const files = Array.isArray(meta?.files) ? meta.files : [];
        const mp4 =
          files.find(
            (f: { name?: string }) =>
              f?.name && /\.mp4$/i.test(f.name) && !/_archive\.mp4$/i.test(f.name)
          ) || files.find((f: { name?: string }) => f?.name && /\.mp4$/i.test(f.name));
        if (mp4) {
          const url = `https://archive.org/download/${encodeURIComponent(movie.externalId)}/${String(
            mp4.name
          )
            .split('/')
            .map(encodeURIComponent)
            .join('/')}`;
          setStreamUrl(url);
          setStreamMeta(`${movie.title} · Internet Archive Direct MP4`);
          setLoadingStream(false);
          return;
        }
      }
    } catch {
      // fall through to Archive embed iframe
    }

    setEmbedUrl(movie.embedUrl);
    setStreamMeta(`${movie.title} · Internet Archive Embed`);
    setLoadingStream(false);
  };

  const openTheater = async (movie: QuickWatchDisplayItem) => {
    setActiveMovie(movie);
    await loadInPageSource(movie);
  };

  const openDrmHelpModal = () => {
    setActiveMovie({
      id: 'hub:drm-guide',
      externalId: 'drm-guide',
      title: 'Pluto TV & Tubi — Streaming Compatibility Guide',
      providerLabel: 'Streaming Hub',
      genres: ['Live TV', 'Movies', 'Anime'],
      desc: 'Pluto TV and Tubi require Widevine DRM and send X-Frame-Options headers that prevent standard iframes from loading directly.',
      thumb: '',
      embedUrl: '',
      watchPageUrl: 'https://tubitv.com',
    });
    setStreamUrl(null);
    setEmbedUrl(null);
    setDrmHelpOpen(true);
    setLoadingStream(false);
    setStreamMeta(
      'Pluto TV & Tubi block standard iframe embeds using DRM and X-Frame-Options. Launch them inside a Vux Proxy Browser tab or a standalone :blob window.'
    );
  };

  const switchSource = async (mode: CinemaPlayerSourceMode) => {
    if (!activeMovie) return;
    setPlayerSource(mode);
    setDrmHelpOpen(false);
    if (mode === 'inpage') {
      await loadInPageSource(activeMovie);
      return;
    }
    setStreamUrl(null);
    if (activeMovie.youtubeKey) {
      setLoadingStream(false);
      setEmbedUrl(`https://www.youtube-nocookie.com/embed/${encodeURIComponent(activeMovie.youtubeKey)}?autoplay=1&rel=0`);
      setStreamMeta(`${activeMovie.title} · Official Trailer`);
      return;
    }
    setLoadingStream(true);
    setEmbedUrl(null);
    setStreamMeta(`Resolving official trailer for "${activeMovie.title}"...`);
    try {
      const res = await fetch(
        `/api/cinema/trailer?q=${encodeURIComponent(`${activeMovie.title} official trailer`)}`
      );
      if (res.ok) {
        const data = await res.json();
        if (data?.embedUrl && data.embedUrl.includes('youtube-nocookie.com')) {
          setEmbedUrl(data.embedUrl);
          setStreamMeta(`${activeMovie.title} · Official Trailer`);
          setLoadingStream(false);
          return;
        }
      }
    } catch {
      // fall back to in-page stream
    }
    await loadInPageSource(activeMovie);
  };

  const closeTheater = () => {
    if (videoRef.current) {
      try {
        videoRef.current.pause();
      } catch {
        // ignore
      }
    }
    setActiveMovie(null);
    setStreamUrl(null);
    setEmbedUrl(null);
    setDrmHelpOpen(false);
  };

  const newTabPlayerHref = activeMovie
    ? embedUrl || streamUrl || activeMovie.watchPageUrl
    : 'https://tubitv.com';

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="h-full overflow-y-auto px-5 py-5 lg:px-7"
    >
      <div className="max-w-[1440px] mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-[0.08em] text-indigo-300">
              Vux Cinema · Pluto TV &amp; Tubi Streaming Hub
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-50 mt-1">
              Pluto TV &amp; Tubi Streaming Hub
            </h1>
          </div>
          <span className="font-mono text-xs text-slate-400">{status}</span>
        </div>

        {/* Pluto TV & Tubi Platform Launcher */}
        <section aria-label="Pluto TV and Tubi Launchers" className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {STREAMING_HUB_PLATFORMS.map((platform) => (
            <div
              key={platform.id}
              className="rounded-2xl bg-white/[0.05] backdrop-blur-2xl border border-white/[0.14] p-5 flex flex-col justify-between gap-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_12px_32px_rgba(0,0,0,0.4)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center font-extrabold text-lg shrink-0"
                    style={{
                      background:
                        platform.id === 'pluto'
                          ? 'linear-gradient(135deg, #fff200, #f59e0b)'
                          : 'linear-gradient(135deg, #ff4d4d, #a855f7)',
                      color: platform.id === 'pluto' ? '#09090b' : '#ffffff',
                    }}
                    aria-hidden="true"
                  >
                    {platform.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="text-base font-bold text-slate-100">{platform.name}</span>
                      <span aria-hidden="true">·</span>
                      <span>{platform.badgeText}</span>
                    </div>
                    <p className="text-xs text-slate-400 truncate mt-0.5">{platform.tagline}</p>
                  </div>
                </div>
                <Tv className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{platform.description}</p>

              <div className="flex items-center gap-2.5 flex-wrap">
                <button
                  type="button"
                  onClick={() => onOpenInProxy(platform.homeUrl)}
                  className="h-9 px-4 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Open in Proxy Tab</span>
                </button>
                <button
                  type="button"
                  onClick={() => openUrlInStandaloneBlob(platform.homeUrl)}
                  className="h-9 px-4 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.14] text-xs font-semibold text-slate-100 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <AppWindow className="w-3.5 h-3.5" />
                  <span>Open in :blob Window</span>
                </button>
              </div>
            </div>
          ))}
        </section>

        {/* DRM & X-Frame-Options Tip */}
        <div
          role="note"
          className="rounded-xl bg-white/[0.04] border border-white/[0.12] px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex items-start sm:items-center gap-2.5 text-xs text-slate-300 leading-relaxed">
            <ShieldAlert className="w-4 h-4 text-amber-300 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
            <span>
              <strong className="text-slate-100">Why cards launch in Proxy Tab or :blob Window:</strong>{' '}
              Pluto TV and Tubi enforce DRM &amp; <code className="text-slate-200">X-Frame-Options</code> headers that block standard iframes. Use{' '}
              <strong className="text-slate-100">Open in Proxy Tab</strong> (Scramjet + Wisp) or{' '}
              <strong className="text-slate-100">Open in :blob Window</strong>, or scroll to{' '}
              <strong className="text-slate-100">Quick Watch (In-Page)</strong> below.
            </span>
          </div>
          <button
            type="button"
            onClick={openDrmHelpModal}
            className="h-8 px-3 rounded-lg bg-white/[0.07] hover:bg-white/[0.13] border border-white/[0.12] text-xs font-semibold text-slate-200 cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-center"
          >
            Iframe Blocked Help
          </button>
        </div>

        {/* Channel Guide & Quick Category Shortcuts */}
        <section aria-label="Streaming Channel Guide" className="space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-100">Channel Guide &amp; Category Shortcuts</h2>
              <p className="text-xs text-slate-400">
                One-click Pluto TV &amp; Tubi categories routed through Scramjet + Wisp or standalone :blob
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              {(['all', 'pluto', 'tubi'] as const).map((plat) => (
                <button
                  key={plat}
                  type="button"
                  onClick={() => setHubPlatform(plat)}
                  className={`h-8 px-3 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    hubPlatform === plat
                      ? 'bg-indigo-500 text-white'
                      : 'bg-white/[0.05] text-slate-300 hover:text-white border border-white/[0.1]'
                  }`}
                >
                  {plat === 'all' ? 'All Platforms' : plat === 'pluto' ? 'Pluto TV' : 'Tubi'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setHubCategory('all')}
              className={`h-8 px-3 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                hubCategory === 'all'
                  ? 'bg-indigo-500 text-white'
                  : 'bg-white/[0.05] text-slate-300 hover:text-white border border-white/[0.1]'
              }`}
            >
              All Categories
            </button>
            {STREAMING_HUB_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setHubCategory(cat.id)}
                className={`h-8 px-3 rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                  hubCategory === cat.id
                    ? 'bg-indigo-500 text-white'
                    : 'bg-white/[0.05] text-slate-300 hover:text-white border border-white/[0.1]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
            {filteredChannels.map((ch) => (
              <div
                key={ch.id}
                className="rounded-xl bg-white/[0.05] border border-white/[0.12] p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className={ch.platform === 'pluto' ? 'font-bold text-amber-300' : 'font-bold text-rose-300'}>
                      {ch.platformName}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{ch.categoryLabel}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-100">{ch.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{ch.subtitle}</p>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenInProxy(ch.url)}
                    className="h-8 px-3 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Globe className="w-3.5 h-3.5" />
                    <span>Open in Proxy Tab</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openUrlInStandaloneBlob(ch.url)}
                    className="h-8 px-3 rounded-lg bg-white/[0.07] hover:bg-white/[0.13] border border-white/[0.12] text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <AppWindow className="w-3.5 h-3.5" />
                    <span>:blob Window</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Watch (In-Page) Row */}
        <section aria-label="Quick Watch In-Page" className="space-y-4 pt-2 border-t border-white/[0.08]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-slate-100">Quick Watch (In-Page)</h2>
              <p className="text-xs text-slate-400">
                Ad-free Internet Archive &amp; YouTube Free Movies streaming instantly inside Vux without leaving the page
              </p>
            </div>

            <form onSubmit={handleSearch} className="flex items-center gap-2 w-full lg:w-auto">
              <div className="relative flex-1 lg:w-72">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Internet Archive films..."
                  className="w-full h-9 pl-9 pr-3 rounded-lg bg-[#0d121c] border border-white/[0.1] text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <button
                type="submit"
                disabled={searching}
                className="h-9 px-4 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-xs font-semibold text-white cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                {searching ? 'Searching...' : 'Find'}
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickWatchItems.map((movie) => (
              <div
                key={movie.id}
                onClick={() => openTheater(movie)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openTheater(movie);
                  }
                }}
                className="group rounded-xl bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.12] hover:border-indigo-500/45 overflow-hidden transition-all duration-150 cursor-pointer flex flex-col"
              >
                <div className="relative aspect-video bg-[#080b12] overflow-hidden">
                  <div className="absolute inset-0 z-0 flex flex-col items-center justify-center gap-1.5 bg-gradient-to-br from-[#121828] via-[#0d121d] to-[#080b12] text-slate-400 px-4 text-center">
                    <Film className="w-7 h-7 text-indigo-400/75" />
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                      {movie.providerLabel}
                    </span>
                  </div>
                  {movie.thumb && (
                    <img
                      src={movie.thumb}
                      alt={movie.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                      className="relative z-10 w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.04]"
                    />
                  )}
                  <div className="absolute inset-0 z-20 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center pointer-events-none">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity w-10 h-10 rounded-lg bg-indigo-500 text-white flex items-center justify-center shadow-lg">
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </span>
                  </div>
                </div>
                <div className="p-3.5 space-y-1 flex-1">
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>{movie.providerLabel}</span>
                    {movie.year && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{movie.year}</span>
                      </>
                    )}
                  </div>
                  <h3 className="text-sm font-semibold text-slate-100 truncate">{movie.title}</h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{movie.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Movie Theater Overlay */}
      <AnimatePresence>
        {activeMovie && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#05070c] flex flex-col"
          >
            <div className="h-13 px-4 bg-[#0c1018] border-b border-white/[0.08] flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-xs font-mono uppercase text-indigo-300 shrink-0">
                  Vux Cinema
                </span>
                <span className="text-sm font-bold text-slate-100 truncate">{activeMovie.title}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={newTabPlayerHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 px-2.5 rounded-lg bg-[#121826] hover:bg-[#192235] border border-white/[0.08] text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Open in New Tab</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const target = activeMovie.watchPageUrl || 'https://tubitv.com';
                    closeTheater();
                    onOpenInProxy(target);
                  }}
                  className="h-8 px-2.5 rounded-lg bg-[#121826] hover:bg-[#192235] border border-white/[0.08] text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Globe className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Open in Proxy Tab</span>
                </button>
                <button
                  type="button"
                  onClick={() => openUrlInStandaloneBlob(activeMovie.watchPageUrl || 'https://pluto.tv')}
                  className="h-8 px-2.5 rounded-lg bg-[#121826] hover:bg-[#192235] border border-white/[0.08] text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <AppWindow className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Open in :blob Window</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = videoRef.current;
                    if (target && target.requestFullscreen) target.requestFullscreen().catch(() => {});
                  }}
                  className="h-8 px-2.5 rounded-lg bg-[#121826] hover:bg-[#192235] border border-white/[0.08] text-xs font-semibold text-slate-200 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Fullscreen</span>
                </button>
                <button
                  type="button"
                  onClick={closeTheater}
                  className="h-8 px-3 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Close</span>
                </button>
              </div>
            </div>

            <div className="px-4 py-2.5 bg-[#0a0e17] border-b border-white/[0.07] flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                {(['inpage', 'trailer'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => switchSource(mode)}
                    className={`h-7 px-3 rounded-md text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                      playerSource === mode && !drmHelpOpen
                        ? 'bg-indigo-500 text-white'
                        : 'bg-[#121826] text-slate-300 hover:text-white border border-white/[0.08]'
                    }`}
                  >
                    {mode === 'inpage' ? 'Quick Watch (In-Page)' : 'Official Trailer'}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    const target = `https://pluto.tv/us/search/details/channels/${encodeURIComponent(activeMovie.title)}`;
                    closeTheater();
                    onOpenInProxy(target);
                  }}
                  className="h-7 px-3 rounded-md bg-[#121826] text-slate-300 hover:text-white border border-white/[0.08] text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                >
                  Find on Pluto TV
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = `https://tubitv.com/search/${encodeURIComponent(activeMovie.title)}`;
                    closeTheater();
                    onOpenInProxy(target);
                  }}
                  className="h-7 px-3 rounded-md bg-[#121826] text-slate-300 hover:text-white border border-white/[0.08] text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
                >
                  Find on Tubi
                </button>
              </div>
              <span className="text-xs font-mono text-slate-400 truncate">{streamMeta}</span>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-4 gap-3 min-h-0">
              {loadingStream ? (
                <div className="flex flex-col items-center gap-3 text-slate-400">
                  <Loader2 className="w-7 h-7 text-indigo-400 animate-spin" />
                  <span className="text-xs font-mono">{streamMeta}</span>
                </div>
              ) : streamUrl ? (
                <>
                  <video
                    ref={videoRef}
                    src={streamUrl}
                    controls
                    autoPlay
                    playsInline
                    className="w-full max-w-[1100px] max-h-[calc(100vh-180px)] rounded-xl bg-black border border-white/[0.08]"
                  />
                  <span className="text-xs font-mono text-slate-400">{streamMeta}</span>
                </>
              ) : embedUrl ? (
                <iframe
                  title={activeMovie.title}
                  src={embedUrl}
                  allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="origin"
                  className="w-full h-full border-0 rounded-lg bg-black"
                />
              ) : (
                <div className="flex flex-col items-center gap-4 text-center max-w-lg rounded-2xl bg-white/[0.04] border border-white/[0.12] p-6">
                  <ShieldAlert className="w-8 h-8 text-amber-300" aria-hidden="true" />
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-slate-100">
                      Pluto TV &amp; Tubi require a Proxy Tab or :blob Window
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{streamMeta}</p>
                  </div>
                  <div className="flex items-center justify-center gap-2.5 flex-wrap">
                    <button
                      type="button"
                      onClick={() => {
                        closeTheater();
                        onOpenInProxy('https://pluto.tv');
                      }}
                      className="h-9 px-4 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-xs font-semibold text-white inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>Open Pluto TV in Proxy Tab</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        closeTheater();
                        onOpenInProxy('https://tubitv.com');
                      }}
                      className="h-9 px-4 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] border border-white/[0.12] text-xs font-semibold text-slate-100 inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>Open Tubi in Proxy Tab</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
