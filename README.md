# video-note-transcript

Turn timed speech segments into a clean transcript and timestamped Markdown.
Adapted from a video note workbench. Runs locally with no dependencies, API keys or network calls.

## Quick start / 快速使用

Use Node.js 18+ in the repository root. Run `node test.mjs` for seven offline checks.

```js
import { normalizeTranscript, toMarkdown } from './transcript.mjs';

const data = { language: 'zh', segments: [
  { start: '65.5', end: 70, text: ' 镜头切换 ' }
] };
console.log(normalizeTranscript(data).duration); // 70
console.log(toMarkdown(data)); // - **00:01:05** 镜头切换
```

## Input and output

- Pass an object with `segments` or `lines` in reading order. Times are seconds, including numeric strings. Missing end times default to start + 4 seconds.
- Empty text, invalid times and reversed intervals are skipped. Overlaps are preserved. Duration is the greater of the reported duration and the latest valid end.
- With no valid segments, plain `text` or `transcript` is retained without invented timestamps. Markdown timestamps round down to whole seconds.
- Input is already transcribed. This library does not fetch media or transcribe audio. Sanitize rendered HTML before displaying untrusted content.

## 中文说明

从视频笔记工作台拆出的本地转写整理工具。输入已有字幕片段，按原顺序输出统一的时间轴、正文和 Markdown 笔记。时间单位为秒，缺失结束时间时默认补 4 秒。无有效片段时保留纯文本。无需密钥，不上传数据。

## Contributing

Run `node test.mjs` before submitting changes. Include a minimal synthetic example and expected output for parsing issues. Please keep private recordings and credentials out of reports.

MIT • See LICENSE.
