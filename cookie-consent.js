(() => {
  if (document.contentType !== "text/html") return;

  const embedded = window !== window.top;
  const ancestors = location.ancestorOrigins;
  const topOrigin = ancestors?.[ancestors.length - 1];
  const hostname = /^https?:\/\//.test(topOrigin ?? "") ? new URL(topOrigin).hostname : location.hostname;
  const pauseKey = "paused-host:" + hostname;
  const settingsKeys = [...cookiePreferences.keys, pauseKey];
  const piwikForm = "[id^='ppms_cm_consent_popup_']";
  const piwikReminder = "[id^='ppms_cm_consent_bar_']";
  const securePrivacyAccept = "button#sp-accept.frame-content__btn--accept";
  const securePrivacyDecline = "button#sp-decline.frame-content__btn--decline";
  const uniConsentHost = "#uniccmp";
  const webToffeeBanner = "#cookie-law-info-bar";
  const enzuzoBanner = "#ez-cookie-notification";
  const knownConsentFrame = /(?:^|\.)(?:privacy-mgmt\.com|sp-prod\.net|sourcepoint\.com|trustarc\.com|truste\.com|cookieinformation\.com|consensu\.org)$/i;
  const knownConsentMarkup = [
    ".sp_choice_type_11", ".sp_choice_type_13", "#qc-cmp2-ui", "#qc-cmp2-container",
    "#truste-consent-buttons", ".coi-banner__wrapper", "#coiPage-1", "#usercentrics-root", "#usercentrics-cmp-ui",
    "#onetrust-banner-sdk", "#CybotCookiebotDialog", "#didomi-host", ".cky-consent-container",
    ".osano-cm-dialog", ".cmplz-cookiebanner", piwikForm, piwikReminder,
    securePrivacyAccept, securePrivacyDecline, uniConsentHost, webToffeeBanner, enzuzoBanner
  ].join(",");
  if (embedded && !knownConsentFrame.test(location.hostname) &&
      !location.pathname.includes("/privacy-messaging/") && window.frameElement?.id !== "ifrmCookieBanner" &&
      !document.querySelector(knownConsentMarkup)) return;

  const acceptButtons = [
    "button#onetrust-accept-btn-handler",
    "#CybotCookiebotDialog button#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll",
    "#didomi-host #didomi-notice-agree-button",
    "#didomi-notice button#didomi-notice-agree-button",
    ".cky-consent-container button.cky-btn-accept",
    "button[data-cy-part='accept-all']",
    "button.osano-cm-accept-all",
    ".osano-cm-dialog .osano-cm-button--type_acceptAll",
    ".osano-cm-dialog .osano-cm-button--type_accept",
    ".cc-window.cc-type-opt-in .cc-btn.cc-allow",
    "button.cmplz-accept",
    "[id^='ppms_cm_consent_popup_'] #ppms_cm_agree-to-all",
    ".trustarc-overlay-accept-all-btn",
    ".cm-banner-button-accept-all",
    "button.sp_choice_type_11",
    webToffeeBanner + " #wt-cli-accept-btn.cookie_action_close_header",
    enzuzoBanner + " button#ez-cookie-notification__accept",
    ".coi-banner__wrapper .coi-banner__accept",
    "#coi-banner-wrapper .coi-banner__accept",
    "#coiPage-1 .coi-banner__accept",
    "button[data-testid='uc-accept-all-button']"
  ].join(",");
  const rejectButtons = [
    "button#onetrust-reject-all-handler",
    "#CybotCookiebotDialog button#CybotCookiebotDialogBodyButtonDecline",
    ".cky-consent-container button.cky-btn-reject",
    "button[data-cy-part='reject-all']",
    ".cmplz-cookiebanner button.cmplz-deny",
    "#didomi-host #didomi-notice-disagree-button",
    "#didomi-host .didomi-continue-without-agreeing",
    "#didomi-notice button#didomi-notice-disagree-button",
    ".osano-cm-dialog .osano-cm-button--type_denyAll",
    ".osano-cm-dialog .osano-cm-button--type_deny",
    ".cc-window.cc-type-opt-in .cc-btn.cc-deny",
    "[id^='ppms_cm_consent_popup_'] #ppms_cm_reject-all",
    "#truste-consent-buttons #truste-consent-required",
    ".trustarc-overlay-decline-all-btn",
    ".cm-banner-button-decline-all",
    "button.sp_choice_type_13",
    webToffeeBanner + " #wt-cli-reject-btn.cookie_action_close_header_reject",
    enzuzoBanner + " button#ez-cookie-notification__decline",
    ".coi-banner__wrapper #declineButton",
    "#coi-banner-wrapper #declineButton",
    "#coiPage-1 #declineButton",
    securePrivacyDecline,
    "button[data-testid='uc-deny-all-button']"
  ].join(",");
  const cookieBannerSelector = [
    "[id*='cookie-banner' i]", "[id*='cookie-consent' i]",
    "[id*='cookie-notice' i]", "[id*='cookie-popup' i]", "[id*='cookie-modal' i]",
    "[id*='cookiebanner' i]", "[id*='cookieconsent' i]", "[id*='cookienotice' i]",
    "[class*='cookie-banner' i]", "[class*='cookie-consent' i]",
    "[class~='cookie-notice' i]", "[class~='cookie-popup' i]", "[class~='cookie-modal' i]",
    "[data-cookie-banner]", "[data-cookie-consent-banner]"
  ].join(",");
  const dialogSelector = "dialog[open], [role='dialog'], [role='alertdialog'], " + cookieBannerSelector;
  const cookieWords = /\b(?:cookies?|kaka|kakor|kakorna|kakinställningar)\b/iu;
  const cookieContext = /\b(?:(?:use|set|store)\s+(?:(?:optional|essential|necessary|analytics)\s+)?cookies|(?:använder|lagrar|placerar|sätter)\s+(?:(?:valfria|nödvändiga)\s+)?(?:kakor|cookies)|(?:cookie|kak)\s*(?:consent|preferences|settings|inställningar|samtycke))\b/iu;
  const acceptLabels = new Set([
    "accept all", "accept all cookies", "allow all", "allow all cookies",
    "acceptera alla", "acceptera alla kakor", "acceptera alla cookies",
    "godkänn alla", "godkänn alla kakor", "godkänn alla cookies",
    "tillåt alla", "tillåt alla kakor", "tillåt alla cookies"
  ]);
  const securePrivacyAcceptLabels = new Set([
    ...acceptLabels, "accept", "accept cookies", "acceptera", "acceptera kakor", "acceptera cookies", "godkänn"
  ]);
  const rejectLabels = new Set([
    "reject all", "reject all cookies", "deny all", "deny all cookies", "decline all", "decline all cookies",
    "reject optional cookies", "decline optional cookies",
    "neka alla", "neka alla kakor", "neka alla cookies",
    "avvisa alla", "avvisa alla kakor", "avvisa alla cookies", "neka valfria kakor", "avvisa valfria kakor",
    "avböj alla", "avböj alla kakor", "vägra allt", "refuse all", "refuse all cookies"
  ]);
  const necessaryLabels = new Set([
    "necessary only", "essential only", "only necessary", "only essential",
    "necessary cookies only", "essential cookies only",
    "only necessary cookies", "only essential cookies",
    "use necessary cookies only", "use only necessary cookies", "use only essential cookies", "strictly necessary only",
    "endast nödvändiga", "endast nödvändiga kakor", "endast nödvändiga cookies",
    "bara nödvändiga kakor", "använd endast nödvändiga kakor", "tillåt endast nödvändiga kakor",
    "godkänn endast nödvändiga", "godkänn endast nödvändiga kakor"
  ]);
  const choices = {
    accept: { known: acceptButtons, labels: acceptLabels, shadow: "button[data-testid='uc-accept-all-button']" },
    reject: { known: rejectButtons, labels: rejectLabels, shadow: "button[data-testid='uc-deny-all-button']" },
    necessary: { labels: necessaryLabels }
  };
  const shortAcceptLabels = new Set([
    ...securePrivacyAcceptLabels, "allow", "allow cookies", "i agree", "jag samtycker", "godkänn kakor"
  ]);
  const shortRejectLabels = new Set([
    ...rejectLabels, "reject", "decline", "deny", "refuse", "reject cookies", "decline cookies",
    "avböj", "neka", "avvisa", "neka kakor", "avvisa kakor"
  ]);
  const uniConsentLabels = {
    accept: shortAcceptLabels,
    reject: shortRejectLabels,
    necessary: necessaryLabels
  };
  const uniConsentButtons = {
    accept: "button.unic-agree-all-button",
    reject: "button.unic-reject-all-button"
  };
  const knownDialogs = [
    "#onetrust-banner-sdk", "#CybotCookiebotDialog", "#didomi-host", "#didomi-notice",
    ".cky-consent-container", "#usercentrics-root", "#usercentrics-cmp-ui",
    ".osano-cm-dialog", ".cmplz-cookiebanner", "[id^='ppms_cm_consent_popup_']",
    "#truste-consent-buttons", ".coi-banner__wrapper", "#coi-banner-wrapper", "#coiPage-1",
    webToffeeBanner, enzuzoBanner
  ].join(",");
  const quantcastDialog = "#qc-cmp2-ui, #qc-cmp2-container .qc-cmp2-summary-buttons";
  // Primary/secondary button position can be customized, including for Consent or Pay.
  const quantcastLabels = {
    accept: new Set([...acceptLabels, "agree", "i agree", "godkänn", "acceptera", "tout accepter", "alle akzeptieren"]),
    reject: new Set([...rejectLabels, "disagree", "i disagree", "neka", "avvisa", "tout refuser", "alle ablehnen"]),
    necessary: necessaryLabels
  };
  const detailsLabels = new Set(["more options", "fler alternativ", "visa alternativ", "plus d’options", "weitere optionen"]);
  const saveLabels = new Set(["save & exit", "save and exit", "spara och avsluta", "enregistrer et quitter", "speichern & verlassen"]);
  const trustArcAcceptLabels = new Set([...acceptLabels, "agree & proceed", "agree and proceed"]);

  let mode;
  let settingsRevision = 0;
  let running = false;
  let scanTimer;
  let stopTimer;
  let retries = [];
  let watchedRoots = new WeakSet();
  let openedQuantcastDetails = false;
  let rejectedInQuantcastDetails = false;
  let openedPiwikReminder = false;
  let piwikRetryAfter = 0;
  const observer = new MutationObserver(scheduleScan);
  const watch = { subtree: true, childList: true, attributes: true,
    attributeFilter: ["hidden", "style", "class", "open", "aria-hidden", "aria-disabled", "disabled"] };

  function canClick(button) {
    if (button.disabled || button.closest("[inert], [aria-hidden='true'], [aria-disabled='true']")) return false;
    if (button.checkVisibility && !button.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    const box = button.getBoundingClientRect();
    return box.width > 0 && box.height > 0 &&
      box.right > 0 && box.bottom > 0 && box.left < window.innerWidth && box.top < window.innerHeight;
  }

  function firstVisible(root, selector) {
    return Array.from(root.querySelectorAll(selector)).find(canClick);
  }

  function normalizeLabel(label) {
    return label.normalize("NFKC").trim().replace(/\s+/g, " ").toLowerCase();
  }

  function buttonWithLabel(container, labels, generic = false) {
    for (const button of container.querySelectorAll("button, input[type='button'], input[type='submit'], [role='button']")) {
      const label = normalizeLabel(button.getAttribute("aria-label") || button.value || button.textContent);
      if (!labels.has(label) || !(button instanceof HTMLElement)) continue;
      if (generic && (button.closest("[contenteditable='true']") ||
          (button.form && button.type === "submit") || button.closest("a[href]:not([href='#'])"))) continue;
      if (canClick(button)) return button;
    }
  }

  function findCustomConsentButton(selection, labels) {
    for (const dialog of document.querySelectorAll(dialogSelector)) {
      if (dialog === document.body || dialog === document.documentElement) continue;
      const text = dialog.textContent;
      if (text.length > 6000) continue;
      const description = (dialog.getAttribute("aria-label") ?? "") + " " + text;
      if (!cookieWords.test(description) ||
          (!dialog.matches(cookieBannerSelector) && !cookieContext.test(description))) continue;

      const button = buttonWithLabel(dialog, labels, true);
      if (button) return button;
      if (selection === "necessary") continue;
      // A short label such as "Accept" needs an explicit alternative in the same banner.
      const accept = buttonWithLabel(dialog, shortAcceptLabels, true);
      const decline = buttonWithLabel(dialog, shortRejectLabels, true);
      if (!accept || !cookieContext.test(description)) continue;
      if (selection === "reject" && decline) return decline;
      if (selection === "accept" && (decline || buttonWithLabel(dialog, necessaryLabels, true))) return accept;
    }
  }

  function findConsentButton(selection) {
    const { known, labels, shadow } = choices[selection];
    const match = known && firstVisible(document, known);
    if (match) return match;
    if (selection === "accept") {
      const button = firstVisible(document, securePrivacyAccept);
      // The same control can become Save after the visitor changes a category.
      if (button && securePrivacyAcceptLabels.has(normalizeLabel(button.textContent))) return button;
    }
    for (const host of document.querySelectorAll("#usercentrics-root, #usercentrics-cmp-ui, " + uniConsentHost)) {
      const root = host.shadowRoot;
      if (root && !watchedRoots.has(root)) {
        observer.observe(root, watch);
        watchedRoots.add(root);
      }
      if (host.matches(uniConsentHost)) {
        const container = root ?? host;
        const selector = uniConsentButtons[selection];
        const button = (selector && firstVisible(container, selector)) ??
          buttonWithLabel(container, uniConsentLabels[selection]);
        if (button) return button;
        continue;
      }
      if (!root) continue;
      const button = (shadow && firstVisible(root, shadow)) || buttonWithLabel(root, labels);
      if (button) return button;
    }

    for (const dialog of document.querySelectorAll(quantcastDialog)) {
      const button = buttonWithLabel(dialog, quantcastLabels[selection]);
      if (button) return button;
    }

    for (const dialog of document.querySelectorAll(knownDialogs)) {
      const acceptedLabels = selection === "accept" && dialog.id === "truste-consent-buttons" ? trustArcAcceptLabels : labels;
      const button = buttonWithLabel(dialog, acceptedLabels);
      if (button) return button;
    }
    if (!embedded) return findCustomConsentButton(selection, labels);
  }

  function stop() {
    running = false;
    observer.disconnect();
    clearTimeout(scanTimer);
    clearTimeout(stopTimer);
    for (const retry of retries) clearTimeout(retry);
    scanTimer = undefined;
    retries = [];
    watchedRoots = new WeakSet();
  }

  function scan() {
    scanTimer = undefined;
    if (!running) return;
    if (rejectedInQuantcastDetails) {
      const panel = document.querySelector("#qc-cmp2-ui");
      // A configured "Reject all" may submit by itself. Only use explicit Save & Exit
      // when the preferences are still visible and no optional toggle remains on.
      if (panel?.querySelector(".qc-cmp2-consent-info") &&
          !panel.querySelector(".qc-cmp2-toggle-switch > button[aria-checked='true']")) {
        const save = buttonWithLabel(panel, saveLabels);
        if (save) {
          stop();
          save.click();
        }
      }
      return;
    }
    const button = findConsentButton(mode) ??
      (mode === "necessary" ? findConsentButton("reject") : null);
    if (button) {
      if (button.closest(piwikForm)) {
        if (openedPiwikReminder) {
          stop();
          button.click();
        } else if (!piwikRetryAfter) {
          // Give Piwik PRO time to submit before reopening a reminder.
          piwikRetryAfter = performance.now() + 1200;
          retries.push(setTimeout(scheduleScan, 1200));
          button.click();
        }
        return;
      }
      const details = openedQuantcastDetails && button.closest("#qc-cmp2-ui") &&
        !button.closest(".qc-cmp2-summary-buttons");
      if (details) rejectedInQuantcastDetails = true;
      else stop();
      button.click();
      if (details) scheduleScan();
      return;
    }
    if (!openedPiwikReminder && performance.now() >= piwikRetryAfter) {
      const open = firstVisible(document, piwikReminder + " #ppms_cm_open-popup");
      if (open) {
        openedPiwikReminder = true;
        open.click();
        scheduleScan();
        return;
      }
    }
    if (mode !== "accept" && !openedQuantcastDetails) {
      const summary = document.querySelector("#qc-cmp2-ui .qc-cmp2-summary-buttons");
      const details = summary && buttonWithLabel(summary, detailsLabels);
      if (details) {
        openedQuantcastDetails = true;
        details.click();
        scheduleScan();
      }
    }
  }

  function scheduleScan() {
    if (running && scanTimer === undefined) scanTimer = setTimeout(scan, 180);
  }

  function start() {
    stop();
    if (!mode) return;
    openedQuantcastDetails = rejectedInQuantcastDetails = false;
    openedPiwikReminder = false;
    piwikRetryAfter = 0;
    running = true;
    observer.observe(document.documentElement, watch);
    // Retry a few times for banners that initialize inside a shadow root or animate in.
    retries = [750, 2500, 6500].map(delay => setTimeout(scheduleScan, delay));
    stopTimer = setTimeout(stop, 25000);
    scan();
  }

  async function loadPreferences() {
    const version = ++settingsRevision;
    mode = undefined;
    stop();
    const settings = await chrome.storage.local.get(settingsKeys);
    if (version !== settingsRevision) return;
    const preference = cookiePreferences.read(settings);
    mode = preference.enabled && settings[pauseKey] !== true ? preference.mode : undefined;
    start();
  }

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && settingsKeys.some(key => Object.hasOwn(changes, key))) loadPreferences();
  });
  loadPreferences();
  window.navigation?.addEventListener("currententrychange", start);
  window.addEventListener("pageshow", event => {
    if (event.persisted) start();
  });
})();
