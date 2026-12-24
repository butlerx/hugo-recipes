import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createSearchIndex, filterRecipes, normalizeText } from '../assets/js/recipe-search.mjs';

const recipes = [
  {
    url: '/miso-soup/',
    title: 'Miso soup',
    content: 'Add tofu and ginger. Simmer gently.',
    tags: ['vegan', 'dinner'],
  },
  {
    url: '/creme-brulee/',
    title: 'Crème brûlée',
    content: 'Whisk cream with egg yolks. Caramelise the sugar.',
    tags: ['dessert', 'French'],
  },
  {
    url: '/ginger-biscuits/',
    title: 'Ginger biscuits',
    content: 'Bake the dough until golden.',
    tags: ['dessert'],
  },
  {
    url: '/toast/',
    title: 'Toast',
    content: 'Spread with butter.',
    tags: [],
  },
];
const index = createSearchIndex(recipes);
const find = (query = '', category = '') => filterRecipes(index, query, category).map((recipe) => recipe.url);

test('empty and whitespace searches show every recipe, including untagged ones', () => {
  const all = recipes.map((recipe) => recipe.url);
  assert.deepEqual(find(), all);
  assert.deepEqual(find('  \n\t '), all);
});

test('matches titles, ingredients, instructions, and category text', () => {
  assert.deepEqual(find('miso'), ['/miso-soup/']);
  assert.deepEqual(find('tofu'), ['/miso-soup/']);
  assert.deepEqual(find('caramelise'), ['/creme-brulee/']);
  assert.deepEqual(find('french'), ['/creme-brulee/']);
});

test('requires every search term, including terms in different fields', () => {
  assert.deepEqual(find('  MISO \n ginger vegan  '), ['/miso-soup/']);
  assert.deepEqual(find('ginger cream'), []);
});

test('ignores case and accents in searches and categories', () => {
  assert.equal(normalizeText('Crème BRÛLÉE'), 'creme brulee');
  assert.deepEqual(find('CREME BRULEE', 'FRENCH'), ['/creme-brulee/']);
});

test('category filters use exact membership rather than partial tag matches', () => {
  assert.deepEqual(find('', 'dessert'), ['/creme-brulee/', '/ginger-biscuits/']);
  assert.deepEqual(find('', 'dinner'), ['/miso-soup/']);
  assert.deepEqual(find('', 'des'), []);
  assert.deepEqual(find('', 'missing'), []);
});

test('combines text and category filters with AND', () => {
  assert.deepEqual(find('ginger', 'dessert'), ['/ginger-biscuits/']);
  assert.deepEqual(find('ginger', 'vegan'), ['/miso-soup/']);
  assert.deepEqual(find('miso', 'dessert'), []);
});

test('treats special characters as literal text, not regular expressions', () => {
  assert.deepEqual(find('.*'), []);
  assert.deepEqual(find('<script>'), []);
});

test('supports an empty recipe collection', () => {
  assert.deepEqual(filterRecipes(createSearchIndex([]), '', ''), []);
});

test('indexing and filtering preserve the input records and their order', () => {
  const original = structuredClone(recipes);
  const built = createSearchIndex(recipes);
  filterRecipes(built, 'ginger', 'dessert');
  assert.deepEqual(recipes, original);
  assert.deepEqual(
    built.map((recipe) => recipe.url),
    recipes.map((recipe) => recipe.url),
  );
});
