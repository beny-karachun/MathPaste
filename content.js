(() => {
  // 1. Symbols Configuration
  const SYMBOLS = {
    common: [
      { g: '+', c: '+' }, { g: '-', c: '-' }, { g: '×', c: '\\times' }, { g: '÷', c: '\\div' },
      { g: '±', c: '\\pm' }, { g: '=', c: '=' }, { g: '≠', c: '\\neq' }, { g: '≈', c: '\\approx' },
      { g: '∞', c: '\\infty' }, { g: '°', c: '^\\circ' }, { g: '√', c: '\\sqrt' },
      { g: 'x²', c: '^2' }, { g: 'x_n', c: '_' }, { g: '⁄', c: '/' },
      { g: 'sin', c: '\\sin' }, { g: 'cos', c: '\\cos' }, { g: 'tan', c: '\\tan' },
      { g: 'log', c: '\\log' }, { g: 'ln', c: '\\ln' }
    ],
    greek: [
      { g: 'α', c: '\\alpha' }, { g: 'β', c: '\\beta' }, { g: 'γ', c: '\\gamma' }, { g: 'δ', c: '\\delta' },
      { g: 'ε', c: '\\epsilon' }, { g: 'ζ', c: '\\zeta' }, { g: 'η', c: '\\eta' }, { g: 'θ', c: '\\theta' },
      { g: 'ι', c: '\\iota' }, { g: 'κ', c: '\\kappa' }, { g: 'λ', c: '\\lambda' }, { g: 'μ', c: '\\mu' },
      { g: 'ν', c: '\\nu' }, { g: 'ξ', c: '\\xi' }, { g: 'π', c: '\\pi' }, { g: 'ρ', c: '\\rho' },
      { g: 'σ', c: '\\sigma' }, { g: 'τ', c: '\\tau' }, { g: 'φ', c: '\\phi' }, { g: 'χ', c: '\\chi' },
      { g: 'ψ', c: '\\psi' }, { g: 'ω', c: '\\omega' },
      { g: 'Γ', c: '\\Gamma' }, { g: 'Δ', c: '\\Delta' }, { g: 'Θ', c: '\\Theta' }, { g: 'Λ', c: '\\Lambda' },
      { g: 'Ξ', c: '\\Xi' }, { g: 'Π', c: '\\Pi' }, { g: 'Σ', c: '\\Sigma' }, { g: 'Φ', c: '\\Phi' },
      { g: 'Ψ', c: '\\Psi' }, { g: 'Ω', c: '\\Omega' }
    ],
    calculus: [
      { g: '∫', c: '\\int' }, { g: '∫∫', c: '\\iint' }, { g: '∫∫∫', c: '\\iiint' }, { g: '∮', c: '\\oint' },
      { g: '∂', c: '\\partial' }, { g: '∇', c: '\\nabla' }, { g: 'd/dx', c: '\\frac{d}{dx}' },
      { g: '∑', c: '\\sum' }, { g: '∏', c: '\\prod' }, { g: 'lim', c: '\\lim' }, { g: '→', c: '\\to' },
      { g: '∞', c: '\\infty' }, { g: '′', c: '\'' }
    ],
    sets: [
      { g: '∈', c: '\\in' }, { g: '∉', c: '\\notin' }, { g: '⊂', c: '\\subset' }, { g: '⊆', c: '\\subseteq' },
      { g: '∪', c: '\\cup' }, { g: '∩', c: '\\cap' }, { g: '∖', c: '\\setminus' }, { g: '∅', c: '\\emptyset' },
      { g: 'ℕ', c: '\\mathbb{N}' }, { g: 'ℤ', c: '\\mathbb{Z}' }, { g: 'ℚ', c: '\\mathbb{Q}' },
      { g: 'ℝ', c: '\\mathbb{R}' }, { g: 'ℂ', c: '\\mathbb{C}' }, { g: '∀', c: '\\forall' }, { g: '∃', c: '\\exists' }
    ],
    logic: [
      { g: '∧', c: '\\land' }, { g: '∨', c: '\\lor' }, { g: '¬', c: '\\neg' },
      { g: '⇒', c: '\\implies' }, { g: '⇔', c: '\\iff' }, { g: '∴', c: '\\therefore' }, { g: '∵', c: '\\because' },
      { g: '≡', c: '\\equiv' }, { g: '≅', c: '\\cong' }
    ],
    physics: [
      { g: 'ħ', c: '\\hbar' }, { g: 'Å', c: '\\AA' }, { g: 'Ω', c: '\\Omega' },
      { g: '←', c: '\\gets' }, { g: '→', c: '\\to' }, { g: '↑', c: '\\uparrow' }, { g: '↓', c: '\\downarrow' },
      { g: '↔', c: '\\leftrightarrow' }, { g: 'vec', c: '\\vec' }, { g: 'hat', c: '\\hat' },
      { g: 'dot', c: '\\dot' }, { g: 'ddot', c: '\\ddot' }, { g: 'bar', c: '\\bar' }
    ]
  };
  const ALL_SYMBOLS = Object.values(SYMBOLS).flat();

  // 2. State
  let shadowRoot = null;
  let editorUI = null;
  let activeTarget = null;
  let lastSelectionState = null; // <--- NEW: Stores cursor location
  let mqInstance = null;
  let positionStore = { x: 100, y: 100, w: 550, h: 420 };
  let MQ = null;
  let mathMode = 'inline'; // 'inline' or 'display'
  let editingExistingMath = false;
  let existingMathInfo = null; // { start, end, isDisplay }
  let extensionEnabled = true;
  let bubbleRefresh = null;
  let storageSyncReady = false;

  // 3. Initialization
  async function init() {
    if (typeof MathQuill === 'undefined') { setTimeout(init, 100); return; }
    MQ = MathQuill.getInterface(2);

    try {
      const stored = await chrome.storage.local.get(['ma_pos', 'ma_enabled']);
      if (stored.ma_pos) positionStore = stored.ma_pos;
      extensionEnabled = stored.ma_enabled !== false;
    } catch (e) { }

    setupHost();
    setupBubbleSystem();
    setupGlobalShortcut();
    setupStorageSync();
    if (bubbleRefresh) bubbleRefresh();
  }

  function setupStorageSync() {
    if (storageSyncReady) return;
    storageSyncReady = true;

    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local' || !changes.ma_enabled) return;
      extensionEnabled = changes.ma_enabled.newValue !== false;
      if (!extensionEnabled) closeEditor();
      if (bubbleRefresh) bubbleRefresh();
    });
  }

  function setupHost() {
    const host = document.createElement('div');
    host.style.cssText = 'position: absolute; top: 0; left: 0; width: 0; height: 0; z-index: 2147483647;';
    document.body.appendChild(host);
    shadowRoot = host.attachShadow({ mode: 'open' });

    const extStyle = document.createElement('link');
    extStyle.rel = 'stylesheet';
    extStyle.href = chrome.runtime.getURL('math-anywhere.css');
    shadowRoot.appendChild(extStyle);

    const mqStyle = document.createElement('link');
    mqStyle.rel = 'stylesheet';
    mqStyle.href = chrome.runtime.getURL('lib/mathquill.css');
    shadowRoot.appendChild(mqStyle);
  }

  function ensureVisible() {
    const pad = 10;
    const winW = window.innerWidth;
    const winH = window.innerHeight;
    if (positionStore.x < pad) positionStore.x = pad;
    if (positionStore.y < pad) positionStore.y = pad;
    if (positionStore.x + positionStore.w > winW - pad) positionStore.x = Math.max(pad, winW - positionStore.w - pad);
    if (positionStore.y + positionStore.h > winH - pad) positionStore.y = Math.max(pad, winH - positionStore.h - pad);
    chrome.storage.local.set({ ma_pos: positionStore });
  }

  // 4. UI Construction
  function createEditor() {
    if (editorUI) return editorUI;
    ensureVisible();

    const container = document.createElement('div');
    container.className = 'ma-editor';
    applyPosition(container);

    container.innerHTML = `
      <div class="ma-header">
        <span class="ma-title">MathPaster</span>
        <div class="ma-mode-toggle">
          <button class="ma-mode-btn active" data-mode="inline">Inline $</button>
          <button class="ma-mode-btn" data-mode="display">Display $$</button>
        </div>
        <span class="ma-close">✕</span>
      </div>
      <div class="ma-tabs">
        <div class="ma-tab active" data-tab="common">Common</div>
        <div class="ma-tab" data-tab="greek">Greek</div>
        <div class="ma-tab" data-tab="calculus">Calc</div>
        <div class="ma-tab" data-tab="sets">Sets</div>
        <div class="ma-tab" data-tab="logic">Logic</div>
        <div class="ma-tab" data-tab="physics">Phys</div>
        <div class="ma-tab" data-tab="shortcuts">Shortcuts</div>
      </div>
      <div class="ma-content">
        <div id="panel-common" class="ma-panel active"></div>
        <div id="panel-greek" class="ma-panel"></div>
        <div id="panel-calculus" class="ma-panel"></div>
        <div id="panel-sets" class="ma-panel"></div>
        <div id="panel-logic" class="ma-panel"></div>
        <div id="panel-physics" class="ma-panel"></div>
        <div id="panel-shortcuts" class="ma-panel">
          <input class="ma-search-box" placeholder="Search (e.g. alpha)">
          <div class="ma-shortcuts-list"></div>
        </div>
      </div>
      <div class="ma-input-wrapper">
        <span id="ma-math-field"></span>
        <div class="ma-actions">
          <span class="ma-hint">Type '/' for fraction. Ctrl+Enter to Insert.</span>
          <button class="ma-insert-btn">Insert</button>
        </div>
      </div>
      <div class="ma-resizer"></div>
    `;

    shadowRoot.appendChild(container);

    const mqSpan = container.querySelector('#ma-math-field');
    // Autocomplete Logic
    const suggestionsBox = document.createElement('div');
    suggestionsBox.className = 'ma-autocomplete-popup';
    container.appendChild(suggestionsBox);

    let currentCommand = '';
    let capturedCommand = ''; // Stores the command when suggestions are shown (for keyboard selection)
    let selectedIndex = -1;
    let currentMatches = [];

    mqInstance = MQ.MathField(mqSpan, {
      spaceBehavesLikeTab: false, // Disable so we can use Tab for autocomplete
      handlers: {
        edit: function () {
          // Detect the command currently being typed at the cursor, even mid-expression.
          const activeCommand = getActiveBackslashCommand();
          if (activeCommand !== null) {
            currentCommand = activeCommand;
            showSuggestions(currentCommand);
          } else {
            suggestionsBox.style.display = 'none';
            currentCommand = '';
            selectedIndex = -1;
            currentMatches = [];
          }
        }
      }
    });

    function getActiveBackslashCommand() {
      const activeInput = mqSpan.querySelector('.mq-latex-command-input.mq-hasCursor');
      if (!activeInput) return null;
      const text = (activeInput.textContent || '').replace(/\s+/g, '');
      const slashIndex = text.lastIndexOf('\\');
      if (slashIndex === -1) return null;

      // Extract only contiguous letters after "\"; this tolerates hidden chars
      // some editors may append after the typed command.
      const tail = text.slice(slashIndex + 1);
      const letterPrefix = (tail.match(/^[a-zA-Z]*/) || [''])[0];
      return letterPrefix;
    }

    function showSuggestions(query) {
      const box = suggestionsBox;
      box.innerHTML = '';
      currentMatches = ALL_SYMBOLS.filter(s => {
        const cmdName = s.c.replace(/^\\/, '').replace(/\{.*$/, '');
        return cmdName.startsWith(query);
      }).slice(0, 5);

      if (currentMatches.length === 0) {
        box.style.display = 'none';
        selectedIndex = -1;
        return;
      }

      selectedIndex = 0; // Auto-select first item
      capturedCommand = query; // Capture the typed command for keyboard selection

      currentMatches.forEach((s, idx) => {
        const item = document.createElement('div');
        item.className = 'ma-suggestion-item' + (idx === selectedIndex ? ' selected' : '');
        item.innerHTML = `<span class="ma-sug-cmd">${s.c}</span> <span class="ma-sug-char">${s.g}</span>`;
        item.onmousedown = (e) => {
          e.preventDefault(); e.stopPropagation();
          insertSuggestion(s.c, query);
        };
        box.appendChild(item);
      });

      box.style.display = 'block';
    }

    function updateSelection() {
      const items = suggestionsBox.querySelectorAll('.ma-suggestion-item');
      items.forEach((item, idx) => {
        item.classList.toggle('selected', idx === selectedIndex);
      });
    }

    function insertSuggestion(fullCmd, typePart) {
      // Delete the partial command (backslash + typed letters) using backspace keystrokes
      const deleteCount = typePart.length + 1; // +1 for the backslash
      for (let i = 0; i < deleteCount; i++) {
        mqInstance.keystroke('Backspace');
      }

      insertSymbolCommand(fullCmd);

      suggestionsBox.style.display = 'none';
      selectedIndex = -1;
      currentMatches = [];
      mqInstance.focus();
    }

    // Keyboard navigation for autocomplete
    container.addEventListener('keydown', (e) => {
      if (suggestionsBox.style.display === 'block' && currentMatches.length > 0) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          selectedIndex = (selectedIndex + 1) % currentMatches.length;
          updateSelection();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          selectedIndex = (selectedIndex - 1 + currentMatches.length) % currentMatches.length;
          updateSelection();
        } else if (
          e.key === 'Tab' ||
          e.key === 'Enter' ||
          e.key === ' ' ||
          e.key === 'Spacebar' ||
          e.code === 'Space'
        ) {
          e.preventDefault();
          e.stopPropagation();
          if (selectedIndex >= 0 && selectedIndex < currentMatches.length) {
            insertSuggestion(currentMatches[selectedIndex].c, capturedCommand);
          }
        } else if (e.key === 'Escape') {
          e.preventDefault();
          suggestionsBox.style.display = 'none';
          selectedIndex = -1;
        }
      }

      // Ctrl+Enter to insert
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        commitInsert();
        e.stopPropagation();
      }
    }, true);

    const INSERT_CMD_ALIASES = {
      '\\mathbb{N}': '\\N',
      '\\mathbb{Z}': '\\Z',
      '\\mathbb{Q}': '\\Q',
      '\\mathbb{R}': '\\R',
      '\\mathbb{C}': '\\C',
      '\\iint': '\\int\\int',
      '\\iiint': '\\int\\int\\int',
      '^\\circ': '^{\\circ}',
      // These commands are not supported by this MathQuill build; use visible approximations.
      '\\hat': '^{\\wedge}',
      '\\dot': '^{\\cdot}',
      '\\ddot': '^{\\cdot\\cdot}'
    };

    function insertSymbolCommand(cmd) {
      const resolved = INSERT_CMD_ALIASES[cmd] || cmd;
      const isSimpleLatexCommand = /^\\[a-zA-Z]+$/.test(resolved);
      const useWrite = (!isSimpleLatexCommand && resolved.length > 1);
      if (useWrite) {
        mqInstance.write(resolved);
      } else {
        mqInstance.cmd(resolved);
      }
      mqInstance.focus();
    }

    const createBtns = (key, id) => {
      const p = container.querySelector(id);
      SYMBOLS[key].forEach(s => {
        const btn = document.createElement('div');
        btn.className = 'ma-btn';
        btn.textContent = s.g;
        btn.title = s.c;
        btn.onmousedown = (e) => {
          e.preventDefault(); e.stopPropagation();
          insertSymbolCommand(s.c);
        };
        p.appendChild(btn);
      });
    };
    createBtns('common', '#panel-common');
    createBtns('greek', '#panel-greek');
    createBtns('calculus', '#panel-calculus');
    createBtns('sets', '#panel-sets');
    createBtns('logic', '#panel-logic');
    createBtns('physics', '#panel-physics');

    const search = container.querySelector('.ma-search-box');
    const list = container.querySelector('.ma-shortcuts-list');
    const renderShortcuts = (filter = '') => {
      list.innerHTML = '';
      ALL_SYMBOLS.filter(s => s.c.includes(filter) || ('\\' + s.c).includes(filter))
        .forEach(s => {
          const item = document.createElement('div');
          item.className = 'ma-shortcut-item';
          item.innerHTML = `<span>${s.g}</span><span class="ma-cmd">${s.c}</span>`;
          item.onmousedown = (e) => {
            e.preventDefault();
            insertSymbolCommand(s.c);
          };
          list.appendChild(item);
        });
    };
    renderShortcuts();
    search.addEventListener('input', e => renderShortcuts(e.target.value));

    container.querySelectorAll('.ma-tab').forEach(t => {
      t.onclick = () => {
        container.querySelectorAll('.ma-tab').forEach(x => x.classList.remove('active'));
        container.querySelectorAll('.ma-panel').forEach(x => x.classList.remove('active'));
        t.classList.add('active');
        const pid = t.dataset.tab === 'shortcuts' ? 'panel-shortcuts' : `panel-${t.dataset.tab}`;
        container.querySelector('#' + pid).classList.add('active');
        if (t.dataset.tab !== 'shortcuts') mqInstance.focus();
        else search.focus();
      };
    });

    container.querySelector('.ma-insert-btn').onclick = commitInsert;
    container.querySelector('.ma-close').onclick = closeEditor;

    // Mode toggle buttons
    container.querySelectorAll('.ma-mode-btn').forEach(btn => {
      btn.onclick = () => {
        container.querySelectorAll('.ma-mode-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        mathMode = btn.dataset.mode;
        mqInstance.focus();
      };
    });

    setupDragAndResize(container);

    return container;
  }

  // --- LOGIC: Capture & Restore Cursor ---

  function saveCursorPosition(el) {
    if (!el) return null;

    // Method 1: Input/Textarea
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      return { type: 'input', start: el.selectionStart, end: el.selectionEnd };
    }

    // Method 2: ContentEditable / Rich Text
    const sel = window.getSelection();
    if (sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      // Ensure the range is actually inside our target
      if (el.contains(range.startContainer)) {
        return { type: 'range', range: range.cloneRange() };
      }
    }
    return null;
  }

  function openEditor(target) {
    if (!extensionEnabled) return;
    activeTarget = target;

    // SAVE CURSOR immediately before UI opens
    lastSelectionState = saveCursorPosition(activeTarget);

    ensureVisible();
    editorUI = createEditor();
    applyPosition(editorUI);
    editorUI.style.display = 'flex';
    mqInstance.latex('');
    setTimeout(() => mqInstance.focus(), 50);
  }

  function closeEditor() {
    if (editorUI) editorUI.style.display = 'none';
    activeTarget = null;
    lastSelectionState = null;
    editingExistingMath = false;
    existingMathInfo = null;
  }

  function commitInsert() {
    if (!activeTarget || !mqInstance) return;
    let latex = mqInstance.latex();
    if (!latex) { closeEditor(); return; }

    let output;
    if (mathMode === 'display') {
      output = `$$${latex}$$`;
    } else {
      output = `$${latex}$`;
    }

    insertIntoPage(activeTarget, output);

    mqInstance.latex('');
    closeEditor();
  }

  function insertIntoPage(field, text) {
    field.focus();

    // 1. RESTORE Cursor Position
    if (lastSelectionState) {
      try {
        if (lastSelectionState.type === 'input') {
          field.setSelectionRange(lastSelectionState.start, lastSelectionState.end);
        } else if (lastSelectionState.type === 'range') {
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(lastSelectionState.range);
        }
      } catch (e) {
        console.log("Could not restore exact cursor", e);
      }
    }

    // 2. Try modern insertion APIs first.
    if (tryModernInsert(field, text)) return;

    // 3. Legacy fallback for older editors.
    const success = document.execCommand('insertText', false, text);

    // 4. Last-resort fallback for controlled input elements.
    if (!success) {
      forceInputValueInsert(field, text);
    }
  }

  function tryModernInsert(field, text) {
    if (field.tagName === 'INPUT' || field.tagName === 'TEXTAREA') {
      const start = field.selectionStart ?? ((field.value || '').length);
      const end = field.selectionEnd ?? start;

      if (typeof field.setRangeText === 'function') {
        field.setRangeText(text, start, end, 'end');
        field.dispatchEvent(new Event('input', { bubbles: true }));
        return true;
      }
      return false;
    }

    if (field.isContentEditable) {
      const sel = window.getSelection();
      if (!sel || sel.rangeCount === 0) return false;
      const range = sel.getRangeAt(0);
      if (!field.contains(range.startContainer)) return false;

      range.deleteContents();
      const node = document.createTextNode(text);
      range.insertNode(node);
      range.setStartAfter(node);
      range.setEndAfter(node);
      sel.removeAllRanges();
      sel.addRange(range);

      try {
        field.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertText', data: text }));
      } catch (e) {
        field.dispatchEvent(new Event('input', { bubbles: true }));
      }
      return true;
    }

    return false;
  }

  function forceInputValueInsert(field, text) {
    if (!(field.tagName === 'INPUT' || field.tagName === 'TEXTAREA')) return;

    const start = field.selectionStart ?? ((field.value || '').length);
    const end = field.selectionEnd ?? start;
    const val = field.value || '';
    const newVal = val.substring(0, start) + text + val.substring(end);

    const proto = Object.getPrototypeOf(field);
    const valueDescriptor = proto ? Object.getOwnPropertyDescriptor(proto, 'value') : null;
    const setter = valueDescriptor && valueDescriptor.set;

    if (setter) setter.call(field, newVal);
    else field.value = newVal;

    field.setSelectionRange(start + text.length, start + text.length);
    field.dispatchEvent(new Event('input', { bubbles: true }));
  }

  // --- End Logic ---

  function setupDragAndResize(el) {
    const h = el.querySelector('.ma-header');
    const r = el.querySelector('.ma-resizer');
    let isD = false, isR = false, start = {};

    h.onmousedown = e => { isD = true; start = { x: e.clientX - el.offsetLeft, y: e.clientY - el.offsetTop }; };
    r.onmousedown = e => { isR = true; start = { x: e.clientX, y: e.clientY, w: el.offsetWidth, h: el.offsetHeight }; e.preventDefault(); e.stopPropagation(); };

    window.addEventListener('mousemove', e => {
      if (isD) {
        positionStore.x = e.clientX - start.x; positionStore.y = e.clientY - start.y;
        const maxW = window.innerWidth - el.offsetWidth - 10;
        const maxH = window.innerHeight - el.offsetHeight - 10;
        if (positionStore.y < 10) positionStore.y = 10;
        if (positionStore.x < 10) positionStore.x = 10;
        if (positionStore.x > maxW) positionStore.x = maxW;
        if (positionStore.y > maxH) positionStore.y = maxH;
        applyPosition(el);
      }
      if (isR) {
        positionStore.w = Math.max(300, start.w + (e.clientX - start.x));
        positionStore.h = Math.max(200, start.h + (e.clientY - start.y));
        applyPosition(el);
      }
    });
    window.addEventListener('mouseup', () => {
      if (isD || isR) chrome.storage.local.set({ ma_pos: positionStore });
      isD = false; isR = false;
    });
  }

  function applyPosition(el) {
    if (!el) return;
    el.style.left = positionStore.x + 'px';
    el.style.top = positionStore.y + 'px';
    el.style.width = positionStore.w + 'px';
    el.style.height = positionStore.h + 'px';
  }

  function setupBubbleSystem() {
    const bubbleContainer = document.createElement('div');
    bubbleContainer.className = 'ma-bubble-container';
    shadowRoot.appendChild(bubbleContainer);
    const bubbles = new Map();
    const editableSelector = 'input[type="text"], textarea, [contenteditable]:not([contenteditable="false"])';
    let focusedEditable = null;
    let scheduledUpdate = false;

    const scheduleUpdate = () => {
      if (scheduledUpdate) return;
      scheduledUpdate = true;
      requestAnimationFrame(() => {
        scheduledUpdate = false;
        update();
      });
    };

    const isDisplayable = (el) => {
      if (!el || !el.isConnected) return false;
      if (el.offsetParent === null) return false;
      const rect = el.getBoundingClientRect();
      return rect.width >= 30 && rect.height >= 20;
    };

    const updateBubblePosition = (el, bubble) => {
      const rect = el.getBoundingClientRect();
      const top = window.scrollY + rect.top + (rect.height / 2) - 12;
      const left = window.scrollX + rect.right - 32;
      bubble.style.transform = `translate(${left}px, ${top}px)`;
    };

    const updateSingle = (el) => {
      if (!isDisplayable(el)) {
        removeB(el);
        return;
      }
      if (!bubbles.has(el)) createB(el);
      updateBubblePosition(el, bubbles.get(el));
    };

    const update = () => {
      if (!extensionEnabled) {
        Array.from(bubbles.keys()).forEach(el => removeB(el));
        return;
      }

      const seen = new Set();
      const els = document.querySelectorAll(editableSelector);
      els.forEach(el => {
        seen.add(el);
        updateSingle(el);
      });

      if (focusedEditable && focusedEditable.isConnected) {
        seen.add(focusedEditable);
        updateSingle(focusedEditable);
      }

      Array.from(bubbles.keys()).forEach(el => {
        if (!seen.has(el)) removeB(el);
      });
    };
    function createB(el) {
      const b = document.createElement('div');
      b.className = 'ma-bubble';
      b.textContent = 'ƒ';
      b.onmousedown = (e) => {
        e.preventDefault();
        if (!extensionEnabled) return;
        openEditor(el);
      };
      bubbleContainer.appendChild(b);
      bubbles.set(el, b);
    }
    function removeB(el) {
      if (!bubbles.has(el)) return;
      bubbles.get(el).remove();
      bubbles.delete(el);
    }

    const observer = new MutationObserver(() => scheduleUpdate());
    observer.observe(document.documentElement || document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['style', 'class', 'hidden', 'contenteditable', 'type']
    });

    document.addEventListener('focusin', (e) => {
      const target = e.target;
      if (target && target.nodeType === Node.ELEMENT_NODE) {
        const el = target;
        focusedEditable = (el.matches(editableSelector) || el.isContentEditable) ? el : null;
      } else {
        focusedEditable = null;
      }
      scheduleUpdate();
    }, true);

    document.addEventListener('focusout', (e) => {
      if (focusedEditable === e.target) focusedEditable = null;
      scheduleUpdate();
    }, true);

    window.addEventListener('scroll', scheduleUpdate, { capture: true, passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    bubbleRefresh = scheduleUpdate;
    scheduleUpdate();
  }

  // --- Helper Functions for Editing Existing Math ---

  function getSelectedText(el) {
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      return {
        text: el.value.substring(el.selectionStart, el.selectionEnd),
        start: el.selectionStart,
        end: el.selectionEnd
      };
    }
    const sel = window.getSelection();
    if (sel.rangeCount > 0 && sel.toString().trim()) {
      return {
        text: sel.toString(),
        range: sel.getRangeAt(0).cloneRange()
      };
    }
    return null;
  }

  function parseMathFromText(text) {
    if (!text) return null;
    // Match display math $$...$$ first (greedy, must check before inline)
    const displayMatch = text.match(/^\$\$(.+)\$\$$/s);
    if (displayMatch) {
      return { latex: displayMatch[1], isDisplay: true };
    }
    // Match inline math $...$
    const inlineMatch = text.match(/^\$([^$]+)\$$/);
    if (inlineMatch) {
      return { latex: inlineMatch[1], isDisplay: false };
    }
    return null;
  }

  function updateModeToggleUI() {
    if (!editorUI) return;
    editorUI.querySelectorAll('.ma-mode-btn').forEach(btn => {
      if (btn.dataset.mode === mathMode) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  function openEditorWithMath(target, selectedInfo, mathInfo) {
    if (!extensionEnabled) return;
    activeTarget = target;
    editingExistingMath = true;
    existingMathInfo = { ...selectedInfo, ...mathInfo };
    mathMode = mathInfo.isDisplay ? 'display' : 'inline';

    lastSelectionState = saveCursorPosition(activeTarget);
    ensureVisible();
    editorUI = createEditor();
    updateModeToggleUI();
    applyPosition(editorUI);
    editorUI.style.display = 'flex';
    mqInstance.latex(mathInfo.latex);
    setTimeout(() => mqInstance.focus(), 50);
  }

  function setupGlobalShortcut() {
    document.addEventListener('keydown', e => {
      if (!extensionEnabled) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'm') {
        const el = document.activeElement;
        if (el && (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.isContentEditable)) {
          e.preventDefault();

          // Check for selected math
          const selectedInfo = getSelectedText(el);
          if (selectedInfo && selectedInfo.text) {
            const mathInfo = parseMathFromText(selectedInfo.text.trim());
            if (mathInfo) {
              openEditorWithMath(el, selectedInfo, mathInfo);
              return;
            }
          }

          // No math selected, open blank editor
          openEditor(el);
        }
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
