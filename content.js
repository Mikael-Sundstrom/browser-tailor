(() => {
  if (globalThis.hideElementLoaded || !["http:", "https:"].includes(location.protocol)) return;
  globalThis.hideElementLoaded = true;
  const t = tailorI18n.text;

  const key = "rules:" + location.origin;
  const customKey = "custom-css:" + location.hostname;
  const pauseKey = "paused-host:" + location.hostname;
  let paused = true;
  let stopPicking;

  function watchStyles(keys, action, empty, readStyles) {
    let applied = empty;
    let pending = Promise.resolve();
    const updates = {};
    let stored;

    function apply(next) {
      pending = pending.then(async () => {
        if (next === applied || (!next.length && !applied.length)) return;
        const result = await chrome.runtime.sendMessage({ action, previous: applied, next });
        if (!result) return;
        if (result.error) throw new Error(result.error);
        applied = next;
      }).catch(error => console.warn("Browser Tailor CSS:", error.message));
    }

    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== "local") return;
      const changed = keys.filter(key => Object.hasOwn(changes, key));
      if (!changed.length) return;
      for (const key of changed) updates[key] = changes[key].newValue;
      if (stored) apply(readStyles({ ...stored, ...updates }));
    });
    chrome.storage.local.get(keys).then(settings => {
      stored = settings;
      apply(readStyles({ ...stored, ...updates }));
    });
  }

  // Save only the structure of the selection, without text, IDs or attributes.
  function selectorFor(element) {
    if (!document.body?.contains(element) || element === document.body) return null;
    const parts = [];
    for (let node = element; node !== document.body; node = node.parentElement) {
      let position = 1;
      for (let sibling = node.previousElementSibling; sibling; sibling = sibling.previousElementSibling) {
        if (sibling.localName === node.localName && sibling.namespaceURI === node.namespaceURI) position++;
      }
      parts.unshift(CSS.escape(node.localName) + ":nth-of-type(" + position + ")");
    }
    return "html > body > " + parts.join(" > ");
  }

  function notifyPickerChange() {
    chrome.runtime.sendMessage({ action: "picker-changed" }).catch(() => {});
  }

  function cancelPicker() {
    if (!stopPicking) return;
    stopPicking();
    notifyPickerChange();
  }

  window.addEventListener("contextmenu", event => {
    if (!event.isTrusted || !stopPicking) return;
    event.preventDefault();
    event.stopPropagation();
    cancelPicker();
  }, true);
  window.addEventListener("pagehide", cancelPicker);

  function startPicker() {
    const instructions = t("Klicka för att dölja · Högerklick eller Esc avslutar");
    const overlay = document.createElement("div");
    overlay.style.cssText = "all:initial!important;position:fixed!important;inset:0!important;" +
      "z-index:2147483647!important;display:block!important;cursor:crosshair!important;" +
      "pointer-events:auto!important";
    const shadow = overlay.attachShadow({ mode: "closed" });
    const outline = document.createElement("div");
    outline.style.cssText = "position:fixed;box-sizing:border-box;border:3px solid #2563eb;" +
      "background:#2563eb20;pointer-events:none;display:none";
    const notice = document.createElement("div");
    notice.textContent = instructions;
    notice.style.cssText = "position:fixed;right:16px;bottom:16px;padding:10px 14px;" +
      "border-radius:8px;background:#172554;color:white;font:14px system-ui;pointer-events:none";
    shadow.append(outline, notice);
    document.documentElement.append(overlay);

    function elementAt(event) {
      // Hit testing in the top document returns the iframe itself.
      overlay.style.setProperty("pointer-events", "none", "important");
      const element = document.elementFromPoint(event.clientX, event.clientY);
      overlay.style.setProperty("pointer-events", "auto", "important");
      return element;
    }

    overlay.addEventListener("pointermove", event => {
      const element = elementAt(event);
      const rect = element?.getBoundingClientRect();
      outline.style.display = rect && element !== document.body &&
        element !== document.documentElement ? "block" : "none";
      if (rect) Object.assign(outline.style, {
        top: rect.top + "px", left: rect.left + "px",
        width: rect.width + "px", height: rect.height + "px"
      });
    });

    overlay.addEventListener("click", async event => {
      if (!event.isTrusted) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const element = elementAt(event);
      const selector = element && selectorFor(element);
      if (!selector) return;
      outline.style.display = "none";
      try {
        const result = await chrome.runtime.sendMessage({ action: "hide", selector });
        if (result?.error) throw new Error(result.error);
        notice.textContent = instructions;
      } catch {
        notice.textContent = t("Det gick inte att dölja elementet. Försök igen.");
      }
    });

    function cancel(event) {
      if (event.key !== "Escape") return;
      event.stopImmediatePropagation();
      cancelPicker();
    }

    stopPicking = () => {
      overlay.remove();
      window.removeEventListener("keydown", cancel, true);
      stopPicking = null;
    };
    window.addEventListener("keydown", cancel, true);
  }

  chrome.runtime.onMessage.addListener((message, sender, reply) => {
    if (message.origin !== location.origin) return;
    if (message.action === "toggle-picker") {
      tailorI18n.ready.then(() => {
        if (stopPicking) stopPicking();
        else if (!paused) startPicker();
        notifyPickerChange();
        reply({ active: Boolean(stopPicking) });
      });
      return true;
    }
    if (message.action === "picker-status") {
      reply({ active: Boolean(stopPicking) });
    }
  });

  watchStyles([key, pauseKey], "sync-css", [], stored => {
    paused = stored[pauseKey] === true;
    if (paused) cancelPicker();
    return paused ? [] : stored[key] ?? [];
  });
  watchStyles(["global-css", customKey, pauseKey], "sync-custom-css", [], stored =>
    stored[pauseKey] === true ? ["", ""] : [stored["global-css"] ?? "", stored[customKey] ?? ""]);
  const scriptKey = "custom-js:" + location.hostname;
  chrome.storage.local.get(["global-js", scriptKey, pauseKey]).then(stored => {
    if (stored[pauseKey] !== true && (stored["global-js"] || stored[scriptKey])) return chrome.runtime.sendMessage({ action: "run-custom-js" });
  }).catch(error => console.warn("Browser Tailor JavaScript:", error.message));
})();
