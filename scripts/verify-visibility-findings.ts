// Checks the plain-language summary that leads every report. Runs as part of npm run check:visibility (imported by verify-visibility-report.ts).
import assert from 'node:assert/strict';
import { summarize } from '../src/components/visibility/findings.ts';
import type { ReportPreview } from '../supabase/functions/visibility-report/core/types.ts';

type Row = ReportPreview['assistants'][number];
const row = (id: Row['id'], recognition: number | null, mentions?: number, failed = false): Row => ({ id, label: id, searched: true, failed,
  scores: { recognition, discovery: null, accuracy: null }, ...(mentions === undefined ? {} : { mentions, discoveryAnswers: 2, expectedDiscovery: 2 }) });
const preview = (assistants: Row[]) => ({ assistants } as ReportPreview);

// Recognized by name but never brought up: the case that used to read as a bare 0/100.
let s = summarize(preview([row('chatgpt', 100, 0), row('claude', 60, 0), row('gemini', 100, 0)]));
assert.deepEqual([s.identified, s.partial, s.assessed, s.mentions, s.answers], [2, 1, 3, 0, 6]);
assert.equal(s.headline, 'The assistants know who you are. They are not yet bringing you up on their own.');

s = summarize(preview([row('chatgpt', 95, 1), row('claude', 45, 0), row('gemini', 85, 1)]));
assert.equal(s.headline, 'The assistants know who you are, and brought you up unprompted in 2 of 6 category answers.');

s = summarize(preview([row('chatgpt', 40, 0), row('claude', 30, 0)]));
assert.deepEqual([s.identified, s.partial], [0, 2]);
assert.equal(s.headline, 'The assistants partly recognize you. They are not yet bringing you up on their own.');

s = summarize(preview([row('chatgpt', 0, 0), row('claude', 10, 0)]));
assert.equal(s.headline, 'The assistants did not clearly recognize your business by name.');

// A failed assistant is left out of every count, not treated as a miss.
s = summarize(preview([row('chatgpt', 90, 2), row('claude', null, undefined, true)]));
assert.deepEqual([s.tested, s.assessed, s.identified, s.mentions, s.answers], [1, 1, 1, 2, 2]);

s = summarize(preview([row('chatgpt', null, undefined, true), row('claude', null, undefined, true)]));
assert.equal(s.headline, 'The assistants could not be tested this time.');

// Answers collected but not graded (for example when the website could not be read).
s = summarize(preview([row('chatgpt', null, 1), row('claude', null, 0)]));
assert.equal(s.headline, 'Your business came up in 1 of 4 category answers.');

// Older reports without per-assistant mention counts.
s = summarize(preview([row('chatgpt', 90), row('claude', 85)]));
assert.equal(s.headline, 'The assistants know who you are.');

console.log('Verified the report findings summary across recognized, partial, unrecognized, failed and legacy cases.');
