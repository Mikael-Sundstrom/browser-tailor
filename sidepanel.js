await tailorI18n.ready;
const t = tailorI18n.text;
const initialLanguage = tailorI18n.language;
tailorI18n.translatePage();

const connection = document.querySelector("#connection");
const pauseSite = document.querySelector("#pause-site");
const sitePausedBadge = document.querySelector("#site-paused-badge");
const cookieCount = document.querySelector("#cookie-count");
const externalCount = document.querySelector("#external-count");
const clearCookies = document.querySelector("#clear-cookies");
const clearCache = document.querySelector("#clear-cache");
const clearStorage = document.querySelector("#clear-storage");
const clearDataActions = document.querySelector("#clear-data-actions");
const dataClearConfirmation = document.querySelector("#data-clear-confirmation");
const confirmDataClear = document.querySelector("#confirm-data-clear");
const cancelDataClear = document.querySelector("#cancel-data-clear");
const feedbackBanner = document.querySelector("#feedback-banner");
const headerData = document.querySelector("#header-data");
const summaryCounts = [
  [document.querySelector("#hidden-count"), "ruleCount", t("Visa dolda element på webbplatsen")],
  [document.querySelector("#highlight-count"), "highlightCount", t("Visa markeringar på sidan")]
];
const pick = document.querySelector("#pick");
const highlightSelection = document.querySelector("#highlight-selection");
const undoLatest = document.querySelector("#undo-latest");
const reset = document.querySelector("#reset");

const metadataViews = new Map([
  [externalCount, "resources"],
  [connection, "connection"],
  [document.querySelector("#hidden-count"), "hidden"],
  [document.querySelector("#highlight-count"), "page-highlights"]
]);
const detailTitles = { resources: t("Externa resurser"), cookies: t("Sparade kakor"), connection: t("Anslutning") };
const resetConfirmation = document.querySelector("#reset-confirmation");
const resetDescription = document.querySelector("#reset-description");
const confirmReset = document.querySelector("#confirm-reset");
const cancelReset = document.querySelector("#cancel-reset");
const codeEditors = [
  ["css", "CSS", false], ["js", "JavaScript", false],
  ["css", "CSS", true], ["js", "JavaScript", true]
].map(([language, label, global]) => {
  const prefix = (global ? "global-" : "custom-") + language;
  const view = document.querySelector("#" + prefix + "-view");
  return {
    id: global ? "global-" + language : language,
    global,
    language,
    label,
    view,
    host: view.querySelector(".customization-host"),
    help: view.querySelector(".custom-js-help"),
    open: document.querySelector("#open-" + prefix),
    input: document.querySelector("#" + prefix),
    monacoHost: view.querySelector(".monaco-host"),
    save: document.querySelector("#save-" + prefix),
    clear: document.querySelector("#clear-" + prefix),
    drafts: new Map()
  };
});
const pickColor = document.querySelector("#pick-color");
const openColorHistory = document.querySelector("#open-color-history");
const colorHistoryView = document.querySelector("#color-history-view");
const colorHistoryList = document.querySelector("#color-history-list");
const colorHistoryStatus = document.querySelector("#color-history-status");
const pinnedColorList = document.querySelector("#pinned-color-list");
const pinnedColorStatus = document.querySelector("#pinned-color-status");
const openImageGallery = document.querySelector("#open-image-gallery");
const imageGallery = document.querySelector("#image-gallery");
const imageGalleryStatus = document.querySelector("#image-gallery-status");
const imageFilters = document.querySelector("#image-filters");
const refreshGalleryButton = document.querySelector("#refresh-image-gallery");
const imageGalleryList = document.querySelector("#image-gallery-list");
const siteTools = document.querySelector("#site-tools");
const rulesView = document.querySelector("#rules-view");
const rulesFrame = document.querySelector("#rules-frame");
const backToTools = document.querySelector("#back-to-tools");
const showSiteHighlights = document.querySelector("#show-site-highlights");
const metadataDetail = document.querySelector("#metadata-detail");
const detailHeading = document.querySelector("#detail-heading");
const detailStatus = document.querySelector("#detail-status");
const cookieScope = document.querySelector("#cookie-scope");
const detailList = document.querySelector("#detail-list");
const connectionInfo = document.querySelector("#connection-info");
const connectionHttpDetails = document.querySelector("#connection-http-details");
const connectionHttpSummary = connectionHttpDetails.querySelector("summary");
const connectionHttpList = connectionHttpDetails.querySelector("ul");
const connectionCertificateHelp = document.querySelector("#connection-certificates");
const autoAccept = document.querySelector("#auto-accept-cookies");
const showSelectionPen = document.querySelector("#show-selection-pen");
const cookieModeButtons = document.querySelectorAll("#cookie-modes [data-mode]");
const cookiePermission = { permissions: ["cookies"] };
const toolbarIconMode = document.querySelector("#toolbar-icon-mode");
const darkColorScheme = matchMedia("(prefers-color-scheme: dark)");

async function writePanelSettings(settings) {
  const result = await chrome.runtime.sendMessage({ action: "save-panel-settings", settings });
  if (!result?.saved) throw new Error(result?.error);
}

async function syncToolbarIcon() {
  const applied = await chrome.runtime.sendMessage({
    action: "set-toolbar-color-scheme",
    dark: darkColorScheme.matches
  });
  if (!applied) throw new Error("Toolbar icon could not be updated");
}

async function initializeToolbarIcon() {
  const stored = await chrome.storage.local.get("toolbarIconMode");
  toolbarIconMode.value = stored.toolbarIconMode === "light" || stored.toolbarIconMode === "dark"
    ? stored.toolbarIconMode
    : "auto";
  toolbarIconMode.disabled = false;
  await syncToolbarIcon();
}

toolbarIconMode.addEventListener("change", async () => {
  toolbarIconMode.disabled = true;
  try {
    await writePanelSettings({ toolbarIconMode: toolbarIconMode.value });
  } catch {
    showFeedback(t("Det gick inte att ändra verktygsfältsikonen."), "warning");
  } finally {
    toolbarIconMode.disabled = false;
  }
});

darkColorScheme.addEventListener("change", () => {
  syncToolbarIcon().catch(() => {});
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.toolbarIconMode) {
    initializeToolbarIcon().catch(() => showFeedback(t("Verktygsfältsikonen kunde inte läsas in."), "warning"));
  }
});

async function initializeHighlightSettings() {
  const { selectionPenEnabled } = await chrome.storage.local.get("selectionPenEnabled");
  showSelectionPen.checked = selectionPenEnabled === true;
  showSelectionPen.removeAttribute("disabled");
  showSelectionPen.addEventListener("change", async () => {
    const checked = showSelectionPen.checked;
    showSelectionPen.disabled = true;
    try {
      await writePanelSettings({ selectionPenEnabled: checked });
    } catch {
      showSelectionPen.checked = !checked;
      showFeedback(t("Det gick inte att spara inställningen för markeringspennan."), "warning");
    } finally {
      showSelectionPen.disabled = false;
    }
  });
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.selectionPenEnabled) {
      showSelectionPen.checked = changes.selectionPenEnabled.newValue === true;
    }
  });
}

async function initializeCookieSetting() {
  const stored = await chrome.storage.local.get(cookiePreferences.keys);
  const preference = cookiePreferences.read(stored);
  let savedMode = preference.mode;
  let selectedMode = savedMode;
  let pendingWrite = Promise.resolve();
  autoAccept.checked = preference.enabled;
  autoAccept.removeAttribute("disabled");

  function displayChoice() {
    for (const button of cookieModeButtons) {
      const selected = button.dataset.mode === selectedMode;
      button.setAttribute("aria-pressed", String(selected));
      button.disabled = !autoAccept.checked;
    }
  }

  autoAccept.addEventListener("change", async () => {
    const checked = autoAccept.checked;
    displayChoice();
    autoAccept.setAttribute("disabled", "");
    try {
      await writePanelSettings({ autoAcceptCookies: checked });
    } catch {
      autoAccept.checked = !checked;
      showFeedback(t("Inställningen för kakbanners kunde inte sparas."), "warning");
    } finally {
      autoAccept.removeAttribute("disabled");
      displayChoice();
    }
  });
  for (const button of cookieModeButtons) {
    button.addEventListener("click", () => {
      const mode = button.dataset.mode;
      if (!autoAccept.checked || button.disabled || mode === selectedMode) return;
      selectedMode = mode;
      displayChoice();
      pendingWrite = pendingWrite.then(async () => {
        try {
          await writePanelSettings({ cookieConsentMode: mode });
          savedMode = mode;
        } catch {
          if (mode === selectedMode) {
            selectedMode = savedMode;
            displayChoice();
            showFeedback(t("Inställningen för kakbanners kunde inte sparas."), "warning");
          }
        }
      });
    });
  }
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !cookiePreferences.keys.some(key => changes[key])) return;
    const applySavedChoice = async () => {
      const current = cookiePreferences.read(await chrome.storage.local.get(cookiePreferences.keys));
      autoAccept.checked = current.enabled;
      savedMode = selectedMode = current.mode;
      displayChoice();
    };
    pendingWrite.then(applySavedChoice).catch(() =>
      showFeedback(t("Inställningen för kakbanners kunde inte läsas."), "warning"));
  });
  displayChoice();
}

const accordion = document.querySelector("#settings-accordion");
const accordionSections = Array.from(accordion.children);
let openAccordionSection;

function setOpenAccordionSection(opened) {
  openAccordionSection = opened;
  for (const section of accordionSections) {
    const expanded = section === opened;
    section.expanded = expanded;
    section.querySelector(".accordion-content").inert = !expanded;
  }
}

accordion.addEventListener("change", event => {
  if (event.target !== accordion) return;
  const opened = accordionSections.find(section => section.expanded && section !== openAccordionSection);
  setOpenAccordionSection(opened ?? accordionSections.find(section => section.expanded));
});
const rememberSections = document.querySelector("#remember-open-sections");
const languageSelect = document.querySelector("#interface-language");
const languageReturnKey = "browser-tailor-language-return";
const languageReturn = sessionStorage.getItem(languageReturnKey);
sessionStorage.removeItem(languageReturnKey);

function reloadForLanguage(preference, feedback = "") {
  if (tailorI18n.resolve(preference) === initialLanguage) return false;
  sessionStorage.setItem(languageReturnKey, feedback);
  location.reload();
  return true;
}
const defaultHighlightColor = document.querySelector("#default-highlight-color");
const highlightPicker = document.querySelector("#default-highlight-picker");
const highlightSwatches = Array.from(defaultHighlightColor.querySelectorAll("[data-color]"));
const highlightSummary = highlightPicker.querySelector("summary");

async function initializePanelSettings() {
  const shortcuts = [
    ["showClearCache", document.querySelector("#show-clear-cache"), clearCache],
    ["showClearStorage", document.querySelector("#show-clear-storage"), clearStorage]
  ];
  const keys = ["interfaceLanguage", "rememberOpenSections", "panelSections", "defaultHighlightColor", ...shortcuts.map(([key]) => key)];
  const settings = await chrome.storage.local.get(keys);
  const expandedIds = () => openAccordionSection ? [openAccordionSection.id] : [];
  function renderSettings(restoreSections) {
    languageSelect.value = ["en", "sv"].includes(settings.interfaceLanguage) ? settings.interfaceLanguage : "auto";
    rememberSections.checked = settings.rememberOpenSections === true;
    for (const [key, toggle, button] of shortcuts) {
      toggle.checked = settings[key] === true;
      const wasHidden = button.hidden;
      button.hidden = !toggle.checked;
      if (button === clearStorage && wasHidden && toggle.checked && activePage && !readingPage) {
        refreshStorageCount(activePage);
      }
    }
    const selected = highlightSwatches.find(button => button.dataset.color === settings.defaultHighlightColor)
      ?? highlightSwatches[0];
    for (const button of highlightSwatches) button.setAttribute("aria-pressed", String(button === selected));
    highlightSummary.style.setProperty("--swatch", selected.style.getPropertyValue("--swatch"));
    highlightSummary.title = t("Förvald markeringsfärg: {0}", selected.title);
    highlightSummary.setAttribute("aria-label", highlightSummary.title);
    if (restoreSections && rememberSections.checked) {
      const saved = Array.isArray(settings.panelSections) ? settings.panelSections : [];
      const openId = saved.findLast(id => accordionSections.some(section => section.id === id));
      setOpenAccordionSection(accordionSections.find(section => section.id === openId));
    }
  }

  renderSettings(true);
  languageSelect.disabled = false;
  if (languageReturn !== null) {
    setOpenAccordionSection(document.querySelector("#general-settings"));
    if (languageReturn) showFeedback(t(languageReturn));
    else languageSelect.focus();
  }
  rememberSections.removeAttribute("disabled");
  defaultHighlightColor.disabled = false;
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local" || !keys.some(key => changes[key])) return;
    for (const key of keys) {
      if (changes[key]) settings[key] = changes[key].newValue;
    }
    // Keep the current sections open while applying newly imported preferences.
    renderSettings(false);
  });

  async function save(values, control) {
    control?.setAttribute("disabled", "");
    try {
      await writePanelSettings(values);
      if (values.interfaceLanguage) reloadForLanguage(values.interfaceLanguage);
    } catch {
      renderSettings(false);
      showFeedback(t("Inställningen kunde inte sparas."), "warning");
    } finally {
      control?.removeAttribute("disabled");
    }
  }

  for (const [key, toggle] of shortcuts) {
    toggle.removeAttribute("disabled");
    toggle.addEventListener("change", () => save({ [key]: toggle.checked }, toggle));
  }
  languageSelect.addEventListener("change", () => save({ interfaceLanguage: languageSelect.value }, languageSelect));
  rememberSections.addEventListener("change", () => {
    const checked = rememberSections.checked;
    save({ rememberOpenSections: checked, panelSections: checked ? expandedIds() : [] }, rememberSections);
  });
  accordion.addEventListener("change", event => {
    if (event.target === accordion && rememberSections.checked) save({ panelSections: expandedIds() });
  });

  for (const button of highlightSwatches) {
    button.addEventListener("click", () => {
      highlightPicker.open = false;
      highlightSummary.focus();
      save({ defaultHighlightColor: button.dataset.color }, defaultHighlightColor);
    });
  }
  document.addEventListener("pointerdown", event => {
    if (highlightPicker.open && !highlightPicker.contains(event.target)) highlightPicker.open = false;
  });
  highlightPicker.addEventListener("keydown", event => {
    if (event.key === "Escape" && highlightPicker.open) {
      event.stopPropagation();
      highlightPicker.open = false;
      highlightSummary.focus();
    }
  });
}

const exportSettings = document.querySelector("#export-settings");
const importSettings = document.querySelector("#import-settings");
const settingsFile = document.querySelector("#settings-file");
const importConfirmation = document.querySelector("#import-confirmation");
const cancelImport = document.querySelector("#cancel-import");
const confirmImport = document.querySelector("#confirm-import");
let pendingBackup;

function showImportConfirmation(backup) {
  pendingBackup = backup;
  importConfirmation.hidden = backup === undefined;
}

exportSettings.addEventListener("click", async () => {
  exportSettings.disabled = true;
  try {
    const result = await chrome.runtime.sendMessage({ action: "export-settings" });
    if (!result?.backup) throw new Error(result?.error);
    const blob = new Blob([JSON.stringify(result.backup)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = t("Browser-Tailor-installningar.json");
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch {
    showFeedback(t("Inställningarna kunde inte exporteras."), "warning");
  } finally {
    exportSettings.disabled = false;
  }
});

importSettings.addEventListener("click", () => {
  showImportConfirmation();
  settingsFile.click();
});
settingsFile.addEventListener("change", async () => {
  const [file] = settingsFile.files;
  settingsFile.value = "";
  if (!file) return;
  importSettings.disabled = true;
  try {
    if (file.size > 32 * 1024 * 1024) throw new Error("Backup file is too large");
    const backup = JSON.parse((await file.text()).replace(/^\uFEFF/, ""));
    if (backup?.format !== "OnlineCores" || backup.version !== 1 || !backup.settings ||
        typeof backup.settings !== "object" || Array.isArray(backup.settings)) throw new Error("Invalid backup");
    showImportConfirmation(backup);
    confirmImport.focus();
  } catch {
    showFeedback(t("Filen kunde inte läsas som en säkerhetskopia för Browser Tailor."), "warning");
  } finally {
    importSettings.disabled = false;
  }
});
cancelImport.addEventListener("click", () => {
  showImportConfirmation();
  importSettings.focus();
});
confirmImport.addEventListener("click", async () => {
  if (!pendingBackup || confirmImport.disabled) return;
  confirmImport.disabled = cancelImport.disabled = importSettings.disabled = exportSettings.disabled = true;
  try {
    const importedLanguage = pendingBackup.settings.interfaceLanguage;
    const result = await chrome.runtime.sendMessage({ action: "import-settings", backup: pendingBackup });
    if (!result?.imported) {
      showFeedback(result?.error || t("Inställningarna kunde inte importeras."), "warning");
      return;
    }
    for (const editor of codeEditors) editor.drafts.clear();
    await refreshCustomCode();
    showImportConfirmation();
    if (!reloadForLanguage(importedLanguage, "Inställningarna har importerats.")) {
      showFeedback(t("Inställningarna har importerats."));
    }
  } catch {
    showFeedback(t("Inställningarna kunde inte importeras."), "warning");
  } finally {
    confirmImport.disabled = cancelImport.disabled = importSettings.disabled = exportSettings.disabled = false;
    if (importConfirmation.hidden) importSettings.focus();
  }
});

let windowId;
let activePage;
let readingPage = false;
let pageRevision = 0;
let countsRevision = 0;
let openView;
let galleryRevision = 0;
let galleryMetadataController;
let galleryFormat = "";
let galleryDefaultSvg = false;
const galleryFormatCounts = new Map();
let pickingColor = false;
let colorHistoryRevision = 0;
let viewTrigger;
let resetPage;
let pendingDataClear;
let clearingData = false;
let feedbackTimer;
let requestingCookies = false;
let cookieRevision = 0;
let codeRevision = 0;
let savedCode = {};
let codeSaveState;
let monacoLoading;

function loadMonaco() {
  if (!monacoLoading) {
    const style = document.createElement("link");
    style.rel = "stylesheet";
    style.href = "monaco/monaco.css";
    const styleReady = new Promise((resolve, reject) => {
      style.addEventListener("load", resolve, { once: true });
      style.addEventListener("error", reject, { once: true });
    });
    document.head.append(style);
    monacoLoading = Promise.all([import("./monaco/monaco.js"), styleReady])
      .then(([module]) => module)
      .catch(error => {
        style.remove();
        monacoLoading = undefined;
        throw error;
      });
  }
  return monacoLoading;
}

async function mountMonaco(editor) {
  if (editor.monaco || editor.loading) return;
  editor.loading = true;
  try {
    const { createCodeEditor } = await loadMonaco();
    if (editor.view.hidden) return;
    const focused = document.activeElement === editor.input;
    const language = editor.language === "js" ? "javascript" : "css";
    editor.monacoHost.hidden = false;
    editor.monaco = createCodeEditor(editor.monacoHost, language, t("Kodredigerare för {0}", editor.label), value => {
      if (!editor.input.disabled && editor.input.value !== value) setCodeDraft(editor, value);
    });
    editor.input.hidden = true;
    updateCodeEditors();
    if (focused) editor.monaco.focus();
  } catch {
    editor.monaco?.dispose();
    editor.monaco = undefined;
    editor.monacoHost.hidden = true;
    editor.input.hidden = false;
    if (!editor.view.hidden) showFeedback(t("Monaco kunde inte laddas. Du kan fortsätta i textfältet."), "warning");
  } finally {
    editor.loading = false;
  }
}

function codeKey(editor, page) {
  if (editor.global) return "global-" + editor.language;
  return page && "custom-" + editor.language + ":" + page.hostname;
}

function updateCodeEditors() {
  const page = activePage;
  for (const editor of codeEditors) {
    const key = codeKey(editor, page);
    const enabled = Object.hasOwn(savedCode, key) && (editor.global || (!readingPage && !page?.busy)) &&
      codeSaveState !== "saving";
    const saved = savedCode[key];
    const draft = editor.drafts.get(key) ?? saved ?? "";
    if (editor.input.value !== draft) editor.input.value = draft;
    editor.input.disabled = !enabled;
    editor.monaco?.update(editor.input.value, !enabled, editor.global ? "@global" : page?.hostname);
    editor.save.disabled = !enabled || Boolean(codeSaveState) || (draft.trim() ? draft : "") === saved;
    editor.clear.disabled = !enabled || Boolean(codeSaveState) || draft === "";
  }
}

async function refreshCustomCode(page = activePage) {
  const revision = ++codeRevision;
  const keys = codeEditors.map(editor => codeKey(editor, page)).filter(Boolean);
  try {
    const stored = await chrome.storage.local.get(keys);
    if (page !== activePage || revision !== codeRevision) return;
    savedCode = Object.fromEntries(keys.map(key => [key, stored[key] ?? ""]));
    updateCodeEditors();
  } catch {
    if (page === activePage && revision === codeRevision) {
      showFeedback(t("Det gick inte att läsa sparad CSS och JavaScript."), "warning");
    }
  }
}

function setCodeDraft(editor, draft) {
  const key = codeKey(editor, activePage);
  if (draft === savedCode[key]) editor.drafts.delete(key);
  else editor.drafts.set(key, draft);
  updateCodeEditors();
}

async function saveCode(editor) {
  if (editor.save.disabled) return;
  const page = activePage;
  const { language, label } = editor;
  const key = codeKey(editor, page);
  codeSaveState = "formatting";
  updateCodeEditors();
  let formatFailed = false;
  try {
    if (editor.monaco && editor.input.value.trim()) {
      try {
        await editor.monaco.format();
      } catch {
        formatFailed = true;
      }
    }
    if (!editor.global && (activePage !== page || readingPage)) return;

    const code = editor.input.value;
    if ((code.trim() ? code : "") === savedCode[key]) return;
    codeSaveState = "saving";
    updateCodeEditors();

    const scope = editor.global ? "global" : "domain";
    const result = await chrome.runtime.sendMessage({ action: "save-custom-code", scope, origin: page?.origin, language, code });
    if (!result || result.error) throw new Error(result?.error);
    editor.drafts.delete(key);
    if (key === codeKey(editor, activePage)) {
      const message = code.trim() ? t("{0} har sparats.", label) : t("Sparad {0} har tagits bort.", label);
      if (formatFailed) showFeedback(t("{0} har sparats utan formatering.", label), "warning");
      else showFeedback(message);
      await refreshCustomCode(activePage);
    }
  } catch {
    if (key === codeKey(editor, activePage)) showFeedback(t("Det gick inte att spara {0}.", label), "warning");
  } finally {
    codeSaveState = undefined;
    updateCodeEditors();
  }
}

for (const editor of codeEditors) {
  editor.input.addEventListener("input", () => {
    if (!editor.input.disabled) setCodeDraft(editor, editor.input.value);
  });
  editor.clear.addEventListener("click", () => {
    if (editor.clear.disabled) return;
    setCodeDraft(editor, "");
    (editor.monaco ?? editor.input).focus();
  });
  editor.save.addEventListener("click", () => saveCode(editor));

  const saveOnShortcut = event => {
    if (editor.view.hidden || !event.ctrlKey || event.altKey || event.shiftKey ||
        event.metaKey || event.key.toLowerCase() !== "s") return;
    event.preventDefault();
    event.stopPropagation();
    if (!event.repeat) saveCode(editor);
  };
  editor.monacoHost.addEventListener("keydown", saveOnShortcut, true);
  editor.input.addEventListener("keydown", saveOnShortcut);
}

function canRunUserScripts() {
  try {
    return typeof chrome.userScripts?.execute === "function";
  } catch {
    return false;
  }
}

function updateButtons() {
  const ready = activePage && !readingPage && !activePage.busy;
  const paused = activePage?.paused === true;
  const canCustomize = Boolean(ready && activePage.paused === false && !activePage.changingPause);
  pick.disabled = !canCustomize;
  pauseSite.checked = paused;
  pauseSite.toggleAttribute("disabled", !activePage || readingPage || activePage.paused === undefined || activePage.changingPause);
  sitePausedBadge.hidden = !paused;
  openImageGallery.disabled = !activePage || readingPage;
  pickColor.disabled = !ready || typeof EyeDropper !== "function";
  highlightSelection.disabled = !canCustomize;
  const highlighting = !paused && Boolean(activePage?.highlighting);
  highlightSelection.setAttribute("aria-pressed", String(highlighting));
  highlightSelection.title = highlighting ? t("Stäng av färgmarkeringsläget") : "";
  const picking = !paused && Boolean(activePage?.picking);
  pick.setAttribute("aria-pressed", String(picking));
  pick.title = picking ? t("Klicka igen för att stänga av elementväljaren") : "";
  reset.disabled = confirmReset.disabled = !ready;
  undoLatest.disabled = !ready || !activePage.canUndo;
  connection.disabled = externalCount.disabled = !activePage || readingPage;
  for (const [button, field] of summaryCounts) {
    button.disabled = !activePage || readingPage || !activePage[field];
  }
  clearCookies.disabled = clearCache.disabled = clearStorage.disabled = confirmDataClear.disabled = !activePage || readingPage || clearingData;
  cookieCount.disabled = !activePage || readingPage || requestingCookies;
  for (const editor of codeEditors) editor.open.disabled = !editor.global && (!activePage || readingPage);
  updateCodeEditors();
}

pauseSite.addEventListener("change", async () => {
  const page = activePage;
  if (!page || readingPage || page.changingPause || page.paused === undefined) return;
  const paused = pauseSite.checked;
  page.changingPause = true;
  pauseSite.setAttribute("disabled", "");
  pick.disabled = highlightSelection.disabled = true;
  try {
    const result = await chrome.runtime.sendMessage({ action: "set-site-pause", origin: page.origin, paused });
    if (!result || result.error) throw new Error(result?.error);
    if (activePage === page) {
      page.paused = paused;
      showFeedback(paused ? t("Browser Tailor är pausat på webbplatsen.") : t("Browser Tailor är aktivt på webbplatsen igen."));
    }
  } catch {
    if (activePage === page) showFeedback(t("Webbplatsens pausläge kunde inte sparas."), "warning");
  } finally {
    page.changingPause = false;
    if (activePage === page) updateButtons();
  }
});

function badgeLabel(element, label) {
  element.title = label;
  element.setAttribute("aria-label", label);
}

function badgeCount(element, count, label) {
  element.querySelector(".detail-count").textContent = count ?? "–";
  badgeLabel(element, label);
}

async function refreshCookies(page) {
  const revision = ++cookieRevision;
  let value;
  let label;
  let entries;
  try {
    if (await chrome.permissions.contains(cookiePermission)) {
      const stores = await chrome.cookies.getAllCookieStores();
      const store = stores.find(({ tabIds }) => tabIds.includes(page.tabId));
      if (!store) throw new Error("No cookie store for the active tab");
      const cookies = await chrome.cookies.getAll({ url: page.href, storeId: store.id });
      entries = cookies;
      value = cookies.length;
      label = t("Visa sparade kakor som matchar sidans adress: {0}", value);
    } else {
      label = t("Visa sparade kakor. Klicka för att ge behörighet.");
    }
  } catch {
    label = t("Kakantalet kunde inte läsas. Klicka för att försöka igen.");
  }
  if (page === activePage && revision === cookieRevision && !readingPage) {
    page.cookies = entries ?? null;
    badgeCount(cookieCount, value, label);
    badgeCount(clearCookies, value, value === undefined
      ? t("Töm webbplatsens kakor. Antalet är inte tillgängligt.")
      : t("Töm webbplatsens kakor. Antal sparade kakor som matchar sidans adress: {0}", value));
    if (openView === "cookies") renderMetadataDetail();
  }
}

cookieCount.addEventListener("click", async () => {
  const page = activePage;
  if (!page || cookieCount.disabled) return;
  requestingCookies = true;
  updateButtons();
  try {
    if (!(await chrome.permissions.request(cookiePermission))) {
      if (page === activePage) showFeedback(t("Ge Browser Tailor behörighet för att visa kakorna."), "info");
      return;
    }
    if (activePage) {
      if (page === activePage && !readingPage) {
        showView("cookies", cookieCount);
      }
      await refreshCookies(activePage);
    }
  } catch {
    if (page === activePage) showFeedback(t("Kakbehörigheten kunde inte begäras. Försök igen."), "warning");
  } finally {
    requestingCookies = false;
    updateButtons();
  }
});

const dataClearCopy = {
  cookies: {
    label: t("Rensa webbplatsens kakor"),
    title: t("Delade domänkakor kan också rensas och du kan bli utloggad.")
  },
  cache: { label: t("Rensa webbplatsens cache") },
  storage: {
    label: t("Rensa webbplatsens webblagring"),
    title: t("Sparade uppgifter på webbplatsen kan försvinna.")
  }
};

function showDataClearConfirmation(kind, button) {
  pendingDataClear = kind ? { kind, page: activePage, button } : undefined;
  dataClearConfirmation.hidden = !kind;
  clearDataActions.hidden = Boolean(kind);
  if (!kind) return;
  const { label, title } = dataClearCopy[kind];
  dataClearConfirmation.setAttribute("aria-label", label);
  confirmDataClear.setAttribute("aria-label", label);
  confirmDataClear.title = title ?? "";
  cancelDataClear.focus();
}

for (const [kind, button] of [["cookies", clearCookies], ["cache", clearCache], ["storage", clearStorage]]) {
  button.addEventListener("click", () => {
    if (!button.disabled && !button.hidden) showDataClearConfirmation(kind, button);
  });
}

cancelDataClear.addEventListener("click", () => {
  const button = pendingDataClear?.button;
  showDataClearConfirmation();
  (button && !button.hidden ? button : clearCookies).focus();
});

function showFeedback(message = "", tone = "success") {
  clearTimeout(feedbackTimer);
  feedbackBanner.dataset.tone = tone;
  feedbackBanner.textContent = message;
  if (message) {
    feedbackTimer = setTimeout(() => {
      feedbackBanner.textContent = "";
    }, tone === "success" ? 3000 : 5000);
  }
}

let storageCountRevision = 0;

function countPageStorage(address) {
  if (location.href.split("#", 1)[0] !== address) return null;
  return window.localStorage.length + window.sessionStorage.length;
}

async function refreshStorageCount(page) {
  const revision = ++storageCountRevision;
  const frames = await chrome.scripting.executeScript({
    target: { tabId: page.tabId, frameIds: [0] },
    func: countPageStorage,
    args: [page.href]
  }).catch(() => []);
  if (page !== activePage || revision !== storageCountRevision || readingPage) return;
  const count = frames[0]?.result;
  badgeCount(clearStorage, count, Number.isInteger(count)
    ? t("Töm localStorage och sessionStorage. Antal sparade poster: {0}", count)
    : t("Töm localStorage och sessionStorage. Antalet är inte tillgängligt."));
}

for (const [button, refresh] of [[clearStorage, refreshStorageCount], [clearCookies, refreshCookies]]) {
  const update = () => {
    if (activePage && !button.disabled && !button.hidden) refresh(activePage);
  };
  button.addEventListener("pointerenter", update);
  button.addEventListener("focus", update);
}

function clearPageStorage(address) {
  if (location.href.split("#", 1)[0] !== address) return false;
  const local = window.localStorage;
  const session = window.sessionStorage;
  local.clear();
  session.clear();
  return true;
}

async function clearSiteData(kind, page) {
  if (!page || page !== activePage || readingPage || clearingData) return;
  clearingData = true;
  showDataClearConfirmation();
  updateButtons();
  const cookies = kind === "cookies";
  showFeedback();
  try {
    if (kind === "storage") {
      const [frame] = await chrome.scripting.executeScript({
        target: { tabId: page.tabId, frameIds: [0] },
        func: clearPageStorage,
        args: [page.href]
      });
      if (!frame?.result) throw new Error("Page changed before clearing storage");
      if (page === activePage) {
        showFeedback(t("Webbplatsens lagring har rensats."));
        await refreshStorageCount(page);
      }
      return;
    }
    const granted = await chrome.permissions.request({ permissions: ["browsingData"] });
    if (page !== activePage) return;
    if (!granted || readingPage) {
      showFeedback(t("Rensningen avbröts."), "info");
      return;
    }
    await chrome.browsingData.remove({ origins: [page.origin] }, cookies ? { cookies: true } : { cache: true });
    if (page === activePage) {
      showFeedback(cookies ? t("Webbplatsens kakor har rensats.") : t("Webbplatsens cache har rensats."));
      if (cookies) await refreshCookies(page);
    }
  } catch {
    if (page === activePage) showFeedback(t("Rensningen kunde inte slutföras."), "warning");
  } finally {
    clearingData = false;
    updateButtons();
  }
}

confirmDataClear.addEventListener("click", () => {
  if (!pendingDataClear || confirmDataClear.disabled) return;
  const { kind, page } = pendingDataClear;
  clearSiteData(kind, page);
});


let networkRevision = 0;

async function refreshExternalResources(page, revision = pageRevision) {
  const request = ++networkRevision;
  const results = await chrome.scripting.executeScript({
    target: { tabId: page.tabId },
    func: () => {
      const external = new Set();
      const http = new Set();
      for (const entry of performance.getEntriesByType("resource")) {
        if (!/^https?:\/\//i.test(entry.name)) continue;
        const url = new URL(entry.name);
        if (url.hostname !== location.hostname) external.add(url.href);
        if (url.protocol === "http:") {
          url.username = url.password = url.search = url.hash = "";
          http.add(url.href);
        }
      }
      const navigation = performance.getEntriesByType("navigation")[0];
      const tlsStart = navigation?.secureConnectionStart;
      const tlsDuration = tlsStart > 0 && navigation.connectEnd > tlsStart
        ? navigation.connectEnd - tlsStart
        : null;
      return {
        href: location.href.split("#")[0],
        external: [...external],
        http: [...http],
        secureContext: window.isSecureContext,
        protocol: navigation?.nextHopProtocol ?? "",
        status: navigation?.responseStatus || null,
        redirects: navigation?.redirectCount ?? null,
        tlsDuration
      };
    }
  }).catch(() => []);
  if (activePage !== page || revision !== pageRevision || request !== networkRevision) return;
  const data = results[0]?.result;
  page.network = data?.href === page.href ? data : null;
  page.resources = page.network?.external ?? null;
  const count = page.resources?.length;
  badgeCount(externalCount, count, count === undefined
    ? t("Resursantal ej tillgängligt")
    : t("Visa unika resurser från andra värdnamn i sidans resurslogg: {0}", count));
  if (openView === "resources" || openView === "connection") renderMetadataDetail();
}

function updateSiteDetails() {
  headerData.hidden = !activePage;
  for (const [element, field, label] of summaryCounts) {
    const count = activePage?.[field];
    badgeCount(element, count, activePage ? label + ": " + (count ?? t("läser in")) : label);
  }
}

const httpVersions = new Map([["h3", "HTTP/3"], ["h2", "HTTP/2"], ["http/1.1", "HTTP/1.1"], ["http/1.0", "HTTP/1.0"]]);

function connectionDetails(page) {
  const url = new URL(page.href);
  const https = url.protocol === "https:";
  const data = page.network;
  const unknown = data === undefined ? t("Läser in…") : t("Ej tillgängligt");
  const list = document.createDocumentFragment();
  for (const address of data?.http.slice().sort() ?? []) {
    const entry = document.createElement("li");
    entry.textContent = address;
    list.append(entry);
  }
  connectionHttpList.replaceChildren(list);
  const httpCount = data?.http.length ?? 0;
  connectionHttpDetails.hidden = httpCount === 0;
  connectionHttpSummary.textContent = t(httpCount === 1 ? "{0} unik HTTP-adress" : "{0} unika HTTP-adresser", httpCount);
  connectionCertificateHelp.hidden = !https;

  const entries = [
    [t("Anslutning"), https ? "HTTPS" : t("HTTP (okrypterad)")],
    [t("Värdnamn"), url.hostname],
    ["Port", url.port || (https ? "443" : "80")],
    [t("Säker kontext enligt Edge"), data ? (data.secureContext ? t("Ja") : t("Nej")) : unknown],
    ["HTTP-version", httpVersions.get(data?.protocol) ?? (data?.protocol || unknown)],
    ["HTTP-status", data?.status ? String(data.status) : unknown],
    [t("Registrerade omdirigeringar"), data?.redirects == null ? unknown : String(data.redirects)],
    [t("HTTP-adresser i sidans resurslogg"), data ? String(data.http.length) : unknown]
  ];
  if (data?.tlsDuration != null) {
    const milliseconds = new Intl.NumberFormat(initialLanguage, { maximumFractionDigits: 1 }).format(data.tlsDuration);
    entries.splice(7, 0, [t("Uppmätt tid för TLS-anslutning"), milliseconds + " ms"]);
  }
  return entries;
}

const cookieDateFormat = new Intl.DateTimeFormat(initialLanguage, { dateStyle: "medium", timeStyle: "short" });
const cookieSameSite = new Map([["strict", "Strict"], ["lax", "Lax"], ["no_restriction", "None"]]);

async function expireSelectedCookie(cookie, page) {
  const url = page.href;
  const { name, domain, path, storeId, secure, httpOnly, hostOnly, sameSite, partitionKey } = cookie;
  const target = { url, name, storeId };
  if (partitionKey) target.partitionKey = partitionKey;
  const exactMatches = async () => (await chrome.cookies.getAll({ ...target, path }))
    .filter(entry => entry.domain === domain && entry.hostOnly === hostOnly);

  const matches = await exactMatches();
  if (page !== activePage || readingPage || openView !== "cookies") return false;
  if (!matches.length) return false;
  if (matches.length !== 1 || matches[0].secure !== secure) throw new Error("Ambiguous cookie");

  // An expiry in the past targets the cookie's exact domain and path, even if names repeat.
  await chrome.cookies.set({
    ...target, ...(!hostOnly && { domain }), path, secure, httpOnly, sameSite, value: "", expirationDate: 1
  });
  if ((await exactMatches()).length) throw new Error("Cookie is still present");
  return true;
}

function cookieActions(cookie, page) {
  const actions = document.createElement("div");
  actions.className = "cookie-actions";
  const createButton = (label, appearance) => {
    const button = document.createElement("fluent-button");
    button.type = "button";
    button.textContent = label;
    button.setAttribute("appearance", appearance);
    button.setAttribute("size", "small");
    return button;
  };
  const remove = createButton(t("Ta bort kaka"), "outline");
  const cancel = createButton(t("Avbryt"), "subtle");
  const confirm = createButton(t("Bekräfta borttagning"), "primary");
  const name = cookie.name || t("(Utan namn)");
  remove.setAttribute("aria-label", t("Ta bort kakan {0}", name));
  confirm.setAttribute("aria-label", t("Bekräfta borttagning av kakan {0}", name));
  function showConfirmation(open) {
    remove.hidden = open;
    cancel.hidden = confirm.hidden = !open;
  }
  showConfirmation(false);
  remove.addEventListener("click", () => {
    showConfirmation(true);
    cancel.focus();
  });
  cancel.addEventListener("click", () => {
    showConfirmation(false);
    remove.focus();
  });
  confirm.addEventListener("click", async () => {
    if (confirm.disabled || page !== activePage || readingPage || openView !== "cookies") return;
    confirm.disabled = cancel.disabled = true;
    try {
      const removed = await expireSelectedCookie(cookie, page);
      if (page !== activePage || openView !== "cookies") return;
      await refreshCookies(page);
      if (page !== activePage || openView !== "cookies") return;
      (detailList.querySelector("summary") ?? backToTools).focus();
      if (removed) showFeedback(t("Kakan har tagits bort."));
      else showFeedback(t("Kakan finns inte längre kvar."), "info");
    } catch {
      if (page === activePage && openView === "cookies") {
        showFeedback(t("Kakan kunde inte tas bort. Öppna listan igen och försök på nytt."), "warning");
      }
    } finally {
      confirm.disabled = cancel.disabled = false;
    }
  });
  actions.append(remove, cancel, confirm);
  return actions;
}

function cookieDetails(cookie, summary, page) {
  const details = document.createElement("details");
  details.className = "cookie-details";
  details.append(summary);
  details.addEventListener("toggle", () => {
    if (!details.open || details.querySelector("dl")) return;
    const date = new Date(cookie.expirationDate * 1000);
    const expires = cookie.session ? t("Sessionskaka")
      : Number.isNaN(date.getTime()) ? t("Okänt") : cookieDateFormat.format(date);
    const yesNo = value => value ? t("Ja") : t("Nej");
    const valueLabel = t("Värde");
    const fields = [
      [valueLabel, cookie.value || t("(Tomt värde)")],
      [t("Domän"), cookie.domain],
      [t("Sökväg"), cookie.path],
      [t("Giltighet"), expires],
      ["Secure", yesNo(cookie.secure)],
      ["HttpOnly", yesNo(cookie.httpOnly)],
      ["SameSite", cookieSameSite.get(cookie.sameSite) ?? t("Ej angivet")],
      [t("Endast värd"), yesNo(cookie.hostOnly)]
    ];
    if (cookie.partitionKey?.topLevelSite) fields.push(["Partition", cookie.partitionKey.topLevelSite]);
    const data = document.createElement("dl");
    for (const [label, value] of fields) {
      const key = document.createElement("dt");
      key.textContent = label;
      const item = document.createElement("dd");
      item.textContent = value;
      if (label === valueLabel) item.className = "cookie-value";
      data.append(key, item);
    }
    details.append(data, cookieActions(cookie, page));
  });
  return details;
}

function renderMetadataDetail() {
  detailHeading.textContent = detailTitles[openView];
  connectionInfo.hidden = openView !== "connection";
  cookieScope.hidden = openView !== "cookies";
  let entries;
  let empty;
  switch (openView) {
    case "resources":
      entries = activePage.resources?.slice().sort().map(address => [address]);
      empty = t("Inga externa resurser i sidans resurslogg.");
      break;
    case "cookies":
      entries = activePage.cookies?.map(cookie => [cookie.name || t("(Utan namn)"), cookie.domain + cookie.path, cookie]);
      empty = t("Inga kakor matchar den här sidans adress.");
      break;
    case "connection":
      entries = connectionDetails(activePage);
      break;
  }
  const rows = document.createDocumentFragment();
  for (const [label, detail, cookie] of entries ?? []) {
    const row = document.createElement("li");
    const summary = cookie ? document.createElement("summary") : row;
    const link = openView === "resources";
    const name = document.createElement(link ? "a" : "span");
    name.textContent = label;
    if (link) {
      name.href = label;
      name.target = "_blank";
      name.rel = "noopener noreferrer";
    }
    summary.append(name);
    if (detail) {
      const description = document.createElement("small");
      description.textContent = detail;
      summary.append(description);
    }
    if (cookie) row.append(cookieDetails(cookie, summary, activePage));
    rows.append(row);
  }
  detailList.replaceChildren(rows);
  const loading = openView === "resources" ? activePage.resources === undefined : activePage.cookies === undefined;
  detailStatus.textContent = entries
    ? (entries.length ? "" : empty)
    : (loading ? t("Läser in…") : "");
  if (!entries && !loading) showFeedback(t("Det gick inte att läsa listan. Försök igen."), "warning");
}

function collectPageImages() {
  const images = new Map();
  const inlineSvg = [];
  const svgCache = globalThis.onlineCoresGallerySvg ??= { nextId: 1, ids: new WeakMap(), elements: new Map() };
  for (const [id, node] of svgCache.elements) {
    if (!node.deref()?.isConnected) svgCache.elements.delete(id);
  }
  const contentTypes = new Map(performance.getEntriesByType("resource")
    .filter(entry => entry.contentType?.startsWith("image/"))
    .map(entry => [entry.name, entry.contentType]));
  function add(source, element, width, height) {
    if (!source || !source.trim() || source.trim().startsWith("#")) return;
    let url;
    try {
      url = new URL(source, element.baseURI);
    } catch {
      return;
    }
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return;
    const previous = images.get(url.href);
    const alt = element.getAttribute("alt")?.trim();
    images.set(url.href, {
      url: url.href,
      alt: previous?.alt || alt || "",
      width: previous?.width || width || 0,
      height: previous?.height || height || 0,
      contentType: contentTypes.get(url.href) || ""
    });
  }

  function addSrcset(srcset, element) {
    let remaining = srcset || "";
    while (remaining) {
      const candidate = /^[,\t\n\f\r ]*([^,\t\n\f\r ][^\t\n\f\r ]*)/.exec(remaining);
      if (!candidate) break;
      const url = candidate[1];
      add(url.replace(/,+$/, ""), element);
      remaining = remaining.slice(candidate[0].length);
      if (!url.endsWith(",")) {
        const separator = remaining.indexOf(",");
        remaining = separator < 0 ? "" : remaining.slice(separator + 1);
      }
    }
  }

  const roots = [document];
  for (const root of roots) {
    for (const element of root.querySelectorAll("*")) {
      if (element.shadowRoot) roots.push(element.shadowRoot);
      if (element instanceof HTMLImageElement) {
        add(element.currentSrc || element.getAttribute("src"), element, element.naturalWidth, element.naturalHeight);
        for (const attribute of ["data-src", "data-lazy-src", "data-original"]) {
          add(element.getAttribute(attribute), element);
        }
        addSrcset(element.getAttribute("data-srcset"), element);
        if (!element.currentSrc) addSrcset(element.getAttribute("srcset"), element);
        if (element.parentElement?.localName === "picture") {
          for (const source of element.parentElement.children) {
            if (source === element) break;
            if (source.localName !== "source" || (source.media && !matchMedia(source.media).matches)) continue;
            addSrcset(source.getAttribute("data-srcset"), element);
            if (!element.currentSrc) addSrcset(source.getAttribute("srcset"), element);
          }
        }
      } else if (element.matches("video[poster], input[type=image], svg image")) {
        add(element.getAttribute("poster") || element.getAttribute("src") ||
          element.getAttribute("href") || element.getAttribute("xlink:href"), element);
      }

      const style = getComputedStyle(element);
      if (element instanceof SVGSVGElement && !element.parentElement?.closest("svg") &&
          element.style.display !== "none" && style.display !== "none") {
        let id = svgCache.ids.get(element);
        if (!id) {
          id = svgCache.nextId++;
          svgCache.ids.set(element, id);
        }
        svgCache.elements.set(id, new WeakRef(element));
        const name = element.getAttribute("aria-label")?.trim() ||
          element.querySelector(":scope > title")?.textContent.trim() ||
          element.id || "SVG " + (inlineSvg.length + 1);
        const { width, height } = element.viewBox.baseVal;
        inlineSvg.push({ id, name, width, height });
      }
      const background = style.backgroundImage;
      for (const match of background.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*))\s*\)/g)) {
        add(match[1] ?? match[2] ?? match[3], element);
      }
    }
  }
  return { href: location.href.split("#")[0], images: [...images.values()], inlineSvg };
}

const imageFormats = {
  jpg: "JPEG", jpeg: "JPEG", pjpeg: "JPEG", png: "PNG", apng: "APNG", gif: "GIF",
  webp: "WebP", avif: "AVIF", "svg+xml": "SVG", svg: "SVG", svgz: "SVG", bmp: "BMP",
  tiff: "TIFF", tif: "TIFF", ico: "ICO", "x-icon": "ICO", "vnd.microsoft.icon": "ICO",
  heic: "HEIC", heif: "HEIF", jxl: "JPEG XL"
};

function formatFromContentType(contentType) {
  const mime = contentType?.split(";", 1)[0].trim().toLowerCase();
  if (!mime?.startsWith("image/")) return "";
  const subtype = mime.slice(6);
  return Object.hasOwn(imageFormats, subtype) ? imageFormats[subtype] : subtype.toUpperCase();
}

function formatFromAddress(address) {
  const hint = address.searchParams.get("format") || address.searchParams.get("fm") ||
    /\.([a-z0-9]+)$/i.exec(address.pathname)?.[1];
  const key = hint?.toLowerCase();
  return Object.hasOwn(imageFormats, key) ? imageFormats[key] : "";
}

function selectImageFormat(format) {
  galleryFormat = format;
  for (const row of imageGalleryList.children) {
    row.hidden = Boolean(format && row.dataset.format !== format);
  }
  updateImageFilters();
}

function updateImageFilters() {
  const total = imageGalleryList.children.length;
  const formats = [...galleryFormatCounts.keys()].sort();
  for (const button of imageFilters.querySelectorAll('button[data-format]:not([data-format=""])')) {
    if (!galleryFormatCounts.has(button.dataset.format)) button.remove();
  }
  const existing = new Set([...imageFilters.querySelectorAll("button")].map(button => button.dataset.format));
  for (const format of formats) {
    if (existing.has(format)) continue;
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.format = format;
    button.textContent = format;
    imageFilters.append(button);
  }
  imageFilters.hidden = total === 0;
  if (galleryDefaultSvg && galleryFormatCounts.has("SVG")) {
    galleryDefaultSvg = false;
    selectImageFormat("SVG");
    return;
  }
  if (galleryFormat && !galleryFormatCounts.has(galleryFormat)) {
    selectImageFormat("");
    return;
  }
  for (const button of imageFilters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.format === galleryFormat));
  }
  const visible = galleryFormat ? (galleryFormatCounts.get(galleryFormat) ?? 0) : total;
  imageGalleryStatus.textContent = total === 0 ? t("Inga bilder hittades.")
    : t(visible === 1 ? "{0} bild" : "{0} bilder", visible);
}

function updateImageFormat(row, format) {
  const previous = row.dataset.format;
  if (previous === format) return;
  if (previous) {
    const count = galleryFormatCounts.get(previous);
    if (count === 1) galleryFormatCounts.delete(previous);
    else galleryFormatCounts.set(previous, count - 1);
  }
  if (format) galleryFormatCounts.set(format, (galleryFormatCounts.get(format) ?? 0) + 1);
  row.dataset.format = format;
  row.hidden = Boolean(galleryFormat && format !== galleryFormat);
  if (row.isConnected) updateImageFilters();
}

function showImageMetadata(image, address, thumbnail, detail, row, signal) {
  let format = formatFromContentType(image.contentType) || formatFromAddress(address);
  function update() {
    updateImageFormat(row, format);
    const width = thumbnail.naturalWidth || image.width;
    const height = thumbnail.naturalHeight || image.height;
    detail.textContent = (format || t("Okänt format")) + " · " +
      (width && height ? width + " × " + height + " px" : t("Mått ej tillgängliga"));
  }
  update();

  function finish() {
    if (signal.aborted) return;
    const timing = performance.getEntriesByName(image.url, "resource").at(-1);
    format = formatFromContentType(timing?.contentType) || format;
    update();
  }
  thumbnail.addEventListener("load", finish, { once: true });
  thumbnail.addEventListener("error", finish, { once: true });

  if (format) return;
  return async () => {
    if (format || signal.aborted) return;
    try {
      const response = await fetch(image.url, {
        method: "HEAD", credentials: "omit", referrerPolicy: "no-referrer",
        headers: { Accept: "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8" },
        signal: AbortSignal.any([signal, AbortSignal.timeout(5000)])
      });
      if (!response.ok || signal.aborted) return;
      format = formatFromContentType(response.headers.get("Content-Type"));
      update();
    } catch {
      // Keep the dimensions visible even when the server won't provide the media type.
    }
  };
}

async function resolveImageFormats(pending, signal) {
  const iterator = pending.values();
  async function resolveNext() {
    for (const resolve of iterator) {
      if (signal.aborted) return;
      await resolve();
    }
  }
  await Promise.all(Array.from({ length: Math.min(pending.length, 4) }, resolveNext));
}

function serializeGallerySvg(id, preview) {
  const svg = globalThis.onlineCoresGallerySvg?.elements.get(id)?.deref();
  if (!svg?.isConnected) return "";
  const serializer = new XMLSerializer();
  const clone = svg.cloneNode(true);
  if (preview) {
    const style = getComputedStyle(svg);
    clone.style.color = style.color;
    if (!style.fill.startsWith("url(")) clone.style.fill = style.fill;
    if (!style.stroke.startsWith("url(")) clone.style.stroke = style.stroke;
  }
  const root = svg.getRootNode();
  const definitions = document.createElementNS(svg.namespaceURI, "defs");
  const seen = new Set();
  for (const use of svg.querySelectorAll("use")) {
    const href = use.getAttribute("href") || use.getAttribute("xlink:href");
    if (!href?.startsWith("#") || seen.has(href)) continue;
    seen.add(href);
    const referenced = root.getElementById(href.slice(1));
    if (referenced?.namespaceURI === svg.namespaceURI && !svg.contains(referenced)) {
      definitions.append(referenced.cloneNode(true));
    }
  }
  if (definitions.childElementCount) clone.append(definitions);
  return { markup: serializer.serializeToString(clone), baseURI: svg.baseURI };
}


function svgFragmentIds(element) {
  const fragments = new Set();
  for (const node of [element, ...element.querySelectorAll("*")]) {
    for (const attr of node.attributes) {
      if (attr.localName === "href" && attr.value.startsWith("#")) fragments.add(attr.value.slice(1));
      for (const match of attr.value.matchAll(/url\(\s*["']?#([^"')\s]+)["']?\s*\)/g)) {
        fragments.add(match[1]);
      }
    }
  }
  return fragments;
}

async function loadSvgSprite(url, sprites, signal) {
  if (!sprites.has(url)) {
    sprites.set(url, (async () => {
      const response = await fetch(url, {
        credentials: "omit", referrerPolicy: "no-referrer",
        signal: AbortSignal.any([signal, AbortSignal.timeout(5000)])
      });
      if (!response.ok) throw new Error("SVG sprite unavailable");
      const sprite = new DOMParser().parseFromString(await response.text(), "image/svg+xml");
      if (sprite.documentElement.localName !== "svg" || sprite.documentElement.namespaceURI !== "http://www.w3.org/2000/svg") {
        throw new Error("Invalid SVG sprite");
      }
      return sprite;
    })());
  }
  return sprites.get(url);
}

function importSvgSpriteNode(definitions, node, id) {
  const clone = definitions.ownerDocument.importNode(node, true);
  clone.setAttribute("id", id);
  for (const element of [clone, ...clone.querySelectorAll("*")]) {
    if (element.localName === "script" || element.localName === "foreignObject") {
      if (element === clone) throw new Error("Unsupported SVG reference");
      element.remove();
      continue;
    }
    for (const attr of [...element.attributes]) {
      if (/^on/i.test(attr.localName) || (attr.localName === "href" && /^\s*javascript:/i.test(attr.value))) {
        element.removeAttributeNode(attr);
      }
    }
  }
  definitions.append(clone);
}

async function embedSvgSprites({ markup, baseURI }, sprites, signal) {
  const doc = new DOMParser().parseFromString(markup, "image/svg+xml");
  const svg = doc.documentElement;
  const uses = [...svg.querySelectorAll("use")].filter(use => {
    const href = use.getAttribute("href") || use.getAttribute("xlink:href");
    return href && !href.startsWith("#");
  });
  if (!uses.length) return markup;

  const definitions = doc.createElementNS(svg.namespaceURI, "defs");
  svg.append(definitions);
  const imported = new Map();
  let nextId = 0;
  for (const use of uses) {
    const href = new URL(use.getAttribute("href") || use.getAttribute("xlink:href"), baseURI);
    if (!["http:", "https:"].includes(href.protocol) || href.username || href.password || !href.hash) {
      throw new Error("Unsupported SVG sprite reference");
    }

    const reference = href.href;
    let id = imported.get(reference);
    if (!id) {
      const fragment = decodeURIComponent(href.hash.slice(1));
      href.hash = "";
      const sprite = await loadSvgSprite(href.href, sprites, signal);
      const symbol = sprite.getElementById(fragment);
      if (symbol?.namespaceURI !== svg.namespaceURI) throw new Error("SVG sprite symbol was not found");
      do { id = "onlinecores-svg-" + ++nextId; } while (doc.getElementById(id));
      importSvgSpriteNode(definitions, symbol, id);
      imported.set(reference, id);

      const references = svgFragmentIds(symbol);
      for (const dependencyId of references) {
        const dependency = sprite.getElementById(dependencyId);
        if (!dependency || dependency === symbol || symbol.contains(dependency) ||
            doc.getElementById(dependencyId) || dependency.namespaceURI !== svg.namespaceURI) continue;
        importSvgSpriteNode(definitions, dependency, dependencyId);
        for (const childId of svgFragmentIds(dependency)) references.add(childId);
      }
    }
    use.removeAttribute("xlink:href");
    use.setAttribute("href", "#" + id);
  }
  signal.throwIfAborted();
  return new XMLSerializer().serializeToString(svg);
}

function captureGallerySvgVariables(id, properties) {
  const svg = globalThis.onlineCoresGallerySvg?.elements.get(id)?.deref();
  if (!svg?.isConnected) return null;

  function readValues(element, inherited = {}) {
    const style = getComputedStyle(element);
    const values = {};
    for (const property of properties) {
      const value = style.getPropertyValue(property).trim();
      if (value && value !== inherited[property]) values[property] = value;
    }
    return values;
  }
  const root = readValues(svg);
  const uses = [...svg.querySelectorAll("use")].map(use => readValues(use, root));
  return { root, uses };
}

async function applyGallerySvgVariables(markup, target, id, signal) {
  const properties = [...new Set([...markup.matchAll(/var\(\s*(--[\w-]+)\s*(?=[,)])/gi)].map(match => match[1]))];
  if (!properties.length) return markup;
  const [response] = await chrome.scripting.executeScript({
    target, func: captureGallerySvgVariables, args: [id, properties]
  });
  signal.throwIfAborted();
  if (!response?.result) throw new Error("SVG styles unavailable");
  const { root, uses } = response.result;
  const svg = new DOMParser().parseFromString(markup, "image/svg+xml").documentElement;

  function applyValues(element, values) {
    if (!element) return;
    for (const [property, value] of Object.entries(values)) {
      element.style.setProperty(property, value, element.style.getPropertyPriority(property));
    }
  }
  applyValues(svg, root);
  // Imported definitions are appended after the original SVG elements.
  const elements = svg.querySelectorAll("use");
  uses.forEach((values, index) => applyValues(elements[index], values));
  return new XMLSerializer().serializeToString(svg);
}

async function readGallerySvg(page, image, preview, sprites, signal) {
  const target = { tabId: page.tabId };
  if (image.documentId) target.documentIds = [image.documentId];
  else target.frameIds = [image.frameId];
  const [response] = await chrome.scripting.executeScript({
    target, func: serializeGallerySvg, args: [image.id, preview]
  });
  if (!response?.result) throw new Error("SVG unavailable");
  signal.throwIfAborted();
  const markup = await embedSvgSprites(response.result, sprites, signal);
  return applyGallerySvgVariables(markup, target, image.id, signal);
}

async function rasterizeGallerySvg(markup, signal) {
  signal.throwIfAborted();
  const url = URL.createObjectURL(new Blob([markup], { type: "image/svg+xml" }));
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    signal.throwIfAborted();
    const { naturalWidth: width, naturalHeight: height } = image;
    if (!width || !height) throw new Error("SVG has no drawable size");
    const targetWidth = 1200;
    const maxHeight = 4096;
    const scale = Math.min(targetWidth / width, maxHeight / height);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(width * scale));
    canvas.height = Math.max(1, Math.round(height * scale));
    canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
    const png = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
    signal.throwIfAborted();
    if (!png) throw new Error("Could not encode the SVG as PNG");
    return png;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function createInlineSvgCard(page, image, signal, observer, pending, sprites) {
  const row = document.createElement("li");
  updateImageFormat(row, "SVG");
  const card = document.createElement("div");
  card.className = "inline-svg-card";
  const preview = document.createElement("span");
  preview.className = "image-preview";
  const label = document.createElement("span");
  label.className = "image-label";
  label.textContent = image.name;
  label.title = image.name;
  const detail = document.createElement("small");
  detail.textContent = image.width && image.height
    ? t("Inbäddad SVG · viewBox {0} × {1}", image.width, image.height)
    : t("Inbäddad SVG");
  const copy = document.createElement("button");
  copy.type = "button";
  copy.textContent = t("Kopiera SVG");
  copy.addEventListener("click", async () => {
    try {
      const source = readGallerySvg(page, image, false, sprites, signal);
      if (typeof ClipboardItem === "function" && navigator.clipboard.write) {
        const contents = source.then(markup => new Blob([markup], { type: "text/plain" }));
        await navigator.clipboard.write([new ClipboardItem({ "text/plain": contents })]);
      } else {
        await navigator.clipboard.writeText(await source);
      }
      showFeedback(t("SVG-källkoden har kopierats."));
    } catch {
      if (!signal.aborted) showFeedback(t("Det gick inte att kopiera SVG-källkoden."), "warning");
    }
  });
  const copyPng = document.createElement("button");
  copyPng.type = "button";
  copyPng.textContent = t("Kopiera PNG");
  copyPng.disabled = typeof ClipboardItem !== "function" || !navigator.clipboard?.write;
  if (copyPng.disabled) copyPng.title = t("Webbläsaren stöder inte kopiering av PNG här.");
  copyPng.addEventListener("click", async () => {
    copyPng.disabled = true;
    try {
      const png = readGallerySvg(page, image, true, sprites, signal)
        .then(markup => rasterizeGallerySvg(markup, signal));
      await navigator.clipboard.write([new ClipboardItem({ "image/png": png })]);
      if (!signal.aborted) showFeedback(t("PNG-bilden har kopierats."));
    } catch {
      if (!signal.aborted) showFeedback(t("Det gick inte att kopiera bilden som PNG."), "warning");
    } finally {
      copyPng.disabled = false;
    }
  });

  const actions = document.createElement("div");
  actions.className = "inline-svg-actions";
  actions.append(copy, copyPng);
  card.append(preview, label, detail, actions);
  row.append(card);

  function showUnavailable() { preview.textContent = t("Ingen förhandsvisning"); }
  pending.set(preview, async () => {
    try {
      const markup = await readGallerySvg(page, image, true, sprites, signal);
      if (signal.aborted) return;
      const thumbnail = document.createElement("img");
      thumbnail.alt = "";
      thumbnail.decoding = "async";
      const url = URL.createObjectURL(new Blob([markup], { type: "image/svg+xml" }));
      const release = () => {
        URL.revokeObjectURL(url);
        signal.removeEventListener("abort", release);
      };
      thumbnail.addEventListener("load", release, { once: true });
      thumbnail.addEventListener("error", () => {
        release();
        if (!signal.aborted) showUnavailable();
      }, { once: true });
      signal.addEventListener("abort", release, { once: true });
      thumbnail.src = url;
      preview.append(thumbnail);
    } catch {
      if (!signal.aborted) showUnavailable();
    }
  });
  observer.observe(preview);
  return row;
}

async function refreshImageGallery(page, revision = pageRevision) {
  const request = ++galleryRevision;
  galleryMetadataController?.abort();
  const controller = new AbortController();
  galleryMetadataController = controller;
  imageGalleryList.replaceChildren();
  galleryFormatCounts.clear();
  imageFilters.hidden = true;
  imageGalleryStatus.textContent = t("Letar efter bilder…");
  refreshGalleryButton.disabled = true;
  const target = { tabId: page.tabId };
  const results = await chrome.scripting.executeScript({ target: { ...target, allFrames: true }, func: collectPageImages })
    .catch(() => chrome.scripting.executeScript({ target, func: collectPageImages }).catch(() => []));
  if (request !== galleryRevision || activePage !== page || revision !== pageRevision || imageGallery.hidden) return;
  refreshGalleryButton.disabled = false;
  if (results[0]?.result?.href !== page.href) {
    imageGalleryStatus.textContent = t("Det gick inte att läsa bilderna på sidan.");
    return;
  }

  const images = new Map();
  for (const frame of results) {
    for (const image of frame.result?.images ?? []) {
      const previous = images.get(image.url);
      images.set(image.url, {
        url: image.url,
        alt: previous?.alt || image.alt,
        width: previous?.width || image.width,
        height: previous?.height || image.height,
        contentType: previous?.contentType || image.contentType
      });
    }
  }
  const items = document.createDocumentFragment();
  const pendingFormats = [];
  const pendingPreviews = new Map();
  const sprites = new Map();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || controller.signal.aborted) continue;
      observer.unobserve(entry.target);
      const load = pendingPreviews.get(entry.target);
      pendingPreviews.delete(entry.target);
      load?.();
    }
  });
  controller.signal.addEventListener("abort", () => {
    observer.disconnect();
    pendingPreviews.clear();
    sprites.clear();
  }, { once: true });
  for (const frame of results) {
    for (const svg of frame.result?.inlineSvg ?? []) {
      const image = { ...svg, documentId: frame.documentId, frameId: frame.frameId };
      items.append(createInlineSvgCard(page, image, controller.signal, observer, pendingPreviews, sprites));
    }
  }
  for (const image of images.values()) {
    const row = document.createElement("li");
    const link = document.createElement("a");
    link.href = image.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const address = new URL(image.url);
    const name = image.alt || address.pathname.split("/").pop() || address.hostname;
    link.title = image.url;
    link.setAttribute("aria-label", t("Öppna {0} i en ny flik", name));
    const preview = document.createElement("span");
    preview.className = "image-preview";
    const thumbnail = document.createElement("img");
    thumbnail.alt = "";
    thumbnail.loading = "lazy";
    thumbnail.decoding = "async";
    thumbnail.referrerPolicy = "no-referrer";
    thumbnail.addEventListener("error", () => { preview.textContent = t("Ingen förhandsvisning"); });
    preview.append(thumbnail);
    const label = document.createElement("span");
    label.className = "image-label";
    label.textContent = name;
    const detail = document.createElement("small");
    const resolveFormat = showImageMetadata(image, address, thumbnail, detail, row, controller.signal);
    if (resolveFormat) pendingFormats.push(resolveFormat);
    thumbnail.src = image.url;
    link.append(preview, label, detail);
    link.addEventListener("click", event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      chrome.tabs.create({ url: image.url, windowId, active: false }).catch(() => {
        showFeedback(t("Det gick inte att öppna bilden."), "warning");
      });
    });
    row.append(link);
    items.append(row);
  }
  imageGalleryList.replaceChildren(items);
  updateImageFilters();
  resolveImageFormats(pendingFormats, controller.signal);
}

function updateDetailView() {
  const showColors = openView === "colors";
  const showPageDetails = Boolean(openView && activePage && !showColors);
  const activeEditor = codeEditors.find(editor => editor.id === openView && (editor.global || activePage));
  const showDetails = showColors || showPageDetails || Boolean(activeEditor);
  const showImages = showPageDetails && openView === "images";
  const showMetadata = showPageDetails && Object.hasOwn(detailTitles, openView);
  rulesView.inert = false;
  rulesView.hidden = !showDetails;
  siteTools.hidden = showDetails;
  showSiteHighlights.hidden = !showPageDetails || !["page-highlights", "highlights"].includes(openView);
  showSiteHighlights.textContent = openView === "highlights" ? t("Visa bara den här sidan") : t("Visa hela webbplatsen");
  metadataDetail.hidden = !showMetadata;
  colorHistoryView.hidden = !showColors;
  imageGallery.hidden = !showImages;
  if (!showImages) {
    galleryRevision++;
    galleryFormat = "";
    galleryDefaultSvg = false;
    galleryMetadataController?.abort();
    galleryMetadataController = undefined;
    imageGalleryList.replaceChildren();
  }
  for (const editor of codeEditors) editor.view.hidden = editor !== activeEditor;
  if (activeEditor) {
    activeEditor.host.textContent = activeEditor.global ? t("Alla webbplatser") : activePage.hostname;
    mountMonaco(activeEditor);
  }
  if (activeEditor?.language === "js") {
    activeEditor.help.textContent = canRunUserScripts()
      ? t("JavaScript körs när sidan laddas om.")
      : t("Aktivera användarskript i tilläggsinställningarna för Browser Tailor i Edge och ladda sedan om webbsidan.");
  }
  rulesFrame.hidden = !showPageDetails || showImages || showMetadata || Boolean(activeEditor);
  if (rulesFrame.hidden) {
    rulesFrame.removeAttribute("aria-busy");
    rulesFrame.removeAttribute("src");
    if (showMetadata) renderMetadataDetail();
    else detailList.replaceChildren();
    return;
  }
  detailList.replaceChildren();
  const url = new URL(chrome.runtime.getURL("rules.html"));
  url.searchParams.set("origin", activePage.origin);
  url.searchParams.set("embedded", "1");
  url.searchParams.set("view", openView);
  if (openView === "page-highlights" || openView === "highlights") {
    url.searchParams.set("page", activePage.href);
  }
  if (rulesFrame.src !== url.href) {
    rulesFrame.setAttribute("aria-busy", "true");
    rulesFrame.src = url.href;
  }
}

rulesFrame.addEventListener("load", () => {
  if (!rulesFrame.hidden && rulesFrame.contentDocument?.URL === rulesFrame.src) {
    rulesFrame.removeAttribute("aria-busy");
  }
});

window.addEventListener("message", async event => {
  const message = event.data;
  if (rulesFrame.hidden || event.source !== rulesFrame.contentWindow ||
      event.origin !== location.origin || message?.page !== rulesFrame.src) return;

  if (message.type === "rules-feedback" && typeof message.text === "string" &&
      ["success", "info", "warning"].includes(message.tone)) {
    showFeedback(message.text, message.tone);
  }

  const page = activePage;
  if (message.type !== "jump-to-highlight" || !page || readingPage ||
      message.address !== page.href || !["page-highlights", "highlights"].includes(openView)) return;

  if (page.paused) {
    showFeedback(t("Återuppta webbplatsen under Sidöversikt för att gå till markeringen."), "info");
    return;
  }
  const result = await chrome.tabs.sendMessage(page.tabId, {
    action: "jump-to-highlight", page: page.href, anchor: message.anchor
  }, { frameId: 0 }).catch(() => undefined);
  if (activePage === page && rulesFrame.src === message.page && !result?.found) {
    showFeedback(t("Markeringen kunde inte hittas på sidan. Prova att ladda om webbsidan."), "info");
  }
});

async function refreshCounts(page) {
  const revision = ++countsRevision;
  const stored = await chrome.storage.local.get([page.rulesKey, page.highlightsKey, page.pauseKey, "undoHistory"]);
  if (activePage !== page || revision !== countsRevision) return;
  page.paused = stored[page.pauseKey] === true;
  page.ruleCount = stored[page.rulesKey]?.length ?? 0;
  const marks = stored[page.highlightsKey] ?? [];
  page.highlightCount = marks.length;
  page.canUndo = (stored.undoHistory ?? []).some(entry => entry.key === page.rulesKey || entry.key === page.highlightsKey);
  updateButtons();
  updateSiteDetails();
}

async function refreshPicker(page) {
  const revision = ++page.pickerRevision;
  const result = await chrome.tabs.sendMessage(page.tabId, { action: "picker-status", origin: page.origin },
    { frameId: 0 }).catch(() => undefined);
  if (activePage !== page || revision !== page.pickerRevision) return;
  page.picking = Boolean(result?.active);
  updateButtons();
}

async function refreshHighlightMode(page) {
  const revision = ++page.highlightModeRevision;
  const result = await chrome.tabs.sendMessage(page.tabId, { action: "highlight-mode-status", page: page.href },
    { frameId: 0 }).catch(() => undefined);
  if (activePage !== page || revision !== page.highlightModeRevision) return;
  page.highlighting = Boolean(result?.active);
  updateButtons();
}

async function refreshPage() {
  const revision = ++pageRevision;
  const previous = activePage;
  readingPage = true;
  updateButtons();
  rulesView.inert = true;
  const [tab] = await chrome.tabs.query({ windowId, active: true });
  if (revision !== pageRevision) return;
  readingPage = false;
  if (tab?.id == null || !/^https?:\/\//.test(tab.url ?? "")) {
    activePage = undefined;
    showFeedback();
    showDataClearConfirmation();
    showResetConfirmation();
    showFeedback(t("Öppna en vanlig webbsida för att använda verktygen."), "info");
    updateButtons();
    updateSiteDetails();
    updateDetailView();
    await refreshCustomCode();
    return;
  }

  const url = new URL(tab.url);
  const https = url.protocol === "https:";
  connection.dataset.encrypted = String(https);
  connection.querySelector(".detail-count").textContent = https ? "HTTPS" : "HTTP";
  connection.querySelector("use").setAttribute("href", https ? "#lock-icon" : "#unlock-icon");
  badgeLabel(connection, https ? t("Anslutning: HTTPS") : t("Anslutning: okrypterad HTTP"));
  url.hash = "";
  const samePage = previous?.tabId === tab.id && previous.href === url.href;
  const page = samePage ? previous : {
    tabId: tab.id, origin: url.origin, href: url.href,
    hostname: url.hostname,
    rulesKey: "rules:" + url.origin, highlightsKey: "highlights:" + url.href, pauseKey: "paused-host:" + url.hostname,
    picking: false, pickerRevision: 0, highlightModeRevision: 0
  };
  activePage = page;
  if (!samePage) {
    showFeedback();
    badgeCount(cookieCount, undefined, t("Läser in kakantal"));
    badgeCount(clearCookies, undefined, t("Töm webbplatsens kakor"));
    badgeCount(clearStorage, undefined, t("Töm localStorage och sessionStorage"));
    badgeCount(externalCount, undefined, t("Läser in resursantal"));
    showDataClearConfirmation();
    showResetConfirmation();
  }
  updateButtons();
  updateSiteDetails();
  updateDetailView();
  if (openView === "images") refreshImageGallery(page, revision);
  await Promise.all([refreshCounts(page), refreshPicker(page), refreshHighlightMode(page), refreshCookies(page),
    clearStorage.hidden ? undefined : refreshStorageCount(page),
    refreshExternalResources(page, revision), refreshCustomCode(page)]);
}

function refreshActivePage() {
  const revision = pageRevision + 1;
  refreshPage().catch(() => {
    if (pageRevision === revision) {
      if (readingPage) {
        activePage = undefined;
        showDataClearConfirmation();
        showResetConfirmation();
      }
      readingPage = false;
      updateButtons();
      updateSiteDetails();
      updateDetailView();
      showFeedback(t("Sidöversikten kunde inte läsas in."), "warning");
    }
  });
}

let panelViewAnimation;
let overviewScrollTop = 0;
const reducePanelMotion = matchMedia("(prefers-reduced-motion: reduce)");

function animatePanelView(view, offset) {
  panelViewAnimation?.cancel();
  if (reducePanelMotion.matches || view.hidden) return;
  panelViewAnimation = view.animate([
    { opacity: .75, transform: "translateX(" + offset + "px)" },
    { opacity: 1, transform: "translateX(0)" }
  ], { duration: 180, easing: "cubic-bezier(.2, .8, .2, 1)" });
}

function showView(view, button) {
  if (!siteTools.hidden) overviewScrollTop = window.scrollY;
  openView = view;
  viewTrigger = button;
  showDataClearConfirmation();
  showResetConfirmation();
  connectionHttpDetails.open = false;
  updateDetailView();
  if (view === "connection") refreshExternalResources(activePage);
  if (view === "colors") refreshColorHistory();
  if (view === "images") {
    galleryDefaultSvg = true;
    refreshImageGallery(activePage);
  }
  window.scrollTo({ top: 0, behavior: "instant" });
  animatePanelView(rulesView, 10);
  backToTools.focus({ preventScroll: true });
}

for (const editor of codeEditors) {
  editor.open.addEventListener("click", () => {
    if (!editor.open.disabled) showView(editor.id, editor.open);
  });
}

imageFilters.addEventListener("click", event => {
  const button = event.target.closest("button[data-format]");
  if (!button) return;
  galleryDefaultSvg = false;
  selectImageFormat(button.dataset.format);
});

refreshGalleryButton.addEventListener("click", () => {
  if (activePage && !readingPage && !refreshGalleryButton.disabled) refreshImageGallery(activePage);
});

openImageGallery.addEventListener("click", () => {
  if (!openImageGallery.disabled) showView("images", openImageGallery);
});

pickColor.addEventListener("click", async () => {
  if (pickColor.disabled || pickingColor) return;
  pickingColor = true;
  pickColor.setAttribute("aria-pressed", "true");
  updateButtons();
  showFeedback(t("Klicka på en pixel för att plocka färgen. Esc avbryter."), "info");
  try {
    const { sRGBHex } = await new EyeDropper().open();
    const color = sRGBHex.toUpperCase();
    const result = await chrome.runtime.sendMessage({ action: "save-picked-color", color });
    if (!result?.colors) throw new Error("Color could not be saved");
    showFeedback(t("{0} har lagts till i färghistoriken.", color));
  } catch (error) {
    if (error.name === "AbortError") showFeedback();
    else showFeedback(t("Det gick inte att plocka eller spara färgen."), "warning");
  } finally {
    pickingColor = false;
    pickColor.setAttribute("aria-pressed", "false");
    updateButtons();
  }
});

function colorActionIcon(id, extraClass = "") {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", extraClass ? "icon " + extraClass : "icon");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(svg.namespaceURI, "use");
  use.setAttribute("href", "#" + id);
  svg.append(use);
  return svg;
}

function renderColorList(list, colors, pinnedColors) {
  const focusedPin = list.contains(document.activeElement) ? document.activeElement.dataset.colorPin : undefined;
  const previousIndex = [...list.querySelectorAll(".color-pin")].findIndex(pin => pin.dataset.colorPin === focusedPin);
  const rows = document.createDocumentFragment();
  let restoreFocus;
  for (const { id, color } of colors) {
    const pinned = pinnedColors.has(color);
    const row = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.title = t("Kopiera {0}", color);
    button.setAttribute("aria-label", button.title);
    const swatch = document.createElement("span");
    swatch.className = "color-swatch";
    swatch.style.backgroundColor = color;
    const code = document.createElement("code");
    code.textContent = color;
    button.append(swatch, code, colorActionIcon("copy-color-icon", "copy-color-icon"));
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(color);
        showFeedback(t("{0} har kopierats.", color));
      } catch {
        showFeedback(t("Det gick inte att kopiera {0}.", color), "warning");
      }
    });
    const pin = document.createElement("button");
    pin.type = "button";
    pin.className = "color-pin";
    pin.dataset.colorPin = id;
    pin.title = t(pinned ? "Lossa {0}" : "Fäst {0}", color);
    pin.setAttribute("aria-label", pin.title);
    pin.setAttribute("aria-pressed", String(pinned));
    pin.append(colorActionIcon("color-pin-icon"));
    let updatingPin = false;
    pin.addEventListener("click", async () => {
      if (updatingPin) return;
      updatingPin = true;
      try {
        const result = await chrome.runtime.sendMessage({ action: "set-color-pin", color, pinned: !pinned });
        if (!result?.colors) throw new Error("Pin could not be changed");
        await refreshColorHistory();
      } catch {
        showFeedback(t("Det gick inte att ändra färgens nål."), "warning");
      } finally {
        updatingPin = false;
      }
    });
    if (id === focusedPin) restoreFocus = pin;
    row.append(button, pin);
    rows.append(row);
  }
  list.replaceChildren(rows);
  if (!restoreFocus && previousIndex !== -1) {
    const pins = list.querySelectorAll(".color-pin");
    restoreFocus = pins[Math.min(previousIndex, pins.length - 1)] ?? backToTools;
  }
  restoreFocus?.focus();
}

async function refreshColorHistory() {
  const revision = ++colorHistoryRevision;
  try {
    const { colors, pinned } = await chrome.runtime.sendMessage({ action: "get-picked-colors" });
    if (revision !== colorHistoryRevision || colorHistoryView.hidden) return;
    if (!colors) throw new Error("Color history unavailable");
    const pinnedColors = new Set(pinned);
    renderColorList(colorHistoryList, colors, pinnedColors);
    renderColorList(pinnedColorList, pinned.map(color => ({ id: color, color })), pinnedColors);
    colorHistoryStatus.textContent = colors.length ? "" : t("Inga färger plockade ännu.");
    colorHistoryStatus.hidden = colors.length > 0;
    pinnedColorStatus.hidden = pinned.length > 0;
  } catch {
    if (revision === colorHistoryRevision && !colorHistoryView.hidden) {
      showFeedback(t("Det gick inte att läsa färghistoriken."), "warning");
    }
  }
}

openColorHistory.addEventListener("click", () => showView("colors", openColorHistory));

for (const [button, view] of metadataViews) {
  button.addEventListener("click", () => {
    if (button.disabled) return;
    showView(view, button);
  });
}

showSiteHighlights.addEventListener("click", () => {
  const showCurrentPage = openView === "highlights";
  openView = showCurrentPage ? "page-highlights" : "highlights";
  updateDetailView();
  animatePanelView(rulesFrame, showCurrentPage ? -10 : 10);
});

backToTools.addEventListener("click", () => {
  const button = viewTrigger;
  openView = viewTrigger = undefined;
  updateDetailView();
  window.scrollTo({ top: overviewScrollTop, behavior: "instant" });
  animatePanelView(siteTools, -10);
  button?.focus({ preventScroll: true });
});

const resetAll = document.querySelector("#reset-all");
const resetAllConfirmation = document.querySelector("#reset-all-confirmation");
const cancelResetAll = document.querySelector("#cancel-reset-all");
const confirmResetAll = document.querySelector("#confirm-reset-all");

function showResetAllConfirmation(open) {
  resetAllConfirmation.hidden = !open;
  resetAll.setAttribute("aria-expanded", String(open));
}

resetAll.addEventListener("click", () => {
  if (resetAll.disabled) return;
  const open = resetAllConfirmation.hidden;
  showResetConfirmation();
  showImportConfirmation();
  showResetAllConfirmation(open);
  if (open) cancelResetAll.focus();
});

cancelResetAll.addEventListener("click", () => {
  if (cancelResetAll.disabled) return;
  showResetAllConfirmation(false);
  resetAll.focus();
});

confirmResetAll.addEventListener("click", async () => {
  if (confirmResetAll.disabled || resetAllConfirmation.hidden) return;
  resetAll.disabled = cancelResetAll.disabled = confirmResetAll.disabled = true;
  try {
    const result = await chrome.runtime.sendMessage({ action: "reset-all-settings" });
    if (!result?.reset) throw new Error(result?.error);
    for (const editor of codeEditors) editor.drafts.clear();
    await refreshCustomCode();
    showResetAllConfirmation(false);
    if (!reloadForLanguage(undefined, "Tilläggets inställningar har återställts.")) {
      showFeedback(t("Tilläggets inställningar har återställts."));
    }
  } catch {
    showFeedback(t("Tilläggets inställningar kunde inte återställas."), "warning");
  } finally {
    resetAll.disabled = cancelResetAll.disabled = confirmResetAll.disabled = false;
    if (resetAllConfirmation.hidden) resetAll.focus();
  }
});

function showResetConfirmation(page) {
  resetPage = page;
  resetConfirmation.hidden = !page;
  reset.setAttribute("aria-expanded", String(Boolean(page)));
  resetDescription.textContent = page
    ? t("Återställningen tar bort sparade döljregler, markeringar, kommentarer, CSS och JavaScript på alla sidor för {0}.", page.hostname)
    : "";
}

reset.addEventListener("click", () => {
  if (reset.disabled) return;
  showResetConfirmation(resetPage ? undefined : activePage);
  if (resetPage) cancelReset.focus();
});

cancelReset.addEventListener("click", () => {
  showResetConfirmation();
  reset.focus();
});

function bindPageAction(button, operation, failure) {
  button.addEventListener("click", async () => {
    const page = activePage;
    if (!page || page.busy || button.disabled) return;
    page.busy = true;
    updateButtons();
    try {
      const feedback = await operation(page);
      if (activePage === page && feedback) showFeedback(...feedback);
    } catch {
      if (activePage === page) showFeedback(failure, "warning");
    } finally {
      if (activePage === page) {
        page.busy = false;
        updateButtons();
        refreshCounts(page).catch(() => {
          if (activePage === page) showFeedback(t("De sparade reglerna kunde inte läsas."), "warning");
        });
      }
    }
  });
}

bindPageAction(pick, async page => {
  ++page.pickerRevision;
  await chrome.scripting.executeScript({ target: { tabId: page.tabId }, files: ["i18n.js", "content.js"] });
  const result = await chrome.tabs.sendMessage(page.tabId, { action: "toggle-picker", origin: page.origin }, { frameId: 0 });
  if (typeof result?.active !== "boolean") throw new Error("Element picker did not respond.");
  page.picking = result.active;
  refreshPicker(page);
}, t("Det gick inte att ändra elementväljarens läge. Ladda om webbsidan och försök igen."));

bindPageAction(highlightSelection, async page => {
  const result = await chrome.tabs.sendMessage(page.tabId, {
    action: "highlight-selection", page: page.href
  }, { frameId: 0 });
  if (result?.saved) return [t("Texten har färgmarkerats.")];
  if (result?.active === true) return [t("Markera text på sidan. Klicka igen, högerklicka eller tryck Esc för att avsluta."), "info"];
  if (result?.active === false) return [t("Färgmarkeringsläget har stängts av."), "info"];
  throw new Error("The selection could not be saved.");
}, t("Det gick inte att färgmarkera texten. Ladda om webbsidan och försök igen."));

const undoFeedback = {
  hide: t("Döljningen ångrades."),
  show: t("Elementet doldes igen."),
  mark: t("Markeringen ångrades."),
  "mark-edit": t("Ändringen av markeringen ångrades."),
  comment: t("Kommentarändringen ångrades."),
  "remove-commented-mark": t("Markeringen och kommentaren återställdes."),
  "remove-mark": t("Markeringen återställdes.")
};

bindPageAction(undoLatest, async page => {
  const result = await chrome.runtime.sendMessage({ action: "undo-latest", page: page.href });
  if (!result || result.error) throw new Error(result?.error);
  return result.kind ? [undoFeedback[result.kind]] : [t("Det finns ingen ändring att ångra här."), "info"];
}, t("Det gick inte att ångra ändringen."));

bindPageAction(confirmReset, async page => {
  if (resetPage !== page) throw new Error("Reset confirmation no longer matches the active page.");
  const result = await chrome.runtime.sendMessage({ action: "reset-domain", origin: page.origin });
  if (!result || result.error) throw new Error(result?.error);
  for (const editor of codeEditors) if (!editor.global) editor.drafts.delete(codeKey(editor, page));
  if (activePage?.hostname === page.hostname) {
    await refreshCustomCode(activePage);
  }
  if (activePage === page) showResetConfirmation();
  return [t("Webbplatsen är återställd.")];
}, t("Det gick inte att återställa webbplatsen."));

async function initializePanel() {
  ({ id: windowId } = await chrome.windows.getCurrent());
  chrome.tabs.onActivated.addListener(info => {
    if (info.windowId === windowId) refreshActivePage();
  });
  chrome.tabs.onUpdated.addListener((tabId, change, tab) => {
    if (tab.windowId !== windowId || !tab.active) return;
    if (change.url !== undefined || change.status === "complete") {
      refreshActivePage();
    }
  });
  chrome.runtime.onMessage.addListener((message, sender) => {
    if (activePage && message.action === "picker-changed" &&
        sender.tab?.id === activePage.tabId && sender.frameId === 0) {
      refreshPicker(activePage);
    }
    if (activePage && sender.tab?.id === activePage.tabId && sender.frameId === 0 &&
        sender.url?.split("#", 1)[0] === activePage.href) {
      if (message.action === "highlight-mode-changed") {
        activePage.highlightModeRevision++;
        activePage.highlighting = Boolean(message.active);
        updateButtons();
      } else if (message.action === "highlight-save-failed") {
        showFeedback(t("Det gick inte att färgmarkera texten."), "warning");
      }
    }
  });
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && !colorHistoryView.hidden && (changes.pickedColors || changes.pinnedColors)) {
      refreshColorHistory();
    }
    const page = activePage;
    if (area !== "local") return;
    if (codeEditors.some(editor => changes[codeKey(editor, page)])) refreshCustomCode(page);
    if (!page) return;
    if (!(changes[page.rulesKey] || changes[page.highlightsKey] || changes[page.pauseKey] || changes.undoHistory)) return;
    refreshCounts(page).catch(() => {
      if (activePage === page) showFeedback(t("De sparade reglerna kunde inte läsas."), "warning");
    });
  });
  refreshActivePage();
}

initializePanel().catch(() => {
  showFeedback(t("Sidopanelen kunde inte ansluta till den aktiva fliken."), "warning");
});
initializeCookieSetting().catch(() => {
  showFeedback(t("Inställningen för kakbanners kunde inte läsas."), "warning");
});
initializeToolbarIcon().catch(() => {
  showFeedback(t("Verktygsfältsikonen kunde inte läsas in."), "warning");
});
initializeHighlightSettings().catch(() => {
  showFeedback(t("Inställningen för markeringspennan kunde inte läsas."), "warning");
});
initializePanelSettings().catch(() => {
  showFeedback(t("Sidpanelens inställningar kunde inte läsas."), "warning");
});

