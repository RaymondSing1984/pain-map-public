// Review evidence: exit 0 means R5-01 was reproduced, not fixed.
// Uses production components rendered by ReactDOMServer; not a browser interaction test.
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ts from 'typescript';

const require = createRequire(import.meta.url);
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const loaded = new Map();
const lang = { lang: 'zh', t: value => value.zh, tl: value => value.zh };
function load(path) {
  if (loaded.has(path)) return loaded.get(path);
  const exports = {};
  loaded.set(path, exports);
  const source = readFileSync(path, 'utf8');
  const code = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const localRequire = name => {
    if (name.endsWith('/i18n')) return { useLang: () => lang };
    if (name === './BodyMap') return { BodyMap: () => null, viewsOf: () => [] };
    if (name === './Pictogram') return { Pictogram: () => null };
    if (!name.startsWith('.')) return require(name);
    const base = resolve(dirname(path), name);
    const file = ['.ts', '.tsx'].map(ext => base + ext).find(existsSync);
    assert.ok(file, `Cannot resolve ${name}`);
    return load(file);
  };
  new Function('require', 'exports', code)(localRequire, exports);
  return exports;
}

const { ExerciseOverview, MuscleCard } = load(resolve(root, 'src/components/Results.tsx'));
const { exerciseOverview } = load(resolve(root, 'src/exerciseOverview.ts'));
const { REGION_MAP } = load(resolve(root, 'src/data/regions.ts'));
const { MUSCLE_MAP } = load(resolve(root, 'src/data/muscles.ts'));
const { EXERCISE_MAP } = load(resolve(root, 'src/data/exercises.ts'));
const items = exerciseOverview(['achilles']);
const walking = items.find(item => item.exercise === 'walking');
assert.ok(walking.refs.some(ref => ref.muscle === 'soleus'));
const html = renderToStaticMarkup(React.createElement(React.Fragment, null,
  ...REGION_MAP.achilles.muscles.map(rm => React.createElement(MuscleCard, {
    key: rm.muscle, rm, muscle: MUSCLE_MAP[rm.muscle], onOpenExercise() {},
  })),
  React.createElement(ExerciseOverview, {
    items, openIds: new Set(['walking']), setOpen() {}, areaText: id => REGION_MAP[id].label.zh,
  }),
));
assert.ok(html.includes(EXERCISE_MAP.walking.steps.zh[2]), 'The walking progression is rendered');
const restriction = MUSCLE_MAP.soleus.avoid.zh[1];
assert.equal(html.includes(restriction), false, 'The related muscle restriction is absent');
console.log('R5-01 REPRODUCED: direct overview entry displays walking instructions while the soleus walking restriction remains absent in collapsed muscle cards.');
console.log(`Missing existing text: ${restriction}`);
