(() => {
  if (document.contentType !== "text/html" || !CSS.highlights) return;
  const t = tailorI18n.text;
  const pauseKey = "paused-host:" + location.hostname;
  let paused = true;
  const highlightName = "onlinecores-text";
  const noteHighlight = "onlinecores-notes";
  const palette = {
    yellow: { label: "Gul", swatch: "#ffe36b", name: highlightName },
    green: { label: "Grön", swatch: "#9de3b4", name: highlightName + "-green" },
    blue: { label: "Blå", swatch: "#a7d9ff", name: highlightName + "-blue" },
    pink: { label: "Rosa", swatch: "#ffb7d7", name: highlightName + "-pink" },
    purple: { label: "Lila", swatch: "#d8c2ff", name: highlightName + "-purple" }
  };
  const penIcon = "m9 15 7-10a2 2 0 0 1 2.8-.4l1.6 1.1a2 2 0 0 1 .4 2.8l-7 10m-4.8-3.5 4.8 3.5-3.2 1.4-3.9-.5.9-2.9L9 15ZM3 21h6";
  const editIcon = "m14 6 4 4M4 20l4.5-1 11-11a2.8 2.8 0 0 0-4-4l-11 11L4 20Z";
  const contextLength = 24;
  const closeIcon = "M6 6l12 12M18 6 6 18";
  const buttonSize = 30;
  const noteLineLimit = 10;
  let key;
  let marks = [];
  let refreshTimer;
  let revision = 0;
  let rendered = new Map();
  let removeControl;
  let hoveredMark;
  let dismissTimer;
  let hoverFrame;
  let removing = false;
  let hasValidSelection = false;
  let panelSelection;
  let selectionLostAt;
  let selectionControl;
  let selectionFrame;
  let selectionPointer;
  let selectionPenEnabled = false;
  let highlightMode = false;
  let autoHighlightFrame;

  function markColor(mark) {
    return Object.hasOwn(palette, mark.color) ? mark.color : "yellow";
  }

  function sameAnchor(mark, anchor) {
    return mark?.start === anchor.start && mark.quote === anchor.quote &&
      mark.before === anchor.before && mark.after === anchor.after;
  }

  function setActiveColor(colors, color) {
    for (const button of colors.children) {
      button.setAttribute("aria-pressed", String(button.dataset.color === color));
    }
  }

  function createColorSwatches(chooseColor) {
    const colors = document.createElement("div");
    colors.className = "colors";
    colors.setAttribute("role", "group");
    colors.setAttribute("aria-label", t("Markeringsfärg"));
    for (const [color, { label, swatch }] of Object.entries(palette)) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "swatch";
      button.dataset.color = color;
      button.title = t(label);
      button.setAttribute("aria-label", button.title);
      button.style.setProperty("--swatch", swatch);
      button.addEventListener("click", event => {
        if (event.isTrusted) chooseColor(color);
      });
      colors.append(button);
    }
    return colors;
  }

  function iconButton(label, pathData) {
    const button = document.createElement("button");
    button.type = "button";
    button.title = label;
    button.setAttribute("aria-label", label);
    const ns = "http://www.w3.org/2000/svg";
    const icon = document.createElementNS(ns, "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", pathData);
    icon.append(path);
    button.append(icon);
    return button;
  }

  function indexText(selection) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (node.nodeType === Node.TEXT_NODE) return node.length ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
        return node.matches("script, style, noscript, template, textarea, [contenteditable], [hidden]")
          ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
      }
    });
    const nodes = [];
    const chunks = [];
    let length = 0;
    let start;
    let end;
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      nodes.push({ node, start: length });
      chunks.push(node.data);
      if (selection?.intersectsNode(node)) {
        const from = selection.startContainer === node ? selection.startOffset : 0;
        const to = selection.endContainer === node ? selection.endOffset : node.length;
        if (from < to) {
          start ??= length + from;
          end = length + to;
        }
      }
      length += node.length;
    }
    return { nodes, text: chunks.join(""), start, end };
  }

  function selectedRange() {
    const selection = window.getSelection();
    if (selection?.rangeCount && !selection.isCollapsed) return selection.getRangeAt(0);
  }

  function checkSelection() {
    const range = selectedRange();
    hasValidSelection = false;
    if (range && document.body?.contains(range.commonAncestorContainer)) {
      const text = range.toString();
      hasValidSelection = text.length <= 6000 && Boolean(text.trim());
      if (hasValidSelection) {
        panelSelection = { range: range.cloneRange(), text };
        selectionLostAt = undefined;
        return;
      }
    }
    if (range) panelSelection = undefined;
    else if (panelSelection) selectionLostAt ??= performance.now();
  }

  function rangeForHighlight(snapshot) {
    const range = selectedRange()?.cloneRange();
    if (range) return range;
    // Edge can clear the selection before the click in the sidebar is delivered.
    const recentlyLost = selectionLostAt === undefined || performance.now() - selectionLostAt < 1000;
    if (snapshot && (recentlyLost || !document.hasFocus()) && snapshot.range.toString() === snapshot.text) {
      return snapshot.range;
    }
  }

  function selectionAnchor(range) {
    if (!range || !document.body?.contains(range.commonAncestorContainer) || range.toString().length > 6000) return;
    const { text, start, end } = indexText(range);
    if (start == null || end - start > 6000 || !text.slice(start, end).trim()) return;
    return {
      start, quote: text.slice(start, end),
      before: text.slice(Math.max(0, start - contextLength), start),
      after: text.slice(end, end + contextLength)
    };
  }

  function hideSelectionControl() {
    if (selectionControl) selectionControl.button.hidden = true;
  }

  async function saveSelectedRange(range) {
    if (paused) return { saved: false };
    const anchor = selectionAnchor(range);
    if (!anchor) return { missingSelection: true };
    const pageKey = key;
    const result = await chrome.runtime.sendMessage({ action: "save-highlight", key: pageKey, anchor });
    if (!result?.count) throw new Error(result?.error);
    if (key === pageKey) {
      const current = selectedRange();
      if (current?.compareBoundaryPoints(Range.START_TO_START, range) === 0 &&
          current.compareBoundaryPoints(Range.END_TO_END, range) === 0) {
        hasValidSelection = false;
        window.getSelection().removeAllRanges();
        hideSelectionControl();
      }
    }
    return { saved: true };
  }

  function setHighlightMode(active) {
    if (highlightMode === active) return;
    highlightMode = active;
    cancelAnimationFrame(autoHighlightFrame);
    updateSelectionControl();
    chrome.runtime.sendMessage({ action: "highlight-mode-changed", active }).catch(() => {});
  }

  function saveSelectionInMode() {
    if (!highlightMode) return;
    cancelAnimationFrame(autoHighlightFrame);
    autoHighlightFrame = requestAnimationFrame(() => {
      if (!highlightMode || selectionPointer !== undefined) return;
      const range = selectedRange()?.cloneRange();
      if (!range) return;
      const snapshot = panelSelection;
      saveSelectedRange(range).then(result => {
        if (result.saved && panelSelection === snapshot) panelSelection = undefined;
      }).catch(() => {
        chrome.runtime.sendMessage({ action: "highlight-save-failed" }).catch(() => {});
      });
    });
  }

  function createSelectionControl() {
    const host = document.createElement("div");
    host.style.cssText = "all:initial!important;position:fixed!important;z-index:2147483647!important;" +
      "display:block!important;pointer-events:none!important";
    const root = host.attachShadow({ mode: "closed" });
    const style = new CSSStyleSheet();
    style.replaceSync(`
      button {
        box-sizing: border-box; display: grid; place-items: center;
        width: ${buttonSize}px; height: ${buttonSize}px; padding: 0; border: 1px solid #51435e;
        border-radius: 10px; color: #ffe36b; background: #2c2334;
        box-shadow: 0 2px 8px #21132e47; pointer-events: auto; cursor: pointer;
      }
      button[hidden] { display: none; }
      button:enabled:hover { background: #46374f; }
      button:disabled { cursor: wait; opacity: .75; }
      button:focus-visible { outline: 2px solid #785795; outline-offset: 2px; }
      svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 1.7;
        stroke-linecap: round; stroke-linejoin: round; pointer-events: none; }
    `);
    root.adoptedStyleSheets = [style];

    const label = t("Färgmarkera vald text");
    const button = iconButton(label, penIcon);
    button.className = "selection-pen";
    button.hidden = true;
    button.addEventListener("pointerdown", event => event.preventDefault());
    button.addEventListener("click", async event => {
      event.stopPropagation();
      if (!event.isTrusted || button.disabled) return;
      const snapshot = panelSelection;
      const range = rangeForHighlight(snapshot);
      button.disabled = true;
      try {
        const result = await saveSelectedRange(range);
        if (panelSelection === snapshot && result.saved) panelSelection = undefined;
        if (result.missingSelection) {
          hasValidSelection = false;
          hideSelectionControl();
        }
        button.title = label;
      } catch {
        button.title = t("Det gick inte att spara markeringen. Försök igen.");
      } finally {
        button.disabled = false;
        updateSelectionControl();
      }
    });

    root.append(button);
    document.documentElement.append(host);
    return { host, button };
  }

  function positionSelectionControl(range) {
    const { clientWidth: width, clientHeight: height } = document.documentElement;
    const rects = Array.from(range.getClientRects()).filter(rect =>
      rect.width && rect.height && rect.right > 0 && rect.left < width && rect.bottom > 0 && rect.top < height);
    if (!rects.length) {
      hideSelectionControl();
      return;
    }

    const first = rects[0];
    const last = rects.at(-1);
    const margin = 5;
    const gap = 7;
    const leftOfSelection = first.left - buttonSize - gap;
    let left = leftOfSelection;
    let top = first.top + (first.height - buttonSize) / 2;
    if (leftOfSelection < margin) {
      left = last.left;
      top = last.bottom + gap;
      if (top + buttonSize > height - margin) {
        left = first.left;
        top = first.top - gap - buttonSize;
        if (top < margin) {
          left = last.right + gap;
          top = last.top + (last.height - buttonSize) / 2;
        }
      }
    }

    selectionControl ??= createSelectionControl();
    const { host, button } = selectionControl;
    if (!host.isConnected) document.documentElement.append(host);
    host.style.setProperty("left", Math.max(margin, Math.min(left, width - buttonSize - margin)) + "px", "important");
    host.style.setProperty("top", Math.max(margin, Math.min(top, height - buttonSize - margin)) + "px", "important");
    button.hidden = false;
  }

  function updateSelectionControl() {
    cancelAnimationFrame(selectionFrame);
    if (paused || !selectionPenEnabled || highlightMode || !hasValidSelection || !selectedRange() || selectionPointer !== undefined) {
      hideSelectionControl();
      return;
    }
    selectionFrame = requestAnimationFrame(() => {
      const range = selectedRange();
      if (range) positionSelectionControl(range);
      else hideSelectionControl();
    });
  }


  function findStart(text, mark) {
    const { quote, before, after, start } = mark;
    function hasContext(position) {
      return text.slice(Math.max(0, position - before.length), position) === before &&
        text.startsWith(after, position + quote.length);
    }
    if (text.startsWith(quote, start) && hasContext(start)) return start;
    const first = text.indexOf(quote);
    if (first === -1) return -1;
    const next = text.indexOf(quote, first + 1);
    if (next === -1) return first;
    let contextualMatch = -1;
    for (let i = first; i !== -1; i = text.indexOf(quote, i + 1)) {
      if (!hasContext(i)) continue;
      if (contextualMatch !== -1) return -1;
      contextualMatch = i;
    }
    return contextualMatch;
  }

  function nodeAt(nodes, position) {
    let low = 0, high = nodes.length;
    while (low < high) {
      const mid = (low + high) >>> 1;
      if (nodes[mid].start <= position) low = mid + 1;
      else high = mid;
    }
    return nodes[low - 1];
  }

  function render() {
    rendered = new Map();
    const registry = CSS.highlights;
    for (const { name } of Object.values(palette)) registry.delete(name);
    registry.delete(noteHighlight);
    if (!marks.length || !document.body) return;

    const { nodes, text } = indexText();
    const highlights = new Map();
    const notes = new Highlight();
    for (const mark of marks) {
      const start = findStart(text, mark);
      if (start < 0) continue;
      const end = start + mark.quote.length;
      const first = nodeAt(nodes, start);
      const last = nodeAt(nodes, end - 1);
      const range = new Range();
      range.setStart(first.node, start - first.start);
      range.setEnd(last.node, end - last.start);
      const name = palette[markColor(mark)].name;
      if (!highlights.has(name)) highlights.set(name, new Highlight());
      highlights.get(name).add(range);
      if (mark.note) notes.add(range);
      rendered.set(range, mark);
    }
    for (const [name, highlight] of highlights) registry.set(name, highlight);
    if (notes.size) registry.set(noteHighlight, notes);
  }

  function jumpToHighlight(anchor) {
    if (!anchor || !document.body) return false;
    if (refreshTimer) {
      clearTimeout(refreshTimer);
      refreshTimer = undefined;
      render();
    }
    const target = [...rendered].find(([, mark]) => sameAnchor(mark, anchor));
    if (!target) return false;

    const [range] = target;
    const rect = Array.from(range.getClientRects()).find(box => box.width && box.height);
    if (!rect) return false;

    const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
    let { top: rectTop, bottom: rectBottom, left: rectLeft, right: rectRight } = rect;

    const start = range.startContainer.parentElement;
    for (let parent = start; parent && parent !== document.scrollingElement; parent = parent.parentElement) {
      const scrollsVertically = parent.scrollHeight > parent.clientHeight;
      const scrollsHorizontally = parent.scrollWidth > parent.clientWidth;
      if (!scrollsVertically && !scrollsHorizontally) continue;
      const { overflowY, overflowX, direction } = getComputedStyle(parent);
      const moveY = scrollsVertically && /^(auto|scroll|hidden|overlay)$/.test(overflowY);
      const moveX = scrollsHorizontally && /^(auto|scroll|hidden|overlay)$/.test(overflowX);
      if (!moveY && !moveX) continue;

      const box = parent.getBoundingClientRect();
      const top = box.top + parent.clientTop;
      const left = box.left + parent.clientLeft;
      const outsideY = rectTop < top || rectBottom > top + parent.clientHeight;
      const outsideX = rectLeft < left || rectRight > left + parent.clientWidth;
      const previousTop = parent.scrollTop;
      const previousLeft = parent.scrollLeft;
      const maxLeft = parent.scrollWidth - parent.clientWidth;
      const nextTop = moveY && outsideY ? Math.max(0, Math.min(parent.scrollHeight - parent.clientHeight,
        previousTop + (rectTop + rectBottom - parent.clientHeight) / 2 - top)) : previousTop;
      const nextLeft = moveX && outsideX ? Math.max(direction === "rtl" ? -maxLeft : 0,
        Math.min(direction === "rtl" ? 0 : maxLeft, previousLeft + rectLeft - left)) : previousLeft;
      if (nextTop === previousTop && nextLeft === previousLeft) continue;

      // Project the range after nested scrolling so the viewport can animate at the same time.
      rectTop -= nextTop - previousTop;
      rectBottom -= nextTop - previousTop;
      rectLeft -= nextLeft - previousLeft;
      rectRight -= nextLeft - previousLeft;
      parent.scrollTo({ top: nextTop, left: nextLeft, behavior });
    }
    window.scrollBy({
      top: (rectTop + rectBottom - document.documentElement.clientHeight) / 2,
      left: rectLeft < 0 || rectRight > document.documentElement.clientWidth ? rectLeft : 0,
      behavior
    });
    return true;
  }

  function hideRemoveControl() {
    clearTimeout(dismissTimer);
    dismissTimer = undefined;
    hoveredMark = null;
    if (removeControl) {
      removeControl.controls.classList.remove("active");
      removeControl.controls.inert = true;
      removeControl.showView();
    }
  }

  function keepRemoveControl() {
    clearTimeout(dismissTimer);
    dismissTimer = undefined;
  }

  function scheduleDismiss() {
    if (hoveredMark && !removeControl.pinned && dismissTimer === undefined) {
      dismissTimer = setTimeout(hideRemoveControl, 350);
    }
  }

  async function deleteHighlight(anchor, page) {
    const result = await chrome.runtime.sendMessage({ action: "remove-highlight", page, anchor });
    if (!result || result.error) throw new Error(result?.error);
  }

  function createRemoveControl() {
    const host = document.createElement("div");
    host.style.cssText = "all:initial!important;position:fixed!important;z-index:2147483647!important;" +
      "display:block!important;pointer-events:none!important";
    const root = host.attachShadow({ mode: "closed" });
    const styles = new CSSStyleSheet();
    styles.replaceSync(`
      .controls {
        opacity: 0; visibility: hidden;
        transition: opacity 140ms ease, visibility 0s linear 140ms;
      }
      .controls.active { opacity: 1; visibility: visible; transition-delay: 0s; }
      button {
        box-sizing: border-box; display: grid; place-items: center;
        width: ${buttonSize}px; height: ${buttonSize}px; padding: 0; border: 0;
        color: inherit; background: transparent; border-radius: 4px; cursor: pointer;
      }
      [hidden] { display: none !important; }
      .active .bubble { pointer-events: auto; }
      button:hover { background: var(--note-hover); }
      button:active { background: var(--note-pressed); }
      button:focus-visible { outline: 2px solid var(--note-focus); outline-offset: -2px; }
      svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 1.7;
        stroke-linecap: round; stroke-linejoin: round; pointer-events: none; }
      .bubble {
        --note-max-width: min(414px, calc(100vw - 16px));
        --note-action-space: 32px;
        color-scheme: light dark;
        --note-surface: light-dark(#fff, #292929);
        --note-text: light-dark(#242424, #fff);
        --note-stroke: light-dark(#d1d1d1, #666);
        --note-placeholder: light-dark(#616161, #adadad);
        --note-hover: light-dark(#f5f5f5, #3d3d3d);
        --note-pressed: light-dark(#e0e0e0, #333);
        --note-focus: light-dark(#0f6cbd, #62abf5);
        --note-link: light-dark(#115ea3, #62abf5);
        --note-brand: light-dark(#0f6cbd, #115ea3);
        --note-brand-hover: light-dark(#115ea3, #0f6cbd);
        --note-brand-pressed: light-dark(#0c3b5e, #0f548c);
        --note-shadow: 0 0 2px light-dark(#0000001f, #0000003d),
          0 8px 16px light-dark(#00000024, #00000047);
        position: relative; display: flex; flex-direction: column; box-sizing: border-box;
        width: max-content; min-width: min(148px, calc(100vw - 16px));
        max-width: var(--note-max-width); max-height: var(--bubble-height);
        padding: 8px; border: 1px solid var(--note-stroke); border-radius: 8px;
        color: var(--note-text); background: var(--note-surface); box-shadow: var(--note-shadow);
        font: 14px/20px "Segoe UI", system-ui, sans-serif;
      }
      .bubble::after {
        content: ""; position: absolute; left: var(--arrow-x); bottom: -5px; width: 8px; height: 8px;
        transform: translateX(-50%) rotate(45deg); background: var(--note-surface);
        border-right: 1px solid var(--note-stroke); border-bottom: 1px solid var(--note-stroke);
      }
      .bubble.below::after {
        top: -5px; bottom: auto; border: 0;
        border-top: 1px solid var(--note-stroke); border-left: 1px solid var(--note-stroke);
      }
      #preview, .note-measure, textarea {
        box-sizing: border-box; min-height: 0; padding: 1px 4px 5px;
        white-space: pre-wrap; overflow-wrap: anywhere;
      }
      #preview { max-height: calc(${noteLineLimit}lh + 6px); overflow: auto; overscroll-behavior: contain; }
      .note-measure {
        position: absolute; top: 0; left: 0; visibility: hidden; pointer-events: none;
        width: max(1px, calc(var(--note-max-width) - 18px - var(--note-action-space)));
      }
      .note-line { min-height: 1lh; }
      #preview a { color: var(--note-link); text-decoration: underline; }
      .note-actions {
        display: flex; gap: 3px; justify-content: center; flex: none;
      }
      .note-actions button { flex: 1; min-width: 0; height: 24px; }
      .bubble:not(.no-note, .editing) {
        min-width: min(180px, calc(100vw - 16px));
        min-height: min(70px, var(--bubble-height)); padding-right: calc(8px + var(--note-action-space));
      }
      .bubble:not(.no-note) .note-actions {
        position: absolute; top: 6px; right: 6px; flex-direction: column;
        opacity: 0; transform: translateX(3px); visibility: hidden; pointer-events: none;
        transition: opacity 140ms ease, transform 140ms ease, visibility 0s linear 140ms;
      }
      .bubble:not(.no-note) .note-actions.revealed {
        opacity: 1; transform: none; visibility: visible; pointer-events: auto; transition-delay: 0s;
      }
      .bubble:not(.no-note) .note-actions button { flex: none; width: 26px; }
      .bubble.no-note { min-width: 0; padding: 4px; }
      .color-toggle::before, .swatch::before {
        content: ""; width: 14px; height: 14px; border-radius: 50%; background: var(--swatch);
      }
      .color-toggle[aria-expanded="true"] { background: var(--note-hover); }
      .colors { display: flex; flex-wrap: wrap; justify-content: center; gap: 3px; margin-bottom: 4px; flex: none; }
      .bubble:not(.below) :is(#preview, textarea) { padding: 5px 4px 1px; }
      .swatch[aria-pressed="true"]::before { outline: 1px solid var(--note-text); outline-offset: 2px; }
      .bubble.editing {
        --edit-action-size: 26px;
        width: var(--edit-width); height: var(--edit-height);
        min-height: min(calc(3 * var(--edit-action-size) + 8px), var(--bubble-height));
      }
      form { flex: 1; min-height: 0; padding-right: var(--note-action-space); }
      textarea {
        display: block; width: 100%; height: 100%; resize: none;
        color: inherit; background: transparent; border: 0;
        font: inherit; overscroll-behavior: contain;
      }
      textarea::placeholder { color: var(--note-placeholder); opacity: 1; }
      textarea:focus { outline: none; }
      .edit-actions { position: absolute; top: 2px; right: 6px; display: flex; flex-direction: column; gap: 2px; }
      .edit-actions > button { width: var(--edit-action-size); height: var(--edit-action-size); flex: none; }
      .edit-actions .colors {
        position: absolute; right: calc(100% + 4px); top: 0; z-index: 1;
        box-sizing: border-box; width: min(144px, calc(var(--edit-width) - 54px));
        margin: 0; padding: 3px; background: var(--note-surface);
        border: 1px solid var(--note-stroke); border-radius: 4px; box-shadow: var(--note-shadow);
      }
      .edit-actions .colors button { width: 24px; height: 24px; }
      .edit-actions .save { background: var(--note-brand); color: #fff; }
      .edit-actions .save:hover { background: var(--note-brand-hover); }
      .edit-actions .save:active { background: var(--note-brand-pressed); }
      .edit-actions .save:focus-visible { outline-color: #fff; }
      .status {
        position: absolute; inset: 4px 4px auto; z-index: 2; pointer-events: none;
        padding: 4px 7px; border-radius: 4px; overflow-wrap: anywhere;
        background: light-dark(#fff0b5, #694900); color: light-dark(#392800, #fff5cf);
        font-size: 12px; line-height: 16px;
      }
      .status:empty { padding: 0; background: transparent; }
      .bubble.editing .status { right: calc(8px + var(--note-action-space)); }
      .status:not(:empty) { animation: note-notice-in 140ms ease-out; }
      @keyframes note-notice-in {
        from { opacity: 0; transform: translateY(-5px); }
        to { opacity: 1; transform: none; }
      }
      @media (forced-colors: active) {
        textarea:focus, button:focus-visible { outline: 2px solid Highlight; }
      }
      @media (prefers-reduced-motion: reduce) {
        .controls, .bubble:not(.no-note) .note-actions { transition: none; }
        .status:not(:empty) { animation: none; }
      }
    `);
    root.adoptedStyleSheets = [styles];
    const controls = document.createElement("div");
    controls.className = "controls";
    controls.inert = true;
    let pointerInside = false;
    controls.addEventListener("pointerenter", () => {
      pointerInside = true;
      keepRemoveControl();
      syncActions();
    });
    controls.addEventListener("pointerleave", () => {
      pointerInside = false;
      syncActions();
      scheduleDismiss();
    });
    controls.addEventListener("focusin", () => {
      keepRemoveControl();
      syncActions(true);
    });
    controls.addEventListener("focusout", event => {
      if (!controls.contains(event.relatedTarget)) {
        syncActions(false);
        scheduleDismiss();
      }
    });

    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.setAttribute("role", "group");
    const preview = document.createElement("div");
    preview.id = "preview";
    const measure = document.createElement("div");
    measure.className = "note-measure";
    measure.setAttribute("aria-hidden", "true");
    const actions = document.createElement("div");
    actions.className = "note-actions";

    const colorToggle = document.createElement("button");
    colorToggle.type = "button";
    colorToggle.className = "color-toggle";
    colorToggle.setAttribute("aria-controls", "note-colors");
    const colors = createColorSwatches(color => {
      if (!editing || saving) return;
      draftColor = color;
      updateColorButton(color);
      togglePalette(false);
      colorToggle.focus({ preventScroll: true });
    });
    colors.id = "note-colors";

    const edit = iconButton(t("Redigera kommentar"), editIcon);
    edit.className = "edit";
    edit.addEventListener("click", event => {
      event.stopPropagation();
      if (!event.isTrusted || !hoveredMark || saving) return;
      note.value = hoveredMark.note ?? "";
      setEditing(true);
      acceptedNote = note.value;
      acceptedLines = countNoteLines(acceptedNote);
      if (acceptedLines > noteLineLimit) showNoteStatus(t("Befintlig kommentar är längre än tio rader."));
      fitNoteEditor();
      note.focus({ preventScroll: true });
    });

    const editor = document.createElement("form");
    const note = document.createElement("textarea");
    note.rows = 3;
    note.maxLength = 2000;
    note.placeholder = t("Skriv en kommentar…");
    note.setAttribute("aria-label", t("Kommentar"));
    const editActions = document.createElement("div");
    editActions.className = "edit-actions";
    const cancel = iconButton(t("Avbryt"), closeIcon);
    const save = iconButton(t("Spara"), "M5 12l4 4L19 6");
    save.type = "submit";
    save.className = "save";
    editActions.append(save, cancel, colorToggle, colors);
    editor.append(note, editActions);

    const status = document.createElement("div");
    status.className = "status";
    status.setAttribute("role", "status");
    let noticeTimer;
    let editing = false;
    let draftColor;
    let acceptedNote;
    let acceptedLines;
    let editSelection;
    let saving = false;
    const control = { host, controls, bubble, pinned: false, refresh, showView() {
      pointerInside = false;
      setEditing(false);
    } };

    function countNoteLines(value) {
      noteMarkdown.render(measure, value);
      const style = getComputedStyle(measure);
      return Math.round((measure.scrollHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)) /
        parseFloat(style.lineHeight));
    }

    function showNoteStatus(message = "") {
      clearTimeout(noticeTimer);
      status.textContent = message;
      if (message) noticeTimer = setTimeout(() => { status.textContent = ""; }, 3000);
    }

    function fitNoteEditor() {
      if (note.scrollHeight <= note.clientHeight) return;
      const height = bubble.offsetHeight;
      const frameHeight = height - note.offsetHeight;
      note.style.overflowY = "hidden";
      const fitHeight = note.scrollHeight + frameHeight;
      note.style.removeProperty("overflow-y");
      if (fitHeight > height) {
        bubble.style.setProperty("--edit-height", fitHeight + "px");
        positionMarkControl(control, control.rect);
      }
    }

    function enforceNoteLimit() {
      if (note.value === acceptedNote) return;
      const lines = countNoteLines(note.value);
      if (lines > noteLineLimit && lines > acceptedLines) {
        note.value = acceptedNote;
        if (editSelection) note.setSelectionRange(...editSelection);
        showNoteStatus(t("Kommentaren får vara högst tio rader."));
        return;
      }
      acceptedNote = note.value;
      acceptedLines = lines;
      fitNoteEditor();
      showNoteStatus();
    }

    note.addEventListener("beforeinput", event => {
      if (event.isComposing) return;
      const start = note.selectionStart;
      const end = note.selectionEnd;
      editSelection = [start, end, note.selectionDirection];
      if (!event.cancelable || !["insertLineBreak", "insertParagraph"].includes(event.inputType)) return;
      const next = note.value.slice(0, start) + "\n" + note.value.slice(end);
      const lines = countNoteLines(next);
      if (lines > noteLineLimit && lines > acceptedLines) {
        event.preventDefault();
        showNoteStatus(t("Kommentaren får vara högst tio rader."));
      }
    });
    note.addEventListener("input", event => {
      if (!event.isComposing) enforceNoteLimit();
    });
    note.addEventListener("compositionend", enforceNoteLimit);

    function syncActions(focused = Boolean(root.activeElement)) {
      const revealed = !controls.inert && (pointerInside || focused || control.pinned);
      actions.classList.toggle("revealed", revealed);
    }

    function updateColorButton(color) {
      const { label, swatch } = palette[color];
      const colorLabel = t("Byt markeringsfärg · {0}", t(label));
      colorToggle.title = colorLabel;
      colorToggle.setAttribute("aria-label", colorLabel);
      colorToggle.style.setProperty("--swatch", swatch);
      setActiveColor(colors, color);
    }

    function togglePalette(open) {
      colors.hidden = !open;
      colorToggle.setAttribute("aria-expanded", String(open));
      if (open) colors.querySelector("[aria-pressed='true']")?.focus({ preventScroll: true });
    }

    function refresh(mark) {
      updateColorButton(draftColor ?? markColor(mark));
      noteMarkdown.render(preview, mark.note ?? "");
      const hasNote = Boolean(mark.note);
      preview.hidden = !hasNote || editing;
      const editLabel = hasNote ? t("Redigera kommentar") : t("Lägg till kommentar");
      edit.title = editLabel;
      edit.setAttribute("aria-label", editLabel);
      if (hasNote) edit.setAttribute("aria-describedby", "preview");
      else edit.removeAttribute("aria-describedby");
      bubble.classList.toggle("no-note", !hasNote);
      if (hasNote && trash.nextElementSibling !== edit) actions.insertBefore(trash, edit);
      else if (!hasNote && edit.nextElementSibling !== trash) actions.append(trash);
      bubble.tabIndex = hasNote ? 0 : -1;
      bubble.setAttribute("aria-label", hasNote ? t("Anteckning") : t("Textmarkering"));
      const trashLabel = hasNote ? t("Ta bort markeringen och anteckningen") : t("Ta bort textmarkeringen");
      trash.title = trashLabel;
      trash.setAttribute("aria-label", trashLabel);
    }

    function setEditing(next) {
      draftColor = undefined;
      if (next) {
        let { width, height } = bubble.getBoundingClientRect();
        if (!hoveredMark?.note) {
          width = Math.max(width, 220);
          height = Math.max(height, 120);
        }
        bubble.style.setProperty("--edit-width", width + "px");
        bubble.style.setProperty("--edit-height", height + "px");
      }
      editing = next;
      if (hoveredMark) updateColorButton(markColor(hoveredMark));
      control.pinned = editing;
      if (editing) keepRemoveControl();
      actions.hidden = editing;
      preview.hidden = editing || !hoveredMark?.note;
      editor.hidden = !editing;
      togglePalette(false);
      bubble.classList.toggle("editing", editing);
      showNoteStatus();
      syncActions();
      if (hoveredMark) positionMarkControl(control, control.rect);
    }

    async function saveChanges(changes) {
      if (!hoveredMark || saving) return;
      const anchor = hoveredMark;
      const pageKey = key;
      const isCurrent = () => key === pageKey && sameAnchor(hoveredMark, anchor);
      saving = true;
      try {
        const result = await chrome.runtime.sendMessage({ action: "edit-highlight", key: pageKey, anchor, changes });
        if (!result?.count) throw new Error(result?.error);
        if (!isCurrent()) return;
        closeEditor();
      } catch {
        if (isCurrent()) showNoteStatus(t("Det gick inte att spara. Försök igen."));
      } finally {
        saving = false;
      }
    }

    function closeEditor() {
      setEditing(false);
      edit.focus({ preventScroll: true });
    }

    colorToggle.addEventListener("click", event => {
      if (event.isTrusted && editing && !saving) togglePalette(colors.hidden);
    });
    cancel.addEventListener("click", event => {
      if (event.isTrusted && !saving) closeEditor();
    });
    editor.addEventListener("submit", event => {
      event.preventDefault();
      if (!event.isTrusted) return;
      if (note.value !== (hoveredMark?.note ?? "") && countNoteLines(note.value) > noteLineLimit) {
        showNoteStatus(t("Kommentaren får vara högst tio rader."));
        note.focus({ preventScroll: true });
        return;
      }
      saveChanges({ note: note.value, color: draftColor });
    });
    controls.addEventListener("keydown", event => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      if (saving) return;
      if (editing && !colors.hidden) {
        togglePalette(false);
        colorToggle.focus({ preventScroll: true });
      } else if (editing) closeEditor();
      else hideRemoveControl();
    });

    const trash = iconButton(t("Ta bort markeringen och anteckningen"),
      "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7M14 10v7");
    trash.className = "trash";
    trash.addEventListener("click", async event => {
      event.stopPropagation();
      if (!event.isTrusted || !hoveredMark || removing || saving) return;
      const anchor = hoveredMark;
      removing = true;
      try {
        await deleteHighlight(anchor, location.href.split("#", 1)[0]);
        if (hoveredMark === anchor) hideRemoveControl();
      } catch {
        trash.title = t("Markeringen kunde inte tas bort. Försök igen.");
      } finally {
        removing = false;
      }
    });

    actions.append(edit, trash);
    bubble.append(preview, measure, actions, editor, status);
    controls.append(bubble);
    root.append(controls);
    document.documentElement.append(host);
    setEditing(false);
    return control;
  }


  function highlightAt(x, y) {
    const registry = CSS.highlights;
    let ranges;
    if (registry.highlightsFromPoint) {
      const notes = registry.get(noteHighlight);
      ranges = registry.highlightsFromPoint(x, y).filter(item => item.highlight !== notes).flatMap(item => item.ranges);
    } else {
      const caret = document.caretRangeFromPoint(x, y);
      if (!caret) return;
      ranges = Array.from(rendered.keys()).filter(range =>
        range.isPointInRange(caret.startContainer, caret.startOffset));
    }
    for (const range of ranges) {
      const mark = rendered.get(range);
      if (!mark) continue;
      const line = Array.from(range.getClientRects()).filter(box => y >= box.top && y <= box.bottom);
      if (line.some(box => x >= box.left && x <= box.right)) {
        return {
          mark,
          rect: {
            left: Math.min(...line.map(box => box.left)),
            right: Math.max(...line.map(box => box.right)),
            top: Math.min(...line.map(box => box.top)),
            bottom: Math.max(...line.map(box => box.bottom))
          }
        };
      }
    }
  }

  function positionMarkControl(control, rect) {
    const { host, bubble } = control;
    const { clientWidth: width, clientHeight: height } = document.documentElement;
    const margin = 8;
    const gap = 10;
    const anchorX = (Math.max(0, rect.left) + Math.min(width, rect.right)) / 2;
    const aboveSpace = rect.top - margin - gap;
    const belowSpace = height - rect.bottom - margin - gap;
    bubble.style.setProperty("--bubble-height", Math.max(64, aboveSpace, belowSpace) + "px");
    const { offsetWidth, offsetHeight } = bubble;
    const below = aboveSpace < offsetHeight && belowSpace > aboveSpace;
    const left = Math.max(margin, Math.min(anchorX - offsetWidth / 2, width - offsetWidth - margin));
    const idealTop = below ? rect.bottom + gap : rect.top - gap - offsetHeight;
    const top = Math.max(margin, Math.min(idealTop, height - offsetHeight - margin));
    bubble.classList.toggle("below", below);
    bubble.style.setProperty("--arrow-x", Math.max(12, Math.min(anchorX - left, offsetWidth - 12)) + "px");
    const textY = below ? rect.bottom : rect.top;
    const bubbleY = below ? top : top + offsetHeight;
    const hasGap = below ? bubbleY > textY : bubbleY < textY;
    control.gapEdge = hasGap ? { textY, bubbleY, left, right: left + offsetWidth } : undefined;
    host.style.setProperty("left", left + "px", "important");
    host.style.setProperty("top", top + "px", "important");
  }

  function isInBubbleGap(x, y, control) {
    const { rect, gapEdge } = control;
    if (!gapEdge) return false;
    // The edges of the hover area run from the text corners to the bubble corners.
    const progress = (y - gapEdge.textY) / (gapEdge.bubbleY - gapEdge.textY);
    if (!(progress >= 0 && progress <= 1)) return false;
    const left = rect.left + progress * (gapEdge.left - rect.left);
    const right = rect.right + progress * (gapEdge.right - rect.right);
    return x >= left && x <= right;
  }

  window.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse" || !rendered.size || removing || hasValidSelection) return;
    if (removeControl && event.composedPath().includes(removeControl.host)) {
      cancelAnimationFrame(hoverFrame);
      keepRemoveControl();
      return;
    }
    if (removeControl?.pinned) return;
    cancelAnimationFrame(hoverFrame);
    hoverFrame = requestAnimationFrame(() => {
      if (!event.buttons && hoveredMark && isInBubbleGap(event.clientX, event.clientY, removeControl)) {
        keepRemoveControl();
        return;
      }
      const hit = event.buttons ? null : highlightAt(event.clientX, event.clientY);
      if (!hit) {
        scheduleDismiss();
        return;
      }
      keepRemoveControl();
      removeControl ??= createRemoveControl();
      const { host, controls } = removeControl;
      if (!host.isConnected) document.documentElement.append(host);
      const { rect } = hit;
      if (hoveredMark !== hit.mark) {
        removeControl.refresh(hit.mark);
      } else {
        const previous = removeControl.rect;
        if (previous.left === rect.left && previous.right === rect.right &&
            previous.top === rect.top && previous.bottom === rect.bottom) return;
      }
      hoveredMark = hit.mark;
      removeControl.rect = rect;
      positionMarkControl(removeControl, rect);
      controls.inert = false;
      controls.classList.add("active");
    });
  }, { capture: true, passive: true });
  window.addEventListener("pointerout", event => {
    if (event.pointerType === "mouse" && !event.relatedTarget) {
      cancelAnimationFrame(hoverFrame);
      scheduleDismiss();
    }
  }, { passive: true });
  window.addEventListener("scroll", () => {
    if (!removeControl?.pinned) hideRemoveControl();
    updateSelectionControl();
  }, { capture: true, passive: true });
  window.addEventListener("resize", () => {
    hideRemoveControl();
    updateSelectionControl();
  });

  const observer = new MutationObserver(() => {
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => {
      refreshTimer = undefined;
      render();
    }, 150);
  });

  function setMarks(next) {
    cancelAnimationFrame(hoverFrame);
    marks = next ?? [];
    const current = hoveredMark && marks.find(mark => sameAnchor(mark, hoveredMark));
    if (current) {
      hoveredMark = current;
      removeControl.refresh(current);
      positionMarkControl(removeControl, removeControl.rect);
    } else {
      hideRemoveControl();
    }
    observer.disconnect();
    clearTimeout(refreshTimer);
    refreshTimer = undefined;
    render();
    if (marks.length) observer.observe(document.documentElement, { childList: true, characterData: true, subtree: true });
  }

  async function loadPage(force = false) {
    const nextKey = "highlights:" + location.href.split("#", 1)[0];
    if (nextKey === key && force !== true) return;
    key = nextKey;
    setHighlightMode(false);
    hasValidSelection = false;
    panelSelection = undefined;
    updateSelectionControl();
    const version = ++revision;
    setMarks([]);
    const stored = await chrome.storage.local.get([nextKey, pauseKey]);
    if (version !== revision) return;
    paused = stored[pauseKey] === true;
    setMarks(paused ? [] : stored[nextKey]);
    checkSelection();
    updateSelectionControl();
  }

  document.addEventListener("selectionchange", () => {
    checkSelection();
    updateSelectionControl();
  });
  window.addEventListener("blur", () => {
    checkSelection();
    selectionPointer = undefined;
    cancelAnimationFrame(selectionFrame);
    hideSelectionControl();
  });
  window.addEventListener("focus", () => {
    if (!selectedRange()) panelSelection = undefined;
    checkSelection();
    updateSelectionControl();
  });
  window.addEventListener("pointerdown", event => {
    const path = event.composedPath();
    if (selectionControl && path.includes(selectionControl.host)) return;
    if (removeControl && path.includes(removeControl.host)) return;
    if (hoveredMark) hideRemoveControl();
    hasValidSelection = false;
    panelSelection = undefined;
    if (event.button === 0) selectionPointer = event.pointerId;
    updateSelectionControl();
  }, true);
  function finishSelectionGesture(event) {
    if (selectionPointer !== event.pointerId) return;
    selectionPointer = undefined;
    checkSelection();
    updateSelectionControl();
    if (event.isTrusted && event.type === "pointerup") saveSelectionInMode();
  }
  window.addEventListener("pointerup", finishSelectionGesture, true);
  window.addEventListener("pointercancel", finishSelectionGesture, true);
  window.addEventListener("contextmenu", event => {
    if (!event.isTrusted || !highlightMode) return;
    event.preventDefault();
    event.stopPropagation();
    setHighlightMode(false);
  }, true);
  window.addEventListener("keydown", event => {
    if (event.isTrusted && event.key === "Escape") setHighlightMode(false);
    if (event.key === "Escape" || (!event.shiftKey && /^(?:Arrow|Home$|End$|Page)/.test(event.key))) {
      hasValidSelection = false;
      panelSelection = undefined;
      updateSelectionControl();
    }
  }, true);
  window.addEventListener("keyup", event => {
    if (event.isTrusted && (event.key === "Shift" ||
        ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "a"))) saveSelectionInMode();
  }, true);

  chrome.runtime.onMessage.addListener((message, sender, reply) => {
    if (sender.url !== chrome.runtime.getURL("sidepanel.html") ||
        key !== "highlights:" + message.page ||
        message.page !== location.href.split("#", 1)[0]) return;
    if (message.action === "highlight-mode-status") {
      reply({ active: highlightMode });
      return;
    }
    if (message.action === "jump-to-highlight") {
      reply({ found: jumpToHighlight(message.anchor) });
      return;
    }
    if (message.action !== "highlight-selection") return;
    if (paused) {
      reply({ active: false });
      return;
    }
    if (highlightMode) {
      setHighlightMode(false);
      reply({ active: false });
      return;
    }
    const snapshot = panelSelection;
    const range = rangeForHighlight(snapshot);
    saveSelectedRange(range).then(result => {
      if (panelSelection === snapshot && result.saved) panelSelection = undefined;
      if (result.missingSelection) setHighlightMode(true);
      reply({ ...result, active: highlightMode });
    }).catch(() => reply({ saved: false }));
    return true;
  });

  let selectionPenChanged = false;
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    if (changes.selectionPenEnabled) {
      selectionPenChanged = true;
      selectionPenEnabled = changes.selectionPenEnabled.newValue === true;
      updateSelectionControl();
    }
    if (Object.hasOwn(changes, pauseKey)) {
      paused = changes[pauseKey].newValue === true;
      loadPage(true);
      return;
    }
    if (paused || !Object.hasOwn(changes, key)) return;
    revision++;
    setMarks(changes[key].newValue);
  });
  chrome.storage.local.get("selectionPenEnabled").then(stored => {
    if (selectionPenChanged) return;
    selectionPenEnabled = stored.selectionPenEnabled === true;
    updateSelectionControl();
  }).catch(() => {});
  window.navigation?.addEventListener("currententrychange", loadPage);
  loadPage();
  checkSelection();
  updateSelectionControl();
})();
