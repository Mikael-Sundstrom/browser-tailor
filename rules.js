await tailorI18n.ready;
const t = tailorI18n.text;
tailorI18n.translatePage();

const status = document.querySelector("#status");
const site = document.querySelector("#site-origin");
const hiddenRules = document.querySelector("#hidden-rules");
const highlights = document.querySelector("#highlights");
const sections = document.querySelector("#rules-sections");
const parameters = new URL(location.href).searchParams;
const origin = parameters.get("origin");
const embedded = parameters.get("embedded") === "1" && window.parent !== window;
if (embedded) document.documentElement.classList.add("embedded");
const view = parameters.get("view");
const activeAddress = parameters.get("page");
const pageView = view === "page-highlights" || view === "comments";
const commentsOnly = view === "comments";
const showHidden = view !== "highlights" && !pageView;
const showHighlights = view !== "hidden";
const titles = {
  hidden: t("Dolda element"),
  highlights: t("Markeringar och kommentarer"),
  "page-highlights": t("Markeringar"),
  comments: t("Sidans kommentarer")
};
if (Object.hasOwn(titles, view)) {
  const title = titles[view];
  document.querySelector("#rules-title").textContent = title;
  document.querySelector("#hidden-panel").hidden = !showHidden;
  document.querySelector("#highlight-panel").hidden = !showHighlights;
  document.querySelector(view === "hidden" ? "#hidden-heading" : "#highlights-heading").hidden = true;
}
let revision = 0;

function showRuleFeedback(text, tone = "success") {
  if (embedded) window.parent.postMessage({ type: "rules-feedback", page: location.href, text, tone }, location.origin);
  else status.textContent = text;
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function ruleRow(label, detail, buttonLabel, message, confirmation, mark, jump) {
  const row = element("li", "", mark ? "row highlight-row" : "row");
  const body = element("div", mark ? "" : label, "row-text");
  if (mark) {
    row.dataset.color = mark.color ?? "yellow";
    const quote = element(jump ? "button" : "span", label, "highlight-quote");
    if (jump) {
      quote.classList.add("highlight-jump");
      quote.type = "button";
      quote.title = t("Gå till markeringen på webbsidan");
      quote.addEventListener("click", jump);
    }
    body.append(quote);
  }
  if (detail) body.append(element("code", detail));
  if (mark?.note) {
    const preview = element("div", "", "comment");
    noteMarkdown.render(preview, mark.note);
    body.append(preview);
  }
  row.append(body);
  if (!message) return row;
  const button = element("fluent-button", buttonLabel);
  button.type = "button";
  button.setAttribute("appearance", mark ? "subtle" : "outline");
  if (mark) button.setAttribute("size", "small");
  button.setAttribute("aria-label", buttonLabel + ": " + label);
  button.addEventListener("click", async () => {
    button.disabled = true;
    try {
      const result = await chrome.runtime.sendMessage(message);
      if (!result || result.error) throw new Error(result?.error);
      showRuleFeedback(confirmation);
    } catch {
      showRuleFeedback(t("Det gick inte att ta bort regeln. Försök igen."), "warning");
      button.disabled = false;
    }
  });
  row.append(button);
  return row;
}

function renderHidden(rules) {
  if (!rules.length) {
    hiddenRules.replaceChildren(element("p", t("Inga dolda element för den här webbplatsen."), "empty"));
    return;
  }
  const list = element("ul");
  rules.forEach((selector, index) => {
    const tag = /(?:^| > )([a-z][\w-]*):nth-of-type\(\d+\)$/i.exec(selector)?.[1];
    const label = t("Dolt element {0}", index + 1) + (tag ? " · " + tag : "");
    list.append(ruleRow(label, selector, t("Visa igen"), { action: "remove-rule", selector }, t("Döljningen togs bort.")));
  });
  hiddenRules.replaceChildren(list);
}

function renderHighlights(groups) {
  const content = document.createDocumentFragment();
  for (const [page, anchors] of groups) {
    if (!anchors.length) continue;
    if (!pageView) {
      const url = new URL(page);
      const heading = element("h3");
      const link = element("a", url.pathname + url.search);
      link.href = url.href;
      link.target = "_blank";
      link.rel = "noopener";
      heading.append(link);
      content.append(heading);
    }
    const list = element("ul");
    for (const anchor of anchors) {
      const quote = anchor.quote.trim().replace(/\s+/g, " ");
      const label = quote.length > 180 ? quote.slice(0, 179) + "…" : quote;
      const remove = commentsOnly ? undefined : { action: "remove-highlight", page, anchor };
      const jump = embedded && page === activeAddress ? () => {
        window.parent.postMessage({
          type: "jump-to-highlight", page: location.href, address: page,
          anchor: { start: anchor.start, quote: anchor.quote, before: anchor.before, after: anchor.after }
        }, location.origin);
      } : undefined;
      list.append(ruleRow(label, "", t("Ta bort"), remove, t("Textmarkeringen togs bort."), anchor, jump));
    }
    content.append(list);
  }
  if (!content.childNodes.length) {
    const empty = commentsOnly ? t("Inga kommentarer på den här sidan.")
      : pageView ? t("Inga textmarkeringar på den här sidan.")
      : t("Inga textmarkeringar för den här webbplatsen.");
    content.append(element("p", empty, "empty"));
  }
  highlights.replaceChildren(content);
}

async function initialize() {
  if (!origin || !/^https?:\/\//.test(origin) || new URL(origin).origin !== origin) {
    showRuleFeedback(t("Öppna regelvyn från Browser Tailor på en webbsida."), "info");
    return;
  }
  site.textContent = origin;
  const ruleKey = "rules:" + origin;
  const markPrefix = "highlights:" + origin + "/";
  if (pageView && !activeAddress?.startsWith(origin + "/")) {
    showRuleFeedback(t("Öppna listan från Sidöversikt."), "info");
    return;
  }
  const pageKey = pageView ? "highlights:" + activeAddress : undefined;
  const belongs = key => (showHidden && key === ruleKey) ||
    (showHighlights && (pageKey ? key === pageKey : key.startsWith(markPrefix)));

  async function refresh() {
    const current = ++revision;
    const keys = pageKey ? [pageKey] : showHighlights
      ? (await chrome.storage.local.getKeys()).filter(belongs) : [ruleKey];
    const data = await chrome.storage.local.get(keys);
    if (current !== revision) return;
    if (showHidden) renderHidden(data[ruleKey] ?? []);
    if (showHighlights) {
      const pages = keys.filter(key => key.startsWith(markPrefix)).sort();
      renderHighlights(pages.map(key => {
        const marks = data[key] ?? [];
        return [key.slice("highlights:".length), commentsOnly ? marks.filter(mark => Boolean(mark.note)) : marks];
      }));
    }
    sections.hidden = false;
  }

  function showError() {
    showRuleFeedback(t("Det gick inte att läsa webbplatsens regler."), "warning");
  }

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && Object.keys(changes).some(belongs)) refresh().catch(showError);
  });
  await refresh();
  status.textContent = "";
}

initialize().catch(() => {
  showRuleFeedback(t("Det gick inte att läsa webbplatsens regler."), "warning");
});
