function mountDataViewer(container, rawView, formatName, reconstructed = false) {
  const t = tailorI18n.text;
  const element = (name) => document.createElementNS("http://www.w3.org/1999/xhtml", name);

  const maxInput = 2 * 1024 * 1024;
  const maxOutput = 4 * 1024 * 1024;
  const maxColors = 12000;
  const code = formatName === "CSS" || formatName === "JavaScript";
  const host = element("div");
  const root = host.attachShadow({ mode: "closed" });
  const styles = new CSSStyleSheet();
  styles.replaceSync(`
    :host {
      color-scheme: light dark;
      display: block;
      color: light-dark(#172133, #e4eaf4);
      font: 14px system-ui, sans-serif;
    }
    nav {
      position: sticky; top: 0; z-index: 1; display: flex; flex-wrap: wrap;
      align-items: center; gap: .5rem; padding: .6rem;
      background: light-dark(#f2f5f9, #202734);
    }
    button {
      font: inherit; color: inherit; padding: .3rem .65rem;
      border: 1px solid light-dark(#a4afbd, #687385); border-radius: 5px;
      background: transparent; cursor: pointer;
    }
    button[aria-pressed="true"] {
      background: light-dark(#dce7fa, #364764); font-weight: 600;
    }
    pre {
      white-space: pre-wrap; overflow-wrap: anywhere;
      margin: .8rem .6rem; font: 13px/1.5 ui-monospace, Consolas, monospace;
    }
    .key { color: light-dark(#7132a0, #d5adff); }
    .string { color: light-dark(#116849, #8de1ab); }
    .number { color: light-dark(#994400, #ffc281); }
    .literal { color: light-dark(#165aa2, #8dc5ff); }
    .comment { color: light-dark(#526372, #aab6c2); }
  `);
  root.adoptedStyleSheets = [styles];

  const bar = element("nav");
  const rawButton = element("button");
  rawButton.type = "button";
  const prettyButton = element("button");
  prettyButton.type = "button";
  const status = element("span");
  status.setAttribute("role", "status");
  bar.append(rawButton, prettyButton, status);
  root.append(bar);
  root.append(rawView);
  container.replaceChildren(host);

  let prettyView;
  let colorLimitReached = false;
  let wantsPretty = false;

  function formatJson(raw, addColor) {
    try {
      JSON.parse(raw);
    } catch {
      throw new Error(t("Ogiltig JSON. Råtexten visas som den är."));
    }

    // Format original tokens so large numbers, escapes and duplicate keys survive intact.
    const tokens = raw.matchAll(/"(?:\\[\s\S]|[^"\\])*"|[{}\[\],:]|true|false|null|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g);
    const chunks = [];
    const indents = Array.from({ length: 81 }, (_, depth) => "\n" + "  ".repeat(depth));
    let depth = 0;
    let offset = 0;
    let previous;
    let current = tokens.next().value;

    while (current) {
      const token = current[0];
      const next = tokens.next().value;
      const closing = token === "}" || token === "]";
      const afterOpening = previous === "{" || previous === "[";
      if (closing) depth--;

      let space = "";
      if (previous === ":") space = " ";
      if (previous === "," || (closing && !afterOpening) || (afterOpening && !closing)) {
        space = indents[Math.min(depth, indents.length - 1)];
      }
      if (space) chunks.push(space);
      offset += space.length;

      if (!"{}[],:".includes(token)) {
        const first = token[0];
        const kind = first === '"' ? (next?.[0] === ":" ? "key" : "string")
          : first === "-" || (first >= "0" && first <= "9") ? "number" : "literal";
        addColor(offset, token.length, kind);
      }
      chunks.push(token);
      offset += token.length;
      if (offset > maxOutput) throw new Error(t("Det formaterade dokumentet blir för stort. Råtexten visas."));
      if (token === "{" || token === "[") depth++;
      previous = token;
      current = next;
    }

    return chunks.join("");
  }

  async function format(raw) {
    if (raw.length > maxInput) throw new Error(t("Dokumentet är för stort för formatering. Råtexten visas."));
    const colors = [];
    function addColor(start, length, kind) {
      if (colorLimitReached) return false;
      if (colors.length === maxColors) {
        colors.length = 0;
        colorLimitReached = true;
        return false;
      }
      colors.push({ start, length, kind });
      return true;
    }
    let formatted;
    if (code) {
      const { formatCode, colorCode } = await import(chrome.runtime.getURL("code-viewer.mjs"));
      try {
        formatted = await formatCode(raw, formatName);
      } catch {
        throw new Error(t("Koden kunde inte formateras. Råtexten visas."));
      }
      if (formatted.length > maxOutput) throw new Error(t("Det formaterade dokumentet blir för stort. Råtexten visas."));
      if (formatted.length > 512 * 1024) colorLimitReached = true;
      else colorCode(formatted, formatName, addColor);
    } else {
      formatted = formatName === "JSON" ? formatJson(raw, addColor)
        : formatName === "XML" ? dataFormats.formatXml(raw, maxOutput) : raw;
    }
    if (formatName === "XML") dataFormats.colorXml(formatted, addColor);
    if (formatName === "YAML") dataFormats.colorYaml(formatted, addColor);
    const view = element("pre");
    if (!colors.length) {
      view.textContent = formatted;
    } else {
      const fragment = document.createDocumentFragment();
      let end = 0;
      for (const { start, length, kind } of colors) {
        if (start > end) fragment.append(formatted.slice(end, start));
        const span = element("span");
        span.className = kind;
        end = start + length;
        span.textContent = formatted.slice(start, end);
        fragment.append(span);
      }
      if (end < formatted.length) fragment.append(formatted.slice(end));
      view.append(fragment);
    }
    return view;
  }

  function show(pretty) {
    rawView.hidden = pretty;
    if (prettyView) prettyView.hidden = !pretty;
    rawButton.setAttribute("aria-pressed", String(!pretty));
    prettyButton.setAttribute("aria-pressed", String(pretty));
    status.textContent = pretty && colorLimitReached ? t("Färger hoppas över för stora dokument.")
      : reconstructed ? t("Visas från XML-dokumentet som Edge har läst in.") : "";
  }

  rawButton.addEventListener("click", () => {
    wantsPretty = false;
    show(false);
  });
  prettyButton.addEventListener("click", async () => {
    if (prettyButton.disabled) return;
    wantsPretty = true;
    if (prettyView) {
      show(true);
      return;
    }
    prettyButton.disabled = true;
    if (code) status.textContent = t("Formaterar…");
    try {
      prettyView = await format(rawView.textContent);
      root.append(prettyView);
      show(wantsPretty);
    } catch (error) {
      if (wantsPretty) status.textContent = error instanceof TypeError && code
        ? t("Formateraren kunde inte laddas. Ladda om sidan och försök igen.")
        : error.message;
    } finally {
      prettyButton.disabled = false;
    }
  });
  function renderLanguage() {
    host.lang = tailorI18n.language;
    bar.setAttribute("aria-label", t("{0}-visning", formatName));
    rawButton.textContent = t("Råtext");
    prettyButton.textContent = formatName === "YAML" ? t("Syntaxfärgad") : t("Formaterad");
    show(rawView.hidden);
  }
  renderLanguage();
  tailorI18n.onChange(renderLanguage);
}

(async () => {
  const formatName = dataFormats.fromDocument();
  if (!formatName) return;
  await tailorI18n.ready;
  const body = document.body ?? document.getElementsByTagNameNS("http://www.w3.org/1999/xhtml", "body")[0];
  if (!body) return;
  const rawView = body.querySelector(":scope > pre");
  if (rawView) {
    if ((formatName === "CSS" || formatName === "JavaScript") &&
        (window !== window.top || body.children.length !== 1)) return;
    mountDataViewer(body, rawView, formatName);
    return;
  }
  if (formatName !== "XML") return;
  const source = document.getElementById("webkit-xml-viewer-source-xml");
  if (!source) return;
  const serializer = new XMLSerializer();
  const reconstructed = document.createElementNS("http://www.w3.org/1999/xhtml", "pre");
  reconstructed.textContent = Array.from(source.childNodes, node => serializer.serializeToString(node)).join("");
  mountDataViewer(body, reconstructed, formatName, true);
})();
