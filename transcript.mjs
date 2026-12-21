// SPDX-License-Identifier: MIT
// Input times are in seconds. No network or filesystem access.
function seconds(value) {
  if (typeof value !== 'number' &&
      !(typeof value === 'string' && value.trim())) return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

export function normalizeTranscript(payload) {
  const rows = Array.isArray(payload?.segments) ? payload.segments
    : Array.isArray(payload?.lines) ? payload.lines : [];
  const segments = [];
  let duration = 0;
  for (const row of rows) {
    const start = seconds(row?.start);
    const text = typeof row?.text === 'string' ? row.text.trim() : '';
    if (start === null || !text) continue;
    const end = row.end == null ? start + 4 : seconds(row.end);
    if (end === null || end < start) continue;
    segments.push({ start, end, text });
    duration = Math.max(duration, end);
  }
  const fallback = [payload?.text, payload?.transcript]
    .find(v => typeof v === 'string' && v.trim());
  return {
    language: typeof payload?.language === 'string' && payload.language.trim() || 'unknown',
    duration: Math.max(duration, seconds(payload?.duration) ?? 0),
    segments,
    text: segments.length ? segments.map(s => s.text).join('\n') : fallback?.trim() || ''
  };
}

export function toMarkdown(payload) {
  const { segments, text } = normalizeTranscript(payload);
  const escape = value => value.replace(/\s+/g, ' ')
    .replace(/[\\`*_{}\[\]()<>#+.!|~&-]/g, '\\$&');
  if (!segments.length) return escape(text);
  return segments.map(({ start, text }) => {
    const clock = [start / 3600, start / 60 % 60, start % 60]
      .map(v => String(Math.floor(v)).padStart(2, '0')).join(':');
    return '- **' + clock + '** ' + escape(text);
  }).join('\n');
}
