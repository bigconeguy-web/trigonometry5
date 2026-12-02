export type CinemaCategory =
  | 'all'
  | 'trending'
  | 'movies'
  | 'series'
  | 'action'
  | 'sci-fi'
  | 'comedy'
  | 'anime'
  | 'public-domain';

export type CinemaSourceType = 'tvmaze' | 'archive' | 'tmdb';

export interface CinemaEpisodeItem {
  id: number;
  season: number;
  number: number;
  name: string;
  runtime: number | null;
  airdate: string;
  summary: string;
  url: string;
}

export interface CinemaTitleItem {
  id: string;
  externalId: string;
  source: CinemaSourceType;
  title: string;
  year: string;
  rating: number | null;
  genres: string[];
  categoryTags: CinemaCategory[];
  summary: string;
  poster: string | null;
  backdrop: string | null;
  networkOrStudio: string;
  cast: string[];
  embedUrl: string;
  watchPageUrl: string;
  isFullMovie: boolean;
  mediaType?: 'movie' | 'tv';
  youtubeKey?: string | null;
  imdbId?: string | null;
}

export const TVMAZE_SHOWS_URL = 'https://api.tvmaze.com/shows?page=0';
export const TVMAZE_SEARCH_URL = 'https://api.tvmaze.com/search/shows?q=';
export const ARCHIVE_FEATURE_FILMS_URL =
  'https://archive.org/advancedsearch.php?q=collection:(feature_films)+AND+mediatype:(movies)&fl[]=identifier,title,description,year&rows=30&output=json';

export function stripHtmlTags(raw: unknown): string {
  return String(raw || '')
    .replace(/<\/?(?:b|i|em|strong|span|u)\b[^>]*>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,!?;:])/g, '$1')
    .trim();
}

export function classifyGenresToTags(
  genres: string[],
  source: CinemaSourceType,
  showType?: string,
  language?: string,
  rating?: number | null
): CinemaCategory[] {
  const tags = new Set<CinemaCategory>(['all']);
  if (source === 'archive') {
    tags.add('public-domain');
  }
  if (source === 'tmdb' || (typeof rating === 'number' && rating >= 7.8)) {
    tags.add('trending');
  }
  const lowerGenres = genres.map((g) => g.toLowerCase());
  const lowerType = String(showType || '').toLowerCase();
  const lowerLang = String(language || '').toLowerCase();

  if (lowerGenres.some((g) => g.includes('action') || g.includes('adventure') || g.includes('thriller'))) {
    tags.add('action');
  }
  if (lowerGenres.some((g) => g.includes('science-fiction') || g.includes('sci-fi') || g.includes('fantasy') || g.includes('supernatural'))) {
    tags.add('sci-fi');
  }
  if (lowerGenres.some((g) => g.includes('comedy'))) {
    tags.add('comedy');
  }
  if (
    lowerGenres.some((g) => g.includes('anime')) ||
    (lowerType.includes('animation') && lowerLang === 'japanese')
  ) {
    tags.add('anime');
  }
  return Array.from(tags);
}

export function normalizeTvMazeShow(show: any): CinemaTitleItem | null {
  if (!show || !show.id || !show.name) return null;
  const genres: string[] = Array.isArray(show.genres) ? show.genres.map(String) : [];
  const rating: number | null =
    show.rating && typeof show.rating.average === 'number' ? show.rating.average : null;
  const yearMatch = String(show.premiered || '').match(/^(\d{4})/);
  const year = yearMatch ? yearMatch[1] : '';
  const networkName =
    (show.network && show.network.name) ||
    (show.webChannel && show.webChannel.name) ||
    'TV Network';
  const poster =
    (show.image && (show.image.medium || show.image.original)) || null;
  const backdrop =
    (show.image && (show.image.original || show.image.medium)) || null;
  const officialSite = typeof show.officialSite === 'string' ? show.officialSite.trim() : '';
  const tvmazeUrl = typeof show.url === 'string' ? show.url.trim() : `https://www.tvmaze.com/shows/${show.id}`;

  return {
    id: `tvmaze:${show.id}`,
    externalId: String(show.id),
    source: 'tvmaze',
    title: String(show.name).trim(),
    year,
    rating,
    genres,
    categoryTags: classifyGenresToTags(genres, 'tvmaze', show.type, show.language, rating),
    summary: stripHtmlTags(show.summary) || 'No synopsis available for this series.',
    poster,
    backdrop,
    networkOrStudio: networkName,
    cast: [],
    embedUrl: '',
    watchPageUrl: officialSite || tvmazeUrl,
    isFullMovie: false,
    imdbId: show.externals && show.externals.imdb ? String(show.externals.imdb).trim() : null,
  };
}

export function normalizeArchiveMovieDoc(doc: any): CinemaTitleItem | null {
  if (!doc || !doc.identifier) return null;
  const id = String(doc.identifier).trim();
  const title = Array.isArray(doc.title)
    ? String(doc.title[0] || id).trim()
    : String(doc.title || id).trim();
  const descRaw = Array.isArray(doc.description) ? doc.description[0] : doc.description;
  const yearRaw = Array.isArray(doc.year) ? doc.year[0] : doc.year;
  const year = yearRaw ? String(yearRaw).slice(0, 4) : '';
  const lower = `${title} ${String(descRaw || '')}`.toLowerCase();

  const genres: string[] = ['Public Domain'];
  const extraTags: CinemaCategory[] = ['all', 'public-domain'];
  if (/comedy|keaton|chaplin|laurel|hardy/.test(lower)) {
    genres.push('Comedy');
    extraTags.push('comedy');
  }
  if (/sci-fi|space|plan 9|living dead|scientist|superman|monster|alien/.test(lower)) {
    genres.push('Sci-Fi');
    extraTags.push('sci-fi');
  }
  if (/action|adventure|western|war|general/.test(lower)) {
    genres.push('Action');
    extraTags.push('action');
  }

  return {
    id: `archive:${id}`,
    externalId: id,
    source: 'archive',
    title,
    year,
    rating: null,
    genres,
    categoryTags: Array.from(new Set(extraTags)),
    summary: stripHtmlTags(descRaw) || 'Complete legal public-domain feature film on Internet Archive.',
    poster: `https://archive.org/services/img/${encodeURIComponent(id)}`,
    backdrop: `https://archive.org/services/img/${encodeURIComponent(id)}`,
    networkOrStudio: 'Internet Archive Cinema',
    cast: ['Public Domain Feature'],
    embedUrl: `https://archive.org/embed/${encodeURIComponent(id)}`,
    watchPageUrl: `https://archive.org/details/${encodeURIComponent(id)}`,
    isFullMovie: true,
  };
}

export function normalizeTmdbMovie(movie: any): CinemaTitleItem | null {
  if (!movie || !movie.id || !(movie.title || movie.name)) return null;
  const title = String(movie.title || movie.name).trim();
  const release = String(movie.release_date || movie.first_air_date || '');
  const year = release ? release.slice(0, 4) : '';
  const rating =
    typeof movie.vote_average === 'number' && movie.vote_average > 0
      ? Number(movie.vote_average.toFixed(1))
      : null;

  return {
    id: `tmdb:${movie.id}`,
    externalId: String(movie.id),
    source: 'tmdb',
    title,
    year,
    rating,
    genres: ['TMDB Trending'],
    categoryTags: ['all', 'trending'],
    summary: String(movie.overview || '').trim() || 'Trending title from TMDB.',
    poster: movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : null,
    backdrop: movie.backdrop_path ? `https://image.tmdb.org/t/p/w780${movie.backdrop_path}` : null,
    networkOrStudio: 'TMDB Discovery',
    cast: [],
    embedUrl: '',
    watchPageUrl: `https://www.themoviedb.org/movie/${movie.id}`,
    isFullMovie: false,
  };
}

export function normalizeTvMazeEpisode(ep: any): CinemaEpisodeItem | null {
  if (!ep || !ep.id) return null;
  return {
    id: Number(ep.id),
    season: Number(ep.season || 1),
    number: Number(ep.number || 1),
    name: String(ep.name || `Episode ${ep.number || 1}`).trim(),
    runtime: typeof ep.runtime === 'number' ? ep.runtime : null,
    airdate: String(ep.airdate || ''),
    summary: stripHtmlTags(ep.summary) || 'Episode synopsis unavailable.',
    url: String(ep.url || ''),
  };
}

export function filterCinemaCatalog(
  items: CinemaTitleItem[],
  category: CinemaCategory,
  query: string
): CinemaTitleItem[] {
  const q = String(query || '').trim().toLowerCase();
  return items.filter((item) => {
    if (category !== 'all' && !item.categoryTags.includes(category)) {
      return false;
    }
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.genres.some((g) => g.toLowerCase().includes(q)) ||
      item.networkOrStudio.toLowerCase().includes(q)
    );
  });
}

export function buildArchiveMovieFallbackList(): CinemaTitleItem[] {
  const seeds = [
    {
      identifier: 'superman_1941',
      title: 'Superman: The Mad Scientist',
      year: '1941',
      description: 'Fleischer Studios’ acclaimed 1941 animated sci-fi action theatrical short.',
    },
    {
      identifier: 'house_on_haunted_hill_ipod',
      title: 'House on Haunted Hill',
      year: '1959',
      description: 'Vincent Price invites five guests to survive one night in a locked hillside mansion for $10,000.',
    },
    {
      identifier: 'charlie_chaplin_film_fest',
      title: 'Charlie Chaplin Comedy Festival',
      year: '1938',
      description: 'Classic Charlie Chaplin silent slapstick comedy collection streaming in full.',
    },
    {
      identifier: 'HisGirlFriday1940',
      title: 'His Girl Friday',
      year: '1940',
      description: 'Howard Hawks’ fast-talking screwball comedy starring Cary Grant and Rosalind Russell.',
    },
    {
      identifier: 'JungleBook',
      title: 'The Jungle Book',
      year: '1942',
      description: 'Alexander Korda’s Technicolor adventure adaptation of Rudyard Kipling’s classic.',
    },
    {
      identifier: 'Sita_Sings_the_Blues',
      title: 'Sita Sings the Blues',
      year: '2008',
      description: 'Award-winning animated musical comedy by Nina Paley released free under Creative Commons.',
    },
    {
      identifier: 'VoyagetothePlanetofPrehistoricWomen',
      title: 'Voyage to the Planet of Prehistoric Women',
      year: '1967',
      description: 'Cult-classic retro space sci-fi expedition to Venus directed by Peter Bogdanovich.',
    },
    {
      identifier: 'dressed_to_kill',
      title: 'Sherlock Holmes: Dressed to Kill',
      year: '1946',
      description: 'Basil Rathbone stars as Sherlock Holmes solving a Bank of England counterfeit mystery.',
    },
  ];
  return seeds
    .map((s) => normalizeArchiveMovieDoc(s))
    .filter((item): item is CinemaTitleItem => Boolean(item));
}

export function buildTvFallbackCatalog(): CinemaTitleItem[] {
  return [
    {
      id: 'tvmaze:82',
      externalId: '82',
      source: 'tvmaze',
      title: 'Game of Thrones',
      year: '2011',
      rating: 8.9,
      genres: ['Drama', 'Adventure', 'Fantasy'],
      categoryTags: ['all', 'trending', 'action', 'sci-fi'],
      summary: 'Nine noble families fight for control over the mythical lands of Westeros while an ancient enemy returns.',
      poster: 'https://static.tvmaze.com/uploads/images/medium_portrait/498/1245274.jpg',
      backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/498/1245274.jpg',
      networkOrStudio: 'HBO',
      cast: ['Emilia Clarke', 'Kit Harington', 'Peter Dinklage'],
      embedUrl: '',
      watchPageUrl: 'https://www.tvmaze.com/shows/82/game-of-thrones',
      isFullMovie: false,
    },
    {
      id: 'tvmaze:169',
      externalId: '169',
      source: 'tvmaze',
      title: 'Breaking Bad',
      year: '2008',
      rating: 9.2,
      genres: ['Drama', 'Crime', 'Thriller'],
      categoryTags: ['all', 'trending', 'action'],
      summary: 'A high school chemistry teacher diagnosed with terminal cancer turns to manufacturing to secure his family’s future.',
      poster: 'https://static.tvmaze.com/uploads/images/medium_portrait/501/1253519.jpg',
      backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/501/1253519.jpg',
      networkOrStudio: 'AMC',
      cast: ['Bryan Cranston', 'Aaron Paul', 'Anna Gunn'],
      embedUrl: '',
      watchPageUrl: 'https://www.tvmaze.com/shows/169/breaking-bad',
      isFullMovie: false,
    },
    {
      id: 'tvmaze:216',
      externalId: '216',
      source: 'tvmaze',
      title: 'Rick and Morty',
      year: '2013',
      rating: 8.8,
      genres: ['Comedy', 'Adventure', 'Science-Fiction'],
      categoryTags: ['all', 'trending', 'comedy', 'sci-fi', 'action'],
      summary: 'An eccentric scientist drags his anxious grandson on chaotic interdimensional adventures across the multiverse.',
      poster: 'https://static.tvmaze.com/uploads/images/medium_portrait/477/1194843.jpg',
      backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/477/1194843.jpg',
      networkOrStudio: 'Adult Swim',
      cast: ['Ian Cardoni', 'Harry Belden', 'Chris Parnell'],
      embedUrl: '',
      watchPageUrl: 'https://www.tvmaze.com/shows/216/rick-and-morty',
      isFullMovie: false,
    },
    {
      id: 'tvmaze:1505',
      externalId: '1505',
      source: 'tvmaze',
      title: 'One-Punch Man',
      year: '2015',
      rating: 8.5,
      genres: ['Action', 'Comedy', 'Anime'],
      categoryTags: ['all', 'trending', 'action', 'comedy', 'anime'],
      summary: 'Saitama is a hero so overwhelmingly strong he defeats every opponent with a single punch and seeks a worthy rival.',
      poster: 'https://static.tvmaze.com/uploads/images/medium_portrait/464/1160027.jpg',
      backdrop: 'https://static.tvmaze.com/uploads/images/original_untouched/464/1160027.jpg',
      networkOrStudio: 'TV Tokyo',
      cast: ['Makoto Furukawa', 'Kaito Ishikawa'],
      embedUrl: '',
      watchPageUrl: 'https://www.tvmaze.com/shows/1505/one-punch-man',
      isFullMovie: false,
    },
  ];
}

export type CinemaPlayerSourceMode = 'inpage' | 'trailer';

const DIRECT_EMBED_HOSTS = [
  'youtube.com',
  'youtu.be',
  'youtube-nocookie.com',
  'archive.org',
  'vimeo.com',
  'dailymotion.com',
  'twitch.tv',
  'soundcloud.com',
  'streamable.com',
];

function stripScramPrefixIfAny(rawUrl: string): string {
  const trimmed = String(rawUrl || '').trim();
  const scramIdx = trimmed.indexOf('/scram/');
  if (scramIdx !== -1) {
    const after = trimmed.slice(scramIdx + '/scram/'.length);
    try {
      const decoded = decodeURIComponent(after);
      if (/^https?:\/\//i.test(decoded)) return decoded;
    } catch {
      if (/^https?:\/\//i.test(after)) return after;
    }
  }
  return trimmed;
}

export function shouldBypassProxyForEmbed(rawUrl: string | null | undefined): boolean {
  const candidate = stripScramPrefixIfAny(String(rawUrl || ''));
  if (!candidate) return false;
  try {
    const parsed = new URL(/^https?:\/\//i.test(candidate) ? candidate : `https://${candidate}`);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (DIRECT_EMBED_HOSTS.some((d) => host === d || host.endsWith(`.${d}`))) {
      return true;
    }
    const lowerPath = parsed.pathname.toLowerCase();
    if (lowerPath.includes('/embed') || /\.(mp4|webm|m3u8|ogv)(\?|$)/i.test(lowerPath)) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function extractYouTubeVideoId(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    if (host === 'youtu.be') {
      const id = parsed.pathname.replace(/^\/+/, '').split('/')[0];
      return id || null;
    }
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      if (parsed.pathname === '/watch') {
        return parsed.searchParams.get('v') || null;
      }
      const m = parsed.pathname.match(/^\/(?:embed|shorts|live)\/([^/?#]+)/);
      if (m && m[1]) return m[1];
    }
  } catch {
    // ignore invalid URL
  }
  return null;
}

export function normalizeDirectEmbedUrl(rawUrl: string | null | undefined): string {
  const stripped = stripScramPrefixIfAny(String(rawUrl || ''));
  if (!stripped || /^(javascript|data|vbscript|file):/i.test(stripped)) {
    return '';
  }
  const withProto = /^https?:\/\//i.test(stripped) ? stripped : `https://${stripped}`;
  try {
    const parsed = new URL(withProto);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';

    const ytId = extractYouTubeVideoId(parsed.toString());
    if (ytId) {
      return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}?autoplay=1&rel=0`;
    }

    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
    if (host === 'archive.org') {
      const detailsMatch = parsed.pathname.match(/^\/details\/([^/?#]+)/);
      if (detailsMatch && detailsMatch[1]) {
        return `https://archive.org/embed/${encodeURIComponent(decodeURIComponent(detailsMatch[1]))}`;
      }
      const embedMatch = parsed.pathname.match(/^\/embed\/([^/?#]+)/);
      if (embedMatch && embedMatch[1]) {
        return `https://archive.org/embed/${encodeURIComponent(decodeURIComponent(embedMatch[1]))}`;
      }
    }

    if (host === 'vimeo.com') {
      const vimeoMatch = parsed.pathname.match(/^\/(\d+)/);
      if (vimeoMatch && vimeoMatch[1]) {
        return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
      }
    }

    if (host === 'dailymotion.com' || host === 'dai.ly' || host === 'geo.dailymotion.com') {
      if (host === 'dai.ly') {
        const dmShort = parsed.pathname.replace(/^\/+/, '').split('/')[0];
        if (dmShort) return `https://www.dailymotion.com/embed/video/${encodeURIComponent(dmShort)}?autoplay=1`;
      }
      if (host === 'geo.dailymotion.com') {
        const vidParam = parsed.searchParams.get('video');
        if (vidParam) return `https://www.dailymotion.com/embed/video/${encodeURIComponent(vidParam)}?autoplay=1`;
      }
      const dmMatch = parsed.pathname.match(/^\/(?:embed\/)?video\/([^/?#_]+)/);
      if (dmMatch && dmMatch[1]) {
        return `https://www.dailymotion.com/embed/video/${encodeURIComponent(dmMatch[1])}?autoplay=1`;
      }
    }

    return parsed.toString();
  } catch {
    return '';
  }
}

export function pickBestArchiveMovieIdentifier(
  docs: Array<{ identifier?: string; title?: string | string[] }>,
  showTitle: string
): string | null {
  if (!Array.isArray(docs) || docs.length === 0) return null;
  const cleanTitle = String(showTitle || '').toLowerCase().trim();
  let bestId: string | null = null;
  let bestScore = -999;

  for (const d of docs) {
    if (!d || !d.identifier) continue;
    const id = String(d.identifier).trim();
    const rawTitle = Array.isArray(d.title) ? d.title[0] : d.title;
    const t = String(rawTitle || id).toLowerCase();
    const lowId = id.toLowerCase();
    let score = 0;

    if (cleanTitle && t.includes(cleanTitle)) score += 6;
    if (/trailer|promo|teaser|intro|clip|episode|feature|film|movie/.test(t)) score += 4;
    if (lowId.startsWith('youtube-') || t.includes('video')) score += 1;
    if (/podcast|soundtrack|score|audio|mp3|radio|coptx-/.test(`${lowId} ${t}`)) score -= 10;
    if (/essay|review|disaster|promotes|violence|explained|analysis|reaction|debate/.test(t)) score -= 6;

    if (score > bestScore) {
      bestScore = score;
      bestId = id;
    }
  }
  return bestId;
}

export function pickBestDailymotionTrailerId(
  videos: Array<{ id?: string; title?: string; duration?: number }>,
  showTitle: string
): string | null {
  if (!Array.isArray(videos) || videos.length === 0) return null;
  const cleanTitle = String(showTitle || '').toLowerCase().trim();
  const titleTokens = cleanTitle.split(/\s+/).filter((t) => t.length >= 3);
  let bestId: string | null = null;
  let bestScore = -1;

  for (const v of videos) {
    if (!v || !v.id) continue;
    const vidTitle = String(v.title || '').toLowerCase();
    const dur = typeof v.duration === 'number' ? v.duration : 0;
    let score = 0;
    if (dur >= 25 && dur <= 360) score += 4;
    else if (dur > 0 && dur <= 600) score += 2;
    if (vidTitle.includes('trailer') || vidTitle.includes('teaser')) score += 3;
    if (vidTitle.includes('official')) score += 2;
    if (cleanTitle && vidTitle.includes(cleanTitle)) score += 4;
    else if (titleTokens.some((tok) => vidTitle.includes(tok))) score += 2;
    if (score > bestScore) {
      bestScore = score;
      bestId = String(v.id).trim();
    }
  }
  return bestId;
}

export interface PlayerSourceCandidates {
  defaultSource: CinemaPlayerSourceMode;
  inPageUrl: string;
  trailerUrl: string;
  plutoSearchUrl: string;
  tubiSearchUrl: string;
  newTabUrl: string;
}

export function buildPlayerSourceCandidates(
  item: Pick<CinemaTitleItem, 'source' | 'externalId' | 'title' | 'embedUrl' | 'watchPageUrl' | 'youtubeKey'>
): PlayerSourceCandidates {
  const trailerUrl = item.youtubeKey
    ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.youtubeKey)}?autoplay=1&rel=0`
    : '';
  const archiveUrl =
    item.source === 'archive'
      ? `https://archive.org/embed/${encodeURIComponent(item.externalId)}`
      : normalizeDirectEmbedUrl(item.embedUrl).includes('archive.org/embed/')
        ? normalizeDirectEmbedUrl(item.embedUrl)
        : '';
  const directNormalized = normalizeDirectEmbedUrl(item.embedUrl);
  const safeDirect =
    directNormalized &&
    (directNormalized.includes('archive.org/embed/') ||
      directNormalized.includes('youtube-nocookie.com/embed/'))
      ? directNormalized
      : '';

  const inPageUrl = archiveUrl || safeDirect || trailerUrl;
  const defaultSource: CinemaPlayerSourceMode = inPageUrl ? 'inpage' : 'trailer';
  const plutoSearchUrl = `https://pluto.tv/us/search/details/channels/${encodeURIComponent(item.title || '')}`;
  const tubiSearchUrl = `https://tubitv.com/search/${encodeURIComponent(item.title || '')}`;
  const newTabUrl =
    inPageUrl ||
    trailerUrl ||
    item.watchPageUrl ||
    tubiSearchUrl;

  return {
    defaultSource,
    inPageUrl,
    trailerUrl,
    plutoSearchUrl,
    tubiSearchUrl,
    newTabUrl,
  };
}

export type StreamingHubPlatform = 'pluto' | 'tubi';
export type StreamingHubCategory =
  | 'live-tv'
  | 'action'
  | 'anime'
  | 'comedy'
  | 'sci-fi'
  | 'retro-cartoons';

export interface StreamingCategoryDef {
  id: StreamingHubCategory;
  label: string;
  shortDesc: string;
}

export const STREAMING_HUB_CATEGORIES: readonly StreamingCategoryDef[] = [
  { id: 'live-tv', label: 'Live TV', shortDesc: '24/7 broadcast channels & live streams' },
  { id: 'action', label: 'Action Movies', shortDesc: 'Thrillers, martial arts & blockbusters' },
  { id: 'anime', label: 'Anime', shortDesc: 'Subbed & dubbed series & anime marathons' },
  { id: 'comedy', label: 'Comedy', shortDesc: 'Stand-up specials, sitcoms & comedies' },
  { id: 'sci-fi', label: 'Sci-Fi', shortDesc: 'Space epics, cyberpunk & cult sci-fi' },
  { id: 'retro-cartoons', label: 'Retro Cartoons', shortDesc: 'Classic animation & Saturday morning toons' },
];

export interface StreamingPlatformInfo {
  id: StreamingHubPlatform;
  name: string;
  homeUrl: string;
  tagline: string;
  description: string;
  accentColor: string;
  badgeText: string;
}

export const STREAMING_HUB_PLATFORMS: readonly StreamingPlatformInfo[] = [
  {
    id: 'pluto',
    name: 'Pluto TV',
    homeUrl: 'https://pluto.tv',
    tagline: '250+ Free Live Channels & On-Demand Movies',
    description: 'Drop-in live TV guide, 24/7 anime & sci-fi channels, and free blockbuster movies with zero account required.',
    accentColor: '#ffe033',
    badgeText: 'FREE LIVE TV',
  },
  {
    id: 'tubi',
    name: 'Tubi',
    homeUrl: 'https://tubitv.com',
    tagline: 'Free HD Movies, Anime & Live Channels',
    description: 'Massive on-demand catalog across Action, Anime, Comedy, Sci-Fi, Retro Cartoons & 200+ live FAST channels.',
    accentColor: '#ff5e4d',
    badgeText: 'FREE ON-DEMAND',
  },
];

export interface StreamingChannelItem {
  id: string;
  platform: StreamingHubPlatform;
  platformName: string;
  category: StreamingHubCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  url: string;
}

export const STREAMING_CHANNEL_GUIDE: readonly StreamingChannelItem[] = [
  {
    id: 'pluto-live-tv',
    platform: 'pluto',
    platformName: 'Pluto TV',
    category: 'live-tv',
    categoryLabel: 'Live TV',
    title: 'Pluto TV Live Channel Guide',
    subtitle: '250+ live news, movies, sports & entertainment channels streaming 24/7',
    url: 'https://pluto.tv/us/live-tv',
  },
  {
    id: 'tubi-live-tv',
    platform: 'tubi',
    platformName: 'Tubi',
    category: 'live-tv',
    categoryLabel: 'Live TV',
    title: 'Tubi Live TV Channels',
    subtitle: 'Free live broadcast news, true crime, sports & 24/7 entertainment feeds',
    url: 'https://tubitv.com/live',
  },
  {
    id: 'pluto-action',
    platform: 'pluto',
    platformName: 'Pluto TV',
    category: 'action',
    categoryLabel: 'Action Movies',
    title: 'Pluto TV Action Cinema',
    subtitle: 'Full-length action hits, espionage thrillers & martial arts classics',
    url: 'https://pluto.tv/us/on-demand/categories/action',
  },
  {
    id: 'tubi-action',
    platform: 'tubi',
    platformName: 'Tubi',
    category: 'action',
    categoryLabel: 'Action Movies',
    title: 'Tubi Action Vault',
    subtitle: 'High-octane blockbusters, heist thrillers & non-stop action features',
    url: 'https://tubitv.com/category/action',
  },
  {
    id: 'pluto-anime',
    platform: 'pluto',
    platformName: 'Pluto TV',
    category: 'anime',
    categoryLabel: 'Anime',
    title: 'Pluto TV Anime All Day',
    subtitle: 'Dedicated 24/7 anime channels & on-demand shonen series',
    url: 'https://pluto.tv/us/on-demand/categories/anime',
  },
  {
    id: 'tubi-anime',
    platform: 'tubi',
    platformName: 'Tubi',
    category: 'anime',
    categoryLabel: 'Anime',
    title: 'Tubi Anime & Sub/Dub Library',
    subtitle: 'Hundreds of free anime series and animated features on demand',
    url: 'https://tubitv.com/category/anime',
  },
  {
    id: 'pluto-comedy',
    platform: 'pluto',
    platformName: 'Pluto TV',
    category: 'comedy',
    categoryLabel: 'Comedy',
    title: 'Pluto TV Comedy Central & Sitcoms',
    subtitle: 'Classic sitcoms, stand-up specials & comedy movie marathons',
    url: 'https://pluto.tv/us/on-demand/categories/comedy',
  },
  {
    id: 'tubi-comedy',
    platform: 'tubi',
    platformName: 'Tubi',
    category: 'comedy',
    categoryLabel: 'Comedy',
    title: 'Tubi Comedy Collection',
    subtitle: 'Fan-favorite comedies, buddy films & stand-up specials',
    url: 'https://tubitv.com/category/comedy',
  },
  {
    id: 'pluto-sci-fi',
    platform: 'pluto',
    platformName: 'Pluto TV',
    category: 'sci-fi',
    categoryLabel: 'Sci-Fi',
    title: 'Pluto TV Sci-Fi Universe',
    subtitle: 'Space exploration, dystopian thrillers & cult sci-fi series',
    url: 'https://pluto.tv/us/on-demand/categories/sci-fi',
  },
  {
    id: 'tubi-sci-fi',
    platform: 'tubi',
    platformName: 'Tubi',
    category: 'sci-fi',
    categoryLabel: 'Sci-Fi',
    title: 'Tubi Sci-Fi & Fantasy',
    subtitle: 'Free HD sci-fi films, time-travel adventures & fantasy epics',
    url: 'https://tubitv.com/category/sci_fi',
  },
  {
    id: 'pluto-retro-cartoons',
    platform: 'pluto',
    platformName: 'Pluto TV',
    category: 'retro-cartoons',
    categoryLabel: 'Retro Cartoons',
    title: 'Pluto TV Retro Cartoons & Kids',
    subtitle: '90s classics, Saturday morning cartoons & animated marathons',
    url: 'https://pluto.tv/us/on-demand/categories/kids',
  },
  {
    id: 'tubi-retro-cartoons',
    platform: 'tubi',
    platformName: 'Tubi',
    category: 'retro-cartoons',
    categoryLabel: 'Retro Cartoons',
    title: 'Tubi Classic Cartoons & Family',
    subtitle: 'Retro animated series, nostalgic toons & family favorites',
    url: 'https://tubitv.com/category/kids_and_family',
  },
];

export function filterStreamingChannels(
  channels: readonly StreamingChannelItem[],
  category: 'all' | StreamingHubCategory = 'all',
  platform: 'all' | StreamingHubPlatform = 'all',
  query: string = ''
): StreamingChannelItem[] {
  const q = String(query || '').trim().toLowerCase();
  return channels.filter((ch) => {
    if (category !== 'all' && ch.category !== category) return false;
    if (platform !== 'all' && ch.platform !== platform) return false;
    if (!q) return true;
    return (
      ch.title.toLowerCase().includes(q) ||
      ch.subtitle.toLowerCase().includes(q) ||
      ch.platformName.toLowerCase().includes(q) ||
      ch.categoryLabel.toLowerCase().includes(q)
    );
  });
}

export function buildScramjetLaunchUrl(origin: string, targetUrl: string): string {
  const cleanOrigin = String(origin || '').replace(/\/+$/, '');
  return `${cleanOrigin}/scramjet-browser.html?q=${encodeURIComponent(String(targetUrl || '').trim())}`;
}

export interface QuickWatchItem extends CinemaTitleItem {
  providerKind: 'archive' | 'youtube';
  providerLabel: string;
}

export const QUICK_WATCH_IN_PAGE_CATALOG: readonly QuickWatchItem[] = [
  {
    id: 'archive:superman_1941',
    externalId: 'superman_1941',
    source: 'archive',
    providerKind: 'archive',
    providerLabel: 'Internet Archive',
    mediaType: 'movie',
    title: 'Superman: The Mad Scientist',
    year: '1941',
    rating: 7.7,
    genres: ['Retro Cartoons', 'Action', 'Sci-Fi'],
    categoryTags: ['all', 'movies', 'action', 'sci-fi', 'public-domain'],
    summary: 'Fleischer Studios’ acclaimed 1941 Technicolor animated sci-fi action classic streaming ad-free.',
    poster: 'https://archive.org/services/img/superman_1941',
    backdrop: 'https://archive.org/services/img/superman_1941',
    networkOrStudio: 'Internet Archive · Retro Cartoon',
    cast: ['Bud Collyer', 'Joan Alexander'],
    embedUrl: 'https://archive.org/embed/superman_1941',
    watchPageUrl: 'https://archive.org/details/superman_1941',
    isFullMovie: true,
  },
  {
    id: 'ytfree:R6MlUcmOul8',
    externalId: 'R6MlUcmOul8',
    source: 'archive',
    providerKind: 'youtube',
    providerLabel: 'YouTube Free Movies',
    mediaType: 'movie',
    title: 'Tears of Steel',
    year: '2012',
    rating: 7.6,
    genres: ['Sci-Fi', 'Action', 'Free HD'],
    categoryTags: ['all', 'movies', 'sci-fi', 'action'],
    summary: 'Live-action cyberpunk sci-fi short film set in futuristic Amsterdam, streaming ad-free via YouTube Free Cinema.',
    poster: 'https://i.ytimg.com/vi/R6MlUcmOul8/hqdefault.jpg',
    backdrop: 'https://i.ytimg.com/vi/R6MlUcmOul8/maxresdefault.jpg',
    networkOrStudio: 'YouTube Free Movies · Blender',
    cast: ['Derek de Lint', 'Sergio Hasselbaink'],
    embedUrl: 'https://www.youtube-nocookie.com/embed/R6MlUcmOul8?autoplay=1&rel=0',
    watchPageUrl: 'https://www.youtube.com/watch?v=R6MlUcmOul8',
    isFullMovie: true,
    youtubeKey: 'R6MlUcmOul8',
  },
  {
    id: 'archive:HisGirlFriday1940',
    externalId: 'HisGirlFriday1940',
    source: 'archive',
    providerKind: 'archive',
    providerLabel: 'Internet Archive',
    mediaType: 'movie',
    title: 'His Girl Friday',
    year: '1940',
    rating: 7.9,
    genres: ['Comedy', 'Classic', 'Full Movie'],
    categoryTags: ['all', 'movies', 'comedy', 'public-domain'],
    summary: 'Howard Hawks’ fast-talking screwball comedy starring Cary Grant and Rosalind Russell.',
    poster: 'https://archive.org/services/img/HisGirlFriday1940',
    backdrop: 'https://archive.org/services/img/HisGirlFriday1940',
    networkOrStudio: 'Internet Archive · Full Movie',
    cast: ['Cary Grant', 'Rosalind Russell'],
    embedUrl: 'https://archive.org/embed/HisGirlFriday1940',
    watchPageUrl: 'https://archive.org/details/HisGirlFriday1940',
    isFullMovie: true,
  },
  {
    id: 'ytfree:eRsGyueVLvQ',
    externalId: 'eRsGyueVLvQ',
    source: 'archive',
    providerKind: 'youtube',
    providerLabel: 'YouTube Free Movies',
    mediaType: 'movie',
    title: 'Sintel',
    year: '2010',
    rating: 7.9,
    genres: ['Action', 'Fantasy', 'Animation'],
    categoryTags: ['all', 'movies', 'action', 'anime'],
    summary: 'Acclaimed animated fantasy adventure following a lone warrior searching for her lost dragon.',
    poster: 'https://i.ytimg.com/vi/eRsGyueVLvQ/hqdefault.jpg',
    backdrop: 'https://i.ytimg.com/vi/eRsGyueVLvQ/maxresdefault.jpg',
    networkOrStudio: 'YouTube Free Movies · Blender',
    cast: ['Halina Reijn', 'Thom Hoffman'],
    embedUrl: 'https://www.youtube-nocookie.com/embed/eRsGyueVLvQ?autoplay=1&rel=0',
    watchPageUrl: 'https://www.youtube.com/watch?v=eRsGyueVLvQ',
    isFullMovie: true,
    youtubeKey: 'eRsGyueVLvQ',
  },
  {
    id: 'archive:house_on_haunted_hill_ipod',
    externalId: 'house_on_haunted_hill_ipod',
    source: 'archive',
    providerKind: 'archive',
    providerLabel: 'Internet Archive',
    mediaType: 'movie',
    title: 'House on Haunted Hill',
    year: '1959',
    rating: 7.5,
    genres: ['Mystery', 'Sci-Fi', 'Classic'],
    categoryTags: ['all', 'movies', 'sci-fi', 'public-domain'],
    summary: 'Vincent Price invites five guests to survive one night in a locked mansion for $10,000.',
    poster: 'https://archive.org/services/img/house_on_haunted_hill_ipod',
    backdrop: 'https://archive.org/services/img/house_on_haunted_hill_ipod',
    networkOrStudio: 'Internet Archive · Full Movie',
    cast: ['Vincent Price', 'Carol Ohmart'],
    embedUrl: 'https://archive.org/embed/house_on_haunted_hill_ipod',
    watchPageUrl: 'https://archive.org/details/house_on_haunted_hill_ipod',
    isFullMovie: true,
  },
  {
    id: 'ytfree:YE7VzlLtp-4',
    externalId: 'YE7VzlLtp-4',
    source: 'archive',
    providerKind: 'youtube',
    providerLabel: 'YouTube Free Movies',
    mediaType: 'movie',
    title: 'Big Buck Bunny',
    year: '2008',
    rating: 7.4,
    genres: ['Comedy', 'Cartoons', 'Family'],
    categoryTags: ['all', 'movies', 'comedy'],
    summary: 'Ad-free HD animated slapstick comedy starring a gentle giant rabbit taking on forest bullies.',
    poster: 'https://i.ytimg.com/vi/YE7VzlLtp-4/hqdefault.jpg',
    backdrop: 'https://i.ytimg.com/vi/YE7VzlLtp-4/maxresdefault.jpg',
    networkOrStudio: 'YouTube Free Movies · Blender',
    cast: ['Open Cinema HD'],
    embedUrl: 'https://www.youtube-nocookie.com/embed/YE7VzlLtp-4?autoplay=1&rel=0',
    watchPageUrl: 'https://www.youtube.com/watch?v=YE7VzlLtp-4',
    isFullMovie: true,
    youtubeKey: 'YE7VzlLtp-4',
  },
  {
    id: 'archive:Sita_Sings_the_Blues',
    externalId: 'Sita_Sings_the_Blues',
    source: 'archive',
    providerKind: 'archive',
    providerLabel: 'Internet Archive',
    mediaType: 'movie',
    title: 'Sita Sings the Blues',
    year: '2008',
    rating: 7.8,
    genres: ['Animation', 'Comedy', 'Musical'],
    categoryTags: ['all', 'movies', 'comedy', 'public-domain'],
    summary: 'Nina Paley’s acclaimed animated feature combining jazz vocals with ancient myth.',
    poster: 'https://archive.org/services/img/Sita_Sings_the_Blues',
    backdrop: 'https://archive.org/services/img/Sita_Sings_the_Blues',
    networkOrStudio: 'Internet Archive · Animated Film',
    cast: ['Annette Hanshaw', 'Aseem Chhabra'],
    embedUrl: 'https://archive.org/embed/Sita_Sings_the_Blues',
    watchPageUrl: 'https://archive.org/details/Sita_Sings_the_Blues',
    isFullMovie: true,
  },
  {
    id: 'ytfree:Y-rmzh0PI3c',
    externalId: 'Y-rmzh0PI3c',
    source: 'archive',
    providerKind: 'youtube',
    providerLabel: 'YouTube Free Movies',
    mediaType: 'movie',
    title: 'Cosmos Laundromat',
    year: '2015',
    rating: 7.5,
    genres: ['Sci-Fi', 'Comedy', 'Animation'],
    categoryTags: ['all', 'movies', 'sci-fi', 'comedy'],
    summary: 'Award-winning surreal sci-fi animated featurette about a sheep offered a second chance at life.',
    poster: 'https://i.ytimg.com/vi/Y-rmzh0PI3c/hqdefault.jpg',
    backdrop: 'https://i.ytimg.com/vi/Y-rmzh0PI3c/maxresdefault.jpg',
    networkOrStudio: 'YouTube Free Movies · Blender',
    cast: ['Pierre Bokma', 'Reinout Scholten van Aschat'],
    embedUrl: 'https://www.youtube-nocookie.com/embed/Y-rmzh0PI3c?autoplay=1&rel=0',
    watchPageUrl: 'https://www.youtube.com/watch?v=Y-rmzh0PI3c',
    isFullMovie: true,
    youtubeKey: 'Y-rmzh0PI3c',
  },
];

export const CINEMA_TRENDING_CATALOG: readonly CinemaTitleItem[] = [
  {
    id: 'tmdb:157336',
    externalId: '157336',
    source: 'tmdb',
    mediaType: 'movie',
    title: 'Interstellar',
    year: '2014',
    rating: 8.7,
    genres: ['Sci-Fi', 'Adventure', 'Drama'],
    categoryTags: ['all', 'trending', 'movies', 'sci-fi', 'action'],
    summary: 'A team of explorers travels through a newly discovered wormhole in space to secure humanity’s survival.',
    poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/xJHokMbljvjADYdit5fK5VQsXEG.jpg',
    networkOrStudio: 'Paramount · Christopher Nolan',
    cast: ['Matthew McConaughey', 'Anne Hathaway', 'Jessica Chastain'],
    embedUrl: 'https://www.youtube-nocookie.com/embed/zSWdZVtXT7E?autoplay=1&rel=0',
    watchPageUrl: 'https://tubitv.com/search/Interstellar',
    isFullMovie: true,
    youtubeKey: 'zSWdZVtXT7E',
    imdbId: 'tt0816692',
  },
  {
    id: 'tmdb:569094',
    externalId: '569094',
    source: 'tmdb',
    mediaType: 'movie',
    title: 'Spider-Man: Across the Spider-Verse',
    year: '2023',
    rating: 8.4,
    genres: ['Animation', 'Action', 'Sci-Fi'],
    categoryTags: ['all', 'trending', 'movies', 'action', 'sci-fi'],
    summary: 'Miles Morales catapults across the Multiverse and encounters a team of Spider-People charged with protecting its existence.',
    poster: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg',
    networkOrStudio: 'Sony Pictures Animation',
    cast: ['Shameik Moore', 'Hailee Steinfeld', 'Oscar Isaac'],
    embedUrl: 'https://www.youtube-nocookie.com/embed/cqGjhVJWtEg?autoplay=1&rel=0',
    watchPageUrl: 'https://tubitv.com/search/Spider-Man',
    isFullMovie: true,
    youtubeKey: 'cqGjhVJWtEg',
    imdbId: 'tt9362722',
  },
  {
    id: 'tmdb:693134',
    externalId: '693134',
    source: 'tmdb',
    mediaType: 'movie',
    title: 'Dune: Part Two',
    year: '2024',
    rating: 8.3,
    genres: ['Sci-Fi', 'Adventure', 'Action'],
    categoryTags: ['all', 'trending', 'movies', 'sci-fi', 'action'],
    summary: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    poster: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',
    networkOrStudio: 'Legendary Pictures',
    cast: ['Timothée Chalamet', 'Zendaya', 'Rebecca Ferguson'],
    embedUrl: 'https://www.youtube-nocookie.com/embed/Way9Dexny3w?autoplay=1&rel=0',
    watchPageUrl: 'https://tubitv.com/search/Dune',
    isFullMovie: true,
    youtubeKey: 'Way9Dexny3w',
    imdbId: 'tt15239678',
  },
  {
    id: 'tmdb:155',
    externalId: '155',
    source: 'tmdb',
    mediaType: 'movie',
    title: 'The Dark Knight',
    year: '2008',
    rating: 8.5,
    genres: ['Action', 'Crime', 'Thriller'],
    categoryTags: ['all', 'trending', 'movies', 'action'],
    summary: 'Batman raises the stakes in his war on crime as the enigmatic Joker unleashes chaos across Gotham City.',
    poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/nMKdUUepR0i5zn0y1T4CsSB5chy.jpg',
    networkOrStudio: 'Warner Bros.',
    cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart'],
    embedUrl: 'https://www.youtube-nocookie.com/embed/EXeTwQWrcwY?autoplay=1&rel=0',
    watchPageUrl: 'https://tubitv.com/search/The%20Dark%20Knight',
    isFullMovie: true,
    youtubeKey: 'EXeTwQWrcwY',
    imdbId: 'tt0468569',
  },
  {
    id: 'tmdb:66732',
    externalId: '66732',
    source: 'tmdb',
    mediaType: 'tv',
    title: 'Stranger Things',
    year: '2016',
    rating: 8.6,
    genres: ['Sci-Fi', 'Mystery', 'Drama'],
    categoryTags: ['all', 'trending', 'series', 'sci-fi'],
    summary: 'When a young boy vanishes, a small town uncovers top-secret experiments, terrifying supernatural forces, and one strange girl.',
    poster: 'https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/56v2KjBlU4XaOv9rVYEQypROD7P.jpg',
    networkOrStudio: 'Series Spotlight',
    cast: ['Millie Bobby Brown', 'Finn Wolfhard', 'Sadie Sink'],
    embedUrl: 'https://www.youtube-nocookie.com/embed/b9EkMc79ZSU?autoplay=1&rel=0',
    watchPageUrl: 'https://pluto.tv/us/on-demand/categories/sci-fi',
    isFullMovie: false,
    youtubeKey: 'b9EkMc79ZSU',
    imdbId: 'tt4574334',
  },
  {
    id: 'tmdb:1396',
    externalId: '1396',
    source: 'tmdb',
    mediaType: 'tv',
    title: 'Breaking Bad',
    year: '2008',
    rating: 8.9,
    genres: ['Drama', 'Crime', 'Thriller'],
    categoryTags: ['all', 'trending', 'series', 'action'],
    summary: 'A chemistry teacher diagnosed with terminal cancer turns to cooking with a former student to secure his family’s future.',
    poster: 'https://image.tmdb.org/t/p/w500/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg',
    networkOrStudio: 'AMC',
    cast: ['Bryan Cranston', 'Aaron Paul', 'Anna Gunn'],
    embedUrl: 'https://www.youtube-nocookie.com/embed/HhesaQXLuRY?autoplay=1&rel=0',
    watchPageUrl: 'https://tubitv.com/search/Breaking%20Bad',
    isFullMovie: false,
    youtubeKey: 'HhesaQXLuRY',
    imdbId: 'tt0903747',
  },
  {
    id: 'tmdb:95479',
    externalId: '95479',
    source: 'tmdb',
    mediaType: 'tv',
    title: 'Jujutsu Kaisen',
    year: '2020',
    rating: 8.6,
    genres: ['Anime', 'Action', 'Sci-Fi'],
    categoryTags: ['all', 'trending', 'series', 'anime', 'action'],
    summary: 'Yuji Itadori swallows a cursed talisman and joins Tokyo Jujutsu High to exorcise curses alongside Gojo Satoru.',
    poster: 'https://image.tmdb.org/t/p/w500/fHpKWq9ayzSk8nSwqRuaAUemRKh.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/gmECX1DvFgdUPJTio2zaL8BPYPu.jpg',
    networkOrStudio: 'MAPPA · Anime Hub',
    cast: ['Junya Enoki', 'Yuichi Nakamura', 'Yuma Uchida'],
    embedUrl: 'https://www.youtube-nocookie.com/embed/4A_X-Dvl0ws?autoplay=1&rel=0',
    watchPageUrl: 'https://pluto.tv/us/on-demand/categories/anime',
    isFullMovie: false,
    youtubeKey: '4A_X-Dvl0ws',
    imdbId: 'tt12343534',
  },
  {
    id: 'tmdb:27205',
    externalId: '27205',
    source: 'tmdb',
    mediaType: 'movie',
    title: 'Inception',
    year: '2010',
    rating: 8.4,
    genres: ['Action', 'Sci-Fi', 'Adventure'],
    categoryTags: ['all', 'trending', 'movies', 'sci-fi', 'action'],
    summary: 'A thief who steals corporate secrets through dream-sharing technology is tasked with planting an idea into a CEO’s mind.',
    poster: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/8ZTVqvKDQ8emSGUEMjsS4yHAwrp.jpg',
    networkOrStudio: 'Warner Bros. · Syncopy',
    cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Cillian Murphy'],
    embedUrl: 'https://www.youtube-nocookie.com/embed/YoHD9XEInc0?autoplay=1&rel=0',
    watchPageUrl: 'https://tubitv.com/search/Inception',
    isFullMovie: true,
    youtubeKey: 'YoHD9XEInc0',
    imdbId: 'tt1375666',
  },
  {
    id: 'tmdb:502356',
    externalId: '502356',
    source: 'tmdb',
    mediaType: 'movie',
    title: 'The Super Mario Bros. Movie',
    year: '2023',
    rating: 7.7,
    genres: ['Comedy', 'Animation', 'Adventure'],
    categoryTags: ['all', 'trending', 'movies', 'comedy', 'action'],
    summary: 'Brooklyn plumbers Mario and Luigi are transported through a mysterious pipe into a vibrant magical kingdom.',
    poster: 'https://image.tmdb.org/t/p/w500/qNBAXBIQlnOThrVvA6mA2B5ggV6.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/9n2tJBplPbgR2ca05hS5CKXwP2c.jpg',
    networkOrStudio: 'Illumination · Nintendo',
    cast: ['Chris Pratt', 'Anya Taylor-Joy', 'Jack Black'],
    embedUrl: 'https://www.youtube-nocookie.com/embed/TnGl01FkMMo?autoplay=1&rel=0',
    watchPageUrl: 'https://tubitv.com/category/kids_and_family',
    isFullMovie: true,
    youtubeKey: 'TnGl01FkMMo',
    imdbId: 'tt6718170',
  },
  {
    id: 'tmdb:60625',
    externalId: '60625',
    source: 'tmdb',
    mediaType: 'tv',
    title: 'Rick and Morty',
    year: '2013',
    rating: 8.7,
    genres: ['Comedy', 'Sci-Fi', 'Animation'],
    categoryTags: ['all', 'trending', 'series', 'comedy', 'sci-fi'],
    summary: 'An eccentric scientist drags his anxious grandson across chaotic multiverses, alien worlds, and sci-fi misadventures.',
    poster: 'https://image.tmdb.org/t/p/w500/gdIrmf2DdY5mgN6ycVP0XHzK56o.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/eV3XnUul4UfIivz3kxGEIozeo50.jpg',
    networkOrStudio: 'Adult Swim',
    cast: ['Ian Cardoni', 'Harry Belden', 'Chris Parnell'],
    embedUrl: 'https://www.youtube-nocookie.com/embed/WNhH00OIPP0?autoplay=1&rel=0',
    watchPageUrl: 'https://pluto.tv/us/on-demand/categories/comedy',
    isFullMovie: false,
    youtubeKey: 'WNhH00OIPP0',
    imdbId: 'tt2861424',
  },
  {
    id: 'tmdb:1429',
    externalId: '1429',
    source: 'tmdb',
    mediaType: 'tv',
    title: 'Attack on Titan',
    year: '2013',
    rating: 8.7,
    genres: ['Anime', 'Action', 'Sci-Fi'],
    categoryTags: ['all', 'trending', 'series', 'anime', 'action'],
    summary: 'Humanity fights for survival behind colossal walls against towering Titans threatening to wipe out civilization.',
    poster: 'https://image.tmdb.org/t/p/w500/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/rqbCbjB19amtOtFQbb3K2lgm2zv.jpg',
    networkOrStudio: 'WIT Studio · MAPPA',
    cast: ['Yuki Kaji', 'Yui Ishikawa', 'Marina Inoue'],
    embedUrl: 'https://www.youtube-nocookie.com/embed/MGRm4IzK1SQ?autoplay=1&rel=0',
    watchPageUrl: 'https://tubitv.com/category/anime',
    isFullMovie: false,
    youtubeKey: 'MGRm4IzK1SQ',
    imdbId: 'tt2560140',
  },
  {
    id: 'tmdb:324857',
    externalId: '324857',
    source: 'tmdb',
    mediaType: 'movie',
    title: 'Spider-Man: Into the Spider-Verse',
    year: '2018',
    rating: 8.4,
    genres: ['Animation', 'Action', 'Comedy'],
    categoryTags: ['all', 'trending', 'movies', 'action', 'comedy'],
    summary: 'Teen Miles Morales becomes Spider-Man of his universe and teams up with counterparts from other dimensions.',
    poster: 'https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg',
    backdrop: 'https://image.tmdb.org/t/p/w1280/7d6EY00g1c39SGZOoCJ5Py9nNth.jpg',
    networkOrStudio: 'Sony Pictures Animation',
    cast: ['Shameik Moore', 'Jake Johnson', 'Hailee Steinfeld'],
    embedUrl: 'https://www.youtube-nocookie.com/embed/tg52up16eq0?autoplay=1&rel=0',
    watchPageUrl: 'https://tubitv.com/category/action',
    isFullMovie: true,
    youtubeKey: 'tg52up16eq0',
    imdbId: 'tt4633694',
  },
];


