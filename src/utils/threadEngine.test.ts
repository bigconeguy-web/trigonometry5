import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildSystemInstruction,
  classifyServiceError,
  deriveThreadTitle,
  normalizeImageAttachment,
  normalizeMessages,
  normalizeStyle,
  parseMarkdownBlocks,
  parseSseLines,
} from './threadEngine.ts';

test('normalizeMessages filters invalid entries, preserves valid user image attachments, and caps history', () => {
  const input = [
    null,
    { role: 'system', text: 'ignored role' },
    { role: 'user', text: '   ' },
    { role: 'user', text: '  Hello  ' },
    { role: 'model', text: 'Hi there' },
    {
      role: 'user',
      text: '',
      image: { mimeType: 'image/png', data: 'iVBORw0KGgo=', name: 'diagram.png' },
    },
  ];
  assert.deepEqual(normalizeMessages(input), [
    { role: 'user', text: 'Hello' },
    { role: 'model', text: 'Hi there' },
    {
      role: 'user',
      text: '',
      image: { mimeType: 'image/png', data: 'iVBORw0KGgo=', name: 'diagram.png' },
    },
  ]);

  const longList = Array.from({ length: 30 }, (_, i) => ({
    role: i % 2 === 0 ? 'user' : 'model',
    text: `msg-${i}`,
  }));
  const normalized = normalizeMessages(longList);
  assert.equal(normalized.length, 24);
  assert.equal(normalized[0].text, 'msg-6');
  assert.equal(normalized[23].text, 'msg-29');
});

test('normalizeImageAttachment rejects unsafe mime types and invalid base64', () => {
  assert.equal(normalizeImageAttachment({ mimeType: 'image/svg+xml', data: 'PHN2Zz4=' }), null);
  assert.equal(normalizeImageAttachment({ mimeType: 'image/png', data: 'not valid base64!!' }), null);
  assert.deepEqual(normalizeImageAttachment({ mimeType: 'IMAGE/JPEG', data: ' /9j/4AAQ ' }), {
    mimeType: 'image/jpeg',
    data: '/9j/4AAQ',
  });
});

test('normalizeStyle defaults cleanly to balanced', () => {
  assert.equal(normalizeStyle('concise'), 'concise');
  assert.equal(normalizeStyle('detailed'), 'detailed');
  assert.equal(normalizeStyle('unknown'), 'balanced');
  assert.equal(normalizeStyle(undefined), 'balanced');
});

test('buildSystemInstruction includes style and optional reference context', () => {
  const withoutNote = buildSystemInstruction('concise', null);
  assert.match(withoutNote, /brief and direct/i);
  assert.doesNotMatch(withoutNote, /attached reference context/i);

  const withNote = buildSystemInstruction('detailed', {
    title: 'Biology Notes',
    body: 'Chlorophyll absorbs red and blue wavelengths.',
  });
  assert.match(withNote, /step-by-step/i);
  assert.match(withNote, /Biology Notes/);
  assert.match(withNote, /Chlorophyll absorbs red and blue wavelengths/);
});

test('classifyServiceError maps key, rate limit, and transient errors accurately', () => {
  const keyErr = classifyServiceError(new Error('403 PERMISSION_DENIED: API_KEY_INVALID'));
  assert.equal(keyErr.status, 403);
  assert.equal(keyErr.retryable, false);
  assert.match(keyErr.message, /Settings > Secrets/);

  const quotaErr = classifyServiceError(new Error('429 RESOURCE_EXHAUSTED'));
  assert.equal(quotaErr.status, 429);
  assert.equal(quotaErr.retryable, false);

  const busyErr = classifyServiceError(new Error('503 Service Unavailable'));
  assert.equal(busyErr.status, 503);
  assert.equal(busyErr.retryable, true);
});

test('deriveThreadTitle collapses whitespace and truncates long entries cleanly', () => {
  assert.equal(deriveThreadTitle('  Explain   quantum tunneling \n simply '), 'Explain quantum tunneling simply');
  assert.equal(deriveThreadTitle(''), 'Image note');
  const longTitle = deriveThreadTitle('A'.repeat(80));
  assert.equal(longTitle.length, 46);
  assert.ok(longTitle.endsWith('…'));
});

test('parseSseLines splits complete SSE events and preserves partial trailing buffer', () => {
  const raw = 'data: {"chunk":"Hello "}\n\ndata: {"chunk":"world"}\n\ndata: {"partial":';
  const parsed = parseSseLines(raw);
  assert.deepEqual(parsed.events, [{ chunk: 'Hello ' }, { chunk: 'world' }]);
  assert.equal(parsed.remainder, 'data: {"partial":');
});

test('parseMarkdownBlocks handles headings, fenced code, lists, quotes, and inline formatting safely', () => {
  const md = [
    '# Summary',
    '',
    '#### Step 1',
    '',
    '---',
    '',
    'Use **bold**, *italic*, `npm run build`, and [Docs](https://example.com/docs).',
    '',
    '- First item',
    '- Second item',
    '',
    '```ts',
    'const x = 1;',
    '```',
  ].join('\n');

  const blocks = parseMarkdownBlocks(md);
  assert.equal(blocks[0].type, 'heading');
  assert.equal(blocks[1].type, 'heading');
  assert.equal(blocks[2].type, 'hr');
  assert.equal(blocks[3].type, 'paragraph');
  assert.equal(blocks[4].type, 'list');
  assert.equal(blocks[5].type, 'code');
  if (blocks[5].type === 'code') {
    assert.equal(blocks[5].language, 'ts');
    assert.equal(blocks[5].content, 'const x = 1;');
  }
});
