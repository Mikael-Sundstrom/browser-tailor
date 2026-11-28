const dataFormats = (() => {
  function fromFilename(path) {
    const extension = /\.([a-z]+)$/i.exec(path)?.[1].toLowerCase();
    if (extension === "xml") return "XML";
    if (extension === "yaml" || extension === "yml") return "YAML";
    if (extension === "json") return "JSON";
    if (extension === "css") return "CSS";
    if (["js", "mjs", "cjs"].includes(extension)) return "JavaScript";
  }

  function fromDocument() {
    const type = document.contentType.toLowerCase();
    if (/^application\/json$|\+json$/.test(type)) return "JSON";
    if (/^(application|text)\/xml$/.test(type) ||
        (type.endsWith("+xml") && !["image/svg+xml", "application/xhtml+xml"].includes(type))) return "XML";
    if (/^(application|text)\/(?:x-)?yaml$|\+yaml$/.test(type)) return "YAML";
    if (type === "text/css") return "CSS";
    if (/^(application|text)\/(?:x-)?(?:javascript|ecmascript)$/.test(type)) return "JavaScript";
    if (type === "text/plain") return fromFilename(location.pathname);
  }

  function xmlTokens(source) {
    // Include comments, CDATA and quoted attributes without interpreting their contents.
    return source.matchAll(/<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<\?[\s\S]*?\?>|<!DOCTYPE[^[]*?(?:\[[\s\S]*?\]\s*|(?=>))>|<\/?[\w:\u0080-\uFFFF][^<>"']*(?:(?:"[^"]*"|'[^']*')[^<>"']*)*>/g);
  }

  function formatXml(raw, maxOutput) {
    // Skip reindentation if it could change significant XML text or a DTD.
    if (/<!DOCTYPE|xml:space\s*=/.test(raw)) return raw;
    const stack = [];
    const tokens = [];
    let end = 0;
    for (const match of xmlTokens(raw)) {
      const token = match[0];
      const gap = raw.slice(end, match.index);
      if (gap.includes("<")) return raw;
      const parent = stack.at(-1);
      if (parent && (gap.trim() || token.startsWith("<![CDATA["))) parent.text = true;
      const closing = token.startsWith("</");
      const opening = !closing && !token.startsWith("<!") && !token.startsWith("<?");
      if (parent && (opening || token.startsWith("<!--") || token.startsWith("<?"))) parent.markup = true;
      const depth = stack.length - Number(closing);
      const name = /^<\/?([^\s/>]+)/.exec(token)?.[1];
      if (closing && stack.pop()?.name !== name) return raw;
      if (opening && !token.endsWith("/>")) stack.push({ name, text: false, markup: false });
      tokens.push({ token, gap, depth, parent });
      end = match.index + token.length;
    }
    const tail = raw.slice(end);
    if (stack.length || tail.trim() || !tokens.length) return raw;

    const parts = [];
    let length = 0;
    for (const { token, gap, depth, parent } of tokens) {
      // Keep a mixed-content element's original gaps and text intact.
      const canIndent = !gap.trim() && (parent ? parent.markup && !parent.text : parts.length > 0);
      const space = canIndent ? "\n" + "  ".repeat(Math.min(depth, 80)) : gap;
      length += space.length + token.length;
      if (length + tail.length > maxOutput) return raw;
      parts.push(space, token);
    }
    return parts.join("") + tail;
  }

  function colorXml(source, addColor) {
    for (const match of xmlTokens(source)) {
      const [token] = match;
      if (token.startsWith("<!") || token.startsWith("<?")) {
        if (!addColor(match.index, token.length, token.startsWith("<!--") ? "comment" : "literal")) break;
        continue;
      }
      const name = /^<\/?[^\s/>]+/.exec(token)[0];
      if (!addColor(match.index, name.length, "key")) break;
      const attributes = token.slice(name.length).matchAll(/([^=\s/]+)\s*=\s*("[^"]*"|'[^']*')/g);
      for (const attribute of attributes) {
        const offset = match.index + name.length + attribute.index;
        if (!addColor(offset, attribute[1].length, "literal") ||
            !addColor(offset + attribute[0].length - attribute[2].length, attribute[2].length, "string")) return;
      }
    }
  }

  function colorYaml(source, addColor) {
    // YAML indentation and block scalars are significant. Color the source without rewriting it.
    const lines = source.matchAll(/[^\r\n]+/g);
    let blockIndent = null;
    for (const { 0: line, index } of lines) {
      if (!line.trim()) continue;
      const indent = /^ */.exec(line)[0].length;
      if (blockIndent !== null && indent > blockIndent) {
        if (!addColor(index + indent, line.length - indent, "string")) return;
        continue;
      }
      blockIndent = null;
      const tokens = line.matchAll(/"(?:\\.|[^"\\])*"|'(?:''|[^'])*'|(?:^|(?<=\s))#.*|[^\s[\]{},:]+|[:[\]{},]/g);
      for (const match of tokens) {
        const [token] = match;
        let kind;
        if (token.startsWith("#") && (match.index === 0 || /\s/.test(line[match.index - 1]))) kind = "comment";
        else if (/^:(?:\s|$|[\[\]{},])/.test(line.slice(match.index + token.length))) kind = "key";
        else if (/^["']/.test(token)) kind = "string";
        else if (/^(?:[|>](?:[1-9][+-]?|[+-][1-9]?)?)$/.test(token) &&
            /^\s*(?:#.*)?$/.test(line.slice(match.index + token.length))) {
          const header = line.slice(indent, match.index).trimEnd();
          const sequencePrefix = header.endsWith(":") ? /^(?:- +)+/.exec(header) : null;
          blockIndent = indent + (sequencePrefix?.[0].length ?? 0);
          kind = "literal";
        } else if (/^(?:true|false|null|~|---|\.\.\.|[&*!].+)$/i.test(token)) kind = "literal";
        else if (/^[+-]?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(token)) kind = "number";
        if (kind && !addColor(index + match.index, token.length, kind)) return;
      }
    }
  }

  return { fromFilename, fromDocument, formatXml, colorXml, colorYaml };
})();
