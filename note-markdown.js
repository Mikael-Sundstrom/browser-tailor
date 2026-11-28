const noteMarkdown = (() => {
  function linkEnd(text) {
    let end = text.length;
    const closing = { ")": "(", "]": "[", "}": "{" };
    while (end) {
      const last = text[end - 1];
      if (/[.,;:!?…'”’»]/.test(last)) {
        end--;
        continue;
      }
      const opener = closing[last];
      if (!opener) break;
      let balance = 0;
      for (let index = 0; index < end; index++) {
        if (text[index] === opener) balance++;
        if (text[index] === last) balance--;
      }
      if (balance >= 0) break;
      end--;
    }
    return end;
  }

  function appendInline(parent, text, allowBold = true) {
    const tokens = allowBold
      ? /\*\*([^*\r\n]+)\*\*|\b(?:https?:\/\/|www\.)[^\s<>"*]+/gi
      : /\b(?:https?:\/\/|www\.)[^\s<>"*]+/gi;
    let start = 0;
    for (const match of text.matchAll(tokens)) {
      parent.append(text.slice(start, match.index));
      start = match.index + match[0].length;
      if (match[1] !== undefined) {
        if (!match[1].trim()) {
          parent.append(match[0]);
          continue;
        }
        const bold = document.createElement("strong");
        appendInline(bold, match[1], false);
        parent.append(bold);
        continue;
      }
      // Keep sentence punctuation and unmatched closing brackets outside the link.
      const end = linkEnd(match[0]);
      const address = match[0].slice(0, end);
      let url;
      try {
        url = new URL(/^www\./i.test(address) ? "https://" + address : address);
      } catch {
        parent.append(match[0]);
        continue;
      }
      const link = document.createElement("a");
      link.href = url.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = address;
      parent.append(link, match[0].slice(end));
    }
    parent.append(text.slice(start));
  }

  function render(parent, text = "") {
    const content = document.createDocumentFragment();
    for (const line of text.split(/\r\n?|\n/)) {
      const heading = /^(#{1,2})[ \t]+(.+)$/.exec(line);
      const node = document.createElement("div");
      node.className = "note-line";
      if (heading) {
        const bold = document.createElement("strong");
        appendInline(bold, heading[2]);
        node.append(bold);
      } else {
        appendInline(node, line);
      }
      content.append(node);
    }
    parent.replaceChildren(content);
  }

  return { render };
})();
