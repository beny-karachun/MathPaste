const SHORTCUTS = {
  common: [
    { g: '+', c: '+', n: 'plus' },
    { g: '-', c: '-', n: 'minus' },
    { g: '\u00D7', c: '\\times', n: 'times' },
    { g: '\u00F7', c: '\\div', n: 'divide' },
    { g: '\u00B1', c: '\\pm', n: 'plus minus' },
    { g: '=', c: '=', n: 'equals' },
    { g: '\u2260', c: '\\neq', n: 'not equal' },
    { g: '\u2248', c: '\\approx', n: 'approximately' },
    { g: '\u221E', c: '\\infty', n: 'infinity' },
    { g: '\u00B0', c: '^\\circ', n: 'degree' },
    { g: '\u221A', c: '\\sqrt', n: 'square root' },
    { g: 'x\u00B2', c: '^2', n: 'square' },
    { g: 'x_n', c: '_', n: 'subscript' },
    { g: '\u2044', c: '/', n: 'fraction slash' },
    { g: 'sin', c: '\\sin', n: 'sine' },
    { g: 'cos', c: '\\cos', n: 'cosine' },
    { g: 'tan', c: '\\tan', n: 'tangent' },
    { g: 'log', c: '\\log', n: 'log' },
    { g: 'ln', c: '\\ln', n: 'natural log' }
  ],
  greek: [
    { g: '\u03B1', c: '\\alpha', n: 'alpha' }, { g: '\u03B2', c: '\\beta', n: 'beta' }, { g: '\u03B3', c: '\\gamma', n: 'gamma' }, { g: '\u03B4', c: '\\delta', n: 'delta' },
    { g: '\u03B5', c: '\\epsilon', n: 'epsilon' }, { g: '\u03B6', c: '\\zeta', n: 'zeta' }, { g: '\u03B7', c: '\\eta', n: 'eta' }, { g: '\u03B8', c: '\\theta', n: 'theta' },
    { g: '\u03B9', c: '\\iota', n: 'iota' }, { g: '\u03BA', c: '\\kappa', n: 'kappa' }, { g: '\u03BB', c: '\\lambda', n: 'lambda' }, { g: '\u03BC', c: '\\mu', n: 'mu' },
    { g: '\u03BD', c: '\\nu', n: 'nu' }, { g: '\u03BE', c: '\\xi', n: 'xi' }, { g: '\u03C0', c: '\\pi', n: 'pi' }, { g: '\u03C1', c: '\\rho', n: 'rho' },
    { g: '\u03C3', c: '\\sigma', n: 'sigma' }, { g: '\u03C4', c: '\\tau', n: 'tau' }, { g: '\u03C6', c: '\\phi', n: 'phi' }, { g: '\u03C7', c: '\\chi', n: 'chi' },
    { g: '\u03C8', c: '\\psi', n: 'psi' }, { g: '\u03C9', c: '\\omega', n: 'omega' },
    { g: '\u0393', c: '\\Gamma', n: 'Gamma' }, { g: '\u0394', c: '\\Delta', n: 'Delta' }, { g: '\u0398', c: '\\Theta', n: 'Theta' }, { g: '\u039B', c: '\\Lambda', n: 'Lambda' },
    { g: '\u039E', c: '\\Xi', n: 'Xi' }, { g: '\u03A0', c: '\\Pi', n: 'Pi' }, { g: '\u03A3', c: '\\Sigma', n: 'Sigma' }, { g: '\u03A6', c: '\\Phi', n: 'Phi' },
    { g: '\u03A8', c: '\\Psi', n: 'Psi' }, { g: '\u03A9', c: '\\Omega', n: 'Omega' }
  ],
  calculus: [
    { g: '\u222B', c: '\\int', n: 'integral' }, { g: '\u222C', c: '\\iint', n: 'double integral' }, { g: '\u222D', c: '\\iiint', n: 'triple integral' }, { g: '\u222E', c: '\\oint', n: 'contour integral' },
    { g: '\u2202', c: '\\partial', n: 'partial' }, { g: '\u2207', c: '\\nabla', n: 'nabla' }, { g: 'd/dx', c: '\\frac{d}{dx}', n: 'derivative' },
    { g: '\u2211', c: '\\sum', n: 'sum' }, { g: '\u220F', c: '\\prod', n: 'product' }, { g: 'lim', c: '\\lim', n: 'limit' }, { g: '\u2192', c: '\\to', n: 'to' },
    { g: '\u221E', c: '\\infty', n: 'infinity' }, { g: '\u2032', c: '\'', n: 'prime' }
  ],
  sets: [
    { g: '\u2208', c: '\\in', n: 'in' }, { g: '\u2209', c: '\\notin', n: 'not in' }, { g: '\u2282', c: '\\subset', n: 'subset' }, { g: '\u2286', c: '\\subseteq', n: 'subset equal' },
    { g: '\u222A', c: '\\cup', n: 'union' }, { g: '\u2229', c: '\\cap', n: 'intersection' }, { g: '\u2216', c: '\\setminus', n: 'setminus' }, { g: '\u2205', c: '\\emptyset', n: 'empty set' },
    { g: '\u2115', c: '\\mathbb{N}', n: 'natural numbers' }, { g: '\u2124', c: '\\mathbb{Z}', n: 'integers' }, { g: '\u211A', c: '\\mathbb{Q}', n: 'rationals' },
    { g: '\u211D', c: '\\mathbb{R}', n: 'reals' }, { g: '\u2102', c: '\\mathbb{C}', n: 'complex' }, { g: '\u2200', c: '\\forall', n: 'for all' }, { g: '\u2203', c: '\\exists', n: 'exists' }
  ],
  logic: [
    { g: '\u2227', c: '\\land', n: 'and' }, { g: '\u2228', c: '\\lor', n: 'or' }, { g: '\u00AC', c: '\\neg', n: 'not' },
    { g: '\u21D2', c: '\\implies', n: 'implies' }, { g: '\u21D4', c: '\\iff', n: 'iff' }, { g: '\u2234', c: '\\therefore', n: 'therefore' }, { g: '\u2235', c: '\\because', n: 'because' },
    { g: '\u2261', c: '\\equiv', n: 'equiv' }, { g: '\u2245', c: '\\cong', n: 'congruent' }
  ],
  physics: [
    { g: '\u0127', c: '\\hbar', n: 'h bar' }, { g: '\u00C5', c: '\\AA', n: 'angstrom' }, { g: '\u03A9', c: '\\Omega', n: 'omega' },
    { g: '\u2190', c: '\\gets', n: 'left arrow' }, { g: '\u2192', c: '\\to', n: 'right arrow' }, { g: '\u2191', c: '\\uparrow', n: 'up arrow' }, { g: '\u2193', c: '\\downarrow', n: 'down arrow' },
    { g: '\u2194', c: '\\leftrightarrow', n: 'leftrightarrow' }, { g: 'vec', c: '\\vec', n: 'vector' }, { g: 'hat', c: '\\hat', n: 'hat accent' },
    { g: 'dot', c: '\\dot', n: 'dot accent' }, { g: 'ddot', c: '\\ddot', n: 'double dot accent' }, { g: 'bar', c: '\\bar', n: 'bar accent' }
  ]
};

const CATEGORY_LABELS = {
  all: 'All',
  common: 'Common',
  greek: 'Greek',
  calculus: 'Calculus',
  sets: 'Sets',
  logic: 'Logic',
  physics: 'Physics'
};

const KEYBOARD_SHORTCUTS = [
  { title: 'Open Editor', desc: 'Ctrl+M (Command+M on Mac)' },
  { title: 'Autocomplete', desc: 'Type backslash then letters, example: \\alpha' },
  { title: 'Confirm Suggestion', desc: 'Tab, Enter, or Space' },
  { title: 'Navigate Suggestion', desc: 'Arrow Up and Arrow Down' },
  { title: 'Dismiss Suggestion', desc: 'Escape' },
  { title: 'Insert Output', desc: 'Ctrl+Enter (or Command+Enter)' }
];

const state = {
  category: 'all',
  query: ''
};

function getAllShortcuts() {
  return Object.entries(SHORTCUTS).flatMap(([category, list]) =>
    list.map((item) => ({ ...item, category }))
  );
}

function renderKeyboard() {
  const container = document.getElementById('keyboard-list');
  container.innerHTML = '';
  KEYBOARD_SHORTCUTS.forEach((entry) => {
    const el = document.createElement('article');
    el.className = 'key-item';
    el.innerHTML = `
      <p class="key-title">${entry.title}</p>
      <p class="key-desc">${entry.desc}</p>
    `;
    container.appendChild(el);
  });
}

function renderPills() {
  const pills = document.getElementById('category-pills');
  pills.innerHTML = '';
  Object.keys(CATEGORY_LABELS).forEach((category) => {
    const btn = document.createElement('button');
    btn.className = `pill${state.category === category ? ' active' : ''}`;
    btn.textContent = CATEGORY_LABELS[category];
    btn.addEventListener('click', () => {
      state.category = category;
      renderPills();
      renderShortcuts();
    });
    pills.appendChild(btn);
  });
}

function filterShortcuts() {
  const query = state.query.trim().toLowerCase();
  return getAllShortcuts().filter((item) => {
    if (state.category !== 'all' && item.category !== state.category) return false;
    if (!query) return true;
    return (
      item.c.toLowerCase().includes(query) ||
      item.n.toLowerCase().includes(query) ||
      item.g.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
    );
  });
}

function renderShortcuts() {
  const grid = document.getElementById('shortcut-grid');
  const empty = document.getElementById('empty-state');
  grid.innerHTML = '';

  const filtered = filterShortcuts();
  if (filtered.length === 0) {
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  filtered.forEach((item) => {
    const el = document.createElement('article');
    el.className = 'shortcut-item';
    el.innerHTML = `
      <div class="glyph">${item.g}</div>
      <div>
        <div class="command">${item.c}</div>
        <div class="cat">${CATEGORY_LABELS[item.category] || item.category}</div>
      </div>
      <button class="copy-btn" type="button">Copy</button>
    `;
    const copyBtn = el.querySelector('.copy-btn');
    copyBtn.addEventListener('click', async () => {
      await navigator.clipboard.writeText(item.c);
      showToast(`Copied ${item.c}`);
    });
    grid.appendChild(el);
  });
}

function showToast(message) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.style.cssText = 'position:fixed;bottom:16px;right:16px;padding:10px 12px;border-radius:10px;background:#17324a;color:#fff;font-weight:700;z-index:9999;';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.opacity = '1';
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => { toast.style.opacity = '0'; }, 1300);
}

async function getEnabledState() {
  const stored = await chrome.storage.local.get(['ma_enabled']);
  return stored.ma_enabled !== false;
}

function renderEnabledState(enabled) {
  const toggle = document.getElementById('enabled-toggle');
  const stateEl = document.getElementById('enabled-state');
  toggle.checked = enabled;
  stateEl.textContent = enabled ? 'Extension is ON' : 'Extension is OFF';
  stateEl.className = `state-pill ${enabled ? 'on' : 'off'}`;
}

async function initControls() {
  const enabled = await getEnabledState();
  renderEnabledState(enabled);

  const toggle = document.getElementById('enabled-toggle');
  toggle.addEventListener('change', async (e) => {
    const next = Boolean(e.target.checked);
    await chrome.storage.local.set({ ma_enabled: next });
    renderEnabledState(next);
    showToast(next ? 'Extension enabled' : 'Extension disabled');
  });

  document.getElementById('reset-position').addEventListener('click', async () => {
    await chrome.storage.local.set({ ma_pos: { x: 100, y: 100, w: 550, h: 420 } });
    showToast('Editor position reset');
  });

  document.getElementById('open-test').addEventListener('click', () => {
    window.open(chrome.runtime.getURL('test_ui.html'), '_blank');
  });

  document.getElementById('copy-commands').addEventListener('click', async () => {
    const text = getAllShortcuts().map((s) => s.c).join('\n');
    await navigator.clipboard.writeText(text);
    showToast('All commands copied');
  });
}

function initSearch() {
  const input = document.getElementById('search');
  input.addEventListener('input', (e) => {
    state.query = e.target.value || '';
    renderShortcuts();
  });
}

function init() {
  renderKeyboard();
  renderPills();
  renderShortcuts();
  initSearch();
  initControls().catch((e) => {
    console.error('Failed to initialize controls', e);
  });
}

document.addEventListener('DOMContentLoaded', init);
