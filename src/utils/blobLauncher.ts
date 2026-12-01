export const VUX_STANDALONE_WINDOW_NAME = 'VuxStandalone';
export const VUX_STANDALONE_IFRAME_NAME = 'VALemStandaloneFrame';
export const VUX_STANDALONE_WINDOW_FEATURES =
  'popup=yes,width=1280,height=800,menubar=no,toolbar=no,location=no,status=no,resizable=yes';
export const VUX_PANIC_REDIRECT_URL = 'https://classroom.google.com';
export const VUX_CLASSROOM_FAVICON_URL =
  'https://ssl.gstatic.com/classroom/ic_product_classroom_144.png';

export function buildBlobTargetUrl(currentHref: string): string {
  try {
    const parsed = new URL(currentHref);
    parsed.searchParams.set('vb', '1');
    return parsed.toString();
  } catch {
    const clean = String(currentHref || '').split('#')[0];
    if (!clean) return '/?vb=1';
    return clean.includes('?') ? `${clean}&vb=1` : `${clean}?vb=1`;
  }
}

export function shouldAutoLaunchStandaloneBlob(
  win?: {
    self?: unknown;
    top?: unknown;
    location?: { search?: string; protocol?: string };
    name?: string;
  } | null
): boolean {
  if (!win) return false;
  try {
    if (String(win.location?.protocol || '').toLowerCase() === 'blob:') return false;
    const params = new URLSearchParams(String(win.location?.search || ''));
    if (params.get('vb') === '1') return false;
    if (params.get('noblob') === '1') return false;
    const wName = String(win.name || '');
    if (wName === VUX_STANDALONE_IFRAME_NAME || wName === 'VuxStandaloneFrame') return false;
    return true;
  } catch {
    return false;
  }
}

export function buildStandaloneBlobDocument(
  targetFrameUrl: string,
  panicTargetUrl: string = VUX_PANIC_REDIRECT_URL,
  iframeName: string = VUX_STANDALONE_IFRAME_NAME
): string {
  const safeSrc = String(targetFrameUrl || '/?vb=1')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  const safeIframeName = String(iframeName || VUX_STANDALONE_IFRAME_NAME).replace(/"/g, '&quot;');
  const safePanicJson = JSON.stringify(panicTargetUrl || VUX_PANIC_REDIRECT_URL).replace(/<\//g, '<\\/');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Home - Classroom</title>
  <link rel="icon" type="image/png" href="${VUX_CLASSROOM_FAVICON_URL}" />
  <style>
    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      background: #000000;
    }
    iframe {
      width: 100vw;
      height: 100vh;
      border: none;
      display: block;
    }
  </style>
</head>
<body>
  <iframe
    id="vux-blob-frame"
    name="${safeIframeName}"
    src="${safeSrc}"
    title="Home - Classroom"
    allow="autoplay; gamepad; fullscreen; clipboard-read; clipboard-write"
  ></iframe>
  <script>
    (function () {
      var panicUrl = ${safePanicJson};
      var frameEl = document.getElementById('vux-blob-frame');
      var panicked = false;

      function panicNow() {
        if (panicked) return;
        panicked = true;
        try {
          if (document.documentElement) document.documentElement.style.display = 'none';
        } catch (_e) {}
        try {
          if (window.top && window.top.opener && typeof window.top.close === 'function') {
            window.top.close();
          }
        } catch (_e) {}
        try {
          if (window.top) {
            window.top.location.replace(panicUrl);
            return;
          }
        } catch (_e) {}
        try {
          window.location.replace(panicUrl);
        } catch (_e) {}
      }

      document.addEventListener('contextmenu', function (e) {
        if (e && typeof e.preventDefault === 'function') e.preventDefault();
      }, true);

      window.addEventListener('keydown', function (e) {
        if (e && e.key === 'Escape') {
          e.preventDefault();
          panicNow();
        }
      }, true);

      window.addEventListener('message', function (ev) {
        if (ev && ev.data && ev.data.type === 'valbrowse-panic') {
          panicNow();
        }
      });

      window.addEventListener('beforeunload', function () {
        try {
          if (frameEl && frameEl.contentWindow) {
            frameEl.contentWindow.postMessage({ type: 'vux-blob-closing' }, '*');
          }
        } catch (_e) {}
      });
    })();
  </script>
</body>
</html>`;
}

export interface LaunchBlobOptions {
  currentHref?: string;
  panicUrl?: string;
  redirectParentOnOpen?: boolean;
  windowRef?: {
    open?: Window['open'];
    location?: Pick<Location, 'href' | 'replace'>;
    self?: unknown;
    top?: unknown;
  };
}

export interface LaunchBlobResult {
  opened: boolean;
  blocked: boolean;
  redirectedParent: boolean;
  windowRef: Window | null;
}

export function launchStandaloneBlobWindow(options: LaunchBlobOptions = {}): LaunchBlobResult {
  const hostWin =
    options.windowRef || (typeof window !== 'undefined' ? window : undefined);
  if (!hostWin || typeof hostWin.open !== 'function') {
    return {
      opened: false,
      blocked: true,
      redirectedParent: false,
      windowRef: null,
    };
  }

  const href = options.currentHref || (hostWin.location ? hostWin.location.href : '/');
  const panicUrl = options.panicUrl || VUX_PANIC_REDIRECT_URL;
  const targetUrl = buildBlobTargetUrl(href);
  const html = buildStandaloneBlobDocument(targetUrl, panicUrl);
  const blob = new Blob([html], { type: 'text/html' });
  const blobUrl = URL.createObjectURL(blob);

  const isFramed = Boolean(hostWin.self && hostWin.top && hostWin.self !== hostWin.top);

  let popupWin: Window | null = null;
  try {
    popupWin = hostWin.open(blobUrl, VUX_STANDALONE_WINDOW_NAME, VUX_STANDALONE_WINDOW_FEATURES);
  } catch {
    popupWin = null;
  }

  setTimeout(() => {
    try {
      URL.revokeObjectURL(blobUrl);
    } catch {
      // ignore revoke errors
    }
  }, 10000);

  if (!popupWin || popupWin.closed) {
    return {
      opened: false,
      blocked: true,
      redirectedParent: false,
      windowRef: null,
    };
  }

  let redirectedParent = false;
  if (options.redirectParentOnOpen !== false && !isFramed && hostWin.location) {
    try {
      hostWin.location.replace(panicUrl);
      redirectedParent = true;
    } catch {
      redirectedParent = false;
    }
  }

  return {
    opened: true,
    blocked: false,
    redirectedParent,
    windowRef: popupWin,
  };
}
