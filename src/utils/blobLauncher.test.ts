import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {
  buildBlobTargetUrl,
  buildStandaloneBlobDocument,
  launchStandaloneBlobWindow,
  shouldAutoLaunchStandaloneBlob,
  VUX_CLASSROOM_FAVICON_URL,
  VUX_PANIC_REDIRECT_URL,
  VUX_STANDALONE_IFRAME_NAME,
  VUX_STANDALONE_WINDOW_FEATURES,
  VUX_STANDALONE_WINDOW_NAME,
} from './blobLauncher';

test('blobLauncher builds isolated Classroom-cloaked wrapper document with contextmenu, Escape panic, and beforeunload hooks', () => {
  const doc = buildStandaloneBlobDocument('https://vux.example/?vb=1');
  assert.match(doc, /<title>Home - Classroom<\/title>/);
  assert.ok(doc.includes(VUX_CLASSROOM_FAVICON_URL));
  assert.ok(doc.includes(`name="${VUX_STANDALONE_IFRAME_NAME}"`));
  assert.ok(doc.includes('width: 100vw;'));
  assert.ok(doc.includes('height: 100vh;'));
  assert.ok(doc.includes("document.addEventListener('contextmenu'"));
  assert.ok(doc.includes("window.addEventListener('beforeunload'"));
  assert.ok(doc.includes('window.top.location.replace(panicUrl)'));
  assert.ok(doc.includes(VUX_PANIC_REDIRECT_URL));

  const scriptMatch = doc.match(/<script>([\s\S]*?)<\/script>/i);
  assert.ok(scriptMatch && scriptMatch[1]);
  assert.doesNotThrow(() => new vm.Script(scriptMatch[1], { filename: 'blob-launcher-doc.js' }));
});

test('shouldAutoLaunchStandaloneBlob auto-launches unless already inside blob, ?vb=1, ?noblob=1, or standalone iframe', () => {
  const topWin = { location: { search: '', protocol: 'https:' }, name: '' } as {
    self?: unknown;
    top?: unknown;
    location: { search: string; protocol: string };
    name: string;
  };
  topWin.self = topWin;
  topWin.top = topWin;
  assert.equal(shouldAutoLaunchStandaloneBlob(topWin), true);

  assert.equal(
    shouldAutoLaunchStandaloneBlob({
      self: {},
      top: {},
      location: { search: '', protocol: 'https:' },
      name: '',
    }),
    true
  );

  assert.equal(
    shouldAutoLaunchStandaloneBlob({
      self: {},
      top: {},
      location: { search: '', protocol: 'blob:' },
      name: '',
    }),
    false
  );

  assert.equal(
    shouldAutoLaunchStandaloneBlob({
      location: { search: '?noblob=1', protocol: 'https:' },
      name: '',
    }),
    false
  );

  const vbWin = { location: { search: '?vb=1', protocol: 'https:' }, name: '' } as {
    self?: unknown;
    top?: unknown;
    location: { search: string; protocol: string };
    name: string;
  };
  vbWin.self = vbWin;
  vbWin.top = vbWin;
  assert.equal(shouldAutoLaunchStandaloneBlob(vbWin), false);

  const namedWin = {
    location: { search: '', protocol: 'https:' },
    name: VUX_STANDALONE_IFRAME_NAME,
  } as {
    self?: unknown;
    top?: unknown;
    location: { search: string; protocol: string };
    name: string;
  };
  namedWin.self = namedWin;
  namedWin.top = namedWin;
  assert.equal(shouldAutoLaunchStandaloneBlob(namedWin), false);
});

test('launchStandaloneBlobWindow opens VuxStandalone popup, redirects top-level parent when unblocked, and reports blocked when null', () => {
  assert.equal(VUX_STANDALONE_WINDOW_NAME, 'VuxStandalone');
  assert.equal(
    VUX_STANDALONE_WINDOW_FEATURES,
    'popup=yes,width=1280,height=800,menubar=no,toolbar=no,location=no,status=no,resizable=yes'
  );
  assert.equal(buildBlobTargetUrl('https://vux.example/path'), 'https://vux.example/path?vb=1');

  let openedUrl = '';
  let openedName = '';
  let openedFeatures = '';
  let replacedParentUrl = '';

  const okRes = launchStandaloneBlobWindow({
    currentHref: 'https://vux.example/',
    windowRef: {
      open: ((url: string, name: string, features: string) => {
        openedUrl = url;
        openedName = name;
        openedFeatures = features;
        return { closed: false } as unknown as Window;
      }) as Window['open'],
      location: {
        href: 'https://vux.example/',
        replace: (u: string) => {
          replacedParentUrl = u;
        },
      } as unknown as Location,
    },
  });

  assert.equal(okRes.opened, true);
  assert.equal(okRes.blocked, false);
  assert.equal(okRes.redirectedParent, true);
  assert.ok(openedUrl.startsWith('blob:'));
  assert.equal(openedName, 'VuxStandalone');
  assert.equal(openedFeatures, VUX_STANDALONE_WINDOW_FEATURES);
  assert.equal(replacedParentUrl, VUX_PANIC_REDIRECT_URL);

  let blockedReplaced = '';
  const blockedRes = launchStandaloneBlobWindow({
    currentHref: 'https://vux.example/',
    windowRef: {
      open: (() => null) as Window['open'],
      location: {
        href: 'https://vux.example/',
        replace: (u: string) => {
          blockedReplaced = u;
        },
      } as unknown as Location,
    },
  });

  assert.equal(blockedRes.opened, false);
  assert.equal(blockedRes.blocked, true);
  assert.equal(blockedRes.redirectedParent, false);
  assert.equal(blockedReplaced, '');
});
