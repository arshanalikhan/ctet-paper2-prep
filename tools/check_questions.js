// Checks data/questions.js: 150 questions in booklet order, valid answers, passages present.
// Run: node tools/check_questions.js
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const src = fs.readFileSync(path.join(__dirname, '..', 'data', 'questions.js'), 'utf8');
const sandbox = { window: {} };
vm.runInNewContext(src, sandbox);
const D = sandbox.window.CTET_MOCK;
const fail = (msg) => { console.error(`FAIL: ${msg}`); process.exitCode = 1; };

if (!D || !Array.isArray(D.questions)) { fail('window.CTET_MOCK.questions missing'); process.exit(1); }
const Q = D.questions;
if (Q.length !== 150) fail(`expected 150 questions, found ${Q.length}`);

const ranges = [
  [1, 30, ['CDP']],
  [31, 70, ['HIS', 'GEO', 'SPL']],
  [71, 90, ['SSP']],
  [91, 120, ['ENG']],
  [121, 150, ['HIN']],
];
Q.forEach((q, i) => {
  if (q.no !== i + 1) fail(`question at index ${i} has no=${q.no}`);
  const r = ranges.find(([a, b]) => q.no >= a && q.no <= b);
  if (!r || !r[2].includes(q.subject)) fail(`Q${q.no}: subject ${q.subject} not allowed here`);
  if (!Array.isArray(q.options) || q.options.length !== 4) fail(`Q${q.no}: needs 4 options`);
  if (![1, 2, 3, 4].includes(q.answer)) fail(`Q${q.no}: answer ${q.answer} not in 1-4`);
  if (!q.q || !q.why) fail(`Q${q.no}: question text or explanation missing`);
  if (new Set(q.options).size !== 4) fail(`Q${q.no}: duplicate options`);
  if (q.passage && !D.passages[q.passage]) fail(`Q${q.no}: unknown passage ${q.passage}`);
});

const count = (f) => Q.filter(f).length;
console.log('Questions per subject:', ['CDP', 'HIS', 'GEO', 'SPL', 'SSP', 'ENG', 'HIN'].map((s) => `${s} ${count((q) => q.subject === s)}`).join(', '));
for (const [a, b] of ranges) {
  const part = Q.filter((q) => q.no >= a && q.no <= b);
  const dist = [1, 2, 3, 4].map((n) => part.filter((q) => q.answer === n).length);
  console.log(`Q${a}-${b} answer spread (1/2/3/4): ${dist.join('/')}`);
}
if (!process.exitCode) console.log('OK: data/questions.js is valid');
