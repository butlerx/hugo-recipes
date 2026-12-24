export function normalizeText(value) {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

export function createSearchIndex(recipes) {
  return recipes.map((recipe) => ({
    ...recipe,
    searchText: normalizeText([recipe.title, ...recipe.tags, recipe.content].join(' ')),
    categories: recipe.tags.map(normalizeText),
  }));
}

export function filterRecipes(recipes, query, category) {
  const terms = normalizeText(query).trim().split(/\s+/).filter(Boolean);
  const selectedCategory = normalizeText(category);

  return recipes.filter(
    (recipe) =>
      (!selectedCategory || recipe.categories.includes(selectedCategory)) &&
      terms.every((term) => recipe.searchText.includes(term)),
  );
}

function initRecipeBrowser(browser) {
  let data;
  try {
    data = JSON.parse(browser.querySelector('[data-recipe-index]').textContent);
  } catch {
    // Keep the full list and category links if the index cannot be read.
    return;
  }
  const recipes = createSearchIndex(data);
  const form = browser.querySelector('form');
  const query = form.elements.q;
  const category = form.elements.category;
  const clear = browser.querySelector('[data-clear-filters]');
  const count = browser.querySelector('[data-result-count]');
  const list = browser.querySelector('#recipe-results');
  const items = [...list.querySelectorAll('[data-recipe-url]')];
  const empty = browser.querySelector('[data-no-results]');

  function updateResults() {
    const matches = filterRecipes(recipes, query.value, category.value);
    const urls = new Set(matches.map((recipe) => recipe.url));

    for (const item of items) {
      item.hidden = !urls.has(item.dataset.recipeUrl);
    }

    const active = query.value !== '' || category.value !== '';
    const noun = recipes.length === 1 ? 'recipe' : 'recipes';
    count.textContent = active ? `${matches.length} of ${recipes.length} ${noun}` : `${matches.length} ${noun}`;
    clear.disabled = !active;
    list.hidden = matches.length === 0;
    empty.hidden = matches.length !== 0;
  }

  form.addEventListener('submit', (event) => event.preventDefault());
  query.addEventListener('input', updateResults);
  category.addEventListener('change', updateResults);
  clear.addEventListener('click', () => {
    query.value = '';
    category.value = '';
    updateResults();
    query.focus();
  });

  updateResults();
  form.hidden = false;
  count.hidden = false;
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-recipe-browser]').forEach(initRecipeBrowser);
}
