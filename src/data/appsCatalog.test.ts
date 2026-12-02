import test from 'node:test';
import assert from 'node:assert/strict';
import { APPS_CATALOG, APP_CATEGORIES } from './appsCatalog';

test('APPS_CATALOG contains all 56 required web apps with valid URLs and SVG icons', () => {
  assert.equal(APPS_CATALOG.length, 56);
  assert.deepEqual(APP_CATEGORIES, [
    'All',
    'Creative & 3D',
    'Emulators & Engines',
    'Dev & Tools',
    'Social & Media',
  ]);

  const ids = new Set<string>();
  for (const app of APPS_CATALOG) {
    assert.ok(!ids.has(app.id), `Duplicate app id: ${app.id}`);
    ids.add(app.id);
    assert.match(app.url, /^https:\/\//i, `Expected https URL for ${app.id}`);
    assert.ok(app.proxyMode === 'scramjet' || app.proxyMode === 'direct');
    assert.ok(app.iconSvg.includes('<svg'), `Expected inline SVG icon for ${app.id}`);
    assert.ok(app.description.length > 6);
  }

  const requiredNames = [
    'Aerogel',
    'Auk',
    'Blossom / Petal',
    'Blender',
    'GeekTyper / Matrix Eye',
    'Dolphin',
    'Eden',
    'Blob / Fluffle',
    'RetroArch Web',
    'Firefox / Mini Browser',
    'Godot Engine',
    'Kleki / ibisPaint Web',
    'N64 Web',
    'Soundboard (!)',
    'Protozoa',
    'Ruffle',
    'Nautilus / Compass',
    'TierMaker',
    'Vim.wasm',
    'Vita3K Web',
    'VOX',
    'Photopea',
    'VS Code Web',
    'Figma Web',
    'Excalidraw',
    'CodePen',
    'Soundtrap / BandLab',
    'Discord Web',
    'Spotify Web',
    'Twitch',
    'Desmos Graphing Calculator',
    'GeoGebra',
    'Pixlr',
    'CapCut Web',
    'Notion',
    'Google Earth Web',
    'Pikimov',
    'Wide.video',
    'Clipchamp Web',
    'Canva Web',
    'Vectr',
    'Remove.bg',
    'Squoosh',
    'AudioMass',
    'Chrome Music Lab',
    'BeepBox',
    'JS Paint',
    'Piskel',
    'Tinkercad',
    'Sketchfab',
    'Shadertoy',
    'StackBlitz',
    'Glitch',
    'WolframAlpha',
    'Photomath / Mathway',
    'Internet Archive Wayback Machine',
  ];

  const actualNames = new Set(APPS_CATALOG.map((a) => a.name));
  for (const name of requiredNames) {
    assert.equal(actualNames.has(name), true, `Missing required app "${name}"`);
  }
});
