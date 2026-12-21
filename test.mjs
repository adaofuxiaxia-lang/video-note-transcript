import assert from 'node:assert/strict';
import { normalizeTranscript as normalize, toMarkdown } from './transcript.mjs';

const sample = { lines: [{ start: '65.5', text: '  你好  ' }] };
assert.equal(toMarkdown(sample), '- **00:01:05** 你好');
assert.equal(normalize(sample).duration, 69.5);
assert.equal(normalize({ text: ' Plain ' }).text, 'Plain');
assert.equal(normalize(null).language, 'unknown');
assert.equal(normalize({ segments: [
  { start: '', text: 'empty' }, { start: 2, end: 1, text: 'reverse' },
  { start: -1, text: 'negative' }, null
] }).segments.length, 0);
assert.equal(toMarkdown({ segments: [{ start: 3600, text: '*hi*' }] }),
  '- **01:00:00** \\*hi\\*');
assert.equal(normalize({duration: 40, lines: sample.lines}).duration, 69.5);
console.log('7 checks passed');
