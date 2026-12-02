// Prints the run length, the Inside One Cluster time and the start of every beat of the hero, flow, for each layout
// and path, from the timeline in its script. Run it from the repository root after changing PACE, DUR, PAUSE, READ,
// POD or story():
//   node .agents/skills/hero-flow/scripts/beat-times.mjs [prototypes/hero-flow/assets/hero-flow.js]
// It needs Node.js only and changes no file. A beat is a line of story() that ends in a comment "// N" or
// "// N to M", numbered as in BEATS.md. Times are seconds at the current PACE, the numbers BEATS.md and NOTES.md quote.
import { readFileSync } from 'node:fs';

const file = process.argv[2] || 'prototypes/hero-flow/assets/hero-flow.js';
const fail = (message) => {
  console.error('FAIL: ' + message);
  process.exit(1);
};
const src = readFileSync(file, 'utf8');

// The timeline runs from PACE to the end of story(), just above CAP. Each beat line also records when it starts.
const from = src.indexOf('  var PACE');
const to = src.indexOf('  var CAP = {');
if (from < 0 || to < from) fail('no PACE and story() in ' + file + '; if the timeline moved, update this script');
const code = src.slice(from, to).split('\n').map((line) => {
  const mark = line.match(/\/\/ (\d+)( to \d+)?\s*$/);
  if (line.includes('var i = ord[j]')) line += ' B.push([9 + j, t]);';
  return mark ? 'B.push([' + mark[1] + ', t]); ' + line : line;
}).join('\n');
const timeline = () => {
  const B = [];
  return { B, ...new Function('B', code + '\nreturn { story, PACE, DUR, PAUSE, READ, POD };')(B) };
};

// Each layout's pod order, the beat where its terminal moves and whether its lower half slides open (xp) come from its
// drawing, as the component reads them.
const dataLine = src.split('\n').find((line) => line.startsWith('  var DATA = '));
if (!dataLine) fail('no DATA line in ' + file);
const DATA = JSON.parse(dataLine.slice(dataLine.indexOf('{'), dataLine.lastIndexOf('}') + 1));
const NAMES = { w: 'Desktop', m: 'Middle', t: 'Phone' };

const { PACE, DUR, PAUSE, READ, POD } = timeline();
const list = (o) => Object.entries(o).map(([k, v]) => k + ' ' + v).join(', ');
console.log('PACE ' + PACE + ', in base seconds: DUR ' + list(DUR) + '; PAUSE ' + list(PAUSE) + '; POD ' + list(POD) +
  '; READ ' + READ.toFixed(4) + ' a word');
for (const key of Object.keys(DATA)) {
  const tag = DATA[key].slice(0, DATA[key].indexOf('>'));
  const size = (tag.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/) || []).slice(1).join(' x ');
  const ord = ((tag.match(/data-ord="([^"]+)"/) || [])[1] || '1 2 3').split(' ');
  const late = DATA[key].includes('data-term="2"') ? Number((tag.match(/data-late="(\d+)"/) || [])[1] || 17) : 0;
  const xp = DATA[key].includes('data-k="xp"');
  for (const outcome of ['healthy', 'failed']) {
    const { B, story } = timeline();
    const run = story(outcome, ord, late, xp);
    const seen = new Set();
    const beats = B.filter(([n]) => !seen.has(n) && seen.add(n)).sort((a, b) => a[0] - b[0]);
    console.log((NAMES[key] || key) + ' ' + size + ', ' + (outcome === 'failed' ? 'Check Fails' : 'Healthy') + ': ' +
      run.end.toFixed(2) + ' s' + (outcome === 'failed' ? '' : ', Inside One Cluster at ' + run.step.toFixed(2) + ' s'));
    console.log('  beats ' + beats.map(([n, t]) => n + ' at ' + (t * PACE).toFixed(2)).join(', '));
  }
}
