#!/usr/bin/env node
// Checks ideas.js and every story.js against the demo standard in AGENTS.md.
// Usage: node prototypes/check.js. Broken files fail; everything else is a warning.
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dir = __dirname;
let errors = 0, warnings = 0;
const fail = (m) => { errors++; console.log('ERROR   ' + m); };
const warn = (m) => { warnings++; console.log('warning ' + m); };

function load(file) {
  const window = {};
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), { window }, { filename: file });
  return window;
}
const both = (x) => typeof x === 'string' || (x && x.en && x.de);

let ideas = [];
try { ideas = load(path.join(dir, 'ideas.js')).IDEAS.ideas; } catch (e) { fail('ideas.js: ' + e.message); }

for (const idea of ideas.filter((i) => !i.hidden)) {
  const id = idea.id;
  const n = (idea.promises || []).length;
  if (n < 3 || n > 4) warn(`${id}: ${n} promises (3 or 4)`);
  if (![idea.name, idea.problem, idea.solution, ...(idea.promises || [])].every(both)) warn(`${id}: a text in ideas.js lacks English or German`);
  if (idea.demo && !fs.existsSync(path.join(dir, idea.demo.split(/[#?]/)[0]))) fail(`${id}: click demo ${idea.demo} not found`);

  const file = path.join(dir, id, 'story.js');
  if (!fs.existsSync(file)) { if (idea.time) warn(`${id}: has time: but no story.js`); continue; }
  let scenes;
  try { scenes = load(file).STORY.scenes; } catch (e) { fail(`${id}/story.js: ${e.message}`); continue; }

  const secs = scenes.reduce((a, s) => a + s.secs, 0);
  if (secs < 60 || secs > 70) warn(`${id}: ${secs} s (60 to 70)`);
  if (scenes.length < 5 || scenes.length > 7) warn(`${id}: ${scenes.length} frames (5 to 7)`);
  if (Math.round(secs) !== idea.time) warn(`${id}: set time: ${Math.round(secs)} in ideas.js`);
  scenes.forEach((s, i) => {
    if (!(s.promise >= 0 && s.promise < n)) fail(`${id} frame ${i + 1}: promise ${s.promise} does not exist`);
    if (i && s.promise < scenes[i - 1].promise) warn(`${id} frame ${i + 1}: promises out of order`);
    if (!s.caption || !both(s.caption)) warn(`${id} frame ${i + 1}: caption needs English and German`);
  });
  for (let p = 0; p < n; p++) if (!scenes.some((s) => s.promise === p)) warn(`${id}: no frame delivers promise ${p + 1}`);
}

// CoRA pages (v2 in ideas.js): built on the kit, following the design language in _kit/CRIS-DEMO.md.
for (const idea of ideas.filter((i) => !i.hidden && i.v2)) {
  const file = path.join(dir, idea.v2.split(/[#?]/)[0]);
  if (!fs.existsSync(file)) { fail(`${idea.id}: page ${idea.v2} not found`); continue; }
  const html = fs.readFileSync(file, 'utf8');
  const page = html.replace(/<!--[\s\S]*?-->/g, '');
  if (!/_kit\/cris-demo\.css/.test(page) || !/_kit\/cris-demo\.js/.test(page)) fail(`${idea.id}: ${idea.v2} must load ../_kit/cris-demo.css and ../_kit/cris-demo.js`);
  if (!/CrisDemo\.page\(/.test(page)) fail(`${idea.id}: ${idea.v2} must build the page with CrisDemo.page(...)`);
  if (/<style[\s>]/i.test(page)) warn(`${idea.id}: ${idea.v2} has its own <style>; the look belongs in _kit/cris-demo.css`);
  if (/<svg[\s>]|style\s*=\s*["'][^"']*(color|background|font)/i.test(page)) warn(`${idea.id}: ${idea.v2} draws its own icons or colours; use CrisDemo.icons and the kit's classes`);
  if (/\bTeams\b/.test(page) && !/d\.teams\(|icons\.teams/.test(page)) warn(`${idea.id}: ${idea.v2} mentions Teams but does not use the kit's Teams window or icon`);
  if (/\b(Outlook|e-?mail)\b/i.test(page) && /sw\.mail|d\.mail/.test(page) === false && /icons\.outlook/.test(page) === false && /\bOutlook\b/.test(page)) warn(`${idea.id}: ${idea.v2} mentions Outlook but does not use the kit's Outlook icon`);
  if (/background\s*:\s*(#fff|white)/i.test(page) && !/lights/.test(page)) warn(`${idea.id}: ${idea.v2} has a white box without the window buttons (class wl + lights mini)`);
  if (!/poster\s*:/.test(page)) warn(`${idea.id}: ${idea.v2} has no poster (the key scene on the cover)`);
  if (/CRisk|CRis A[Ii]|Cris AI|\bCora\b|CORA\b/.test(page)) warn(`${idea.id}: ${idea.v2} writes the name the old or a wrong way; it is "CoRA" (since 2026-12-02)`);
}

console.log(`${errors} errors, ${warnings} warnings`);
process.exit(errors ? 1 : 0);
