importScripts("i18n.js");

const t = tailorI18n.text;
function updateToolbarTitle() {
  const title = tailorI18n.language === "sv" ? "Öppna Browser Tailor" : "Open Browser Tailor";
  chrome.action.setTitle({ title }).catch(() => {});
}
tailorI18n.ready.then(updateToolbarTitle);
tailorI18n.onChange(updateToolbarTitle);

let pendingChange = Promise.resolve();

function configureSidePanel() {
  chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(error => {
    console.error("Browser Tailor could not configure the sidebar.", error);
  });
}

const toolbarThemePage = "toolbar-theme.html";
const toolbarThemeUrl = chrome.runtime.getURL(toolbarThemePage);
const sidePanelUrl = chrome.runtime.getURL("sidepanel.html");
let openingToolbarThemePage;
let pendingToolbarIcon = Promise.resolve();

function watchToolbarTheme() {
  if (!chrome.offscreen?.createDocument || openingToolbarThemePage) return;
  openingToolbarThemePage = (async () => {
    const contexts = await chrome.runtime.getContexts({
      contextTypes: ["OFFSCREEN_DOCUMENT"],
      documentUrls: [toolbarThemeUrl]
    });
    if (contexts.length) return;

    await chrome.offscreen.createDocument({
      url: toolbarThemePage,
      reasons: ["MATCH_MEDIA"],
      justification: "Keep the toolbar icon legible in light and dark mode."
    });
  })().catch(error => {
    console.error("Browser Tailor could not detect the toolbar color scheme.", error);
  }).finally(() => {
    openingToolbarThemePage = undefined;
  });
}

function initializeExtension() {
  configureSidePanel();
  watchToolbarTheme();
}

chrome.runtime.onInstalled.addListener(initializeExtension);
chrome.runtime.onStartup.addListener(initializeExtension);

chrome.runtime.onMessage.addListener((message, sender, reply) => {
  if ((sender.url !== toolbarThemeUrl && sender.url !== sidePanelUrl) ||
      message?.action !== "set-toolbar-color-scheme" ||
      typeof message.dark !== "boolean") return;

  if (sender.url === sidePanelUrl) watchToolbarTheme();
  pendingToolbarIcon = pendingToolbarIcon.then(async () => {
    const { toolbarIconMode } = await chrome.storage.local.get("toolbarIconMode");
    const theme = toolbarIconMode === "light" || toolbarIconMode === "dark"
      ? toolbarIconMode
      : (message.dark ? "dark" : "light");
    await chrome.action.setIcon({
      path: {
        16: "icons/toolbar-" + theme + "-16.png",
        32: "icons/toolbar-" + theme + "-32.png"
      }
    });
  }).then(() => reply(true), () => reply(false));
  return true;
});

function queueChange(operation) {
  const change = pendingChange.then(operation);
  pendingChange = change.catch(() => {});
  return change;
}

const undoHistoryLimit = 50;

async function recordChange(stored, key, items, entry) {
  const undoHistory = [...(stored.undoHistory ?? []), { key, ...entry }].slice(-undoHistoryLimit);
  await chrome.storage.local.set({ [key]: items, undoHistory });
}

function changeRules(origin, action, selector) {
  return queueChange(async () => {
    const key = "rules:" + origin;
    const stored = await chrome.storage.local.get([key, "undoHistory"]);
    const rules = stored[key] ?? [];
    const index = rules.indexOf(selector);
    if (action === "hide" && index === -1) {
      rules.push(selector);
      await recordChange(stored, key, rules, { index: rules.length - 1, hadItem: false, hasItem: true, kind: "hide" });
    } else if (action === "remove" && index !== -1) {
      rules.splice(index, 1);
      await recordChange(stored, key, rules, { index, previous: selector, hadItem: true, hasItem: false, kind: "show" });
    }
    return rules.length;
  });
}

function undoLatestChange(page) {
  return queueChange(async () => {
    const ruleKey = "rules:" + page.origin;
    const highlightKey = "highlights:" + page.href;
    const stored = await chrome.storage.local.get([ruleKey, highlightKey, "undoHistory"]);
    const undoHistory = stored.undoHistory ?? [];
    const position = undoHistory.findLastIndex(entry => entry.key === ruleKey || entry.key === highlightKey);
    if (position < 0) return { kind: null };
    const [{ key, index, previous, hadItem, hasItem, kind }] = undoHistory.splice(position, 1);
    const items = stored[key] ?? [];
    items.splice(index, hasItem ? 1 : 0, ...(hadItem ? [previous] : []));
    await chrome.storage.local.set({ [key]: items, undoHistory });
    return { kind };
  });
}

function resetDomain(hostname) {
  return queueChange(async () => {
    const keys = (await chrome.storage.local.getKeys()).filter(key => {
      if (key === "custom-css:" + hostname || key === "custom-js:" + hostname || key === "paused-host:" + hostname) return true;
      const match = /^(?:rules|highlights):(https?:\/\/.+)$/.exec(key);
      if (!match) return false;
      try {
        return new URL(match[1]).hostname === hostname;
      } catch {
        return false;
      }
    });
    if (keys.length) {
      const { undoHistory = [] } = await chrome.storage.local.get("undoHistory");
      const resetKeys = new Set(keys);
      const remaining = undoHistory.filter(entry => !resetKeys.has(entry.key));
      await chrome.storage.local.remove(keys);
      if (remaining.length !== undoHistory.length) await chrome.storage.local.set({ undoHistory: remaining });
    }
  });
}

function sameAnchor(mark, anchor) {
  return mark.start === anchor.start && mark.quote === anchor.quote &&
    mark.before === anchor.before && mark.after === anchor.after;
}

function removeHighlight(page, anchor) {
  const url = new URL(page);
  url.hash = "";
  const key = "highlights:" + url.href;
  return queueChange(async () => {
    const stored = await chrome.storage.local.get([key, "undoHistory"]);
    const marks = stored[key] ?? [];
    const index = marks.findIndex(mark => sameAnchor(mark, anchor));
    if (index < 0) return;
    const [previous] = marks.splice(index, 1);
    await recordChange(stored, key, marks, {
      index, previous, hadItem: true, hasItem: false,
      kind: previous.note ? "remove-commented-mark" : "remove-mark"
    });
  });
}

const highlightColors = ["yellow", "green", "blue", "pink", "purple"];
const accordionSections = ["page-tools-settings", "code-settings", "cookie-settings", "general-settings"];

function saveHighlight(key, anchor, changes, existingOnly = false) {
  return queueChange(async () => {
    const stored = await chrome.storage.local.get([key, "defaultHighlightColor", "undoHistory"]);
    const marks = stored[key] ?? [];
    const index = marks.findIndex(mark => sameAnchor(mark, anchor));
    const previous = marks[index];
    if ((!previous && existingOnly) || (previous && !changes)) return marks.length;

    const { start, quote, before, after } = anchor;
    const defaultColor = highlightColors.includes(stored.defaultHighlightColor) ? stored.defaultHighlightColor : "yellow";
    const mark = previous ? { ...previous } : { start, quote, before, after, color: defaultColor };
    if (highlightColors.includes(changes?.color)) mark.color = changes.color;
    if (typeof changes?.note === "string") {
      const note = changes.note.trim().slice(0, 2000);
      if (note) mark.note = note;
      else delete mark.note;
    }
    if (previous && mark.color === previous.color && mark.note === previous.note) return marks.length;

    const target = previous ? index : marks.length;
    marks[target] = mark;
    const kind = mark.note !== previous?.note ? "comment" : previous ? "mark-edit" : "mark";
    await recordChange(stored, key, marks, { index: target, previous: previous ?? null, hadItem: Boolean(previous), hasItem: true, kind });
    return marks.length;
  });
}

function validBackupSetting(key, value) {
  const isString = item => typeof item === "string";
  const isColorCode = item => isString(item) && /^#[0-9a-f]{6}$/i.test(item);
  switch (key) {
    case "autoAcceptCookies":
    case "selectionPenEnabled":
    case "rememberOpenSections":
    case "showClearCache":
    case "showClearStorage":
      return typeof value === "boolean";
    case "global-css":
    case "global-js":
      return isString(value);
    case "interfaceLanguage":
      return ["auto", "en", "sv"].includes(value);
    case "toolbarIconMode":
      return ["auto", "light", "dark"].includes(value);
    case "cookieConsentMode":
      return ["reject", "necessary", "accept"].includes(value);
    case "defaultHighlightColor":
      return highlightColors.includes(value);
    case "panelSections":
      return Array.isArray(value) && value.every(item => accordionSections.includes(item));
    case "pinnedColors":
      return Array.isArray(value) && value.every(isColorCode);
    case "pickedColors":
      return Array.isArray(value) && value.every(item => isColorCode(item) ||
        (item && isString(item.id) && isColorCode(item.color) &&
          (item.pinned === undefined || typeof item.pinned === "boolean")));
  }
  const delimiter = key.indexOf(":");
  if (delimiter < 0) return false;
  const kind = key.slice(0, delimiter);
  const scope = key.slice(delimiter + 1);
  try {
    if (kind === "paused-host") {
      return typeof value === "boolean" && new URL("https://" + scope).hostname === scope;
    }
    if (kind === "custom-css" || kind === "custom-js") {
      return isString(value) && new URL("https://" + scope).hostname === scope;
    }
    const url = new URL(scope);
    if (!["https:", "http:"].includes(url.protocol)) return false;
    if (kind === "rules") return scope === url.origin && Array.isArray(value) && value.every(isString);
    if (kind === "highlights") {
      return scope === url.href && !url.hash && Array.isArray(value) && value.every(mark =>
        mark && Number.isSafeInteger(mark.start) && mark.start >= 0 &&
        isString(mark.quote) && mark.quote.length > 0 && isString(mark.before) && isString(mark.after) &&
        (mark.color === undefined || highlightColors.includes(mark.color)) &&
        (mark.note === undefined || isString(mark.note)));
    }
  } catch {
    return false;
  }
  return false;
}

function manageBackup(message) {
  return queueChange(async () => {
    if (message.action === "save-panel-settings") {
      const entries = Object.entries(message.settings ?? {});
      if (!entries.length || !entries.every(([key, value]) => !key.includes(":") && validBackupSetting(key, value))) {
        return { error: t("Ogiltiga inställningar.") };
      }
      await chrome.storage.local.set(message.settings);
      return { saved: true };
    }
    if (message.action === "reset-all-settings") {
      await chrome.storage.local.clear();
      return { reset: true };
    }
    if (message.action === "export-settings") {
      const settings = await chrome.storage.local.get(null);
      delete settings.undoHistory;
      return { backup: { format: "OnlineCores", version: 1, settings } };
    }

    const { format, version, settings } = message.backup ?? {};
    if (format !== "OnlineCores" || version !== 1 || !settings || typeof settings !== "object" ||
        Array.isArray(settings) || !Object.entries(settings).every(([key, value]) => validBackupSetting(key, value))) {
      return { error: t("Filen är inte en giltig säkerhetskopia för Browser Tailor.") };
    }

    const previous = await chrome.storage.local.get(null);
    const obsolete = Object.keys(previous).filter(key => !Object.hasOwn(settings, key));
    try {
      await chrome.storage.local.set(settings);
    } catch (error) {
      if (!obsolete.length || !/QUOTA_BYTES/i.test(error.message)) throw error;
      // A valid replacement may fit even when the old and new settings together do not.
      await chrome.storage.local.remove(obsolete);
      try {
        await chrome.storage.local.set(settings);
      } catch (replacementError) {
        await chrome.storage.local.set(previous);
        throw replacementError;
      }
      return { imported: true };
    }
    try {
      if (obsolete.length) await chrome.storage.local.remove(obsolete);
    } catch (error) {
      await chrome.storage.local.set(previous);
      const added = Object.keys(settings).filter(key => !Object.hasOwn(previous, key));
      if (added.length) await chrome.storage.local.remove(added);
      throw error;
    }
    return { imported: true };
  });
}

const colorHistoryLimit = 10;

function changeColorHistory(message) {
  return queueChange(async () => {
    const { pickedColors = [], pinnedColors = [] } = await chrome.storage.local.get(["pickedColors", "pinnedColors"]);
    const colors = pickedColors.map((entry, index) => typeof entry === "string"
      ? { id: "legacy-" + index, color: entry }
      : { id: entry.id, color: entry.color });
    // Older versions kept the pin with its history entry.
    const pinned = new Set([...pinnedColors, ...pickedColors.filter(entry => entry.pinned).map(entry => entry.color)]);

    if (message.action !== "get-picked-colors") {
      if (typeof message.color !== "string" || !/^#[0-9a-f]{6}$/i.test(message.color)) {
        return { error: "Invalid color" };
      }
      const color = message.color.toUpperCase();
      if (message.action === "save-picked-color") {
        colors.unshift({ id: crypto.randomUUID(), color });
        colors.length = Math.min(colors.length, colorHistoryLimit);
      } else {
        if (typeof message.pinned !== "boolean") return { error: "Invalid color pin" };
        if (message.pinned) pinned.add(color);
        else pinned.delete(color);
      }
      await chrome.storage.local.set({ pickedColors: colors, pinnedColors: [...pinned] });
    }
    return { colors, pinned: [...pinned] };
  });
}

function cssFor(rules) {
  return rules.map(selector => selector + " { display: none !important; }").join("\n");
}

async function syncStyles(sender, previous, next) {
  if (previous === next) return;
  const target = { tabId: sender.tab.id, documentIds: [sender.documentId] };
  if (next) await chrome.scripting.insertCSS({ target, css: next, origin: "USER" });
  if (previous) await chrome.scripting.removeCSS({ target, css: previous, origin: "USER" });
}

async function syncCustomStyles(sender, previous, next) {
  if (previous[0] === next[0] && previous[1] === next[1]) return;
  const boundary = previous[0] === next[0] ? 1 : 0;
  const target = { tabId: sender.tab.id, documentIds: [sender.documentId] };
  for (let index = boundary; index < 2; index++) {
    const code = previous[index];
    if (code) await chrome.scripting.removeCSS({ target, css: customSheet(index, code), origin: "USER" });
  }
  for (let index = boundary; index < 2; index++) {
    const code = next[index];
    if (code) await chrome.scripting.insertCSS({ target, css: customSheet(index, code), origin: "USER" });
  }
}

function customSheet(index, code) {
  return (index === 0 ? "/* OnlineCores global CSS */\n" : "/* OnlineCores custom CSS */\n") + code;
}

async function runCustomScript(sender) {
  let api;
  try {
    api = chrome.userScripts;
  } catch {
    return;
  }
  if (!api?.execute || !sender.documentId) return;
  const hostname = new URL(sender.url).hostname;
  const keys = ["global-js", "custom-js:" + hostname];
  const pauseKey = "paused-host:" + hostname;
  const saved = await chrome.storage.local.get([...keys, pauseKey]);
  if (saved[pauseKey] === true) return;
  const js = keys.map(key => saved[key]).filter(code => typeof code === "string" && code.trim()).map(code => ({ code }));
  if (!js.length) return;
  await api.execute({
    target: { tabId: sender.tab.id, documentIds: [sender.documentId] },
    world: "USER_SCRIPT",
    js
  });
}

chrome.runtime.onMessage.addListener((message, sender, reply) => {
  let operation;
  if (sender.url?.split("?", 1)[0] === chrome.runtime.getURL("rules.html")) {
    const origin = new URL(sender.url).searchParams.get("origin");
    if (!origin || !/^https?:\/\//.test(origin)) return;
    if (message.action === "remove-rule" && typeof message.selector === "string") {
      operation = changeRules(origin, "remove", message.selector);
    } else if (message.action === "remove-highlight" && message.anchor &&
        typeof message.page === "string" && message.page.startsWith(origin + "/")) {
      operation = removeHighlight(message.page, message.anchor);
    }
  } else if (sender.url === sidePanelUrl) {
    if (["export-settings", "import-settings", "save-panel-settings", "reset-all-settings"].includes(message.action)) {
      manageBackup(message).then(reply, () => reply({ error: t("Inställningarna kunde inte överföras.") }));
      return true;
    }
    if (["get-picked-colors", "save-picked-color", "set-color-pin"].includes(message.action)) {
      changeColorHistory(message).then(reply, () => reply({ error: "Color history unavailable" }));
      return true;
    }
    if (message.action === "undo-latest" && typeof message.page === "string" && /^https?:\/\//.test(message.page)) {
      const page = new URL(message.page);
      if (page.hash || page.href !== message.page) return;
      undoLatestChange(page).then(reply, () => reply({ error: t("Det gick inte att ångra ändringen.") }));
      return true;
    }
    if (message.action === "save-custom-code" && message.scope === "global" &&
        ["css", "js"].includes(message.language) && typeof message.code === "string") {
      const key = "global-" + message.language;
      operation = queueChange(() => message.code.trim()
        ? chrome.storage.local.set({ [key]: message.code })
        : chrome.storage.local.remove(key));
    } else if (["reset-domain", "save-custom-code", "set-site-pause"].includes(message.action) && typeof message.origin === "string") {
      try {
        const url = new URL(message.origin);
        if (["http:", "https:"].includes(url.protocol) && url.origin === message.origin) {
          if (message.action === "reset-domain") {
            operation = resetDomain(url.hostname);
          } else if (message.action === "set-site-pause") {
            if (typeof message.paused !== "boolean") return;
            const key = "paused-host:" + url.hostname;
            operation = queueChange(() => message.paused
              ? chrome.storage.local.set({ [key]: true })
              : chrome.storage.local.remove(key));
          } else if (["css", "js"].includes(message.language) && typeof message.code === "string") {
            const key = "custom-" + message.language + ":" + url.hostname;
            const code = message.code;
            operation = queueChange(() => code.trim()
              ? chrome.storage.local.set({ [key]: code })
              : chrome.storage.local.remove(key));
          }
        }
      } catch {
        return;
      }
    }
  } else if (sender.tab?.id != null && sender.frameId === 0 && /^https?:\/\//.test(sender.url)) {
    if (message.action === "hide") {
      operation = changeRules(new URL(sender.url).origin, "hide", message.selector);
    } else if (["save-highlight", "edit-highlight"].includes(message.action) && message.anchor &&
        message.key === "highlights:" + sender.url.split("#", 1)[0]) {
      operation = saveHighlight(message.key, message.anchor, message.changes, message.action === "edit-highlight");
    } else if (message.action === "remove-highlight" && message.anchor &&
        message.page === sender.url.split("#", 1)[0]) {
      operation = removeHighlight(message.page, message.anchor);
    } else if (message.action === "sync-css") {
      operation = syncStyles(sender, cssFor(message.previous), cssFor(message.next));
    } else if (message.action === "sync-custom-css") {
      const { previous, next } = message;
      if (typeof previous === "string" && typeof next === "string") {
        operation = syncStyles(sender, previous && customSheet(1, previous), next && customSheet(1, next));
      } else if (Array.isArray(previous) && previous.length <= 2 && Array.isArray(next) && next.length === 2 &&
          [...previous, ...next].every(code => typeof code === "string")) {
        operation = syncCustomStyles(sender, previous, next);
      }
    } else if (message.action === "run-custom-js") {
      operation = runCustomScript(sender);
    }
  }
  if (!operation) return;
  operation.then(
    count => reply({ count }),
    () => reply({ error: t("Det gick inte att ändra de sparade reglerna.") })
  );
  return true;
});
